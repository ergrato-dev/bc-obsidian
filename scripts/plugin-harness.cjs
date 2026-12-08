#!/usr/bin/env node
// plugin-harness.cjs — carga un plugin de Obsidian ya compilado (main.js) en Node,
// con un módulo "obsidian" falso, para comprobarlo sin abrir la app.
//
// Uso:
//   node scripts/plugin-harness.cjs PLUGIN VAULT info
//   node scripts/plugin-harness.cjs PLUGIN VAULT run ID [--file RUTA] [--repeat N]
//   node scripts/plugin-harness.cjs PLUGIN VAULT set "Nombre del ajuste" VALOR
//   node scripts/plugin-harness.cjs PLUGIN VAULT view TIPO [--file RUTA] [--switch RUTA] [--frontmatter JSON]
// Opciones: --file RUTA (nota activa), --data JSON (lo que devuelve loadData; por defecto PLUGIN/data.json)
//           --repeat N  (run: ejecuta el comando N veces)
//           --switch RUTA       (view: después de abrirla, activa otra nota y lanza file-open y active-leaf-change)
//           --frontmatter JSON  (view: después, mezcla JSON en el frontmatter de la nota activa y lanza changed)
//           --src DIR   (carpeta con node_modules/obsidian, para moment;
//                        por defecto PLUGIN, donde se desarrolla el plugin)
//
// PLUGIN es la carpeta del plugin (.obsidian/plugins/ID, con main.js ya
// compilado y manifest.json). Nada se escribe en disco: las notas creadas y saveData se
// quedan en memoria y salen en el JSON que imprime. app.metadataCache sale de
// `vaultcheck cache VAULT` (solo en el laboratorio) la primera vez que el plugin lo usa.
// Solo imita la parte de la API que usan las semanas 16-18; lo demás devuelve
// objetos vacíos que aceptan cualquier llamada.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const { execFileSync } = require('node:child_process');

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
const repeatArg = Number(opt('--repeat') ?? 1);
const switchArg = opt('--switch');
const fmArg = opt('--frontmatter');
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
// Registros que solo aparecen en la salida si el plugin los usa (semana 17 en adelante).
const rec = (key, value) => (log[key] ??= []).push(value);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- eventos: on() devuelve una referencia; registerEvent la marca para soltarla al descargar ----
const handlers = [];
const events = (source) => ({
  on(name, cb, ctx) {
    const ref = { source, name, cb: ctx ? cb.bind(ctx) : cb, registered: false };
    handlers.push(ref);
    return ref;
  },
  offref(ref) {
    const i = handlers.indexOf(ref);
    if (i !== -1) handlers.splice(i, 1);
  },
  trigger(name, ...a) {
    void fire(source, name, ...a);
  },
});
async function fire(source, name, ...a) {
  for (const h of handlers.filter((x) => x.source === source && x.name === name)) await h.cb(...a);
  await sleep(50);
}

// ---- DOM mínimo con los ayudantes de Obsidian (createEl, empty, setText...) ----
class El {
  constructor(tag, o) {
    this.tag = tag;
    this.kids = [];
    this.text = '';
    this.classes = new Set();
    this.attrs = {};
    this.listeners = {};
    this.set(o);
    // Lo que no imita (style, dataset...) acepta cualquier uso. 'then' queda indefinido: await el no se cuelga.
    return new Proxy(this, { get: (t, k) => (k in t ? t[k] : k === 'then' ? undefined : anything) });
  }
  set(o) {
    if (typeof o === 'string') o = { cls: o };
    if (!o || typeof o !== 'object') return;
    if (o.text != null) this.text = String(o.text);
    for (const c of [].concat(o.cls ?? [])) for (const x of String(c).split(/\s+/)) if (x) this.classes.add(x);
    Object.assign(this.attrs, o.attr ?? {});
    for (const k of ['href', 'title', 'type', 'value', 'placeholder']) if (o[k] != null) this.attrs[k] = o[k];
  }
  createEl(tag, o, cb) {
    const e = new El(tag, o);
    this.kids.push(e);
    if (typeof cb === 'function') cb(e);
    return e;
  }
  createDiv(o, cb) {
    return this.createEl('div', o, cb);
  }
  createSpan(o, cb) {
    return this.createEl('span', o, cb);
  }
  appendChild(e) {
    this.kids.push(e);
    return e;
  }
  append(...items) {
    for (const i of items) typeof i === 'string' ? this.appendText(i) : this.kids.push(i);
  }
  appendText(t) {
    this.kids.push(new El('#text', { text: t }));
  }
  empty() {
    this.kids = [];
    this.text = '';
  }
  setText(t) {
    this.kids = [];
    this.text = String(t ?? '');
  }
  get children() {
    return this.kids;
  }
  get textContent() {
    return this.text + this.kids.map((k) => k.textContent).join('');
  }
  set textContent(t) {
    this.setText(t);
  }
  get innerText() {
    return this.textContent;
  }
  set innerText(t) {
    this.setText(t);
  }
  get innerHTML() {
    return this.textContent;
  }
  set innerHTML(h) {
    // Se registra: innerHTML con texto de las notas abre la puerta a inyectar HTML.
    rec('innerHTML', String(h));
    this.kids = [];
    this.text = String(h).replace(/<[^>]*>/g, '');
  }
  addClass(...c) {
    for (const x of c) this.classes.add(x);
  }
  removeClass(...c) {
    for (const x of c) this.classes.delete(x);
  }
  toggleClass(c, on) {
    on ? this.classes.add(c) : this.classes.delete(c);
  }
  hasClass(c) {
    return this.classes.has(c);
  }
  setAttr(k, v) {
    this.attrs[k] = v;
  }
  setAttribute(k, v) {
    this.attrs[k] = v;
  }
  getAttr(k) {
    return this.attrs[k] ?? null;
  }
  addEventListener(type, fn) {
    (this.listeners[type] ??= []).push(fn);
  }
  onClickEvent(fn) {
    this.addEventListener('click', fn);
  }
}
for (const k of ['createEl', 'createDiv', 'createSpan']) globalThis[k] = (...a) => new El('div')[k](...a);
// Texto visible de un elemento, en orden: [{tag, text}]. Un nodo de texto suelto toma la etiqueta de su padre.
function lines(el, parentTag = 'div', out = []) {
  const tag = el.tag === '#text' ? parentTag : el.tag;
  if (el.text.trim()) out.push({ tag, text: el.text.trim() });
  for (const k of el.kids) lines(k, tag, out);
  return out;
}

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
// parent: la carpeta que contiene el archivo; la raíz del vault es '/'.
Object.defineProperty(TAbstractFile.prototype, 'parent', {
  get() {
    const i = this.path.lastIndexOf('/');
    return this.path === '/' ? null : new TFolder(i === -1 ? '/' : this.path.slice(0, i));
  },
});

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
  async append(f, data) {
    await vault.modify(f, (await vault.read(f)) + data);
  },
  // vault.rename no actualiza los enlaces que apuntan al archivo; fileManager.renameFile sí.
  async rename(f, to) {
    rec('renamed', { from: f.path, to, api: 'vault.rename' });
  },
  async delete(f) {
    rec('trashed', { path: f.path, api: 'vault.delete' });
  },
  ...events('vault'),
  adapter: { exists: async (p) => exists(p) },
};

// ---- metadataCache: lo que da `vaultcheck cache`, leído al primer uso ----
let cacheData;
function cacheJson() {
  if (!cacheData) {
    try {
      cacheData = JSON.parse(execFileSync('vaultcheck', ['cache', vaultRoot], { encoding: 'utf8', maxBuffer: 1 << 26 }));
    } catch (e) {
      fail('vaultcheck cache falló (el harness usa el MetadataCache solo en el laboratorio): ' + String(e.message).split('\n')[0]);
    }
  }
  return cacheData;
}
const metadataCache = {
  getFileCache: (f) => (f ? (cacheJson().files[f.path] ?? null) : null),
  getCache: (p) => cacheJson().files[p] ?? null,
  get resolvedLinks() {
    return cacheJson().resolvedLinks;
  },
  get unresolvedLinks() {
    return cacheJson().unresolvedLinks;
  },
  getFirstLinkpathDest(linkpath, _source) {
    const t = String(linkpath).split('#')[0].normalize('NFC').toLowerCase();
    const files = allFiles();
    const byPath = files.find((p) => [p, p.replace(/\.md$/, '')].some((x) => x.normalize('NFC').toLowerCase() === t));
    const byName = files.find((p) => [p.split('/').pop(), p.split('/').pop().replace(/\.md$/, '')].some((x) => x.normalize('NFC').toLowerCase() === t));
    const hit = byPath ?? byName;
    return hit ? new TFile(hit) : null;
  },
  fileToLinktext(f) {
    return f.extension === 'md' ? f.basename : f.name;
  },
  ...events('metadataCache'),
};
function getAllTags(c) {
  if (!c) return null;
  const out = [];
  const ft = c.frontmatter?.tags ?? c.frontmatter?.tag;
  if (ft) for (const t of Array.isArray(ft) ? ft : String(ft).split(/[,\s]+/)) if (String(t).trim()) out.push('#' + String(t).replace(/^#/, ''));
  for (const t of c.tags ?? []) out.push(t.tag);
  return out;
}
const fileManager = {
  // Como Obsidian: fn cambia el objeto del frontmatter y la nota se reescribe con él.
  async processFrontMatter(f, fn) {
    const entry = (cacheJson().files[f.path] ??= {});
    const fm = structuredClone(entry.frontmatter ?? {});
    await fn(fm);
    entry.frontmatter = fm;
    rec('frontmatter', { path: f.path, frontmatter: fm });
  },
  async renameFile(f, to) {
    rec('renamed', { from: f.path, to, api: 'fileManager.renameFile' });
  },
  async trashFile(f) {
    rec('trashed', { path: f.path, api: 'fileManager.trashFile' });
  },
  generateMarkdownLink: (f) => '[[' + (f.extension === 'md' ? f.basename : f.name) + ']]',
};

// ---- editor y workspace ----
let active = activeArg ? new TFile(activeArg) : null;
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
  registerEvent(ref) {
    if (ref && typeof ref === 'object') ref.registered = true;
  }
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
// ---- vistas: registerView guarda la fábrica; setViewState la usa ----
const viewTypes = new Map();
const leaves = [];
class View extends Component {
  constructor(leaf) {
    super();
    this.leaf = leaf;
    this.app = app;
    this.icon = 'document';
    this.containerEl = new El('div', 'workspace-leaf-content');
    this.containerEl.createDiv('view-header');
    this.contentEl = this.containerEl.createDiv('view-content');
  }
  getIcon() {
    return this.icon;
  }
  getDisplayText() {
    return '';
  }
  getViewType() {
    return '';
  }
  getState() {
    return {};
  }
  async setState() {}
  async onOpen() {}
  async onClose() {}
}
class ItemView extends View {
  addAction() {
    return anything;
  }
}
class WorkspaceLeaf {
  constructor(side) {
    this.side = side;
    this.view = null;
    this.viewType = null;
    this.revealed = false;
  }
  async setViewState(st) {
    if (this.view) await this.view.onClose();
    const factory = viewTypes.get(st.type);
    this.viewType = st.type;
    this.view = factory ? factory(this) : null;
    if (!leaves.includes(this)) leaves.push(this);
    if (this.view) await this.view.onOpen();
  }
  getViewState() {
    return { type: this.viewType ?? 'empty' };
  }
  async openFile(f) {
    log.opened.push(f.path);
  }
  detach() {
    const i = leaves.indexOf(this);
    if (i !== -1) leaves.splice(i, 1);
    if (this.view) void this.view.onClose();
  }
}
const workspace = {
  getActiveFile: () => active,
  getActiveViewOfType: (cls) => (active && cls === MarkdownView ? new MarkdownView() : null),
  get activeEditor() {
    return active ? { file: active, editor } : null;
  },
  getLeaf: () => new WorkspaceLeaf('main'),
  getRightLeaf: () => new WorkspaceLeaf('right'),
  getLeftLeaf: () => new WorkspaceLeaf('left'),
  getLeavesOfType: (type) => leaves.filter((l) => l.viewType === type),
  async revealLeaf(leaf) {
    leaf.revealed = true;
  },
  detachLeavesOfType: (type) => workspace.getLeavesOfType(type).forEach((l) => l.detach()),
  async ensureSideLeaf(type, side, opts = {}) {
    let leaf = workspace.getLeavesOfType(type)[0];
    if (!leaf) {
      leaf = new WorkspaceLeaf(side);
      await leaf.setViewState({ type, active: opts.active, state: opts.state });
    }
    if (opts.reveal !== false) await workspace.revealLeaf(leaf);
    return leaf;
  },
  iterateAllLeaves: (cb) => leaves.forEach(cb),
  openLinkText: async (t) => log.opened.push(t),
  onLayoutReady: (fn) => fn(),
  ...events('workspace'),
};
const app = { vault, workspace, metadataCache, fileManager };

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
  registerView(type, factory) {
    viewTypes.set(type, factory);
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
  {
    Plugin, PluginSettingTab, Setting, Notice, TFile, TFolder, TAbstractFile, MarkdownView, Component, normalizePath, moment,
    Platform: { isDesktop: true, isMobile: false },
    View, ItemView, WorkspaceLeaf, getAllTags,
    parseFrontMatterTags: (fm) => getAllTags({ frontmatter: fm }),
    // Sin espera: el harness quiere ver el efecto en el acto.
    debounce: (fn) => Object.assign((...a) => fn(...a), { cancel() {}, run() {} }),
    setIcon: () => {},
  },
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
    const extra = {};
    if (viewTypes.size) extra.views = [...viewTypes.keys()];
    if (handlers.length) extra.events = handlers.map(({ source, name, registered }) => ({ source, name, registered }));
    return {
      ...extra,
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
    for (let i = 0; i < repeatArg; i++) {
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
      await sleep(50);
    }
    const extra = leaves.length ? { leaves: leaves.map((l) => ({ type: l.viewType, side: l.side, revealed: l.revealed })) } : {};
    return { command: c.id, kind: kindOf(c), available, ...log, ...extra };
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
  if (action === 'view') {
    const type = rest[0];
    if (!viewTypes.has(type)) fail('no hay una vista registrada con el tipo ' + type);
    const leaf = workspace.getRightLeaf(false);
    await leaf.setViewState({ type, active: true });
    await sleep(50);
    const v = leaf.view;
    const out = { type: v.getViewType(), display: v.getDisplayText(), icon: v.getIcon(), lines: lines(v.contentEl) };
    if (switchArg) {
      active = new TFile(switchArg);
      await fire('workspace', 'file-open', active);
      await fire('workspace', 'active-leaf-change', { view: new MarkdownView(), getViewState: () => ({ type: 'markdown' }) });
      out.afterSwitch = lines(v.contentEl);
    }
    if (fmArg) {
      if (!active) fail('--frontmatter necesita una nota activa (--file)');
      const entry = (cacheJson().files[active.path] ??= {});
      entry.frontmatter = { ...entry.frontmatter, ...JSON.parse(fmArg) };
      await fire('metadataCache', 'changed', active, '', entry);
      out.afterChange = lines(v.contentEl);
    }
    await v.onClose();
    return { ...out, notices: log.notices, ...(log.innerHTML ? { innerHTML: log.innerHTML } : {}) };
  }
  fail('acción desconocida: ' + action);
}

main().then(
  (out) => print(out),
  (e) => fail(String(e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : e)),
);
