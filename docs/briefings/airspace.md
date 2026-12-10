---
hide:
  - navigation
  - toc
---

# Airspace Explorer

Every control zone, traffic zone, advisory zone and terminal area in the Manila FIR, built from the current VATPHIL sector file. Search for an aerodrome or click any area for its class, vertical limits and controlling frequency. Link straight to an aerodrome with `#RPUY` on the end of this page's address.

<div id="ax-root">
<div class="ax-stats" id="ax-stats" aria-live="polite"></div>
<div class="ax-toolbar">
  <label class="ax-search">
    <span class="ax-vh">Search aerodromes</span>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.7 4.7-1.4 1.4-4.7-4.7A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z"/></svg>
    <input id="ax-q" type="search" placeholder="ICAO, name or frequency" autocomplete="off" spellcheck="false">
  </label>
  <div class="ax-layers" id="ax-layers" role="group" aria-label="Map layers"></div>
</div>
<div class="ax-shell">
  <div class="ax-mapwrap">
    <div id="airspace-map" class="ax-map" role="region" aria-label="Map of Manila FIR airspace"></div>
    <button type="button" class="ax-reset" id="ax-reset" aria-label="Reset map view">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7Z"/></svg>
      <span>Whole FIR</span>
    </button>
  </div>
  <aside class="ax-panel" aria-label="Airspace details">
    <div class="ax-detail" id="ax-detail">
      <p class="ax-empty">Select an aerodrome from the list or click an area on the map to see its airspace stack.</p>
    </div>
    <div class="ax-listhead"><span id="ax-count">Aerodromes</span></div>
    <ul class="ax-list" id="ax-list"></ul>
  </aside>
</div>
</div>


## Airspace classification

Classes of airspace in the Manila FIR, as published in the AIP.

| Class | Airspace | Levels |
|:---:|---|:---:|
| A | Manila FIR Upper Control Area (except special use airspace) | FL200 – UNL |
| A | Oceanic airspace | Lower limit – UNL |
| A | ATS routes outside TMA | MEA – UNL |
| A | ATS routes inside TMA at FL160 and above | FL160 – FL200 |
| D | ATS routes inside TMA below FL160 | 1500 FT – below FL160 |
| D | TMA | 1500 FT – FL200 |
| D | Control zones (CTRs) | SFC – upper limit |
| B | Aerodrome traffic zones (ATZs) | SFC – upper limit |
| G | Aerodrome advisory zones (AAZs) | SFC – upper limit |
| G | Uncontrolled airspace | Nil |

<style>
#ax-root {
  --ax-radius: 12px;
  --ax-line: var(--md-default-fg-color--lightest);
  --ax-surface: var(--md-code-bg-color);
  --ax-muted: var(--md-default-fg-color--light);
  --ax-accent: var(--md-accent-fg-color);
  --ax-ease: cubic-bezier(.2,.7,.2,1);
  margin-top: 1rem;
}
.ax-vh { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }

/* stat strip */
.ax-stats { display:flex; flex-wrap:wrap; gap:6px 18px; margin-bottom:.8rem; font-size:.72rem; color:var(--ax-muted); }
.ax-stats b { color:var(--md-default-fg-color); font-size:.86rem; font-variant-numeric:tabular-nums; margin-right:4px; }

/* toolbar */
.ax-toolbar { display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-bottom:10px; }
.ax-search {
  flex:1 1 240px; display:flex; align-items:center; gap:8px; min-height:42px; padding:0 12px;
  background:var(--ax-surface); border:1px solid var(--ax-line); border-radius:10px;
  transition:border-color .15s var(--ax-ease), box-shadow .15s var(--ax-ease);
}
.ax-search:focus-within { border-color:var(--ax-accent); box-shadow:0 0 0 3px color-mix(in srgb, var(--ax-accent) 22%, transparent); }
.ax-search svg { width:18px; height:18px; fill:var(--ax-muted); flex:none; }
.ax-search input { flex:1; min-width:0; border:0; background:transparent; color:var(--md-default-fg-color); font:inherit; font-size:.8rem; outline:none; padding:10px 0; }
.ax-layers { display:flex; flex-wrap:wrap; gap:6px; }
.ax-chip {
  display:inline-flex; align-items:center; gap:7px; min-height:36px; padding:0 12px 0 10px; cursor:pointer;
  font:inherit; font-size:.7rem; font-weight:600; color:var(--ax-muted);
  background:transparent; border:1px solid var(--ax-line); border-radius:999px;
  transition:background .15s var(--ax-ease), color .15s var(--ax-ease), border-color .15s var(--ax-ease);
}
.ax-chip i { width:11px; height:11px; border-radius:3px; border:2px solid var(--c); background:transparent; transition:background .15s; }
.ax-chip small { font-size:.62rem; font-weight:700; opacity:.7; font-variant-numeric:tabular-nums; }
.ax-chip[aria-pressed="true"] { color:var(--md-default-fg-color); background:var(--ax-surface); border-color:color-mix(in srgb, var(--c) 55%, transparent); }
.ax-chip[aria-pressed="true"] i { background:color-mix(in srgb, var(--c) 45%, transparent); }
.ax-chip:hover { border-color:var(--c); }
.ax-chip:focus-visible, .ax-row:focus-visible, .ax-reset:focus-visible, .ax-detail a:focus-visible, .ax-x:focus-visible { outline:2px solid var(--ax-accent); outline-offset:2px; }

/* shell */
.ax-shell { display:grid; grid-template-columns:minmax(0,1fr) 340px; gap:12px; height:min(78vh, 720px); min-height:520px; }
.ax-mapwrap { position:relative; min-height:0; }
.ax-map { position:absolute; inset:0; border-radius:var(--ax-radius); border:1px solid var(--ax-line); overflow:hidden; z-index:1; background:#1b1f24; }
.ax-reset {
  position:absolute; z-index:500; left:12px; bottom:12px; display:inline-flex; align-items:center; gap:6px; min-height:36px; padding:0 12px;
  font:inherit; font-size:.68rem; font-weight:700; letter-spacing:.02em; color:#e8edf3; cursor:pointer;
  background:rgba(22,27,34,.92); border:1px solid rgba(255,255,255,.14); border-radius:8px;
  transition:background .15s var(--ax-ease);
}
.ax-reset:hover { background:rgba(36,43,54,.96); }
.ax-reset svg { width:15px; height:15px; fill:currentColor; }
.ax-panel { display:flex; flex-direction:column; min-height:0; border:1px solid var(--ax-line); border-radius:var(--ax-radius); background:var(--md-default-bg-color); overflow:hidden; }

/* detail card */
.ax-detail { padding:14px 16px; border-bottom:1px solid var(--ax-line); flex:none; max-height:62%; overflow:auto; }
.ax-empty { margin:0; font-size:.72rem; color:var(--ax-muted); line-height:1.55; }
.ax-dh { display:flex; align-items:flex-start; justify-content:space-between; gap:8px; }
.ax-dh h2 { margin:0 !important; font-size:1.05rem !important; font-weight:800; letter-spacing:.01em; line-height:1.2; }
.ax-dh p { margin:2px 0 0; font-size:.72rem; color:var(--ax-muted); }
.ax-x { flex:none; width:32px; height:32px; display:grid; place-items:center; border:0; border-radius:8px; background:transparent; color:var(--ax-muted); cursor:pointer; }
.ax-x:hover { background:var(--ax-surface); color:var(--md-default-fg-color); }
.ax-x svg { width:16px; height:16px; fill:currentColor; }
.ax-stack { list-style:none; margin:12px 0 0 !important; padding:0 !important; display:flex; flex-direction:column; gap:8px; }
.ax-stack li { margin:0 !important; padding:9px 10px; border-radius:9px; background:var(--ax-surface); border-left:3px solid var(--c); }
.ax-zt { display:flex; align-items:center; gap:7px; font-size:.74rem; font-weight:700; }
.ax-zt .ax-cls { margin-left:auto; }
.ax-zm { display:flex; flex-wrap:wrap; gap:2px 12px; margin-top:3px; font-size:.68rem; color:var(--ax-muted); font-variant-numeric:tabular-nums; }
.ax-zm b { color:var(--md-default-fg-color); font-weight:700; }
.ax-bar { position:relative; height:5px; margin-top:7px; border-radius:3px; background:color-mix(in srgb, var(--md-default-fg-color) 8%, transparent); }
.ax-bar span { position:absolute; top:0; bottom:0; border-radius:3px; background:var(--c); }
.ax-scale { display:flex; justify-content:space-between; margin-top:6px; font-size:.58rem; color:var(--ax-muted); font-variant-numeric:tabular-nums; }
.ax-cls { display:inline-block; font-size:.6rem; font-weight:800; line-height:1; padding:4px 6px; border-radius:5px; color:#fff; letter-spacing:.03em; }
.ax-brief { display:inline-flex; align-items:center; gap:5px; margin-top:12px; font-size:.72rem; font-weight:700; }

#ax-root ul.ax-stack, #ax-root ul.ax-list { list-style:none !important; }
#ax-root ul.ax-stack > li, #ax-root ul.ax-list > li { list-style:none !important; margin-left:0 !important; }
#ax-root ul.ax-stack > li::marker, #ax-root ul.ax-list > li::marker { content:""; }
/* aerodrome list */
.ax-listhead { flex:none; padding:10px 16px 6px; font-size:.62rem; font-weight:800; letter-spacing:.08em; text-transform:uppercase; color:var(--ax-muted); }
.ax-list { list-style:none; margin:0 !important; padding:0 8px 8px !important; overflow:auto; flex:1; min-height:0; }
.ax-list li { margin:0 !important; }
.ax-row {
  width:100%; display:grid; grid-template-columns:3.4em 1fr auto; align-items:center; gap:10px; min-height:44px; padding:6px 8px;
  border:0; border-radius:8px; background:transparent; color:inherit; font:inherit; text-align:left; cursor:pointer;
  transition:background .12s var(--ax-ease);
}
.ax-row:hover { background:var(--ax-surface); }
.ax-row[aria-current="true"] { background:color-mix(in srgb, var(--ax-accent) 16%, transparent); }
.ax-row .ic { white-space:nowrap; font-size:.74rem; font-weight:800; letter-spacing:.03em; }
.ax-row .nm { font-size:.72rem; color:var(--ax-muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ax-tags { display:flex; gap:3px; }
.ax-tags span { font-size:.56rem; font-weight:800; padding:2px 5px; border-radius:4px; color:var(--c); background:color-mix(in srgb, var(--c) 14%, transparent); letter-spacing:.03em; }
.ax-none { padding:16px 8px; font-size:.72rem; color:var(--ax-muted); }

.ax-map path.leaflet-interactive:focus { outline: none; }
/* map labels + hover tips */
.ax-lbl { font-size:.62rem; font-weight:800; color:#eef3f8; letter-spacing:.05em; white-space:nowrap; text-shadow:0 0 3px #000,0 0 3px #000,0 0 2px #000; width:auto !important; height:auto !important; margin-left:7px; margin-top:-7px; pointer-events:none; }
.ax-tip { background:rgba(18,22,29,.94); border:1px solid rgba(255,255,255,.12); color:#eef2f6; font-size:.68rem; font-weight:600; padding:3px 8px; border-radius:6px; box-shadow:0 4px 14px rgba(0,0,0,.35); }
.ax-tip::before { display:none; }
.ax-map .leaflet-bar { border:1px solid rgba(255,255,255,.14) !important; border-radius:8px; overflow:hidden; box-shadow:none; }
.ax-map .leaflet-bar a { background:rgba(22,27,34,.92); color:#e8edf3; border-color:rgba(255,255,255,.12); width:34px; height:34px; line-height:34px; }
.ax-map .leaflet-bar a:hover { background:rgba(36,43,54,.96); }
.ax-map .leaflet-control-attribution { background:rgba(22,27,34,.75); color:#aab4c0; font-size:.55rem; }
.ax-map .leaflet-control-attribution a { color:#cfd8e2; }

@media (max-width: 960px) {
  .ax-shell { grid-template-columns:1fr; height:auto; min-height:0; }
  .ax-mapwrap { height:62vh; min-height:380px; }
  .ax-panel { max-height:none; }
  .ax-detail { max-height:none; }
  .ax-list { max-height:360px; }
}
@media (prefers-reduced-motion: reduce) {
  #ax-root * { transition:none !important; }
}
</style>

<script>
(function () {
  // layer colours  [stroke/fill]
  var COL = { tma:"#a883ff", CTR:"#f0953e", ATZ:"#5a9bed", AAZ:"#44c07d", sector:"#e6c25a", fir:"#c3ccd6" };
  var CLSCOL = { A:"#b03a3a", B:"#2f6fb0", C:"#2f8f8f", D:"#6a4ea8", E:"#6b7280", F:"#6b7280", G:"#3f8f55" };
  var LAYERS = [
    { key:"CTR", label:"Control zones", on:true },
    { key:"ATZ", label:"Traffic zones", on:true },
    { key:"AAZ", label:"Advisory zones", on:true },
    { key:"tma", label:"Terminal areas", on:true },
    { key:"sector", label:"ACC sectors", on:false }
  ];
  var TYPE_NAME = { tma:"Terminal Control Area", CTR:"Control Zone", ATZ:"Aerodrome Traffic Zone", AAZ:"Aerodrome Advisory Zone" };
  var REDUCED = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FIR_VIEW = { center:[12.6, 122.9], zoom:6 };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]; }); }
  function cls(c) { return '<span class="ax-cls" style="background:' + (CLSCOL[c] || "#6b7280") + '">Class ' + esc(c) + '</span>'; }
  // altitude string -> feet, for the vertical-profile bar
  function ft(s) {
    if (!s || /SFC|GND/i.test(s)) return 0;
    var m = /FL\s*(\d+)/i.exec(s); if (m) return +m[1] * 100;
    m = /([\d,]+)/.exec(s); return m ? +m[1].replace(/,/g, "") : 0;
  }
  var TOP = 20000;
  function pos(f) { return Math.sqrt(Math.min(f, TOP) / TOP) * 100; }   // sqrt scale keeps low zones readable

  function run() {
    var L = window.L, el = document.getElementById("airspace-map");
    if (!L || !el || el._leaflet_id) return;

    var map = L.map(el, { center:FIR_VIEW.center, zoom:FIR_VIEW.zoom, zoomControl:true, attributionControl:true, zoomSnap:0.5 });
    map.zoomControl.setPosition("topright");
    L.tileLayer("https://services.arcgisonline.com/arcgis/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
      { attribution:'Tiles &copy; <a href="https://www.esri.com/">Esri</a>', maxZoom:16 }).addTo(map);

    var groups = { fir:L.layerGroup().addTo(map), sector:L.layerGroup(), tma:L.layerGroup(), CTR:L.layerGroup(), ATZ:L.layerGroup(), AAZ:L.layerGroup() };
    var labels = L.layerGroup();
    var byIcao = {};       // icao -> { icao, name, brief, zones:[{type, cls, lower, upper, unit, freq, radiusNm, layer}] }
    var shapes = [];       // { layer, base:{weight,fillOpacity}, icao }
    var selected = null;
    var allBounds = L.latLngBounds([]);
    function home(anim) {
      if (allBounds.isValid()) map.fitBounds(allBounds, { padding:[16, 16], animate:anim });
      else map.setView(FIR_VIEW.center, FIR_VIEW.zoom, { animate:anim });
    }

    function j(n) { return fetch("../../assets/data/" + n).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
    function tip(t) { return [t, { direction:"top", className:"ax-tip", opacity:1, sticky:true, offset:[0, -6] }]; }

    function addShape(layer, group, base, icao, onClick) {
      layer.setStyle(base);
      layer.on("mouseover", function () { if (!isSel(icao)) layer.setStyle({ weight:base.weight + 1.4, fillOpacity:Math.min(base.fillOpacity + 0.14, 0.4) }); });
      layer.on("mouseout", function () { if (!isSel(icao)) layer.setStyle(base); });
      layer.on("click", function (e) { L.DomEvent.stopPropagation(e); onClick(); });
      shapes.push({ layer:layer, base:base, icao:icao });
      layer.addTo(group);
    }
    function isSel(icao) { return selected && icao && selected === icao; }
    function paint() {
      shapes.forEach(function (s) {
        if (!s.icao) return;
        if (selected === s.icao) { s.layer.setStyle({ weight:s.base.weight + 1.8, fillOpacity:Math.min(s.base.fillOpacity + 0.16, 0.38), dashArray:null }); if (s.layer.bringToFront) s.layer.bringToFront(); }
        else s.layer.setStyle(s.base);
      });
    }
    function aero(icao, name) {
      return byIcao[icao] || (byIcao[icao] = { icao:icao, name:name || icao, zones:[], brief:null, center:null, bounds:L.latLngBounds([]) });
    }

    Promise.all([j("mnl_boundary.json"), j("mnl_sectors.json"), j("tmas.json"), j("airspace_zones.json")]).then(function (res) {
      var fir = res[0], acc = res[1], tmas = res[2], az = res[3];
      var nSec = 0, nTma = 0;

      if (fir) L.geoJSON(fir, { interactive:false, style:{ color:COL.fir, weight:1.4, dashArray:"6 5", fill:false, opacity:.8 } }).addTo(groups.fir);

      // ACC sectors: larger first so smaller sit on top
      if (acc && acc.features) {
        var area = function (f) { var b = L.geoJSON(f).getBounds(); return (b.getNorth() - b.getSouth()) * (b.getEast() - b.getWest()); };
        acc.features.slice().sort(function (a, b) { return area(b) - area(a); }).forEach(function (ft_) {
          var p = ft_.properties; nSec++;
          L.geoJSON(ft_).eachLayer(function (ly) {
            ly.bindTooltip.apply(ly, tip(esc(p.id) + " · " + esc(p.freq)));
            addShape(ly, groups.sector, { color:COL.sector, weight:1, fillColor:COL.sector, fillOpacity:0.04 }, null, function () { showSector(p); });
          });
        });
      }

      if (tmas && tmas.features) {
        tmas.features.forEach(function (ft_) {
          var p = ft_.properties, a = aero(p.id); nTma++;
          a.zones.push({ type:"tma", cls:"D", name:p.name, lower:p.lower || "1500 FT", upper:p.upper || "FL200", unit:p.unit || p.name, freq:p.freq });
          L.geoJSON(ft_).eachLayer(function (ly) {
            ly.bindTooltip.apply(ly, tip(esc(p.name) + " · TMA"));
            addShape(ly, groups.tma, { color:COL.tma, weight:1.3, fillColor:COL.tma, fillOpacity:0.07 }, p.id, function () { select(p.id, false); });
            a.tmaBounds = (a.tmaBounds || L.latLngBounds([])).extend(ly.getBounds());
          });
        });
      }

      var counts = { CTR:0, ATZ:0, AAZ:0, tma:nTma, sector:nSec };
      if (az && az.zones) {
        az.zones.forEach(function (z) {
          var a = aero(z.icao, z.name); a.name = z.name; if (z.brief) a.brief = z.brief; counts[z.type]++;
          var fo = z.type === "CTR" ? 0.08 : 0.13, base = { color:COL[z.type], weight:1.4, fillColor:COL[z.type], fillOpacity:fo }, sh;
          if (z.geom === "polygon") sh = L.polygon(z.coords);
          else { sh = L.circle(z.center, { radius:z.radiusNm * 1852 }); a.center = a.center || z.center; }
          a.zones.push({ type:z.type, cls:z["class"], lower:z.lower, upper:z.upper, unit:z.unit, freq:z.freq, radiusNm:z.geom === "circle" ? z.radiusNm : null });
          sh.bindTooltip.apply(sh, tip(esc(z.icao) + " " + z.type + " · " + esc(z.freq)));
          addShape(sh, groups[z.type], base, z.icao, function () { select(z.icao, false); });
          a.bounds.extend(z.geom === "polygon" ? L.latLngBounds(z.coords) : L.latLng(z.center).toBounds(z.radiusNm * 1852 * 2));
        });
      }

      // ICAO labels (one per aerodrome) when zoomed in
      Object.keys(byIcao).forEach(function (ic) {
        var a = byIcao[ic], c = a.center || (a.bounds.isValid() ? a.bounds.getCenter() : null);
        if (c) L.marker(c, { icon:L.divIcon({ className:"ax-lbl", html:ic, iconSize:null }), interactive:false, keyboard:false }).addTo(labels);
      });
      function syncLabels() { if (map.getZoom() >= 7) labels.addTo(map); else map.removeLayer(labels); }
      map.on("zoomend", syncLabels); syncLabels();

      // layer chips
      var bar = document.getElementById("ax-layers");
      bar.innerHTML = LAYERS.map(function (l) {
        return '<button type="button" class="ax-chip" style="--c:' + COL[l.key] + '" data-k="' + l.key + '" aria-pressed="' + l.on + '"><i></i>' + l.label + ' <small>' + counts[l.key] + '</small></button>';
      }).join("");
      LAYERS.forEach(function (l) { if (l.on) groups[l.key].addTo(map); });
      bar.addEventListener("click", function (e) {
        var b = e.target.closest(".ax-chip"); if (!b) return;
        var on = b.getAttribute("aria-pressed") !== "true", g = groups[b.dataset.k];
        b.setAttribute("aria-pressed", on);
        if (on) g.addTo(map); else map.removeLayer(g);
        restack();
      });
      // keep small zones clickable above big ones
      function restack() { ["sector", "tma", "CTR", "AAZ", "ATZ"].forEach(function (k) { if (map.hasLayer(groups[k])) groups[k].eachLayer(function (l) { if (l.bringToFront) l.bringToFront(); }); }); paint(); }
      restack();

      document.getElementById("ax-stats").innerHTML =
        '<span><b>' + Object.keys(byIcao).length + '</b>aerodromes</span>' +
        '<span><b>' + counts.CTR + '</b>control zones</span>' +
        '<span><b>' + nTma + '</b>terminal areas</span>' +
        '<span><b>' + nSec + '</b>ACC sectors</span>';

      renderList("");
      var q = document.getElementById("ax-q");
      q.addEventListener("input", function () { renderList(q.value); });
      q.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { var first = document.querySelector("#ax-list .ax-row"); if (first) select(first.dataset.ic, true); }
        if (e.key === "Escape") { q.value = ""; renderList(""); }
      });
      document.getElementById("ax-list").addEventListener("click", function (e) {
        var r = e.target.closest(".ax-row"); if (r) select(r.dataset.ic, true);
      });
      document.getElementById("ax-reset").addEventListener("click", function () { clearSel(); home(!REDUCED); });
      map.on("click", function () { clearSel(); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && selected && document.activeElement !== q) clearSel(); });

      // frame the whole FIR on load and on "Whole FIR"
      Object.keys(byIcao).forEach(function (k) { var x = byIcao[k]; if (x.bounds.isValid()) allBounds.extend(x.bounds); if (x.tmaBounds) allBounds.extend(x.tmaBounds); });
      home(false);

      var h = (location.hash || "").replace("#", "").toUpperCase();
      if (byIcao[h]) select(h, true);
      window.addEventListener("hashchange", function () {
        var k = (location.hash || "").replace("#", "").toUpperCase();
        if (byIcao[k] && k !== selected) select(k, true);
      });
    });

    // ---------- list ----------
    function tagsFor(a) {
      var seen = {}, out = "";
      ["tma", "CTR", "ATZ", "AAZ"].forEach(function (t) {
        if (a.zones.some(function (z) { return z.type === t; }) && !seen[t]) { seen[t] = 1; out += '<span style="--c:' + COL[t] + '">' + (t === "tma" ? "TMA" : t) + '</span>'; }
      });
      return out;
    }
    function renderList(qs) {
      qs = (qs || "").trim().toLowerCase();
      var list = Object.keys(byIcao).sort().map(function (k) { return byIcao[k]; }).filter(function (a) {
        if (!qs) return true;
        if (a.icao.toLowerCase().indexOf(qs) === 0 || a.name.toLowerCase().indexOf(qs) >= 0) return true;
        return a.zones.some(function (z) { return (z.freq || "").indexOf(qs) === 0 || (z.unit || "").toLowerCase().indexOf(qs) >= 0; });
      });
      document.getElementById("ax-count").textContent = list.length + (list.length === 1 ? " aerodrome" : " aerodromes");
      document.getElementById("ax-list").innerHTML = list.length ? list.map(function (a) {
        return '<li><button type="button" class="ax-row" data-ic="' + a.icao + '" aria-current="' + (selected === a.icao) + '">' +
          '<span class="ic">' + a.icao + '</span><span class="nm">' + esc(a.name) + '</span><span class="ax-tags">' + tagsFor(a) + '</span></button></li>';
      }).join("") : '<li class="ax-none">No aerodrome matches “' + esc(qs) + '”.</li>';
    }

    // ---------- detail ----------
    var ORDER = { tma:0, CTR:1, AAZ:2, ATZ:3 };
    function zoneItem(z) {
      var lo = ft(z.lower), hi = ft(z.upper);
      return '<li style="--c:' + COL[z.type] + '">' +
        '<div class="ax-zt">' + (z.type === "tma" ? "TMA" : z.type) + ' <span style="font-weight:500;color:var(--ax-muted)">' + esc(z.type === "tma" && z.name ? z.name.replace(" Approach", " TMA") : TYPE_NAME[z.type]) + '</span>' + cls(z.cls) + '</div>' +
        '<div class="ax-zm"><span><b>' + esc(z.lower) + ' – ' + esc(z.upper) + '</b></span>' +
          (z.radiusNm ? '<span>' + z.radiusNm + ' NM radius</span>' : "") +
          (z.freq ? '<span>' + esc(z.unit) + ' <b>' + esc(z.freq) + '</b></span>' : "") + '</div>' +
        '<div class="ax-bar" aria-hidden="true"><span style="left:' + pos(lo) + '%;width:' + Math.max(pos(hi) - pos(lo), 1.5) + '%"></span></div></li>';
    }
    var CLOSE = '<button type="button" class="ax-x" id="ax-close" aria-label="Clear selection"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4Z"/></svg></button>';
    function setDetail(html) {
      var d = document.getElementById("ax-detail"); d.innerHTML = html;
      var c = document.getElementById("ax-close"); if (c) c.addEventListener("click", clearSel);
    }
    function select(icao, fly) {
      var a = byIcao[icao]; if (!a) return;
      selected = icao; paint();
      document.querySelectorAll(".ax-row").forEach(function (r) { r.setAttribute("aria-current", r.dataset.ic === icao); });
      var zs = a.zones.slice().sort(function (x, y) { return ORDER[x.type] - ORDER[y.type]; });
      setDetail('<div class="ax-dh"><div><h2>' + a.icao + '</h2><p>' + esc(a.name) + '</p></div>' + CLOSE + '</div>' +
        '<ul class="ax-stack">' + zs.map(zoneItem).join("") + '</ul>' +
        '<div class="ax-scale" aria-hidden="true"><span>SFC</span><span>2000</span><span>5000</span><span>FL100</span><span>FL200</span></div>' +
        (a.brief ? '<a class="ax-brief" href="' + a.brief + '">Open ' + a.icao + ' briefing →</a>' : ""));
      if (history.replaceState) history.replaceState(null, "", "#" + icao);
      if (fly) {
        var b = L.latLngBounds([]);
        if (a.bounds.isValid()) b.extend(a.bounds);
        if (a.tmaBounds && a.tmaBounds.isValid() && map.hasLayer(groups.tma)) b.extend(a.tmaBounds);
        if (b && b.isValid()) map.fitBounds(b, { padding:[40, 40], maxZoom:10, animate:!REDUCED });
        var row = document.querySelector('.ax-row[data-ic="' + icao + '"]'); if (row) row.scrollIntoView({ block:"nearest" });
      }
    }
    function showSector(p) {
      selected = null; paint();
      document.querySelectorAll(".ax-row").forEach(function (r) { r.setAttribute("aria-current", "false"); });
      setDetail('<div class="ax-dh"><div><h2>' + esc(p.id) + '</h2><p>' + esc(p.name) + '</p></div>' + CLOSE + '</div>' +
        '<ul class="ax-stack"><li style="--c:' + COL.sector + '"><div class="ax-zt">ACC sector <span style="font-weight:500;color:var(--ax-muted)">Manila Control</span>' + cls("A") + '</div>' +
        '<div class="ax-zm"><span>Primary <b>' + esc(p.freq) + '</b></span><span>Upper control area</span></div></li></ul>');
    }
    function clearSel() {
      selected = null; paint();
      document.querySelectorAll(".ax-row").forEach(function (r) { r.setAttribute("aria-current", "false"); });
      setDetail('<p class="ax-empty">Select an aerodrome from the list or click an area on the map to see its airspace stack.</p>');
      if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
    }

    setTimeout(function () { map.invalidateSize(); }, 200);
  }

  if (window.document$ && typeof window.document$.subscribe === "function") window.document$.subscribe(run);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
</script>

*[FIR]: Flight Information Region
*[TMA]: Terminal Control Area
*[CTR]: Control Zone
*[ATZ]: Aerodrome Traffic Zone
*[AAZ]: Aerodrome Advisory Zone
*[ACC]: Area Control Centre
*[UNL]: Unlimited
*[MEA]: Minimum Enroute Altitude
*[SFC]: Surface
*[AIRAC]: Aeronautical Information Regulation and Control
