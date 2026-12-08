#!/usr/bin/env node
// plugin-harness.cjs — carga un plugin de Obsidian ya compilado (main.js) en Node,
// con un módulo "obsidian" falso, para comprobarlo sin abrir la app.
//
// Uso:
//   node scripts/plugin-harness.cjs PLUGIN VAULT info
//   node scripts/plugin-harness.cjs PLUGIN VAULT run ID [--file RUTA]
//   node scripts/plugin-harness.cjs PLUGIN VAULT set "Nombre del ajuste" VALOR
// Opciones: --data JSON (lo que devuelve loadData; por defecto PLUGIN/data.json)
//           --src DIR   (carpeta con node_modules/obsidian, para moment;
//                        por defecto PLUGIN, donde se desarrolla el plugin)
//
// PLUGIN es la carpeta del plugin (.obsidian/plugins/ID, con main.js ya
// compilado y manifest.json). Nada se escribe en disco: las notas creadas y saveData se
// quedan en memoria y salen en el JSON que imprime.
// Solo imita la parte de la API que usan las semanas 16-18; lo demás devuelve
// objetos vacíos que aceptan cualquier llamada.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  if (i === -1) return undefined;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const dataArg = opt('--data');
const activeArg = opt('--file');
const srcArg = opt('--src');
const [pluginDir, vaultDir, action = 'info', ...rest] = args;


// El JSON sale por stdout; lo que el plugin escribe con console va a stderr
// para que un console.log en onload no rompa el jq de los checks.
const print = (obj) => process.stdout.write(JSON.stringify(obj) + '\n');
for (const k of ['log', 'info', 'debug', 'warn']) console[k] = (...a) => console.error(...a);
function fail(msg) {
  print({ error: msg });
  process.exit(1);
}
if (!pluginDir || !vaultDir) fail('uso: plugin-harness.cjs PLUGIN VAULT info|run ID|set NOMBRE VALOR');

// moment viene con el paquete obsidian del plugin (como dentro de la app). Se
// busca al usarlo: hasta entonces no se sabe el id del manifest.
let realMoment;
function moment(...a) {
  if (!realMoment) {
    const srcDir = srcArg ?? pluginDir;
    try {
      const obsPkg = require.resolve('obsidian/package.json', { paths: [path.resolve(srcDir)] });
      realMoment = Module.createRequire(obsPkg)('moment');
    } catch {
      fail('moment no disponible: falta pnpm install en ' + srcDir + ' (o usa --src)');
    }
  }
  return realMoment(...a);
}

// Cualquier propiedad o llamada devuelve el mismo objeto: sirve de elemento HTML.
const anything = new Proxy(function () {}, {
  get: (_t, k) => (k === Symbol.toPrimitive ? () => '' : k === 'then' ? undefined : anything),
  apply: () => anything,
  construct: () => anything,
});

// ---- registro de lo que hace el plugin ----
const log = { notices: [], created: [], folders: [], modified: [], opened: [], inserted: [], clipboard: null, saved: [] };

// ---- vault: los archivos reales (solo lectura) más los creados en memoria ----
const vaultRoot = path.resolve(vaultDir);
const mem = new Map();
const memFolders = new Set();
function walk(dir, rel = '') {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'node_modules') continue;
    const r = rel ? rel + '/' + e.name : e.name;
    if (e.isDirectory()) out.push({ path: r, dir: true }, ...walk(path.join(dir, e.name), r));
    else out.push({ path: r, dir: false });
  }
  return out;
}
const disk = walk(vaultRoot);

class TAbstractFile {
  constructor(p) {
    this.path = p;
    this.name = p.split('/').pop();
  }
}
class TFile extends TAbstractFile {
  constructor(p) {
    super(p);
    const i = this.name.lastIndexOf('.');
    this.basename = i > 0 ? this.name.slice(0, i) : this.name;
    this.extension = i > 0 ? this.name.slice(i + 1) : '';
  }
}
class TFolder extends TAbstractFile {}

const normalizePath = (p) =>
  String(p).replace(/\\/g, '/').replace(/\/+/g, '/').replace(/^\/|\/$/g, '') || '/';
const allFiles = () => [...disk.filter((e) => !e.dir).map((e) => e.path), ...mem.keys()];
const isFolder = (p) => p === '/' || memFolders.has(p) || disk.some((e) => e.dir && e.path === p);
const exists = (p) => isFolder(p) || allFiles().includes(p);

const vault = {
  getName: () => path.basename(vaultRoot),
  getRoot: () => new TFolder('/'),
  getFiles: () => allFiles().map((p) => new TFile(p)),
  getMarkdownFiles: () => allFiles().filter((p) => p.endsWith('.md')).map((p) => new TFile(p)),
  getAbstractFileByPath: (p) => (isFolder(p) ? new TFolder(p) : allFiles().includes(p) ? new TFile(p) : null),
  getFileByPath: (p) => (allFiles().includes(p) ? new TFile(p) : null),
  getFolderByPath: (p) => (isFolder(p) ? new TFolder(p) : null),
  async read(f) {
    return mem.has(f.path) ? mem.get(f.path) : fs.readFileSync(path.join(vaultRoot, f.path), 'utf8');
  },
  async cachedRead(f) {
    return vault.read(f);
  },
  async create(p, data) {
    if (exists(p)) throw new Error('File already exists.');
    mem.set(p, data);
    log.created.push({ path: p, content: data });
    return new TFile(p);
  },
  async createFolder(p) {
    if (exists(p)) throw new Error('Folder already exists.');
    memFolders.add(p);
    log.folders.push(p);
    return new TFolder(p);
  },
  async modify(f, data) {
    mem.set(f.path, data);
    log.modified.push({ path: f.path, content: data });
  },
  async process(f, fn) {
    const data = fn(await vault.read(f));
    await vault.modify(f, data);
    return data;
  },
  on: () => ({}),
  adapter: { exists: async (p) => exists(p) },
};

// ---- editor y workspace ----
const active = activeArg ? new TFile(activeArg) : null;
const editor = {
  getValue: () => '',
  getSelection: () => '',
  getCursor: () => ({ line: 0, ch: 0 }),
  replaceSelection: (s) => log.inserted.push(s),
  replaceRange: (s) => log.inserted.push(s),
};
class Component {
  load() {}
  unload() {}
  register() {}
  registerEvent() {}
  registerDomEvent() {}
  registerInterval(id) {
    return id;
  }
  addChild(c) {
    return c;
  }
}
class MarkdownView extends Component {
  constructor() {
    super();
    this.file = active;
    this.editor = editor;
  }
}
const workspace = {
  getActiveFile: () => active,
  getActiveViewOfType: (cls) => (active && cls === MarkdownView ? new MarkdownView() : null),
  activeEditor: active ? { file: active, editor } : null,
  getLeaf: () => ({ openFile: async (f) => log.opened.push(f.path) }),
  openLinkText: async (t) => log.opened.push(t),
  on: () => ({}),
  onLayoutReady: (fn) => fn(),
};
const app = { vault, workspace, metadataCache: { getFileCache: () => null, on: () => ({}) }, fileManager: {} };

// ---- clases de la API ----
class Notice {
  constructor(msg) {
    log.notices.push(String(msg));
  }
  setMessage(msg) {
    log.notices.push(String(msg));
    return this;
  }
  hide() {}
}
const commands = [];
const ribbon = [];
const tabs = [];
class Plugin extends Component {
  constructor(appArg, manifest) {
    super();
    this.app = appArg;
    this.manifest = manifest;
  }
  addCommand(c) {
    commands.push(c);
    return c;
  }
  addRibbonIcon(icon, title, cb) {
    ribbon.push({ icon, title, cb });
    return anything;
  }
  addSettingTab(t) {
    tabs.push(t);
  }
  addStatusBarItem() {
    return anything;
  }
  async loadData() {
    if (dataArg !== undefined) return JSON.parse(dataArg);
    const f = path.join(pluginDir, 'data.json');
    return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
  }
  async saveData(d) {
    log.saved.push(JSON.parse(JSON.stringify(d)));
  }
}
class PluginSettingTab {
  constructor(appArg, plugin) {
    this.app = appArg;
    this.plugin = plugin;
    this.containerEl = anything;
  }
  display() {}
  hide() {}
}
const rendered = [];
class ValueComponent {
  constructor(kind) {
    this.kind = kind;
    this.value = kind === 'toggle' ? false : '';
    this.inputEl = anything;
    this.selectEl = anything;
    this.toggleEl = anything;
    this.buttonEl = anything;
    this.onChangeFn = null;
  }
  setValue(v) {
    this.value = v;
    return this;
  }
  getValue() {
    return this.value;
  }
  onChange(fn) {
    this.onChangeFn = fn;
    return this;
  }
  onClick(fn) {
    this.onChangeFn = fn;
    return this;
  }
  addOption() {
    return this;
  }
  addOptions() {
    return this;
  }
}
for (const m of ['setPlaceholder', 'setDisabled', 'setButtonText', 'setTooltip', 'setCta', 'setIcon', 'setLimits', 'setDefaultFormat', 'setSampleEl', 'setDynamicTooltip'])
  ValueComponent.prototype[m] = function () {
    return this;
  };
class Setting {
  constructor() {
    this.entry = { name: '', desc: '', controls: [] };
    rendered.push(this.entry);
    this.settingEl = anything;
    this.controlEl = anything;
  }
  setName(n) {
    this.entry.name = String(n);
    return this;
  }
  setDesc(d) {
    this.entry.desc = String(d);
    return this;
  }
  setHeading() {
    this.entry.heading = true;
    return this;
  }
  setClass() {
    return this;
  }
  setTooltip() {
    return this;
  }
}
for (const [m, kind] of [['addText', 'text'], ['addTextArea', 'text'], ['addSearch', 'text'], ['addMomentFormat', 'text'], ['addToggle', 'toggle'], ['addDropdown', 'dropdown'], ['addSlider', 'slider'], ['addButton', 'button'], ['addExtraButton', 'button']])
  Setting.prototype[m] = function (cb) {
    const c = new ValueComponent(kind);
    this.entry.controls.push(c);
    cb(c);
    return this;
  };

const obsidian = new Proxy(
  { Plugin, PluginSettingTab, Setting, Notice, TFile, TFolder, TAbstractFile, MarkdownView, Component, normalizePath, moment, Platform: { isDesktop: true, isMobile: false } },
  { get: (t, k) => (k in t ? t[k] : anything) },
);

// ---- cargar main.js con el módulo falso ----
const mainFile = path.resolve(pluginDir, 'main.js');
const manifestFile = path.resolve(pluginDir, 'manifest.json');
if (!fs.existsSync(mainFile)) fail('no existe ' + mainFile + ' (falta pnpm build)');
const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : {};
const origLoad = Module._load;
Module._load = function (req, ...more) {
  if (req === 'obsidian') return obsidian;
  if (req === 'electron') return anything;
  return origLoad.call(this, req, ...more);
};
try {
  Object.defineProperty(globalThis, 'navigator', {
    value: { clipboard: { writeText: async (t) => { log.clipboard = t; } } },
    configurable: true,
  });
} catch {}

async function main() {
  const m = new Module(mainFile);
  m.filename = mainFile;
  m.paths = Module._nodeModulePaths(path.dirname(mainFile));
  m._compile(fs.readFileSync(mainFile, 'utf8'), mainFile);
  const PluginClass = m.exports.default ?? m.exports;
  if (typeof PluginClass !== 'function') fail('main.js no exporta una clase (falta export default)');
  const plugin = new PluginClass(app, manifest);
  await plugin.onload();

  const renderSettings = () => {
    rendered.length = 0;
    if (tabs[0]) tabs[0].display();
    return rendered;
  };
  const kindOf = (c) =>
    ['callback', 'checkCallback', 'editorCallback', 'editorCheckCallback'].filter((k) => typeof c[k] === 'function');

  if (action === 'info') {
    const settings = renderSettings().map((s) => ({ name: s.name, controls: s.controls.map((c) => c.kind) }));
    await plugin.onunload?.();
    return {
      id: manifest.id,
      commands: commands.map((c) => ({ id: c.id, name: c.name, kind: kindOf(c), hotkeys: c.hotkeys ?? [] })),
      ribbon: ribbon.map(({ icon, title }) => ({ icon, title })),
      settingTabs: tabs.length,
      settings,
      settingsData: plugin.settings ?? null,
      notices: log.notices,
    };
  }
  if (action === 'run') {
    const c = commands.find((x) => x.id === rest[0]);
    if (!c) fail('no hay un comando con id ' + rest[0]);
    let available = true;
    if (c.checkCallback) {
      available = c.checkCallback(true) === true;
      if (available) c.checkCallback(false);
    } else if (c.editorCheckCallback) {
      available = !!active && c.editorCheckCallback(true, editor, new MarkdownView()) === true;
      if (available) c.editorCheckCallback(false, editor, new MarkdownView());
    } else if (c.editorCallback) {
      available = !!active;
      if (available) await c.editorCallback(editor, new MarkdownView());
    } else {
      await c.callback();
    }
    await new Promise((r) => setTimeout(r, 50));
    return { command: c.id, kind: kindOf(c), available, ...log };
  }
  if (action === 'set') {
    const [name, value] = rest;
    const s = renderSettings().find((x) => x.name === name);
    if (!s) fail('no hay un ajuste llamado ' + name);
    const c = s.controls.find((x) => x.onChangeFn);
    if (!c) fail('el ajuste ' + name + ' no tiene onChange');
    await c.onChangeFn(c.kind === 'toggle' ? value === 'true' : value);
    return { setting: name, saved: log.saved, settingsData: plugin.settings ?? null };
  }
  fail('acción desconocida: ' + action);
}

main().then(
  (out) => print(out),
  (e) => fail(String(e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : e)),
);
