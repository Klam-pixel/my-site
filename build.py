"""Build GitHub Pages directory URLs into a fresh output directory."""

import shutil
import sys
from pathlib import Path

SOURCE = Path(__file__).resolve().parent / "site"


def build(output):
    shutil.copytree(SOURCE, output, ignore=shutil.ignore_patterns("*.tmpl", ".site-cleanup.json"))
    urls = []
    for page in sorted(SOURCE.rglob("index.tmpl")):
        route = page.parent.relative_to(SOURCE)
        shutil.copyfile(page, output / route / "index.html")
        urls.append("https://bluestranger.com/" + (route.as_posix() + "/" if route.parts else ""))

    entries = "".join(f"  <url><loc>{url}</loc></url>\n" for url in urls)
    (output / "sitemap.xml").write_text(
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + entries + "</urlset>\n"
    )
    (output / "robots.txt").write_text("Sitemap: https://bluestranger.com/sitemap.xml\n")


if __name__ == "__main__":
    build(Path(sys.argv[1]))
