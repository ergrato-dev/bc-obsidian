"""Lee las notas del vault como las ve Obsidian. Ya viene hecho: no lo cambies.

Copia las reglas de scripts/vaultcheck: si el indice y vaultcheck leyeran el vault
de forma distinta, los conteos del autograding no coincidirian.
"""
import re
import unicodedata
from datetime import date, datetime, timezone
from pathlib import Path
from urllib.parse import unquote

import yaml

FENCE = re.compile(r"^(```|~~~).*?^\1", re.M | re.S)
INLINE_CODE = re.compile(r"`[^`\n]*`")
COMMENT = re.compile(r"%%.*?%%", re.S)
TEMPLATER = re.compile(r"<%.*?%>", re.S)
FRONTMATTER = re.compile(r"\A---\n(.*?)\n---\s*(\n|\Z)", re.S)
WIKILINK = re.compile(r"(!?)\[\[([^\]|]+?)(?:\|[^\]]*)?\]\]")
MDLINK = re.compile(r"(!?)\[[^\]]*\]\(([^)\s]+)\)")
TAG = re.compile(r"(?<![\w/#&])#([\w/-]*[^\W\d][\w/-]*)")
HEADING = re.compile(r"^#{1,6}\s+(.+?)\s*#*\s*$", re.M)


def norm(s: str) -> str:
    return unicodedata.normalize("NFC", s).casefold()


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


def frontmatter(text: str) -> dict:
    """Properties de la nota. Un YAML roto cuenta como nota sin properties, no detiene el indice."""
    m = FRONTMATTER.match(text)
    if not m:
        return {}
    try:
        data = yaml.safe_load(m.group(1))
    except yaml.YAMLError:
        return {}
    return data if isinstance(data, dict) else {}


def body(text: str) -> str:
    """Texto sin frontmatter, Templater, bloques de codigo, codigo en linea ni comentarios %%."""
    text = FRONTMATTER.sub("", text, count=1)
    for rx in (TEMPLATER, FENCE, COMMENT, INLINE_CODE):
        text = rx.sub("", text)
    return text


def to_date(value):
    """created: 2026-11-03 llega como date; cualquier otro valor que no sea fecha queda en None."""
    if isinstance(value, date):
        return value
    try:
        return date.fromisoformat(str(value)[:10])
    except ValueError:
        return None


class Vault:
    def __init__(self, root):
        self.root = Path(root).resolve()
        # Obsidian ignora las carpetas que empiezan por punto; api/ es codigo, no notas.
        self.files = sorted(
            p for p in self.root.rglob("*")
            if p.is_file()
            and not any(part.startswith(".") for part in p.relative_to(self.root).parts)
            and p.relative_to(self.root).parts[0] != "api"
        )
        self.by_path = {norm(self.rel(f)): f for f in self.files}

    def rel(self, p: Path) -> str:
        return p.relative_to(self.root).as_posix()

    def targets(self, p: Path, fm: dict, text: str):
        """Destinos de los wikilinks (tambien los de las properties) y de los enlaces markdown internos."""
        out = [m.group(2) for v in walk(fm) for m in WIKILINK.finditer(v)]
        out += [m.group(2) for m in WIKILINK.finditer(text)]
        out += [unquote(m.group(2)) for m in MDLINK.finditer(text)
                if not re.match(r"^[a-z][a-z0-9+.-]*:", m.group(2))]
        return [t.split("#", 1)[0].strip() for t in out]

    def resolve(self, source: Path, target: str):
        """Archivo al que apunta target, o None; la misma busqueda que hace Obsidian."""
        if target == "":
            return source
        t = norm(target.lstrip("/"))
        candidates = [t] if Path(t).suffix else [t + ".md", t]
        full = (source.parent / target).resolve()
        relative = norm(full.relative_to(self.root).as_posix()) if full.is_relative_to(self.root) else None
        for c in candidates:
            if c in self.by_path:
                return self.by_path[c]
            if relative and relative in (c, c.removesuffix(".md")):
                for cand in (relative, relative + ".md"):
                    if cand in self.by_path:
                        return self.by_path[cand]
        for c in candidates:
            for f in self.files:
                if norm(self.rel(f)).endswith("/" + c) or norm(f.name) == c:
                    return f
        return None


def read_notes(root):
    """Una entrada por nota .md: path, title, properties, body, tags, mtime y links (rutas de notas)."""
    v = Vault(root)
    for p in v.files:
        if p.suffix != ".md":
            continue
        raw = p.read_text(encoding="utf-8")
        fm, text = frontmatter(raw), body(raw)
        tags = fm.get("tags") or []
        tags = tags if isinstance(tags, list) else re.split(r"[,\s]+", str(tags))
        tags = {str(t).lstrip("#") for t in tags if str(t).strip()} | set(TAG.findall(HEADING.sub("", text)))
        links = {v.resolve(p, t) for t in v.targets(p, fm, text)}
        yield {
            "path": v.rel(p),
            "title": p.stem,
            "properties": fm,
            "body": text,
            "tags": sorted(t.lower() for t in tags),
            "mtime": datetime.fromtimestamp(p.stat().st_mtime, timezone.utc),
            # Solo enlaces a otras notas que existen: los rotos y los adjuntos no son backlinks.
            "links": sorted(v.rel(f) for f in links if f and f != p and f.suffix == ".md"),
        }
