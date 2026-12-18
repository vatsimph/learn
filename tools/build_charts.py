#!/usr/bin/env python3
"""Bake the vatphil.com chart lists into a static JSON for the briefing chart
pickers. vatphil.com/charts?icao=XXXX is a server-rendered table (category
headers + one list of viewchart.php?id=N links per category) with no CORS
header, so the browser can't read it — this runs at build time instead. The
PDFs themselves are still served live by vatphil.com.

Which airports: every ICAO a page links as vatphil.com/charts?icao=XXXX or
marks up as <div class="chart-picker" data-icao="XXXX">, plus any given on
the command line.

Charts added, renamed or removed on vatphil.com show up on the next run; the
changes are printed. If an airport can't be fetched or comes back empty (site
down, layout changed) its previous list is kept rather than wiped.

Two page layouts are understood:
  - the new vatphil.com charts page, which embeds every airport's list as JSON
    (<script id="d-charts"> and the airport names in <script id="d-aero">);
    one request then gives all airports, including ones no briefing links;
  - the old per-airport table (#charts-table), read one airport at a time.
Old-table categories are mapped onto the new site's keys, so both give the same
shape. Airports the old table can't give keep their previous list.

Output: docs/assets/data/charts.json
  { generated, source, names:{ ICAO:name },
    airports:{ ICAO:[ [category, [[id, name], ...]], ... ] } }
  category is one of airport, departure, arrival, approach, circuit, area.

Re-run to refresh:  venv/bin/python tools/build_charts.py
  --from-file PATH     read the new-layout charts page from a saved file (for
                       example the new site's charts.php before it goes live)
                       instead of vatphil.com.

  --check-live [URL]   don't write anything: compare vatphil.com with the lists
                       already published on learn.vatphil.com and report
                       whether they differ (used by the 5-minute
                       .github/workflows/charts-watch.yaml, which only starts a
                       site build when they do).
"""
import glob, json, os, re, subprocess, sys
from datetime import datetime, timezone
from html.parser import HTMLParser

ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT = os.path.join(ROOT, "docs", "assets", "data", "charts.json")
PAGE = "https://vatphil.com/charts?icao={icao}"
LIVE = "https://learn.vatphil.com/assets/data/charts.json"


INDEX = "https://vatphil.com/charts"
# old table heading -> new site category key
OLD_CAT = {"Airport Chart": "airport", "Departure Chart": "departure", "Arrival Chart": "arrival",
           "Approach Chart": "approach", "Traffic Circuit Chart": "circuit", "Area Chart": "area"}
CAT_ORDER = ["airport", "departure", "arrival", "approach", "circuit", "area"]


def embedded(page):
    """The new layout's JSON lists -> (airports, names), or None for the old layout."""
    m = re.search(r'<script[^>]*id="d-charts"[^>]*>(.*?)</script>', page, re.S)
    if not m:
        return None
    charts = json.loads(m.group(1))
    a = re.search(r'<script[^>]*id="d-aero"[^>]*>(.*?)</script>', page, re.S)
    aero = json.loads(a.group(1)) if a else {}
    airports = {}
    for icao, items in charts.items():
        by = {}
        for c in items:
            if c.get("id") is None:
                continue                     # a chart hosted elsewhere (url only): no viewchart id
            by.setdefault(c.get("cat") or "area", []).append([int(c["id"]), " ".join(str(c["name"]).split())])
        cats = [[k, by[k]] for k in CAT_ORDER if k in by] + [[k, v] for k, v in by.items() if k not in CAT_ORDER]
        if cats:
            airports[icao.upper()] = cats
    names = {k.upper(): v.get("name") for k, v in aero.items() if v.get("name")}
    return airports, names


def curl(url):
    r = subprocess.run(["curl", "-sS", "--fail", "--max-time", "30", "-A", "Mozilla/5.0", url],
                       capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(r.stderr.strip()[:200])
    return r.stdout


class ChartTable(HTMLParser):
    """#charts-table: first body row holds the category <h3>s, the next row one
    <td> per category with <a href="viewchart.php?id=N">name</a> links."""
    def __init__(self):
        super().__init__()
        self.in_table = self.in_h2 = self.in_h3 = self.in_a = False
        self.icao, self.cats, self.cols = "", [], []
        self.row = self.col = -1
        self.href = None
        self.text = ""

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "table" and a.get("id") == "charts-table":
            self.in_table = True
        if not self.in_table:
            return
        if tag == "h2":
            self.in_h2 = True
        elif tag == "tr":
            self.row += 1
            self.col = -1
        elif tag == "td":
            self.col += 1
        elif tag == "h3":
            self.in_h3, self.text = True, ""
        elif tag == "a":
            m = re.search(r"viewchart\.php\?id=(\d+)", a.get("href") or "")
            self.in_a, self.href, self.text = bool(m), m and int(m.group(1)), ""

    def handle_endtag(self, tag):
        if not self.in_table:
            return
        if tag == "table":
            self.in_table = False
        elif tag == "h2":
            self.in_h2 = False
        elif tag == "h3" and self.in_h3:
            self.in_h3 = False
            self.cats.append(" ".join(self.text.split()))
        elif tag == "a" and self.in_a:
            self.in_a = False
            while len(self.cols) <= self.col:
                self.cols.append([])
            self.cols[self.col].append([self.href, " ".join(self.text.split())])

    def handle_data(self, data):
        if self.in_h2:
            self.icao += data.strip()
        if self.in_h3 or self.in_a:
            self.text += data


def parse(page):
    p = ChartTable()
    p.feed(page)
    cats = [[OLD_CAT.get(c, c), p.cols[i] if i < len(p.cols) else []] for i, c in enumerate(p.cats)]
    return p.icao.upper(), [c for c in cats if c[1]]


def wanted_icaos():
    found = set(a.upper() for a in sys.argv[1:] if re.fullmatch(r"[A-Za-z]{4}", a))
    for path in glob.glob(os.path.join(ROOT, "docs", "**", "*.md"), recursive=True):
        with open(path, encoding="utf-8", errors="replace") as f:
            t = f.read()
        found.update(re.findall(r"vatphil\.com/charts\?icao=(RP[A-Z]{2})", t))
        found.update(re.findall(r'class="chart-picker"[^>]*data-icao="(RP[A-Z]{2})"', t))
    return sorted(found)


def describe(old, new):
    """'+2 added, 1 renamed, 1 removed' between two category lists, by chart id."""
    o = {cid: name for _, items in old for cid, name in items}
    n = {cid: name for _, items in new for cid, name in items}
    parts = []
    for label, count in (("added", len(n.keys() - o.keys())),
                         ("renamed", sum(1 for k in n.keys() & o.keys() if n[k] != o[k])),
                         ("removed", len(o.keys() - n.keys()))):
        if count:
            parts.append("%d %s" % (count, label))
    return ", ".join(parts)


def report(prev, airports):
    for icao in sorted(airports):
        cats = airports[icao]
        change = describe(prev.get(icao, []), cats) if icao in prev else "new airport"
        total = sum(len(items) for _, items in cats)
        print("  %s: %d charts%s" % (icao, total, " (" + change + ")" if change else ""), file=sys.stderr)
    for icao in sorted(set(prev) - set(airports)):
        print("  %s: no longer listed — removed" % icao, file=sys.stderr)


def merge(old, fresh):
    """Old-table list `fresh` laid over the list already on file: charts it
    still has keep their filed name and category (the new site's tidier ones),
    charts it adds join under their mapped category, charts it lacks go."""
    if not old:
        return fresh
    ids = {cid for _, items in fresh for cid, _ in items}
    filed = {cid for _, items in old for cid, _ in items}
    out = [[cat, [it for it in items if it[0] in ids]] for cat, items in old]
    for cat, items in fresh:
        extra = [it for it in items if it[0] not in filed]
        if extra:
            row = next((r for r in out if r[0] == cat), None)
            if row is None:
                out.append([cat, extra])
            else:
                row[1].extend(extra)
    return [r for r in out if r[1]]


def fetch_lists(prev, page=None):
    """Chart lists from the new layout (one page, every airport) if vatphil.com
    serves it, else airport by airport from the old table. Returns
    (airports, names, kept, skipped); names is None for the old layout."""
    if page is None:
        try:
            page = curl(INDEX)
        except RuntimeError as e:
            print("  index page: %s — trying airport by airport" % e, file=sys.stderr)
            page = ""
    new = embedded(page)
    if new:
        airports, names = new
        report(prev, airports)
        return airports, names, [], []
    # old layout: airports no briefing links (only the new layout gives those) keep their list
    airports, kept, skipped = {k: v for k, v in prev.items() if k not in wanted_icaos()}, [], []
    for icao in wanted_icaos():
        try:
            got, cats = parse(curl(PAGE.format(icao=icao)))
            if got != icao:
                # unknown ICAOs fall back to the RPLL page — never file that under another airport
                raise RuntimeError("page came back for %r" % got)
            if not cats:
                raise RuntimeError("no charts listed (none published, or the page layout changed)")
        except RuntimeError as e:
            if icao in prev:
                airports[icao] = prev[icao]
                kept.append(icao)
            else:
                skipped.append(icao)
            print("  %s: %s — %s" % (icao, e, "kept previous list" if icao in prev else "skipped"),
                  file=sys.stderr)
            continue
        cats = merge(prev.get(icao), cats)
        airports[icao] = cats
        change = describe(prev.get(icao, []), cats) if icao in prev else "new airport"
        total = sum(len(items) for _, items in cats)
        print("  %s: %d charts%s" % (icao, total, " (" + change + ")" if change else ""), file=sys.stderr)
    return airports, None, kept, skipped


def check_live(url):
    """Does vatphil.com differ from the published lists? Prints the verdict and,
    under GitHub Actions, sets the step output `changed`. Anything that can't be
    read counts as unchanged, so an outage on either site never starts a build."""
    try:
        live = json.loads(curl(url)).get("airports", {})
    except (RuntimeError, ValueError) as e:
        print("could not read the published lists (%s) — treating as unchanged" % e, file=sys.stderr)
        live = None
    changed = False
    if live is not None:
        airports, _, _, _ = fetch_lists(live)
        changed = airports != live
        print("chart lists %s the published ones" % ("DIFFER from" if changed else "match"))
    out = os.environ.get("GITHUB_OUTPUT")
    if out:
        with open(out, "a") as f:
            f.write("changed=%s\n" % ("true" if changed else "false"))


def main():
    if "--check-live" in sys.argv:
        nxt = sys.argv[sys.argv.index("--check-live") + 1:][:1]
        return check_live(nxt[0] if nxt and "://" in nxt[0] else LIVE)
    try:
        with open(OUT) as f:
            old = json.load(f)
    except (OSError, ValueError):
        old = {}
    prev = old.get("airports", {})
    page = None
    if "--from-file" in sys.argv:
        with open(sys.argv[sys.argv.index("--from-file") + 1], encoding="utf-8") as f:
            page = f.read()
        if not embedded(page):
            sys.exit("that file has no embedded chart lists (id=\"d-charts\") — nothing written")

    airports, names, kept, skipped = fetch_lists(prev, page)
    if not airports:
        sys.exit("no chart lists fetched — keeping the existing %s" % os.path.relpath(OUT))
    out = {
        "generated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": INDEX,
        "names": names if names is not None else old.get("names", {}),
        "airports": airports,
    }
    with open(OUT, "w") as f:
        json.dump(out, f, separators=(",", ":"), ensure_ascii=False)
    notes = ([", %d kept from last run" % len(kept)] if kept else []) + \
            ([", %d skipped" % len(skipped)] if skipped else [])
    print("wrote %s  (%d airports%s)" % (os.path.relpath(OUT), len(airports), "".join(notes)))


if __name__ == "__main__":
    main()
