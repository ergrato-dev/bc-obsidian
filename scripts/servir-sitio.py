"""Sirve una carpeta con sitio estático de Quartz: /nota abre nota.html, como hacen GitHub Pages y Cloudflare."""

import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class Sitio(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        real = Path(super().translate_path(path))
        # /nota no existe como archivo pero sí nota.html; sin esto cada enlace daría 404.
        if not real.exists() and real.with_name(real.name + ".html").is_file():
            return str(real.with_name(real.name + ".html"))
        return str(real)


if __name__ == "__main__":
    carpeta, puerto = sys.argv[1], int(sys.argv[2])
    print(f"Sirviendo {carpeta} en http://localhost:{puerto}  (Ctrl+C para parar)", flush=True)
    ThreadingHTTPServer(("0.0.0.0", puerto), partial(Sitio, directory=carpeta)).serve_forever()
