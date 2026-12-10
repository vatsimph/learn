#!/usr/bin/env python3
"""Build docs/assets/data/airspace_zones.json for the Airspace Explorer.

Covers every airport that can be staffed on the VATPHIL network (from
VoiceChannels.txt), not just briefing airports:
  * CTR  -> real polygon from the sector file (latest NNNN.ese SECTOR/SECTORLINE)
  * ATZ  -> 5 NM circle for every tower (Class B, SFC-2000)
  * AAZ  -> 5 NM circle for every Radio/FSS (Class G, SFC-2000)
Aerodrome coordinates come from the sector file's [AIRPORT] block; names from
the briefing list where available, otherwise derived from the VATSIM callsign.
Frequencies from VoiceChannels.txt.
"""
import re, json, os, datetime

ROOT = os.path.join(os.path.dirname(__file__), "..")
SF   = os.path.join(ROOT, "..", "..", "VATPHIL-Sector-Files")
import glob
# newest AIRAC sector file pair (e.g. 2612.ese / 2612.sct)
_latest = sorted(glob.glob(os.path.join(SF, "[0-9][0-9][0-9][0-9].ese")))[-1]
AIRAC = os.path.basename(_latest)[:4]
ESE  = os.path.join(SF, AIRAC + ".ese")
SCT  = os.path.join(SF, AIRAC + ".sct")
VC   = os.path.join(SF, "RPHI", "Settings", "VoiceChannels.txt")

def dms(s):
    sign = 1 if s[0] in "NE" else -1
    r = s[1:].split(".")
    deg, mn = float(r[0]), float(r[1])
    sec = float(r[2] + "." + r[3]) if len(r) > 3 else float(r[2])
    return sign * (deg + mn / 60 + sec / 3600)

# --- names from the briefing aerodrome list (index.md) ---
idx = open(os.path.join(ROOT, "docs/briefings/index.md"), encoding="utf-8").read()
names = {}
for m in re.finditer(r'icao:\s*"(RP[A-Z]{2})".*?name:\s*"([^"]+)"', idx):
    names[m.group(1)] = m.group(2)

# --- frequencies from VoiceChannels: icao -> {suffix: (name, freq)} ---
vc = {}
for line in open(VC, encoding="utf-8", errors="ignore"):
    m = re.match(r'AG:(RP[A-Z]{2})_([A-Z0-9_]+?)\s+([^:]+):([\d.]+)', line.strip())
    if m:
        vc.setdefault(m.group(1), {})[m.group(2)] = (m.group(3).strip(), m.group(4))

# VATPHIL positions that differ from VoiceChannels.txt (callsign suffix -> (name, freq)); None removes one
VC_OVERRIDE = {"RPMG": {"TWR": ("Dipolog Tower", "123.800"), "R_TWR": None}}
for ic, ov in VC_OVERRIDE.items():
    for k, v in ov.items():
        if v is None: vc.get(ic, {}).pop(k, None)
        else: vc.setdefault(ic, {})[k] = v

def strip_cs(nm):
    return re.sub(r'\s+(Control Tower|Tower|Radio|Approach|Ground|Delivery|ATIS)$', '', nm).strip()

# fill names for staffable airports without a briefing page (from the callsign)
for ic, f in vc.items():
    if ic not in names:
        for k in ("TWR", "R_TWR", "APP"):
            if k in f:
                names[ic] = strip_cs(f[k][0]); break
        names.setdefault(ic, ic)

# VATPHIL naming conventions that differ from VoiceChannels.txt
UNIT_NAME = {("RPMY", "APP"): "Laguindingan Approach"}

def unit(icao, kinds):
    f = vc.get(icao, {})
    for k in kinds:
        if k in f:
            return (UNIT_NAME.get((icao, k), f[k][0]), f[k][1])
    return (None, None)

# --- coordinates from the sector file [AIRPORT] block ---
sct = open(SCT, encoding="utf-8", errors="replace").read()
coords, inair = {}, False
for ln in sct.splitlines():
    if ln.startswith("[AIRPORT]"): inair = True; continue
    if inair and ln.startswith("["): break
    if inair:
        m = re.match(r'^(RP[A-Z]{2})\s+\S+\s+([NS][\d.]+)\s+([EW][\d.]+)', ln)
        if m:
            try: coords[m.group(1)] = (dms(m.group(2)), dms(m.group(3)))
            except Exception: pass

# staffable airports not listed in the sector file's [AIRPORT] block (coords from AIP/OurAirports)
FALLBACK = {"RPLV": (15.4347, 121.0910), "RPUQ": (17.55472, 120.35611),
            "RPVU": (12.31083, 122.08444), "RPMJ": (6.05361, 121.01111)}
for ic, c in FALLBACK.items():
    coords.setdefault(ic, c)
# fill any remaining gaps from the briefing aerodrome list
for m in re.finditer(r'icao:\s*"(RP[A-Z]{2})".*?lat:\s*([-\d.]+),\s*lon:\s*([-\d.]+)', idx):
    coords.setdefault(m.group(1), (float(m.group(2)), float(m.group(3))))

# --- CTR polygons from the ESE ---
raw = open(ESE, encoding="utf-8", errors="replace").read()
sep_m = re.search(r'SECTOR:RPHI(.)RP', raw)
SEP = sep_m.group(1) if sep_m else "∑"
slines, cur = {}, None
for ln in raw.splitlines():
    if ln.startswith("SECTORLINE:"):
        cur = ln.split(":", 1)[1].strip(); slines[cur] = []
    elif ln.startswith("COORD:") and cur is not None:
        p = ln.split(":")
        try: slines[cur].append([dms(p[1].strip()), dms(p[2].strip())])
        except Exception: pass
    elif ln.startswith("SECTOR:") or ln.startswith("CIRCLE_SECTORLINE:"):
        cur = None

def _close(a, b, tol=1e-4):
    return abs(a[0] - b[0]) < tol and abs(a[1] - b[1]) < tol

def chain(ids):
    """Join a BORDER's sector lines end-to-end (reversing where needed) into one ring."""
    segs = [list(slines[i]) for i in (ids or []) if slines.get(i)]
    if not segs: return []
    ring = segs.pop(0)
    while segs:
        t = ring[-1]
        d, k, rev = min(((h[0]-t[0])**2 + (h[1]-t[1])**2, k, rev)
                        for k, sg in enumerate(segs) for rev, h in ((False, sg[0]), (True, sg[-1])))
        sg = segs.pop(k)
        if rev: sg = sg[::-1]
        ring += sg[1:] if _close(sg[0], t) else sg
    if not _close(ring[0], ring[-1]): ring.append(ring[0])
    return ring

ctr_poly = {}
def flush(block):
    if not block: return
    m = re.match(r'^(RP[A-Z]{2}) CTR$', block["name"])
    if m:
        ring = chain(block["border"])
        if len(ring) >= 3:
            ctr_poly[m.group(1)] = {"coords": ring, "ceil": block["ceil"]}
block = None
for ln in raw.splitlines():
    if ln.startswith("SECTOR:"):
        flush(block); block = None
        if ln.startswith("SECTOR:RPHI" + SEP):
            parts = ln[len("SECTOR:"):].split(SEP)
            name = parts[1].strip() if len(parts) > 1 else ""
            tail = parts[-1].split(":")
            ceil = int(tail[2]) if len(tail) >= 3 and tail[2].isdigit() else None
            block = {"name": name, "ceil": ceil, "border": None}
    elif block and ln.startswith("BORDER:") and block["border"] is None:
        block["border"] = [x.strip() for x in ln.split(":")[1:] if x.strip()]
flush(block)

# --- build zones ---
ZLABEL = {"ATZ": "Aerodrome Traffic Zone", "CTR": "Control Zone", "AAZ": "Aerodrome Advisory Zone"}
zones = []

for icao, info in ctr_poly.items():
    u = unit(icao, ["APP", "TWR", "R_TWR"])
    zones.append({"icao": icao, "name": names.get(icao, icao), "type": "CTR", "typeName": ZLABEL["CTR"],
                  "geom": "polygon", "coords": [[round(a, 5), round(b, 5)] for a, b in info["coords"]],
                  "class": "D", "lower": "SFC", "upper": (str(info["ceil"]) + " FT") if info["ceil"] else "1500 FT",
                  "unit": u[0], "freq": u[1]})

for icao, f in vc.items():
    if icao not in coords:
        continue
    lat, lon = coords[icao]
    if "TWR" in f:
        u = unit(icao, ["TWR"])
        zones.append({"icao": icao, "name": names.get(icao, icao), "type": "ATZ", "typeName": ZLABEL["ATZ"],
                      "geom": "circle", "center": [round(lat, 5), round(lon, 5)], "radiusNm": 5.0,
                      "class": "B", "lower": "SFC", "upper": "2000 FT", "unit": u[0], "freq": u[1]})
    if ("R_TWR" in f) and ("TWR" not in f):
        u = unit(icao, ["R_TWR"])
        zones.append({"icao": icao, "name": names.get(icao, icao), "type": "AAZ", "typeName": ZLABEL["AAZ"],
                      "geom": "circle", "center": [round(lat, 5), round(lon, 5)], "radiusNm": 5.0,
                      "class": "G", "lower": "SFC", "upper": "2000 FT", "unit": u[0], "freq": u[1]})

# link each aerodrome to its briefing page when one exists (relative to /briefings/airspace/)
brief = {}
for path in glob.glob(os.path.join(ROOT, "docs", "briefings", "*", "RP??", "index.md")):
    region, icao = path.split(os.sep)[-3:-1]
    brief[icao] = "../" + region + "/" + icao + "/"
for z in zones:
    if z["icao"] in brief: z["brief"] = brief[z["icao"]]
out_airac = AIRAC

zones.sort(key=lambda z: (z["icao"], {"CTR": 0, "ATZ": 1, "AAZ": 2}[z["type"]]))
out = {"_about": "Airspace Explorer zones. CTR = polygon from " + AIRAC + ".ese; ATZ/AAZ = 5 NM circles. Coords from " + AIRAC + ".sct [AIRPORT]; freq from VoiceChannels.txt. Covers every staffable VATPHIL airport.",
       "airac": out_airac,
       "generated": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
       "zones": zones}
json.dump(out, open(os.path.join(ROOT, "docs/assets/data/airspace_zones.json"), "w"), ensure_ascii=False, indent=0)
from collections import Counter
print("wrote", len(zones), "zones:", dict(Counter(z["type"] for z in zones)),
      "| airports:", len(set(z["icao"] for z in zones)))
print("no freq:", [z["icao"] + ":" + z["type"] for z in zones if not z["freq"]])
