#!/usr/bin/env python3
"""Build docs/assets/data/tmas.json (Airspace Explorer TMA layer) from the
newest EuroScope sector file (NNNN.ese).

Every `SECTOR:RPHI∑XXXX TMA` / `XXXX SUB TMA` block becomes one polygon: its
BORDER sector lines are chained end-to-end into a closed ring. Vertical limits
come from the SECTOR line, the controlling unit/frequency from VoiceChannels.txt.
"""
import glob, json, os, re, datetime

ROOT = os.path.join(os.path.dirname(__file__), "..")
SF = os.path.join(ROOT, "..", "..", "VATPHIL-Sector-Files")
ESE = sorted(glob.glob(os.path.join(SF, "[0-9][0-9][0-9][0-9].ese")))[-1]
AIRAC = os.path.basename(ESE)[:4]
VC = os.path.join(SF, "RPHI", "Settings", "VoiceChannels.txt")
OUT = os.path.join(ROOT, "docs", "assets", "data", "tmas.json")

# Published lower limits where the .ese floor is a VATSIM split, not the real TMA floor
LOWER_OVERRIDE = {"RPLL": 1500}
# VATPHIL naming conventions that differ from VoiceChannels.txt
UNIT_NAME = {"RPMY": "Laguindingan Approach"}


def dms(s):
    sign = 1 if s[0] in "NE" else -1
    r = s[1:].split(".")
    deg, mn = float(r[0]), float(r[1])
    sec = float(r[2] + "." + r[3]) if len(r) > 3 else float(r[2])
    return sign * (deg + mn / 60 + sec / 3600)


def fl(ft):
    return "SFC" if ft == 0 else ("FL%03d" % (ft // 100) if ft >= 11000 else "%d FT" % ft)


vc = {}
for line in open(VC, encoding="utf-8", errors="ignore"):
    m = re.match(r"AG:(RP[A-Z]{2})_([A-Z0-9_]+?)\s+([^:]+):([\d.]+)", line.strip())
    if m:
        vc.setdefault(m.group(1), {})[m.group(2)] = (m.group(3).strip(), m.group(4))

raw = open(ESE, encoding="utf-8", errors="replace").read().splitlines()

lines, cur = {}, None
for ln in raw:
    if ln.startswith("SECTORLINE:"):
        cur = ln.split(":", 1)[1].strip(); lines[cur] = []
    elif ln.startswith("COORD:") and cur is not None:
        p = ln.split(":")
        try: lines[cur].append((dms(p[1].strip()), dms(p[2].strip())))
        except Exception: pass
    elif ln.startswith(("SECTOR:", "CIRCLE_SECTORLINE:")) or ln.startswith("["):
        cur = None


def close(a, b, tol=1e-4):
    return abs(a[0] - b[0]) < tol and abs(a[1] - b[1]) < tol


def chain(ids):
    segs = [list(lines[i]) for i in ids if i in lines and lines[i]]
    if not segs: return []
    ring = segs.pop(0)
    while segs:
        tail = ring[-1]
        best = None
        for k, s in enumerate(segs):
            for rev in (False, True):
                head = s[-1] if rev else s[0]
                d = (head[0] - tail[0]) ** 2 + (head[1] - tail[1]) ** 2
                if best is None or d < best[0]: best = (d, k, rev)
        _, k, rev = best
        s = segs.pop(k)
        if rev: s = s[::-1]
        ring += s[1:] if close(s[0], tail) else s
    if not close(ring[0], ring[-1]): ring.append(ring[0])
    return ring


feats = []
block = None


def flush(b):
    if not b or not b["border"]: return
    m = re.match(r"^(RP[A-Z]{2}) (SUB )?TMA$", b["name"])
    if not m: return
    icao, sub = m.group(1), bool(m.group(2))
    ring = chain(b["border"])
    if len(ring) < 4: return
    app = vc.get(icao, {}).get("APP", (None, None))
    unit = UNIT_NAME.get(icao) or app[0] or (icao + " Approach")
    lower = LOWER_OVERRIDE.get(icao, b["lo"])
    feats.append({"type": "Feature",
                  "properties": {"id": icao, "name": unit.replace(" Approach", " SUB-TMA") if sub else unit,
                                 "unit": unit, "freq": app[1], "lower": fl(lower), "upper": fl(b["hi"])},
                  "geometry": {"type": "Polygon",
                               "coordinates": [[[round(lon, 6), round(lat, 6)] for lat, lon in ring]]}})


for ln in raw:
    if ln.startswith("SECTOR:"):
        flush(block); block = None
        parts = ln[len("SECTOR:"):].split("∑")
        if parts[0] == "RPHI" and len(parts) >= 4:
            tail = parts[-1].split(":")
            block = {"name": parts[1].strip(), "lo": int(tail[1]), "hi": int(tail[2]), "border": None}
    elif block and ln.startswith("BORDER:") and block["border"] is None:
        block["border"] = [x.strip() for x in ln.split(":")[1:] if x.strip()]
flush(block)

feats.sort(key=lambda f: (f["properties"]["id"], f["properties"]["name"]))
json.dump({"type": "FeatureCollection",
           "_about": "TMAs from " + AIRAC + ".ese (chained BORDER sector lines); unit/freq from VoiceChannels.txt",
           "generated": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
           "features": feats}, open(OUT, "w"), separators=(",", ":"))
print("AIRAC", AIRAC, "wrote", len(feats), "TMAs:",
      [(f["properties"]["name"], f["properties"]["lower"], f["properties"]["upper"], f["properties"]["freq"],
        len(f["geometry"]["coordinates"][0])) for f in feats])
