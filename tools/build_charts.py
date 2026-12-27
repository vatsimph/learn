#!/usr/bin/env python3
"""Bake the vatphil.com chart lists into a static JSON for the chart pickers.

The lists are the ones staff keep on the portal (Website page), which is also
where vatphil.com/charts gets them:  https://portal.vatphil.com/api/public/website
(The list inside the vatphil.com/charts page itself is only a starting copy that
the browser replaces, so it must not be used here: it lags behind.)

javascripts/charts.js reads the portal too, live in the visitor's browser. This
file is what it falls back on when the portal doesn't answer, and adds what the
portal doesn't have: which aerodromes have a briefing here, and the SIDs and
STARs on each chart (vatphil.com's routes.json), so a search for "CAB2R" works.

Output: docs/assets/data/charts.json
  { generated, source,
    aero:{ ICAO:{ name, city, region, brief? } },
    routes:{ chart id:"CAB2R CAB2V ..." },
    airports:{ ICAO:[ [category, [[id, name, url], ...]], ... ] } }
  category is one of airport, departure, arrival, approach, circuit, area.

Re-run to refresh:  venv/bin/python tools/build_charts.py
If the portal can't be read, nothing is written and the exit code is 1.

  --check-live [URL]   don't write anything: compare the portal with the lists
                       already published on learn.vatphil.com and report
                       whether they differ (used by the 5-minute
                       .github/workflows/charts-watch.yaml, which only starts a
                       site build when they do).
"""
import glob, json, os, subprocess, sys
from datetime import datetime, timezone

ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT = os.path.join(ROOT, "docs", "assets", "data", "charts.json")
PORTAL = "https://portal.vatphil.com/api/public/website"
ROUTES = "https://vatphil.com/assets/data/routes.json"
LIVE = "https://learn.vatphil.com/assets/data/charts.json"
CAT_ORDER = ["airport", "departure", "arrival", "approach", "circuit", "area"]


def get_json(url):
    # learn.vatphil.com/assets/data may only be read from our own pages (a Cloudflare rule checks the
    # Referer); without it --check-live would be refused, and take that for "nothing changed"
    r = subprocess.run(["curl", "-sSL", "--fail", "--max-time", "30", "-A", "Mozilla/5.0",
                        "-e", "https://learn.vatphil.com/", url],
                       capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(r.stderr.strip()[:200])
    return json.loads(r.stdout)


def fetch_lists():
    """(airports, aerodromes) from the portal."""
    d = get_json(PORTAL)
    airports = {}
    for icao, items in sorted((d.get("charts") or {}).items()):
        by = {}
        for c in items:
            if str(c.get("url", "")).startswith("https://"):
                by.setdefault(c.get("cat") or "area", []).append([c["id"], " ".join(str(c["name"]).split()), c["url"]])
        cats = [[k, by[k]] for k in CAT_ORDER if k in by] + [[k, v] for k, v in by.items() if k not in CAT_ORDER]
        if cats:
            airports[icao.upper()] = cats
    if not airports:
        raise RuntimeError("the portal listed no charts")
    return airports, d.get("aerodromes") or {}


def briefings():
    """ICAO -> path under /briefings/, for aerodromes with a page here."""
    out = {}
    for p in glob.glob(os.path.join(ROOT, "docs", "briefings", "*", "RP??", "index.md")):
        region, icao = p.split(os.sep)[-3:-1]
        out[icao] = "%s/%s" % (region, icao)
    return out


def charts_of(cats):
    return {c[0]: c[1:] for _, items in cats for c in items}


def report(old, new):
    for icao in sorted(set(old) | set(new)):
        o, n = charts_of(old.get(icao, [])), charts_of(new.get(icao, []))
        parts = [("added", len(n.keys() - o.keys())), ("changed", sum(o[k] != n[k] for k in n.keys() & o.keys())),
                 ("removed", len(o.keys() - n.keys()))]
        said = ", ".join("%d %s" % (count, label) for label, count in parts if count)
        if said:
            print("  %s: %d charts (%s)" % (icao, len(n), said), file=sys.stderr)


def check_live(url):
    """Does the portal differ from the published lists? Prints the verdict and,
    under GitHub Actions, sets the step output `changed`. Anything that can't be
    read counts as unchanged, so an outage on either site never starts a build."""
    changed = False
    try:
        changed = fetch_lists()[0] != get_json(url).get("airports", {})
        print("chart lists %s the published ones" % ("DIFFER from" if changed else "match"))
    except (RuntimeError, ValueError) as e:
        print("could not compare the lists (%s) — treating as unchanged" % e, file=sys.stderr)
    out = os.environ.get("GITHUB_OUTPUT")
    if out:
        with open(out, "a") as f:
            f.write("changed=%s\n" % ("true" if changed else "false"))


def main():
    if "--check-live" in sys.argv:
        nxt = sys.argv[sys.argv.index("--check-live") + 1:][:1]
        return check_live(nxt[0] if nxt and "://" in nxt[0] else LIVE)
    try:
        with open(OUT, encoding="utf-8") as f:
            old = json.load(f)
    except (OSError, ValueError):
        old = {}
    try:
        airports, aerodromes = fetch_lists()
    except (RuntimeError, ValueError) as e:
        sys.exit("portal: %s — keeping the existing %s" % (e, os.path.relpath(OUT)))
    try:
        routes = get_json(ROUTES)
    except (RuntimeError, ValueError) as e:
        print("  routes.json: %s — kept the previous one" % e, file=sys.stderr)
        routes = old.get("routes", {})
    brief = briefings()
    aero = {}
    for icao in airports:
        a = aerodromes.get(icao) or {}
        aero[icao] = {"name": a.get("name") or icao, "city": a.get("city") or "", "region": a.get("region") or ""}
        if icao in brief:
            aero[icao]["brief"] = brief[icao]
    report(old.get("airports", {}), airports)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump({"generated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
                   "source": "https://vatphil.com/charts", "aero": aero, "routes": routes, "airports": airports},
                  f, separators=(",", ":"), ensure_ascii=False)
    print("wrote %s  (%d charts, %d aerodromes)" % (
        os.path.relpath(OUT), sum(len(charts_of(c)) for c in airports.values()), len(airports)))


if __name__ == "__main__":
    main()
