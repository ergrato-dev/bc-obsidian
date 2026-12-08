"""Prueba minima de vaultcheck: uv run --project scripts/vaultcheck python -m unittest"""

import tempfile
import unittest
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path

import vaultcheck

NOTES = {
    "Home.md": "---\ntags: [moc]\n---\n# Home\nVer [[Idea]], [[sub/Otra#Detalle]] y [md](sub/Otra.md).\n![[img.png]]\n",
    "Idea.md": "---\ntype: concept\nstatus: draft\nrelated:\n  - \"[[Home]]\"\n---\nTexto #idea/semilla y #2026.\n`[[NoCuenta]]`\nLinea ^b1\n",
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

    def test_yaml(self):
        base = Path(self.v, "x.base")
        base.write_text("views:\n  - type: table\n    name: T\n", encoding="utf-8")
        self.assertEqual(run("yaml", str(base))[0], 0)
        self.assertIn('"type": "table"', run("yaml", str(base))[1])
        base.write_text("views: [\n", encoding="utf-8")
        self.assertEqual(run("yaml", str(base))[0], 1)


if __name__ == "__main__":
    unittest.main()
