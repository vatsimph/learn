// The Airspace Explorer (briefings/airspace.md): the zones, terminal areas and sectors of the Manila FIR on a map that
// looks and works like the one on vatphil.com/charts ("Surrounding area"). Drawn with Leaflet, which mkdocs.yml loads.
// <div class="airspace-map" data-view="briefings"> (briefings/index.md) is the same map for finding a briefing: every aerodrome in
// assets/data/briefings.json is a link, and a click elsewhere lists the terminal areas and sectors over that point.
// Data: assets/data/{coast,mnl_boundary,mnl_sectors,tmas,airspace_zones}.json, made by tools/build_*.py from the sector file.
(function () {
  var script = document.currentScript;
  var BASE = script ? script.src.replace(/javascripts\/airspace\.js.*$/, "") : "/";
  var REGIONS = ["Luzon", "Visayas", "Mindanao"];
  var MAIN = ["RPLL", "RPLC", "RPVM", "RPMD"];
  // drawn in this order, so the small areas stay on top and clickable. Colours as on the main site's map.
  var KINDS = [
    { k: "sector", chip: "ACC sectors", name: "ACC sector", line: "#5b7a99", fill: "#669bbc", o: 0.07, off: true },
    { k: "tma", chip: "TMA", name: "Terminal control area", line: "#8a5fd0", fill: "#a078e6", o: 0.12 },
    { k: "CTR", chip: "CTR", name: "Control zone", line: "#d0a52c", fill: "#e6c25a", o: 0.24 },
    { k: "AAZ", chip: "AAZ", name: "Aerodrome advisory zone", line: "#2fae78", fill: "#44c07d", o: 0.2 },
    { k: "ATZ", chip: "ATZ", name: "Aerodrome traffic zone", line: "#5a9bed", fill: "#5a9bed", o: 0.2 }
  ];
  var DOTS = { k: "ad", chip: "Aerodromes", name: "Aerodromes with a briefing", line: "#c62828" };
  // Combined sectors: drawn and named only when picked, or their borders would run through the 20 NM circle around the MIA VOR
  var JOINED = /^MNL_(C|CNC|CNS|BBN|BBS|BB2)$/;
  var KIND = {};
  KINDS.forEach(function (x) { KIND[x.k] = x; });
  var CALM = window.matchMedia("(prefers-reduced-motion: reduce)");

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function icon(d) {
    return '<svg class="vc-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
  }
  var DOWN = icon('<path d="M19.92 8.95 13.4 15.47a1.99 1.99 0 0 1-2.8 0L4.08 8.95"/>');
  var LENS = icon('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>');

  var dataP = null;
  function load() {
    function get(n, must) {
      return fetch(BASE + "assets/data/" + n + ".json").then(function (r) { if (!r.ok) throw new Error(n + " " + r.status); return r.json(); })
        .catch(function (e) { if (must) throw e; return null; });
    }
    return dataP || (dataP = Promise.all([get("airspace_zones", 1), get("tmas", 1), get("mnl_sectors"), get("mnl_boundary"), get("coast"), get("charts"), get("briefings")])
      .catch(function (e) { dataP = null; throw e; }));
  }

  function mount(el, got) {
    var L = window.L, names = (got[5] && got[5].aero) || {}, aero = {}, areas = [];
    var brief = el.dataset.view === "briefings", posts = brief ? got[6].aerodromes : [];
    var kindsHere = brief ? [KIND.sector, KIND.tma, DOTS] : KINDS;
    el.innerHTML = '<div class="vc ax"><div class="vc-rbar">' +
        '<button type="button" class="vc-port" aria-expanded="false"><b></b><span></span>' + DOWN + "</button>" +
        '<div class="vc-seg ax-kinds" role="group" aria-label="Show on the map"></div>' +
        '<div class="vc-ports" hidden><div class="vc-search">' + LENS + '<input type="search" autocomplete="off" aria-label="Search by airport, city or ICAO code" placeholder="Airport, city or ICAO code"></div><div class="vc-portsin"></div></div>' +
      '</div><div class="ax-stage"><div class="ax-map" role="region" aria-label="Map of the airspace. Drag to move, scroll to zoom."></div>' +
        '<div class="ax-views" role="group" aria-label="View"><button type="button" data-v="fir">Whole FIR</button><i></i><button type="button" data-v="sat" aria-pressed="false">Satellite</button></div>' +
        '<div class="vc-search ax-find">' + LENS + '<input type="search" autocomplete="off" spellcheck="false" aria-label="Search for a unit or frequency" placeholder="Search unit or frequency"><ul class="ax-sug" hidden></ul></div>' +
        '<div class="ax-ctl"><button type="button" data-z="1" aria-label="Zoom in">+</button><button type="button" data-z="-1" aria-label="Zoom out">−</button></div>' +
        '<div class="ax-scale" aria-hidden="true"><i></i><span></span></div>' +
        '<div class="ax-panel" role="region" aria-label="Details" aria-live="polite" hidden><button type="button" class="ax-x" aria-label="Close">×</button><div class="ax-body"></div></div>' +
      "</div></div>";
    var $ = function (s) { return el.querySelector(s); };
    var root = el.firstChild, port = $(".vc-port"), box = $(".vc-ports"), q = box.querySelector("input"), find = $(".ax-find input"), sug = $(".ax-sug"), panel = $(".ax-panel");

    var map = L.map($(".ax-map"), { zoomControl: false, attributionControl: false, zoomSnap: 0.25, zoomDelta: 1, wheelPxPerZoomLevel: 90, minZoom: 4, maxZoom: 14, maxBounds: [[-6, 100], [31, 146]] });
    var here = null, sat = null, credit = null, everything = L.latLngBounds([]);

    // ---- under the areas: coastline and FIR ----
    var under = map.createPane("under"); under.style.zIndex = 350; under.style.pointerEvents = "none";
    var ink = L.svg({ pane: "under", padding: 0.3 });
    if (got[4]) {
      L.polyline(got[4].lines.map(function (f) {
        var y = f[0], x = f[1], line = [[y / 1e4, x / 1e4]];
        for (var i = 2; i < f.length; i += 2) { y += f[i]; x += f[i + 1]; line.push([y / 1e4, x / 1e4]); }
        return line;
      }), { renderer: ink, pane: "under", interactive: false, className: "ax-coast", smoothFactor: 1.2 }).addTo(map);
    }
    if (got[3]) L.geoJSON(got[3], { renderer: ink, pane: "under", interactive: false, style: { className: "ax-fir", fill: false } }).addTo(map);

    // ---- the areas ----
    var groups = {}, on = {};
    kindsHere.forEach(function (x, i) {
      map.createPane("ax" + x.k).style.zIndex = x === DOTS ? 610 : 400 + i;      // the dots go above the names (600)
      groups[x.k] = L.layerGroup();
      on[x.k] = brief || !x.off;
    });
    function at(ic, name) {
      var n = names[ic] || {};
      return aero[ic] || (aero[ic] = { icao: ic, name: n.name || name || ic, city: n.city || "", region: n.region || "", areas: [], box: L.latLngBounds([]) });
    }
    function add(a, shape) {
      var x = KIND[a.kind];
      a.layer = shape({ pane: "ax" + a.kind, stroke: !JOINED.test(a.id || ""), color: x.line, weight: 1.6, fillColor: x.fill, fillOpacity: JOINED.test(a.id || "") ? 0 : x.o, bubblingMouseEvents: false });
      a.box = a.layer.getBounds ? a.layer.getBounds() : null;
      a.layer.addTo(groups[a.kind]);
      a.layer.on("click", function (e) { if (brief) over(e.latlng); else open(a); });
      a.layer.on("mouseover", function () { a.hot = true; paint(a); });
      a.layer.on("mouseout", function () { a.hot = false; paint(a); });
      areas.push(a);
      if (a.icao) { aero[a.icao].areas.push(a); aero[a.icao].box.extend(a.box); everything.extend(a.box); }
    }
    function picked(a) { return !!here && (here === a || (!!here.areas && here.areas.indexOf(a) !== -1)); }
    function paint(a) {
      var x = KIND[a.kind], mine = picked(a), shown = mine || !!a.hot || !JOINED.test(a.id || "");
      a.layer.setStyle({ stroke: shown, weight: mine ? 3 : 1.6, fillOpacity: shown ? x.o + (mine || a.hot ? 0.14 : 0) : 0 });
    }
    function circleBounds(c, nm) { return L.latLng(c).toBounds(nm * 1852 * 2); }

    got[1].features.forEach(function (f) {
      var p = f.properties;
      at(p.id);
      add({ kind: "tma", f: f, icao: p.id, title: p.name.replace(/ (Approach|SUB-TMA)$/, function (m, w) { return w === "Approach" ? " TMA" : " sub-TMA"; }), cls: "D", lower: p.lower, upper: p.upper, unit: p.unit || p.name, freq: p.freq },
        function (o) { return L.geoJSON(f, Object.assign({ style: o }, o)); });
    });
    posts.forEach(function (p) {
      var a = aero[p.icao] = at(p.icao, p.name), url = BASE + "briefings/" + p.region + "/" + p.icao + "/", c = [p.lat, p.lon];
      a.brief = url; a.type = p.type; a.point = c;
      a.region = p.region.charAt(0).toUpperCase() + p.region.slice(1);
      everything.extend(c);
      // a real link, so it works with the keyboard and opens in a new tab like any other
      var m = L.marker(c, { pane: "axad", keyboard: false, icon: L.divIcon({ className: "ax-ad", iconSize: [24, 24], html: '<a href="' + url + '" draggable="false" aria-label="' + esc(p.icao + ", " + a.name + ", briefing") + '"><i></i></a>' }) })
        .bindTooltip("<b>" + p.icao + "</b> " + esc(a.name) + "<small>" + esc(p.type) + "</small>", { className: "ax-tip", direction: "top", offset: [0, -10] }).addTo(groups.ad);
      m.on("add", function () {
        var link = m.getElement().firstChild;
        link.onclick = function (e) { if (map.dragging.moved()) e.preventDefault(); };       // it was a drag that began on the dot
        link.onfocus = function () { m.openTooltip(); };
        link.onblur = function () { m.closeTooltip(); };
      });
    });
    if (!brief) got[0].zones.forEach(function (z) {
      var a = at(z.icao, z.name);
      if (z.brief) a.brief = z.brief;
      add({ kind: z.type, icao: z.icao, title: a.name.replace(/ International$/, "") + " " + z.type, cls: z["class"], lower: z.lower, upper: z.upper, unit: z.unit, freq: z.freq, radius: z.geom === "circle" ? z.radiusNm : null },
        function (o) {
          if (z.geom === "polygon") return L.polygon(z.coords, o);
          var c = L.circle(z.center, Object.assign({ radius: z.radiusNm * 1852 }, o));
          c.getBounds = function () { return circleBounds(z.center, z.radiusNm); };   // Leaflet's own needs the map to have a view
          return c;
        });
    });
    ((got[2] && got[2].features) || []).map(function (f) {
      var b = L.geoJSON(f).getBounds();
      return { f: f, size: (b.getNorth() - b.getSouth()) * (b.getEast() - b.getWest()) };
    }).sort(function (a, b) { return b.size - a.size; }).forEach(function (s) {
      var p = s.f.properties;
      add({ kind: "sector", f: s.f, size: s.size, title: p.name, id: p.id, cls: "A", unit: "Manila Control", freq: p.freq }, function (o) { return L.geoJSON(s.f, Object.assign({ style: o, smoothFactor: 0.2 }, o)); });
    });
    var icaos = Object.keys(aero).filter(function (ic) { return !brief || aero[ic].point; }).sort();

    // ---- labels: the wide areas first, then whatever still has room ----
    var words = L.layerGroup().addTo(map);
    var RANK = { tma: 0, CTR: 1, ATZ: 2, AAZ: 2, sector: 3 };
    // Where a wide area's name goes: the point in it furthest from its edges and from the zones inside it
    function spot(a) {
      var rings = [];
      a.layer.eachLayer(function (l) { (function flat(x) { if (x[0] && x[0].lat !== undefined) rings.push(x); else x.forEach(flat); })(l.getLatLngs()); });
      var squash = Math.cos(a.box.getCenter().lat * Math.PI / 180), best = null, room = 0;
      var inner = areas.filter(function (z) { return z.kind !== "tma" && z.kind !== "sector" && a.kind === "tma" && a.box.intersects(z.box); });
      var s = a.box.getSouth(), w = a.box.getWest(), dy = (a.box.getNorth() - s) / 24, dx = (a.box.getEast() - w) / 24;
      for (var i = 1; i < 24; i++) for (var j = 1; j < 24; j++) {
        var y = s + dy * i, x = w + dx * j, inside = false, d = Infinity;
        rings.forEach(function (r) {
          for (var m = 0, n = r.length - 1; m < r.length; n = m++) {
            var p = r[m], q = r[n];
            if ((p.lat > y) !== (q.lat > y) && x < (q.lng - p.lng) * (y - p.lat) / (q.lat - p.lat) + p.lng) inside = !inside;
            var ex = (q.lng - p.lng) * squash, ey = q.lat - p.lat, px = (x - p.lng) * squash, py = y - p.lat;
            var t = Math.max(0, Math.min(1, (px * ex + py * ey) / (ex * ex + ey * ey || 1)));
            d = Math.min(d, Math.hypot(px - t * ex, (py - t * ey) * 1.6));      // names are wide and low
          }
        });
        if (!inside) continue;
        inner.forEach(function (z) {
          var c = z.box.getCenter();
          d = Math.min(d, Math.hypot((x - c.lng) * squash, (y - c.lat) * 1.6) - (z.box.getNorth() - z.box.getSouth()) / 2);
        });
        if (!best || d > room) { room = d; best = L.latLng(y, x); }
      }
      return best || a.box.getCenter();
    }
    function hits(taken, r) { return taken.some(function (t) { return r[0] < t[2] && r[2] > t[0] && r[1] < t[3] && r[3] > t[1]; }); }
    function word(p, one, two, cls) {
      L.marker(map.containerPointToLatLng(p), { interactive: false, keyboard: false, icon: L.divIcon({ className: "ax-lab" + (cls || ""), iconSize: null, html: "<span>" + esc(one) + (two ? "<small>" + esc(two) + "</small>" : "") + "</span>" }) }).addTo(words);
    }
    function label() {
      words.clearLayers();
      var taken = [], view = map.getBounds().pad(0.05);
      if (on.ad) {                                       // keep clear of the dots, then name each one that has room beside it
        var dots = icaos.map(function (ic) { var p = map.latLngToContainerPoint(aero[ic].point); return { ic: ic, p: p }; }).sort(function (a, b) { return MAIN.indexOf(b.ic) - MAIN.indexOf(a.ic); });
        dots.forEach(function (d) { taken.push([d.p.x - 8, d.p.y - 8, d.p.x + 8, d.p.y + 8]); });
        dots.forEach(function (d) {
          [[0, 16], [0, -16], [28, 0], [-28, 0]].some(function (o) {
            var x = d.p.x + o[0], y = d.p.y + o[1], r = [x - 18, y - 7, x + 18, y + 7];
            if (hits(taken, r)) return false;
            taken.push(r);
            word([x, y], d.ic, "", " ax-ic");
            return true;
          });
        });
      }
      areas.filter(function (a) { return on[a.kind] && (!JOINED.test(a.id || "") || picked(a)) && a.box && view.intersects(a.box); }).sort(function (a, b) {
        var mine = function (x) { return here && here.areas && here.areas.indexOf(x) !== -1 ? 0 : 1; };
        return mine(a) - mine(b) || RANK[a.kind] - RANK[b.kind];
      }).forEach(function (a) {
        var big = a.kind === "tma" || a.kind === "sector";
        var p = map.latLngToContainerPoint(big ? a.spot || (a.spot = spot(a)) : a.box.getCenter());
        var nw = map.latLngToContainerPoint(a.box.getNorthWest()), se = map.latLngToContainerPoint(a.box.getSouthEast()), wide = se.x - nw.x, high = se.y - nw.y;
        var one = a.kind === "sector" ? a.id : a.kind === "tma" ? a.title : a.icao + " " + a.kind;
        var two = a.kind === "sector" ? a.freq : a.upper + " / " + a.lower;
        if (wide < one.length * 7.4 * 0.8 || high < 14) return;
        if (wide < two.length * 6 || high < 40) two = "";                       // no room for the levels yet
        var w = Math.max(one.length * 7.4, two.length * 6), h = two ? 27 : 15, spots = big ? [0] : [0, -0.3, 0.3];
        for (var i = 0; i < spots.length; i++) {
          var y = p.y + spots[i] * high, r = [p.x - w / 2, y - h / 2, p.x + w / 2, y + h / 2];
          if (hits(taken, r)) continue;
          taken.push(r);
          word([p.x, y], one, two);
          return;
        }
      });
    }
    function scale() {
      var y = map.getSize().y / 2, km = map.containerPointToLatLng([0, y]).distanceTo(map.containerPointToLatLng([100, y])) / 1852;   // NM in 100 px
      var nice = [1, 2, 5, 10, 20, 50, 100, 200, 500].filter(function (n) { return n <= km * 1.3; }).pop() || 1;
      $(".ax-scale i").style.width = Math.round(nice / km * 100) + "px";
      $(".ax-scale span").textContent = nice + " NM";
    }

    // ---- moving about ----
    function fit(b, max) {
      var s = map.getSize(), small = s.x < 700, side = !panel.hidden;
      map.fitBounds(b, { maxZoom: max || 11, animate: !CALM.matches,
        paddingTopLeft: [24, 64], paddingBottomRight: small ? [24, side ? Math.min(panel.offsetHeight + 24, s.y * 0.55) : 60] : [side ? 390 : 64, 30] });
    }
    function head() {
      if (brief) { port.querySelector("b").textContent = ""; port.querySelector("span").textContent = "Choose an aerodrome"; return; }
      var a = here && (here.areas ? here : aero[here.icao]);
      port.querySelector("b").textContent = a ? a.icao : "RPHI";
      port.querySelector("span").textContent = a ? a.name : "Manila FIR";
    }
    function facts(a, tag) {
      var row = function (t, d) { return d ? "<div><dt>" + t + "</dt><dd>" + d + "</dd></div>" : ""; };
      return (tag ? '<p class="ax-rule"><i style="background:' + KIND[a.kind].line + '"></i>' + esc(a.kind === "tma" ? a.title : KIND[a.kind].name + " (" + a.kind + ")") + "</p>" : "") +
        "<dl>" + row("Levels", a.lower ? esc(a.lower) + " to " + esc(a.upper) : "") + row("Class", esc(a.cls)) +
        row(esc(a.unit), esc(a.freq)) + row("Radius", a.radius ? a.radius + " NM" : "") + "</dl>";
    }
    function show(tag, title, sub, html) {
      $(".ax-body").innerHTML = '<div class="ax-head"><span class="ax-tag">' + esc(tag) + "</span><h3 aria-level=\"2\">" + esc(title) + "</h3>" + (sub ? "<p>" + esc(sub) + "</p>" : "") + '</div><div class="ax-scroll">' + html + "</div>";
      panel.hidden = false;
      panel.classList.remove("ax-in"); void panel.offsetWidth; panel.classList.add("ax-in");
    }
    function links(a) {
      var out = "";
      if (a.brief) out += '<a href="' + esc(a.brief.replace(/^\.\.\//, BASE + "briefings/")) + '">Pilot briefing</a>';
      if (got[5] && got[5].airports && got[5].airports[a.icao]) out += '<a href="' + BASE + "briefings/charts/?icao=" + esc(a.icao) + '">Charts</a>';
      return out ? '<div class="ax-links">' + out + "</div>" : "";
    }
    function select(x) { here = x; areas.forEach(paint); head(); label(); }
    function remember(ic) { if (brief) return; history.replaceState(history.state, "", location.pathname + location.search + (ic ? "#" + ic : "")); }
    function open(a) {                                 // one area, clicked on the map
      if (a.kind === "sector") { show("ACC sector", a.title, a.id, facts(a)); select(a); remember(""); return; }
      go(a.icao, true);
    }
    function go(ic, stay) {                            // an aerodrome and everything around it
      var a = aero[ic], order = { tma: 0, CTR: 1, AAZ: 2, ATZ: 3 };
      a.areas.sort(function (x, y) { return order[x.kind] - order[y.kind]; });
      show(ic, a.name, a.city !== a.name ? a.city : "", a.areas.map(function (x) { return facts(x, true); }).join("") + links(a));
      select(a);
      remember(ic);
      if (!stay) {
        var b = L.latLngBounds([]);
        a.areas.forEach(function (x) { if (on[x.kind]) b.extend(x.box); });
        fit(b.isValid() ? b : a.box);
      }
    }
    // ---- the briefings page: everything over one point ----
    function inside(at, f) {
      return f.geometry.coordinates.some(function (poly) {
        var odd = false;
        (f.geometry.type === "Polygon" ? [poly] : poly).forEach(function (r) {
          for (var i = 0, j = r.length - 1; i < r.length; j = i++) {
            var a = r[i], b = r[j];
            if ((a[1] > at.lat) !== (b[1] > at.lat) && at.lng < (b[0] - a[0]) * (at.lat - a[1]) / (b[1] - a[1]) + a[0]) odd = !odd;
          }
        });
        return odd;
      });
    }
    function over(at) { list(areas.filter(function (a) { return on[a.kind] && inside(at, a.f); })); }
    function list(got) {
      var tmas = got.filter(function (a) { return a.kind === "tma"; }), secs = got.filter(function (a) { return a.kind === "sector"; }).sort(function (a, b) { return a.size - b.size; });
      var top = tmas[0] || secs[0];
      if (!top) return close();
      show(top.icao || "ACC sector", top.title, top.icao ? "" : top.id, tmas.map(function (a) { return facts(a, tmas.length > 1); }).join("") + (tmas.length ? links(aero[top.icao]) : "") +
        (!tmas.length && secs.length === 1 ? facts(top) : secs.length ? '<p class="ax-rule"><i style="background:' + KIND.sector.line + '"></i>Manila Control sectors here</p><div class="ax-secs">' + secs.map(function (a) {
          return '<button type="button" title="Copy frequency" data-s="' + areas.indexOf(a) + '"><span><b>' + esc(a.id) + "</b>" + esc(a.title) + "</span><em>" + esc(a.freq) + "</em></button>";
        }).join("") + "</div>" : ""));
      select({ areas: [top] });
    }
    function lit(e) { var b = e.target.closest("[data-s]"); if (b) select({ areas: [areas[b.dataset.s]] }); }
    panel.addEventListener("pointerover", lit);
    panel.addEventListener("focusin", lit);
    panel.addEventListener("click", function (e) {
      var b = e.target.closest("[data-s]"); if (!b) return;
      var a = areas[b.dataset.s], em = b.querySelector("em");
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(a.freq).then(function () {
        em.textContent = "Copied";
        setTimeout(function () { em.textContent = a.freq; }, 1500);
      }, function () {});
    });

    function close() { panel.hidden = true; select(null); remember(""); }
    function whole() { close(); fit(everything); }

    // ---- which kinds are drawn ----
    function kinds() {
      $(".ax-kinds").innerHTML = kindsHere.slice().reverse().map(function (x) {
        return '<button type="button" data-k="' + x.k + '" aria-pressed="' + on[x.k] + '" title="' + x.name + '"><i style="--c:' + x.line + '"></i>' + x.chip + "</button>";
      }).join("");
      kindsHere.forEach(function (x) { if (on[x.k]) groups[x.k].addTo(map); else groups[x.k].remove(); });
    }
    $(".ax-kinds").addEventListener("click", function (e) {
      var b = e.target.closest("[data-k]"); if (!b) return;
      on[b.dataset.k] = !on[b.dataset.k];
      kinds(); label();
      $('.ax-kinds [data-k="' + b.dataset.k + '"]').focus();
    });

    // ---- the airport list ----
    function item(ic) {
      var a = aero[ic];
      return (brief ? '<a href="' + a.brief + '" data-ic="' : '<button type="button" data-ic="') + ic + '"' + (MAIN.indexOf(ic) !== -1 ? ' class="main"' : "") + (here === a ? ' aria-current="true"' : "") + "><b>" + ic + "</b><span>" +
        esc(a.name.replace(" International", " Intl")) + (a.city && a.city !== a.name ? "<small>" + esc(a.city) + "</small>" : "") + "</span>" + (brief ? "</a>" : "</button>");
    }
    function ports() {
      var t = q.value.trim().toLowerCase(), into = $(".vc-portsin");
      var found = icaos.filter(function (ic) { return (ic + " " + aero[ic].name + " " + aero[ic].city).toLowerCase().indexOf(t) !== -1; });
      into.className = "vc-portsin" + (t ? " found" : "");
      into.innerHTML = t ? found.map(item).join("") || '<div class="vc-none">No airport matches that.</div>' : REGIONS.map(function (r) {
        return '<div class="vc-region vc-' + r.toLowerCase() + '"><div class="vc-gh">' + r + "</div><div>" + icaos.filter(function (ic) { return aero[ic].region === r; }).map(item).join("") + "</div></div>";
      }).join("");
    }
    function drop(o) {
      box.hidden = !o;
      port.setAttribute("aria-expanded", o);
      if (o) { q.value = ""; ports(); if (window.matchMedia("(hover: hover)").matches) q.focus({ preventScroll: true }); }
    }
    port.addEventListener("click", function () { drop(box.hidden); });
    q.addEventListener("input", ports);
    q.addEventListener("keydown", function (e) { if (e.key === "Enter") { var b = box.querySelector("[data-ic]"); if (b) b.click(); } });
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ic]");
      if (b && !brief) { drop(false); port.focus({ preventScroll: true }); go(b.dataset.ic); }
    });

    // ---- search by unit or frequency ----
    var units = [];
    areas.forEach(function (a) {
      if (a.unit && !units.some(function (u) { return u.unit === (a.id || a.unit) && u.freq === a.freq; })) units.push({ unit: a.id || a.unit, freq: a.freq, a: a, find: (a.unit + " " + a.freq + " " + (a.icao || a.id) + " " + a.title).toLowerCase() });
    });
    units.sort(function (a, b) { return a.unit < b.unit ? -1 : 1; });
    function suggest() {
      var t = find.value.trim().toLowerCase(), hits = t ? units.filter(function (u) { return t.split(/\s+/).every(function (w) { return u.find.indexOf(w) !== -1; }); }).slice(0, 8) : [];
      sug.hidden = !t;
      sug.innerHTML = hits.map(function (u) { return '<li><button type="button" data-u="' + units.indexOf(u) + '"><span>' + esc(u.unit) + "</span><small>" + esc(u.freq) + "</small></button></li>"; }).join("") || '<li class="vc-none">Nothing matches that.</li>';
    }
    find.addEventListener("input", suggest);
    find.addEventListener("focus", suggest);
    find.addEventListener("keydown", function (e) { if (e.key === "Enter") { var b = sug.querySelector("[data-u]"); if (b) b.click(); } });
    sug.addEventListener("click", function (e) {
      var b = e.target.closest("[data-u]"); if (!b) return;
      var a = units[b.dataset.u].a;
      find.value = ""; sug.hidden = true;
      if (!on[a.kind]) { on[a.kind] = true; kinds(); }
      if (brief) { list([a]); fit(a.box); }
      else if (a.icao) go(a.icao); else { open(a); fit(a.box); }
    });

    // ---- buttons on the map ----
    $(".ax-ctl").addEventListener("click", function (e) { var b = e.target.closest("[data-z]"); if (b) map.zoomIn(+b.dataset.z); });
    $(".ax-views").addEventListener("click", function (e) {
      var b = e.target.closest("[data-v]"); if (!b) return;
      if (b.dataset.v === "fir") return whole();
      if (sat) { sat.remove(); sat = null; if (credit) credit.remove(); }
      else {
        sat = L.tileLayer("https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 18 }).addTo(map);
        credit = L.control.attribution({ prefix: false, position: "bottomleft" }).addAttribution("Imagery © Esri, Maxar, Earthstar Geographics").addTo(map);
      }
      map.options.zoomSnap = sat ? 1 : 0.25;                       // whole steps, or hairlines show between the pictures
      if (sat) map.stop().setView(map.getCenter(), Math.round(map.getZoom()), { animate: false });
      b.setAttribute("aria-pressed", !!sat);
      root.classList.toggle("ax-sat", !!sat);
    });
    $(".ax-x").addEventListener("click", close);
    map.on("click", function () { if (here) close(); });
    root.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (!box.hidden) { drop(false); port.focus(); }
      else if (!sug.hidden) sug.hidden = true;
      else if (here) close();
      e.stopPropagation();
    });
    el._axAway = function (e) {
      if (!box.hidden && !box.contains(e.target) && !port.contains(e.target)) drop(false);
      if (!sug.hidden && !$(".ax-find").contains(e.target)) sug.hidden = true;
    };
    el._axGo = function () { if (brief) return; var h = location.hash.slice(1).toUpperCase(); if (aero[h] && here !== aero[h]) go(h); };

    // ---- start ----
    map.fitBounds(everything, { animate: false, paddingTopLeft: [24, 64], paddingBottomRight: [64, 30] });
    kinds(); head(); label(); scale();
    map.on("moveend", function () { label(); scale(); });
    if (window.ResizeObserver) new ResizeObserver(function () { map.invalidateSize({ animate: false }); }).observe($(".ax-stage"));
    el._axGo();
  }

  document.addEventListener("pointerdown", function (e) { document.querySelectorAll(".airspace-map").forEach(function (el) { if (el._axAway) el._axAway(e); }); });
  window.addEventListener("hashchange", function () { document.querySelectorAll(".airspace-map").forEach(function (el) { if (el._axGo) el._axGo(); }); });

  function init() {
    document.querySelectorAll(".airspace-map").forEach(function (el) {
      if (el._axDone) return;
      el._axDone = true;
      load().then(function (got) { if (document.body.contains(el)) mount(el, got); }).catch(function (e) {
        console.error(e);
        el._axDone = false;
        el.innerHTML = '<p class="ax-fail">The map couldn’t be loaded. Try again in a minute.</p>';
      });
    });
  }
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(init);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
