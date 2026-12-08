"""Prueba minima de vaultcheck: uv run --project scripts/vaultcheck python -m unittest"""

import json
import tempfile
import unittest
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path

import vaultcheck

NOTES = {
    "Home.md": "---\ntags: [moc]\n---\n# Home\nVer [[Idea]], [[sub/Otra#Detalle]] y [md](sub/Otra.md).\n![[img.png]]\n",
    "Idea.md": "---\ntype: concept\nstatus: draft\nrelated:\n  - \"[[Home]]\"\n---\nTexto #idea/semilla y #2026.\n`[[NoCuenta]]`\nLinea ^b1\nAyer: [[<% tp.date.yesterday() %>]]\n",
    "sub/Otra.md": "## Detalle\nVuelve a [[Idea#^b1]] y a [[Falta]].\n",
    "Rota.md": "---\ntype: [\n---\nsola\n",
    "img.png": "",
}


def run(*argv):
    out = StringIO()
    with redirect_stdout(out):
        code = vaultcheck.main(list(argv))
    return code, out.getvalue().strip()


class VaultcheckTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.v = self.tmp.name
        for name, text in NOTES.items():
            p = Path(self.v, name)
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(text, encoding="utf-8")
        Path(self.v, ".obsidian").mkdir()
        Path(self.v, ".obsidian/x.md").write_text("[[Nada]]")

    def tearDown(self):
        self.tmp.cleanup()

    def test_links(self):
        self.assertEqual(run("broken-links", self.v), (1, "sub/Otra.md -> Falta"))
        self.assertEqual(run("backlinks", self.v, "Idea", "--min", "2"), (0, "Home.md\nsub/Otra.md"))
        self.assertEqual(run("orphans", self.v), (1, "Rota.md"))
        self.assertEqual(run("backlinks", self.v, "Home"), (0, "Idea.md"))

    def test_props_and_tags(self):
        self.assertEqual(run("prop", self.v, "Idea", "type"), (0, '"concept"'))
        self.assertEqual(run("require-props", self.v, "--keys", "type")[0], 1)
        self.assertEqual(run("frontmatter", self.v)[0], 1)
        self.assertEqual(run("tags", self.v), (0, "idea/semilla\nmoc"))
        self.assertEqual(run("notes", self.v), (0, "4"))

    def test_cache(self):
        code, out = run("cache", self.v)
        c = json.loads(out)
        self.assertEqual(c["resolvedLinks"]["Home.md"], {"Idea.md": 1, "sub/Otra.md": 2, "img.png": 1})
        self.assertEqual(c["unresolvedLinks"]["sub/Otra.md"], {"Falta": 1})
        idea = c["files"]["Idea.md"]
        self.assertEqual(idea["frontmatterLinks"], [{"key": "related", "link": "Home", "original": "[[Home]]"}])
        self.assertEqual(idea["tags"], [{"tag": "#idea/semilla"}])
        self.assertEqual(c["files"]["Home.md"]["embeds"][0]["link"], "img.png")
        self.assertEqual(c["files"]["sub/Otra.md"]["headings"], [{"heading": "Detalle", "level": 2}])
        self.assertNotIn("frontmatter", c["files"]["Rota.md"])

    def test_yaml(self):
        base = Path(self.v, "x.base")
        base.write_text("views:\n  - type: table\n    name: T\n", encoding="utf-8")
        self.assertEqual(run("yaml", str(base))[0], 0)
        self.assertIn('"type": "table"', run("yaml", str(base))[1])
        base.write_text("views: [\n", encoding="utf-8")
        self.assertEqual(run("yaml", str(base))[0], 1)

    def test_toml(self):
        f = Path(self.v, "pyproject.toml")
        f.write_text('[project]\ndependencies = ["fastapi==0.165.0"]\n', encoding="utf-8")
        self.assertEqual(run("toml", str(f)), (0, '{\n  "project": {\n    "dependencies": [\n      "fastapi==0.165.0"\n    ]\n  }\n}'))
        f.write_text("[project\n", encoding="utf-8")
        self.assertEqual(run("toml", str(f))[0], 1)


    def test_dataview(self):
        Path(self.v, "Panel.md").write_text(
            "Rating:: 9\n- [ ] tarea [due:: 2026-12-01]\nVer `[x:: 1]` y http://a.b\n"
            "```dataview\nLIST FROM \"sub\"\n```\n```js\nx\n```\n", encoding="utf-8")
        code, out = run("blocks", self.v, "--lang", "dataview")
        self.assertEqual((code, out), (0, '{"file": "Panel.md", "lang": "dataview", "code": "LIST FROM \\"sub\\"\\n"}'))
        self.assertEqual(run("fields", self.v), (0, "Panel.md\tRating\nPanel.md\tdue"))
        self.assertEqual(run("fields", self.v, "--folder", "sub")[0], 1)

    def test_tasks(self):
        Path(self.v, "T.md").write_text(
            "- [ ] #task Filtro 📅 2026-12-10 ⏫\n"
            "- [x] #task Hecha ✅ 2026-12-01 🔁 every week\n"
            "- [ ] #task Fecha 📅 2026-12-10 para luego\n"
            "- [ ] #task Mala 📅 2026-13-01\n"
            "- [ ] sin filtro 📅 2026-12-10\n"
            "```md\n- [ ] #task en codigo\n```\n",
            encoding="utf-8")
        code, out = run("tasks", self.v, "--filter", "#task")
        rows = [json.loads(l) for l in out.splitlines()]
        self.assertEqual(code, 0)
        self.assertEqual(len(rows), 4)
        self.assertEqual((rows[0]["due"], rows[0]["priority"], rows[0]["line"]), ("2026-12-10", "high", 1))
        self.assertEqual((rows[1]["status"], rows[1]["done"], rows[1]["recurrence"]), ("x", "2026-12-01", "every week"))
        self.assertNotIn("due", rows[2])
        self.assertEqual(rows[3]["invalid"], ["due"])

    def test_css(self):
        ok = Path(self.v, "ok.css")
        ok.write_text(
            "/* } comentario */\n:root { --vault-a: #fff; }\n"
            ".theme-dark { --background-primary: var(--vault-a); }\n"
            ".callout[data-callout=\"x{y\"] { --callout-color: 1,2,3; --callout-icon: lucide-star }\n"
            "a.tag[href^=\"#type/\"], .nota-roja p { background: url(data:image/png;base64,AA); }\n",
            encoding="utf-8")
        code, out = run("css", str(ok))
        info = json.loads(out)
        self.assertEqual((code, info["errors"]), (0, []))
        self.assertEqual((info["declares"], info["uses"]), (["--background-primary", "--callout-color", "--callout-icon", "--vault-a"], ["--vault-a"]))
        self.assertEqual(info["classes"], ["callout", "nota-roja", "tag", "theme-dark"])
        self.assertEqual(info["rules"][2]["selector"], '.callout[data-callout="x{y"]')
        bad = Path(self.v, "bad.css")
        bad.write_text("h1 { color: red\n  font-size: 2em; }\np { color red; }\nh2 {\n a { b: c; }\n/* sin cerrar", encoding="utf-8")
        code, out = run("css", str(bad))
        errs = json.loads(out)["errors"]
        self.assertEqual(code, 1)
        self.assertEqual(len(errs), 4, errs)

    def test_cssclasses(self):
        Path(self.v, "A.md").write_text("---\ncssclasses:\n  - uno\n  - dos\n---\n", encoding="utf-8")
        Path(self.v, "B.md").write_text("---\ncssclasses: tres\n---\n", encoding="utf-8")
        code, out = run("cssclasses", self.v)
        self.assertEqual((code, sorted(out.splitlines())), (0, ["A.md\tdos", "A.md\tuno", "B.md\ttres"]))

    def test_site_links_and_publish_state(self):
        site = Path(self.v, "site")
        Path(site, "d").mkdir(parents=True)
        Path(site, "index.html").write_text('<a href="./d/x">ok</a><a href="https://e.com/x">fuera</a><a href="./falta">mal</a><h2 id="t">', encoding="utf-8")
        Path(site, "d", "x.html").write_text('<a href="../index#t">ok</a><a href="../index#nada">mal</a><img src="../a%20b.png">', encoding="utf-8")
        Path(site, "a b.png").write_text("", encoding="utf-8")
        code, out = run("site-links", str(site))
        self.assertEqual((code, out), (1, "falta  <- 1 página(s), p. ej. index.html"))
        code, out = run("site-links", str(site), "--strict")
        self.assertEqual(out.splitlines(), ["falta  <- 1 página(s), p. ej. index.html", "index.html#nada  <- 1 página(s), p. ej. d/x.html"])
        Path(self.v, "P.md").write_text("---\npublish: true\n---\n", encoding="utf-8")
        code, out = run("publish-state", self.v)
        self.assertIn("P.md\ttrue", out.splitlines())
        self.assertIn("Home.md\tfalse", out.splitlines())


if __name__ == "__main__":
    unittest.main()
