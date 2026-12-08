"""vaultcheck: lee un vault de Obsidian desde la terminal.

Para que: el autograding (checks.json) pregunta por enlaces, properties y tags
sin reimplementar el parser en cada check. Resuelve los enlaces como Obsidian:
por nombre de archivo en cualquier carpeta, o por ruta si el enlace la trae.

Uso: python vaultcheck.py <subcomando> VAULT [args]  (lista: --help)
     python vaultcheck.py yaml ARCHIVO...  (un .base como JSON, para jq)
     python vaultcheck.py blocks VAULT --lang dataview  (consultas, para jq -s)
     python vaultcheck.py tasks VAULT --filter "#task"  (tareas, para jq -s)
     python vaultcheck.py css ARCHIVO...  (un snippet o tema como JSON, para jq)
Salida: 0 si la condicion se cumple, 1 si no, 2 por uso incorrecto.
"""

import argparse
import json
import re
import sys
import tomllib
import unicodedata
from datetime import date
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote

import yaml

FENCE = re.compile(r"^(```|~~~).*?^\1", re.M | re.S)
INLINE_CODE = re.compile(r"`[^`\n]*`")
COMMENT = re.compile(r"%%.*?%%", re.S)
# Comandos de Templater (<% tp.file.title %>): en una plantilla aun no son texto.
# Sin esto, [[<% tp.date.now() %>]] de templates/ cuenta como enlace roto.
TEMPLATER = re.compile(r"<%.*?%>", re.S)
FRONTMATTER = re.compile(r"\A---\n(.*?)\n---\s*(\n|\Z)", re.S)
WIKILINK = re.compile(r"(!?)\[\[([^\]|]+?)(?:\|[^\]]*)?\]\]")
MDLINK = re.compile(r"(!?)\[[^\]]*\]\(([^)\s]+)\)")
# Un tag necesita al menos un caracter que no sea digito: #2026 no es tag.
TAG = re.compile(r"(?<![\w/#&])#([\w/-]*[^\W\d][\w/-]*)")
HEADING = re.compile(r"^#{1,6}\s+(.+?)\s*#*\s*$", re.M)
HEADING_LEVEL = re.compile(r"^(#{1,6})\s+(.+?)\s*#*\s*$", re.M)
BLOCK_ID = re.compile(r"\s\^([A-Za-z0-9-]+)\s*$", re.M)
CODE_BLOCK = re.compile(r"^(```|~~~)[ \t]*([^\s`]*)[^\n]*\n(.*?)^\1", re.M | re.S)
# Campos inline de Dataview: "clave:: valor" al principio de una linea (o de un
# elemento de lista) y "[clave:: valor]" o "(clave:: valor)" dentro del texto.
FIELD_LINE = re.compile(r"^[ \t]*(?:[-*+][ \t]+(?:\[.\][ \t]+)?)?(?:\*\*|__)?([^\s:*_\[\]()][^:*\[\]()\n]*?)(?:\*\*|__)?::", re.M)
FIELD_BRACKET = re.compile(r"[\[(]([^\s:\[\]()][^:\[\]()\n]*?)::")
TASK = re.compile(r"^[ \t>]*(?:[-*+]|\d+[.)])[ \t]+\[(.)\][ \t]+(.*)$")
# Campos del formato emoji de Tasks. Como el plugin, solo cuentan al final de
# la linea: "📅 2026-12-10 para Jupiter" deja la tarea sin fecha.
TASK_FIELDS = [
    ("priority", re.compile(r"\s*(🔺|⏫|🔼|🔽|⏬)\ufe0f?$")),
    ("start", re.compile(r"\s*🛫\ufe0f? *(\d{4}-\d{2}-\d{2})$")),
    ("created", re.compile(r"\s*➕\ufe0f? *(\d{4}-\d{2}-\d{2})$")),
    ("scheduled", re.compile(r"\s*(?:⏳|⌛)\ufe0f? *(\d{4}-\d{2}-\d{2})$")),
    ("due", re.compile(r"\s*(?:📅|📆|🗓)\ufe0f? *(\d{4}-\d{2}-\d{2})$")),
    ("done", re.compile(r"\s*✅\ufe0f? *(\d{4}-\d{2}-\d{2})$")),
    ("cancelled", re.compile(r"\s*❌\ufe0f? *(\d{4}-\d{2}-\d{2})$")),
    ("recurrence", re.compile(r"\s*🔁\ufe0f? *([a-zA-Z0-9, !]+)$")),
    ("tag", re.compile(r"\s*(#[^\s#]+)$")),
    ("block", re.compile(r"\s*\^([A-Za-z0-9-]+)$")),
]
PRIORITY = {"🔺": "highest", "⏫": "high", "🔼": "medium", "🔽": "low", "⏬": "lowest"}


def norm(s: str) -> str:
    return unicodedata.normalize("NFC", s).casefold()


class Vault:
    def __init__(self, root: str):
        self.root = Path(root).resolve()
        if not self.root.is_dir():
            sys.exit(f"no existe el vault: {root}")
        # Obsidian ignora las carpetas que empiezan por punto (.obsidian, .git, .trash).
        self.files = sorted(
            p for p in self.root.rglob("*")
            if p.is_file() and not any(part.startswith(".") for part in p.relative_to(self.root).parts)
        )
        self.notes = [p for p in self.files if p.suffix == ".md"]
        self._raw = {}

    def rel(self, p: Path) -> str:
        return p.relative_to(self.root).as_posix()

    def raw(self, p: Path) -> str:
        if p not in self._raw:
            self._raw[p] = p.read_text(encoding="utf-8")
        return self._raw[p]

    def frontmatter(self, p: Path):
        """Devuelve (dict | None, error | None)."""
        m = FRONTMATTER.match(self.raw(p))
        if not m:
            return None, None
        try:
            data = yaml.safe_load(m.group(1))
        except yaml.YAMLError as e:
            # +2: la linea 1 del archivo es "---" y PyYAML cuenta desde 0.
            mark = getattr(e, "problem_mark", None)
            where = f"linea {mark.line + 2}: " if mark else ""
            return None, where + str(e).splitlines()[0]
        if data is None:
            return {}, None
        if not isinstance(data, dict):
            return None, "el frontmatter no es un mapa clave: valor"
        return data, None

    def body(self, p: Path) -> str:
        """Texto sin frontmatter, comandos de Templater, bloques de codigo, codigo en linea ni comentarios %%."""
        text = FRONTMATTER.sub("", self.raw(p), count=1)
        for rx in (TEMPLATER, FENCE, COMMENT, INLINE_CODE):
            text = rx.sub("", text)
        return text

    def links(self, p: Path):
        """Lista de (target, fragmento) de wikilinks y enlaces markdown internos.

        Incluye los wikilinks escritos como valor de una property
        (related: "[[Luna]]"): Obsidian tambien los cuenta como enlaces.
        """
        body = self.body(p)
        fm, _ = self.frontmatter(p)
        out = [split_fragment(m.group(2)) for v in walk(fm or {}) for m in WIKILINK.finditer(v)]
        out += [split_fragment(m.group(2)) for m in WIKILINK.finditer(body)]
        for m in MDLINK.finditer(body):
            target = unquote(m.group(2))
            if re.match(r"^[a-z][a-z0-9+.-]*:", target):
                continue  # http:, obsidian:, mailto: ... no son archivos del vault
            out.append(split_fragment(target))
        return out

    def resolve(self, source: Path, target: str):
        """Archivo al que apunta target, o None. Un enlace vacio ([[#h]]) es la propia nota."""
        if target == "":
            return source
        t = norm(target.lstrip("/"))
        candidates = [t] if Path(t).suffix else [t + ".md", t]
        by_path = {norm(self.rel(f)): f for f in self.files}
        relative = norm((source.parent / target).resolve().relative_to(self.root).as_posix()) \
            if (source.parent / target).resolve().is_relative_to(self.root) else None
        for c in candidates:
            if c in by_path:
                return by_path[c]
            if relative and relative in (c, c.removesuffix(".md")):
                for cand in (relative, relative + ".md"):
                    if cand in by_path:
                        return by_path[cand]
        # Sin ruta: Obsidian busca por nombre en todo el vault.
        for c in candidates:
            for f in self.files:
                if norm(self.rel(f)).endswith("/" + c) or norm(f.name) == c:
                    return f
        return None

    def fragment_ok(self, f: Path, fragment: str) -> bool:
        if not fragment or f.suffix != ".md":
            return True
        body = self.body(f)
        if fragment.startswith("^"):
            return fragment[1:] in BLOCK_ID.findall(body)
        # [[nota#A#B]] apunta a B dentro de A: basta con que exista el ultimo.
        last = norm(fragment.split("#")[-1].strip())
        return any(norm(h) == last for h in HEADING.findall(body))

    def find_note(self, name: str) -> Path:
        f = self.resolve(self.root / "_", name)
        if f is None:
            sys.exit(f"no existe la nota: {name}")
        return f

    def tags(self, p: Path) -> set:
        fm, _ = self.frontmatter(p)
        found = set()
        if fm and fm.get("tags"):
            raw = fm["tags"]
            items = raw if isinstance(raw, list) else re.split(r"[,\s]+", str(raw))
            found |= {str(t).lstrip("#") for t in items if str(t).strip()}
        found |= set(TAG.findall(HEADING.sub("", self.body(p))))
        return {t.lower() for t in found}


def walk(value):
    """Todos los textos de un valor YAML (mapas y listas anidados)."""
    if isinstance(value, dict):
        for v in value.values():
            yield from walk(v)
    elif isinstance(value, list):
        for v in value:
            yield from walk(v)
    elif isinstance(value, str):
        yield value


def split_fragment(target: str):
    target = target.strip()
    if "#" in target:
        path, frag = target.split("#", 1)
        return path.strip(), frag.strip()
    return target, ""


# ---------------------------------------------------------------- subcomandos

def cmd_notes(v: Vault, a):
    notes = [n for n in v.notes if not a.folder or v.rel(n).startswith(a.folder.rstrip("/") + "/")]
    print(len(notes))
    return 0


def cmd_broken_links(v: Vault, a):
    broken = []
    for n in v.notes:
        for target, frag in v.links(n):
            f = v.resolve(n, target)
            if f is None:
                broken.append(f"{v.rel(n)} -> {target}")
            elif a.strict and not v.fragment_ok(f, frag):
                broken.append(f"{v.rel(n)} -> {target}#{frag}")
    print("\n".join(broken) if broken else "sin enlaces rotos")
    return 1 if broken else 0


def cmd_links(v: Vault, a):
    n = v.find_note(a.note)
    for target, frag in v.links(n):
        f = v.resolve(n, target)
        dest = v.rel(f) if f else "(sin resolver)"
        print(f"{dest}#{frag}" if frag else dest)
    return 0


def cmd_backlinks(v: Vault, a):
    target = v.find_note(a.note)
    sources = sorted({v.rel(n) for n in v.notes if n != target
                      and any(v.resolve(n, t) == target for t, _ in v.links(n))})
    print("\n".join(sources))
    return 0 if len(sources) >= a.min else 1


def cmd_orphans(v: Vault, a):
    linked = {v.resolve(n, t) for n in v.notes for t, _ in v.links(n)}
    orphans = [v.rel(n) for n in v.notes if n not in linked and not v.links(n)]
    print("\n".join(orphans) if orphans else "sin notas huerfanas")
    return 1 if orphans else 0


def cmd_prop(v: Vault, a):
    fm, err = v.frontmatter(v.find_note(a.note))
    if err:
        print(f"frontmatter invalido: {err}")
        return 1
    if not fm or a.key not in fm:
        print(f"falta la property {a.key}")
        return 1
    print(json.dumps(fm[a.key], ensure_ascii=False, default=str))
    return 0


def cmd_require_props(v: Vault, a):
    keys = [k for k in a.keys.split(",") if k]
    missing = []
    for n in v.notes:
        if a.folder and not v.rel(n).startswith(a.folder.rstrip("/") + "/"):
            continue
        fm, _ = v.frontmatter(n)
        lacks = [k for k in keys if not fm or fm.get(k) in (None, "", [])]
        if lacks:
            missing.append(f"{v.rel(n)}: falta {', '.join(lacks)}")
    print("\n".join(missing) if missing else "todas las notas tienen " + ", ".join(keys))
    return 1 if missing else 0


def cmd_frontmatter(v: Vault, a):
    bad = []
    for n in v.notes:
        _, err = v.frontmatter(n)
        if err:
            bad.append(f"{v.rel(n)}: {err}")
    print("\n".join(bad) if bad else "frontmatter valido en todas las notas")
    return 1 if bad else 0


def cmd_tags(v: Vault, a):
    notes = [v.find_note(a.note)] if a.note else v.notes
    print("\n".join(sorted(set().union(*(v.tags(n) for n in notes)))))
    return 0


def cmd_yaml(_, a):
    # Los .base son YAML y jq solo lee JSON: esto los traduce para que los
    # checks y los labs los consulten con jq igual que un .canvas.
    code = 0
    for f in a.files:
        try:
            with open(f, encoding="utf-8") as fh:
                data = yaml.safe_load(fh)
        except (OSError, yaml.YAMLError) as e:
            print(f"YAML invalido: {e}", file=sys.stderr)
            code = 1
            continue
        print(json.dumps(data, ensure_ascii=False, indent=2, default=str))
    return code


def cmd_toml(_, a):
    # pyproject.toml (semana 15) para jq: los checks leen versiones fijadas.
    code = 0
    for f in a.files:
        try:
            with open(f, "rb") as fh:
                data = tomllib.load(fh)
        except (OSError, tomllib.TOMLDecodeError) as e:
            print(f"TOML invalido: {e}", file=sys.stderr)
            code = 1
            continue
        print(json.dumps(data, ensure_ascii=False, indent=2, default=str))
    return code


def in_folder(v: Vault, n: Path, folder) -> bool:
    return not folder or v.rel(n).startswith(folder.rstrip("/") + "/")


def cmd_blocks(v: Vault, a):
    # Una linea JSON por bloque de codigo: los checks cuentan consultas
    # Dataview con jq -s sin reimplementar la busqueda de bloques.
    for n in v.notes:
        if not in_folder(v, n, a.folder):
            continue
        text = FRONTMATTER.sub("", v.raw(n), count=1)
        for m in CODE_BLOCK.finditer(text):
            if a.lang is None or m.group(2) == a.lang:
                print(json.dumps({"file": v.rel(n), "lang": m.group(2), "code": m.group(3)}, ensure_ascii=False))
    return 0


def blank(m) -> str:
    return "\n" * m.group(0).count("\n")


def parse_task(text: str) -> dict:
    """Separa los campos de Tasks del final de la descripcion, del ultimo al primero."""
    task, rest = {}, text.rstrip()
    while True:
        for key, rx in TASK_FIELDS:
            m = rx.search(rest)
            if m:
                if key == "priority":
                    task[key] = PRIORITY[m.group(1)]
                elif key not in ("tag", "block"):
                    task[key] = m.group(1).strip()
                rest = rest[:m.start()]
                break
        else:
            return task


def cmd_tasks(v: Vault, a):
    # Una linea JSON por casilla - [ ]: los checks cuentan tareas y fechas con
    # jq -s. Con --filter, solo las que contienen el filtro global de Tasks.
    for n in v.notes:
        if not in_folder(v, n, a.folder):
            continue
        text = v.raw(n)
        for rx in (FRONTMATTER, FENCE, COMMENT):
            text = rx.sub(blank, text)
        for i, line in enumerate(text.split("\n"), 1):
            m = TASK.match(line)
            if not m or (a.filter and a.filter not in m.group(2)):
                continue
            task = {"file": v.rel(n), "line": i, "status": m.group(1), "text": m.group(2)}
            task.update(parse_task(m.group(2)))
            bad = []
            for key in ("start", "created", "scheduled", "due", "done", "cancelled"):
                if key in task:
                    try:
                        date.fromisoformat(task[key])
                    except ValueError:
                        bad.append(key)
            if bad:
                task["invalid"] = bad
            print(json.dumps(task, ensure_ascii=False))
    return 0


def cmd_fields(v: Vault, a):
    # body() ya quita codigo y comentarios: un campo dentro de `...` no cuenta,
    # igual que en Dataview.
    found = False
    for n in v.notes:
        if not in_folder(v, n, a.folder):
            continue
        body = v.body(n)
        keys = [m.strip() for rx in (FIELD_LINE, FIELD_BRACKET) for m in rx.findall(body)]
        for k in dict.fromkeys(keys):
            print(f"{v.rel(n)}\t{k}")
            found = True
    return 0 if found else 1


# Un snippet o tema roto no da error en Obsidian: simplemente no se aplica. Este
# lector recorre el CSS como el navegador (llaves, comillas, parentesis) y dice
# que reglas ve, que variables declara y usa, y que falla.
CSS_COMMENT = re.compile(r"/\*.*?\*/", re.S)
CSS_VAR_USE = re.compile(r"var\(\s*(--[\w-]+)")
CSS_SELECTOR_NOISE = re.compile(r"\[[^\]]*\]|\"[^\"]*\"|'[^']*'")
CSS_CLASS = re.compile(r"\.(-?[A-Za-z_][\w-]*)")
CSS_SECOND_DECL = re.compile(r"\n\s*[-\w]+\s*:")


def parse_css(text: str) -> dict:
    errors, rules, imports = [], [], []
    stack, buf, quote, depth, line = [], "", None, 0, 1
    stripped = CSS_COMMENT.sub(lambda m: "\n" * m.group().count("\n"), text)
    cut = stripped.find("/*")
    if cut != -1:
        errors.append(f"linea {stripped.count(chr(10), 0, cut) + 1}: comentario /* sin cerrar")
        stripped = stripped[:cut]

    def decl(s: str):
        s = s.strip()
        if not s:
            return
        if not stack:
            if s.startswith("@import"):
                imports.append(s)
            return
        if ":" not in s:
            errors.append(f"linea {line}: declaracion sin ':' -> {" ".join(s.split())[:30]}")
            return
        name, value = s.split(":", 1)
        if CSS_SECOND_DECL.search(value):
            errors.append(f"linea {line}: falta ';' antes de otra declaracion -> {" ".join(s.split())[:30]}")
        stack[-1]["props"].append(name.strip())

    for ch in stripped:
        if quote:
            buf += ch
            quote = None if ch == quote else quote
        elif ch in "\"'":
            quote, buf = ch, buf + ch
        elif ch in "(":
            depth, buf = depth + 1, buf + ch
        elif ch == ")":
            depth, buf = max(depth - 1, 0), buf + ch
        elif depth == 0 and ch == "{":
            stack.append({"selector": " ".join(buf.split()), "props": [], "line": line})
            buf = ""
        elif depth == 0 and ch == ";":
            decl(buf)
            buf = ""
        elif depth == 0 and ch == "}":
            decl(buf)
            buf = ""
            if stack:
                rules.append(stack.pop())
            else:
                errors.append(f"linea {line}: '}}' sin su '{{'")
        else:
            buf += ch
        if ch == "\n":
            line += 1
    for r in stack:
        errors.append(f"linea {r['line']}: falta cerrar la regla '{r['selector'][:40]}' con '}}'")
    rules.sort(key=lambda r: r["line"])
    props = [p for r in rules for p in r["props"]]
    classes = [c for r in rules for c in CSS_CLASS.findall(CSS_SELECTOR_NOISE.sub("", r["selector"]))]
    return {
        "errors": errors,
        "rules": [{"selector": r["selector"], "props": r["props"]} for r in rules],
        "declares": sorted({p for p in props if p.startswith("--")}),
        "uses": sorted(set(CSS_VAR_USE.findall(stripped))),
        "classes": sorted(set(classes)),
        "imports": imports,
    }


def cmd_css(_, a):
    code = 0
    for f in a.files:
        try:
            text = Path(f).read_text(encoding="utf-8")
        except OSError as e:
            print(f"no se puede leer {f}: {e}", file=sys.stderr)
            code = 1
            continue
        info = {"file": f, **parse_css(text)}
        print(json.dumps(info, ensure_ascii=False))
        code = code or (1 if info["errors"] else 0)
    return code


def cmd_cssclasses(v: Vault, a):
    found = False
    for n in v.notes:
        fm, _ = v.frontmatter(n)
        val = (fm or {}).get("cssclasses")
        names = val if isinstance(val, list) else re.split(r"[,\s]+", val) if isinstance(val, str) else []
        for c in dict.fromkeys(str(x) for x in names if x):
            print(f"{v.rel(n)}\t{c}")
            found = True
    return 0 if found else 1


class Refs(HTMLParser):
    """Enlaces e ids de una pagina HTML del sitio."""

    def __init__(self):
        super().__init__()
        self.refs, self.ids = [], set()

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if d.get("id"):
            self.ids.add(d["id"])
        for key in ("href", "src"):
            if tag in ("a", "img", "link", "script", "source") and d.get(key):
                self.refs.append(d[key])


def cmd_site_links(_, a):
    site = Path(a.site).resolve()
    if not site.is_dir():
        sys.exit(f"no existe el sitio: {a.site}")
    pages = {}
    for f in site.rglob("*.html"):
        # 404.html usa rutas absolutas con el baseUrl porque el servidor puede mostrarla en cualquier URL.
        if f.relative_to(site).as_posix() == "404.html":
            continue
        r = Refs()
        r.feed(f.read_text(encoding="utf-8"))
        pages[f] = r
    bad = {}  # destino que falta -> páginas que lo enlazan
    for f, r in pages.items():
        for ref in r.refs:
            if re.match(r"^([a-z][a-z0-9+.-]*:|//)", ref, re.I):
                continue  # https:, mailto:, data:... lo externo no se comprueba
            path, _, frag = unquote(ref).partition("#")
            path = path.partition("?")[0]
            base = f.parent if not path.startswith("/") else site
            target = (base / path.lstrip("/")).resolve() if path else f
            candidates = [target] if path == "" else [target, target.with_name(target.name + ".html"), target / "index.html"]
            hit = next((c for c in candidates if c.is_file()), None)
            page = f.relative_to(site).as_posix()
            if hit is None:
                # Destino normalizado: 30 páginas con el mismo enlace roto son un solo problema.
                dest = target.relative_to(site).as_posix() if target.is_relative_to(site) else path
                bad.setdefault(dest if dest != "." else "index.html (la raíz no tiene página)", []).append(page)
            elif a.strict and frag and hit.suffix == ".html":
                ids = pages[hit].ids if hit in pages else set()
                if frag not in ids:
                    bad.setdefault(f"{hit.relative_to(site).as_posix()}#{frag}", []).append(page)
    for dest, who in sorted(bad.items()):
        print(f"{dest}  <- {len(set(who))} página(s), p. ej. {sorted(who)[0]}")
    return 1 if bad else 0


def cmd_cache(v: Vault, a):
    """Lo que el MetadataCache de Obsidian sabe de cada nota, como JSON.

    Lo usa scripts/plugin-harness.cjs para dar a los plugins un
    app.metadataCache con datos reales del vault (semana 17).
    """
    files, resolved, unresolved = {}, {}, {}
    for n in v.notes:
        rel, body = v.rel(n), v.body(n)
        fm, _ = v.frontmatter(n)
        entry = {"frontmatter": fm} if fm else {}
        links, embeds = [], []
        for m in WIKILINK.finditer(body):
            (embeds if m.group(1) else links).append({"link": m.group(2).strip(), "original": m.group(0)})
        for m in MDLINK.finditer(body):
            if not re.match(r"^[a-z][a-z0-9+.-]*:", m.group(2)):
                (embeds if m.group(1) else links).append({"link": unquote(m.group(2)), "original": m.group(0)})
        fm_links = [{"key": k, "link": m.group(2).strip(), "original": m.group(0)}
                    for k, val in (fm or {}).items() for s in walk(val) for m in WIKILINK.finditer(s)]
        tags = [{"tag": "#" + t} for t in TAG.findall(HEADING.sub("", body))]
        headings = [{"heading": m.group(2), "level": len(m.group(1))} for m in HEADING_LEVEL.finditer(body)]
        # Como Obsidian: una clave solo aparece si la nota tiene algo de ese tipo.
        for key, val in (("links", links), ("embeds", embeds), ("frontmatterLinks", fm_links),
                         ("tags", tags), ("headings", headings)):
            if val:
                entry[key] = val
        files[rel] = entry
        resolved[rel], unresolved[rel] = {}, {}
        for target, _ in v.links(n):
            if target == "":
                continue  # [[#encabezado]] apunta a la propia nota: Obsidian no lo cuenta
            f = v.resolve(n, target)
            bucket, key = (resolved[rel], v.rel(f)) if f else (unresolved[rel], target)
            bucket[key] = bucket.get(key, 0) + 1
    print(json.dumps({"files": files, "resolvedLinks": resolved, "unresolvedLinks": unresolved},
                     ensure_ascii=False, default=str))
    return 0


def cmd_publish_state(v: Vault, a):
    for n in v.notes:
        fm, _ = v.frontmatter(n)
        print(f"{v.rel(n)}\t{'true' if (fm or {}).get('publish') is True else 'false'}")
    return 0


def main(argv=None) -> int:
    p = argparse.ArgumentParser(prog="vaultcheck", description=__doc__.splitlines()[0])
    sub = p.add_subparsers(dest="cmd", required=True)

    def add(name, fn, help_):
        s = sub.add_parser(name, help=help_)
        s.add_argument("vault")
        s.set_defaults(fn=fn)
        return s

    add("notes", cmd_notes, "cuenta las notas .md").add_argument("--folder")
    add("broken-links", cmd_broken_links, "enlaces internos sin destino").add_argument(
        "--strict", action="store_true", help="exige tambien que exista el #encabezado o ^bloque")
    add("links", cmd_links, "enlaces salientes de una nota").add_argument("note")
    s = add("backlinks", cmd_backlinks, "notas que enlazan a NOTE")
    s.add_argument("note")
    s.add_argument("--min", type=int, default=1)
    add("orphans", cmd_orphans, "notas sin enlaces de entrada ni de salida")
    s = add("prop", cmd_prop, "valor JSON de una property")
    s.add_argument("note")
    s.add_argument("key")
    s = add("require-props", cmd_require_props, "toda nota tiene las properties KEYS")
    s.add_argument("--keys", required=True)
    s.add_argument("--folder")
    add("frontmatter", cmd_frontmatter, "el frontmatter de toda nota es YAML valido")
    add("tags", cmd_tags, "tags del vault o de una nota").add_argument("--note")
    s = add("blocks", cmd_blocks, "bloques de codigo como JSON, uno por linea")
    s.add_argument("--lang")
    s.add_argument("--folder")
    s = add("tasks", cmd_tasks, "tareas (- [ ]) con sus campos de Tasks como JSON, una por linea")
    s.add_argument("--filter", help="filtro global de Tasks, p. ej. #task")
    s.add_argument("--folder")
    add("fields", cmd_fields, "campos inline de Dataview (clave:: valor)").add_argument("--folder")
    add("cssclasses", cmd_cssclasses, "clases de la property cssclasses: nota<TAB>clase")
    s = sub.add_parser("css", help="lee archivos CSS como JSON: reglas, variables y errores")
    s.add_argument("files", nargs="+")
    s.set_defaults(fn=cmd_css, vault=None)
    s = sub.add_parser("yaml", help="imprime cada archivo YAML (.base) como JSON")
    s.add_argument("files", nargs="+")
    s.set_defaults(fn=cmd_yaml, vault=None)
    s = sub.add_parser("toml", help="imprime cada archivo TOML (pyproject.toml) como JSON")
    s.add_argument("files", nargs="+")
    s.set_defaults(fn=cmd_toml, vault=None)

    s = sub.add_parser("site-links", help="enlaces internos rotos en un sitio HTML generado (Quartz)")
    s.add_argument("site")
    s.add_argument("--strict", action="store_true", help="exige tambien que exista el #fragmento")
    s.set_defaults(fn=cmd_site_links, vault=None)
    add("cache", cmd_cache, "metadatos de cada nota como los da app.metadataCache, en JSON")
    add("publish-state", cmd_publish_state, "nota<TAB>true|false: tiene publish: true en su frontmatter")

    a = p.parse_args(argv)
    return a.fn(Vault(a.vault) if a.vault else None, a)


if __name__ == "__main__":
    sys.exit(main())
