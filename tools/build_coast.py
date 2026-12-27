#!/usr/bin/env python3
"""Build docs/assets/data/coast.json (the Airspace Explorer's coastline) from
the newest EuroScope sector file (NNNN.sct): every COLOR_Coastline segment in
[GEO], joined end to end and thinned to about 100 m.

{"airac": "2613", "lines": [[lat, lon, dlat, dlon, ...], ...]} in 1/10000 degree,
each point after the first as the step from the one before. A line that ends
where it starts is an island.
"""
import glob, json, math, os, re

ROOT = os.path.join(os.path.dirname(__file__), "..")
SCT = sorted(glob.glob(os.path.join(ROOT, "..", "..", "VATPHIL-Sector-Files", "[0-9][0-9][0-9][0-9].sct")))[-1]
OUT = os.path.join(ROOT, "docs", "assets", "data", "coast.json")
TOL = 0.0009   # degrees
POINT = re.compile(r"([NS])(\d+)\.(\d+)\.(\d+\.\d+)\s+([EW])(\d+)\.(\d+)\.(\d+\.\d+)")


def deg(h, d, m, s):
    return (1 if h in "NE" else -1) * (int(d) + int(m) / 60 + float(s) / 3600)


def thin(p):
    """Douglas-Peucker, without recursion."""
    keep = {0, len(p) - 1}
    todo = [(0, len(p) - 1)]
    while todo:
        a, b = todo.pop()
        (ay, ax), (by, bx) = p[a], p[b]
        n = math.hypot(by - ay, bx - ax)
        far, at = 0, None
        for i in range(a + 1, b):
            y, x = p[i]
            d = abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / n if n else math.hypot(y - ay, x - ax)
            if d > far:
                far, at = d, i
        if at and far > TOL:
            keep |= {at}
            todo += [(a, at), (at, b)]
    return [p[i] for i in sorted(keep)]


lines, sec = [], ""
for raw in open(SCT, encoding="latin-1"):
    if raw.startswith("["):
        sec = raw.strip()
    if sec != "[GEO]" or "COLOR_Coastline" not in raw:
        continue
    pts = [(round(deg(*g[:4]), 5), round(deg(*g[4:]), 5)) for g in POINT.findall(raw)]
    if len(pts) != 2 or pts[0] == pts[1]:
        continue
    if lines and lines[-1][-1] == pts[0]:
        lines[-1].append(pts[1])
    else:
        lines.append(pts)

# join pieces that meet at their ends
starts = {}
for l in lines:
    starts.setdefault(l[0], []).append(l)
done, joined = set(), []
ends = {l[-1] for l in lines if l[0] != l[-1]}
for l in sorted(lines, key=lambda l: l[0] in ends):
    if id(l) in done:
        continue
    done.add(id(l))
    whole = list(l)
    while whole[0] != whole[-1]:
        nxt = next((m for m in starts.get(whole[-1], []) if id(m) not in done), None)
        if not nxt:
            break
        done.add(id(nxt))
        whole += nxt[1:]
    joined.append(whole)

out, n, shut = [], 0, 0
for l in joined:
    t = [(round(y * 1e4), round(x * 1e4)) for y, x in thin(l)]
    if len(t) < 3 and l[0] == l[-1]:
        continue
    flat = list(t[0])
    for a, b in zip(t, t[1:]):
        flat += [b[0] - a[0], b[1] - a[1]]
    out.append(flat)
    n += len(t)
    shut += t[0] == t[-1]
json.dump({"_about": "Coastline from %s, made by tools/build_coast.py" % os.path.basename(SCT), "airac": os.path.basename(SCT)[:4], "lines": out},
          open(OUT, "w"), separators=(",", ":"))
print("%d lines (%d closed), %d points, %d KB" % (len(out), shut, n, os.path.getsize(OUT) // 1024))
