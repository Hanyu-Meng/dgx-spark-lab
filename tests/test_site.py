"""内容覆盖率、静态资源与来源约束。"""
from collections import Counter
from datetime import date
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
        starters = set(re.findall(r"'([a-z0-9-]+)'", keys))
        single = {t["key"] for t in self.notes
                  if t["kind"] == "主教程" and t["system"] == "单台 Spark 可参考"}
        self.assertEqual(len(starters), 10)
        self.assertEqual(starters - single, {"ollama"})
        self.assertEqual(set(labs), single | {"ollama"})
        self.assertEqual(len(set(labs) - starters), 35)
        for lab in labs.values():
            self.assertTrue(lab["goal"] and lab["check"])
            self.assertGreaterEqual(len(lab["steps"]), 3)
            for step in lab["steps"]:
                self.assertTrue(step["title"] and step["text"])

    def test_reviews(self):
        reviews = [t for t in self.notes if t.get("review")]
        single = [t for t in self.notes
                  if t["kind"] == "主教程" and t["system"] == "单台 Spark 可参考"]
        self.assertEqual(reviews, single)
        self.assertEqual(len({t["review"]["question"] for t in reviews}), 44)
        self.assertEqual(len({t["group"] for t in reviews}), 6)
        for t in reviews:
            r = t["review"]
            date.fromisoformat(r["date"])
            self.assertTrue(r["answer"].strip() and r["question"].strip())
            self.assertRegex(r["lines"], r"^L[1-9]\d*-L[1-9]\d*$")
            lo, hi = map(int, re.findall(r"\d+", r["lines"]))
            self.assertLess(lo, hi)

    def test_verified_steps_are_separate(self):
        app = (monitor.ROOT / "app.js").read_text(encoding="utf-8")
        keys = re.search(r"const starter=\[(.*?)\]", app).group(1)
        starter = set(re.findall(r"'([a-z0-9-]+)'", keys))
        checked = {t["key"]: t["practice"] for t in self.notes if "practice" in t}
        self.assertEqual(set(checked), {t["key"] for t in self.notes if t.get("lab")})
        self.assertEqual(checked.pop("ollama")["stage"], "supplement")
        for intro, expected in [
            (True, {"partial": 4, "checked": 5}),
            (False, {"pass": 2, "partial": 5, "checked": 5, "pending": 23}),
        ]:
            states = Counter(p["stage"] for k, p in checked.items() if (k in starter) == intro)
            self.assertEqual(states, expected)
        for entry in checked.values():
            self.assertEqual(set(entry), {"date", "stage", "summary", "next"})
            date.fromisoformat(entry["date"])
            self.assertTrue(entry["summary"].strip() and entry["next"].strip())
            for value in (entry["summary"], entry["next"]):
                self.assertNotRegex(value, r"https?://|/Users/|/home/|(?:\d+\.){3}\d+|\.log\b|@")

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
