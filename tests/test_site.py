import os
import subprocess
import tempfile
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.lang = None
        self.links = []
        self.resources = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.lang = attrs.get("lang")
        if tag == "a":
            self.links.append(attrs)
        if tag in {"a", "link", "img", "script"}:
            self.resources.append(attrs.get("href") or attrs.get("src"))


class SiteTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.output = tempfile.TemporaryDirectory()
        subprocess.run(
            [os.environ.get("HUGO_BIN", "hugo"), "--minify", "--destination", cls.output.name],
            cwd=ROOT,
            check=True,
        )

    @classmethod
    def tearDownClass(cls):
        cls.output.cleanup()

    def read_page(self, path):
        page = Page()
        page.feed((Path(self.output.name) / path).read_text(encoding="utf-8"))
        return page

    def test_language_switching(self):
        for path, lang, target in (
            ("index.html", "fr", "/en/"),
            ("en/index.html", "en", "/"),
            ("publications/index.html", "fr", "/en/publications/"),
            ("en/publications/index.html", "en", "/publications/"),
        ):
            with self.subTest(path=path):
                page = self.read_page(path)
                self.assertEqual(page.lang, lang)
                self.assertIn(target, [link.get("href") for link in page.links])

    def test_local_links_and_assets_exist(self):
        for path in ("index.html", "en/index.html", "publications/index.html", "en/publications/index.html"):
            page = self.read_page(path)
            for url in page.resources:
                if not url or not url.startswith("/") or url.startswith("//"):
                    continue
                relative = unquote(urlsplit(url).path).lstrip("/")
                target = Path(self.output.name) / relative
                if target.is_dir():
                    target /= "index.html"
                with self.subTest(page=path, url=url):
                    self.assertTrue(target.is_file())


if __name__ == "__main__":
    unittest.main()
