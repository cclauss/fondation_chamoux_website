import json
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
        self.classes = []
        self.ids = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.lang = attrs.get("lang")
        if tag == "a":
            self.links.append(attrs)
        if attrs.get("class"):
            self.classes.extend(attrs["class"].split())
        if attrs.get("id"):
            self.ids.append(attrs["id"])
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

    def test_primary_navigation_contains_requested_routes(self):
        routes = (
            "the-youngest-at-hims-school",
            "les-etudiants",
            "professionals",
            "news",
            "who-are-we",
            "donation",
            "benoît-chamoux",
            "contact",
            "publications",
        )
        for language_prefix, page_path, home_url in (
            ("", "index.html", "/"),
            ("en/", "en/index.html", "/en/"),
        ):
            page = self.read_page(page_path)
            hrefs = {unquote(link.get("href", "")) for link in page.links}
            self.assertIn(home_url, hrefs)
            for route in routes:
                target = f"/{language_prefix}{route}/"
                with self.subTest(page=page_path, target=target):
                    self.assertIn(target, hrefs)

    def test_local_links_and_assets_exist(self):
        routes = (
            "",
            "the-youngest-at-hims-school",
            "les-etudiants",
            "professionals",
            "news",
            "who-are-we",
            "donation",
            "benoît-chamoux",
            "contact",
            "publications",
        )
        for language_prefix in ("", "en/"):
            for route in routes:
                path = f"{language_prefix}{route}/index.html" if route else f"{language_prefix}index.html"
                page = self.read_page(path)
                self.assertIn("site-search-trigger", page.classes)
                self.assertIn("foundation-footer", page.classes)
                self.assertIn("site-search-input", page.ids)
                for url in page.resources:
                    if not url or not url.startswith("/") or url.startswith("//"):
                        continue
                    relative = unquote(urlsplit(url).path).lstrip("/")
                    target = Path(self.output.name) / relative
                    if target.is_dir():
                        target /= "index.html"
                    with self.subTest(page=path, url=url):
                        self.assertTrue(target.is_file())

    def test_requested_pages_are_in_both_languages_and_search_indexes(self):
        routes = (
            "the-youngest-at-hims-school",
            "les-etudiants",
            "professionals",
            "news",
            "who-are-we",
            "donation",
            "benoît-chamoux",
            "contact",
        )
        for language_prefix, language in (("", "fr"), ("en/", "en")):
            search_path = Path(self.output.name) / language_prefix / "search.json"
            pages = json.loads(search_path.read_text(encoding="utf-8"))
            indexed_urls = {unquote(page["url"]) for page in pages}
            for route in routes:
                path = f"{language_prefix}{route}/index.html"
                with self.subTest(path=path):
                    page = self.read_page(path)
                    self.assertEqual(page.lang, language)
                    url = unquote(f"/{language_prefix}{route}/")
                    self.assertIn(url, indexed_urls)


if __name__ == "__main__":
    unittest.main()
