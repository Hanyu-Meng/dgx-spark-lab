"""内容覆盖率、静态资源与来源约束。"""
import json
from pathlib import Path
import re
import unittest
from urllib.parse import urlparse
from xml.etree import ElementTree

import monitor


class Site(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        source = (monitor.ROOT / "lessons.js").read_text(encoding="utf-8")
        cls.notes = json.loads(source.split("=", 1)[1].strip().rstrip(";"))

    def test_catalog(self):
        main = [t for t in self.notes if t["kind"] == "主教程"]
        single = [t for t in main if t["system"] == "单台 Spark 可参考"]
        self.assertEqual(len(set(t["key"] for t in self.notes)), len(self.notes))
        self.assertEqual((len(self.notes), len(main), len(single)), (78, 72, 44))
        for note in self.notes:
            self.assertRegex(note["key"], r"^[a-z0-9-]+$")
            url = urlparse(note["url"])
            self.assertEqual((url.scheme, url.netloc), ("https", "github.com"))
            self.assertRegex(url.path, r"^/NVIDIA/dgx-spark-playbooks/blob/[0-9a-f]{40}/nvidia/")
            self.assertTrue(url.path.endswith("/" + note["key"] + "/README.md"))
            self.assertRegex(url.fragment, r"^L\d+-L\d+$")
            self.assertTrue(note["tip"] and note["method"])

    def test_practice_links(self):
        app = (monitor.ROOT / "app.js").read_text(encoding="utf-8")
        keys = re.search(r"const starter=\[(.*?)\]", app).group(1)
        labs = {n["key"]: n["lab"] for n in self.notes if n.get("lab")}
        self.assertEqual(set(re.findall(r"'([a-z0-9-]+)'", keys)), set(labs))
        self.assertEqual(len(labs), 10)
        for lab in labs.values():
            self.assertTrue(lab["goal"] and lab["check"])
            self.assertGreaterEqual(len(lab["steps"]), 3)

    def test_static_files(self):
        allowed = {"/" + p.name for p in monitor.ROOT.iterdir()
                   if not p.name.startswith(".")}
        self.assertEqual(allowed, set(monitor.STATIC))
        for name in allowed:
            if name.endswith(".svg"):
                xml = ElementTree.parse(monitor.ROOT / Path(name).name)
                self.assertFalse(xml.findall(".//{*}script"))
        page = (monitor.ROOT / "index.html").read_text(encoding="utf-8")
        for asset in re.findall(r'(?:src|href)="([^"]+)"', page):
            if not asset.startswith("#"):
                self.assertIn("/" + asset, allowed)
        self.assertIn("connect-src 'self'", page)
