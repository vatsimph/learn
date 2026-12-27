/*
 * Charts, in the same style as vatphil.com/charts:
 *
 *   <div class="chart-picker" data-icao="RPLL"></div>   one aerodrome, on its briefing
 *   <div class="chart-picker" data-icao="RPUY" data-charts="641 642"></div>   only these charts (portal ids), e.g. what's new in an update
 *   <div class="chart-browser"></div>                   every aerodrome, with the chart beside the list
 *
 * The lists are the ones staff keep on the portal, read live as vatphil.com
 * does, so a chart added there shows here at once. If the portal doesn't
 * answer, assets/data/charts.json (tools/build_charts.py, rebuilt by CI) is
 * used instead; it also says which aerodromes have a briefing and which SIDs
 * and STARs are on each chart.
 *
 * PDFs are drawn on the page with pdf.js (assets/pdfjs-6.4.299, the copy
 * vatphil.com uses): the portal doesn't let other sites put its PDFs in a frame.
 */
(function () {
  var script = document.currentScript;
  // site root, including any mike version prefix (/latest/…)
  var BASE = script ? script.src.replace(/javascripts\/charts\.js.*$/, "") : "/";
  var PDFJS = new URL("assets/pdfjs-6.4.299/", new URL(BASE, location.href)).href;
  var PORTAL = "https://portal.vatphil.com/api/public/website";
  var PAGE = "https://vatphil.com/charts?icao=";
  var CATS = [["airport", "Airport"], ["departure", "SID"], ["arrival", "STAR"], ["approach", "Approach"], ["circuit", "Circuit"], ["area", "Area"]];
  var KIND = { departure: "SID departures", arrival: "STAR arrivals" };   // so "CAB arrivals" finds them too
  var REGIONS = ["Luzon", "Visayas", "Mindanao", "Enroute"];
  var MAIN = ["RPLL", "RPLC", "RPVM", "RPMD"];                            // highlighted in the list
  // the runway a chart is for, read from its name, as vatphil.com does for its runway buttons
  var RWY = /RWY\s*(\d{2}[LRC]?(?:\s*[\/-]\s*\d{2}[LRC]?)*)/;
  var FOR = { RPLL: { "COPTER RNP 127": "13" } };                         // names that don't say it
  var NARROW = window.matchMedia("(max-width: 59.9em)");                  // the chart opens over the page instead of beside the list

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function icon(d) {
    return '<svg class="vc-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
  }
  var I = {
    down: icon('<path d="M19.92 8.95 13.4 15.47a1.99 1.99 0 0 1-2.8 0L4.08 8.95"/>'),
    lens: icon('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
    prev: icon('<path d="M9.57 5.93 3.5 12l6.07 6.07M20.5 12H3.67"/>'),
    next: icon('<path d="M14.43 5.93 20.5 12l-6.07 6.07M3.5 12h16.83"/>'),
    turn: icon('<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 3v5h-5"/>'),
    minus: icon('<path d="M6 12h12"/>'),
    plus: icon('<path d="M6 12h12M12 18V6"/>'),
    save: icon('<path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 20h16"/>'),
    full: icon('<path d="M13 11 21.2 2.8M22 6.8V2h-4.8M11 2H9C4 2 2 4 2 9v6c0 5 2 7 7 7h6c5 0 7-2 7-7v-2"/>'),
    close: icon('<path d="m6 6 12 12M18 6 6 18"/>')
  };

  // ---- data ----
  var dataP = null;
  function getJson(url, ms, cache) {
    var stop = new AbortController();
    var t = setTimeout(function () { stop.abort(); }, ms);
    return fetch(url, { signal: stop.signal, cache: cache || "default" }).then(function (r) {
      if (!r.ok) throw new Error(url + " " + r.status);
      return r.json();
    }).finally(function () { clearTimeout(t); });
  }
  function chart(icao, cat, id, raw, url, routes) {
    if (!/^https:\/\//.test(url || "")) return null;
    var name = String(raw).replace(/\s+/g, " ").trim();
    var m = name.match(RWY);
    var r = m ? m[1].replace(/\s/g, "") : ((FOR[icao] || {})[name] || "");
    if (/^RWY /.test(name)) name = ({ departure: "SID ", arrival: "STAR " }[cat] || "Traffic circuit ") + name;
    return { id: id, cat: cat, name: name, url: url, rwy: r ? r.split(/[\/-]/) : [],
      routes: String(routes[id] || "").split(" ").filter(Boolean),
      words: (name + " " + (KIND[cat] || "")).toLowerCase() };
  }
  // { aero:{ICAO:{name,city,region,brief}}, charts:{ICAO:[chart]}, live, generated }
  function load() {
    if (dataP) return dataP;
    dataP = Promise.all([
      getJson(BASE + "assets/data/charts.json", 15000).catch(function () { return null; }),
      getJson(PORTAL, 6000, "no-cache").catch(function () { return null; })
    ]).then(function (got) {
      var kept = got[0] || {}, live = got[1] && got[1].charts && Object.keys(got[1].charts).length ? got[1] : null;
      var routes = kept.routes || {}, aero = {}, charts = {};
      if (live) {
        Object.keys(live.charts).forEach(function (ic) {
          charts[ic] = live.charts[ic].map(function (c) { return chart(ic, c.cat, c.id, c.name, c.url, routes); }).filter(Boolean);
        });
      } else {
        Object.keys(kept.airports || {}).forEach(function (ic) {
          charts[ic] = [];
          kept.airports[ic].forEach(function (g) {
            g[1].forEach(function (c) { var x = chart(ic, g[0], c[0], c[1], c[2], routes); if (x) charts[ic].push(x); });
          });
        });
      }
      Object.keys(charts).forEach(function (ic) {
        if (!charts[ic].length) { delete charts[ic]; return; }
        aero[ic] = Object.assign({ name: ic, city: "", region: "" }, (kept.aero || {})[ic], live && (live.aerodromes || {})[ic]);
      });
      if (!Object.keys(charts).length) throw new Error("no chart lists");
      return { aero: aero, charts: charts, live: !!live, generated: kept.generated };
    }).catch(function (e) { dataP = null; throw e; });   // retry on the next page
    return dataP;
  }
  function source(data, icao) {
    var d = new Date(data.generated);
    return 'For flight simulation only. Charts from <a href="' + PAGE + esc(icao) + '" target="_blank" rel="noopener">vatphil.com</a>' +
      (data.live || isNaN(d) ? "." : ", as of " + esc(d.toISOString().slice(0, 16).replace("T", " ")) + "Z (the live list didn’t answer).");
  }

  // ---- the PDF viewer: one beside the list on the Charts page, one over the page everywhere else ----
  var kitP = null;
  function kit() {
    if (!kitP) {
      kitP = import(PDFJS + "pdf.js").then(function (lib) {
        globalThis.pdfjsLib = globalThis.pdfjsLib || lib;
        lib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.js";
        return import(PDFJS + "viewer.js").then(function (v) { return { lib: lib, v: v, worker: new lib.PDFWorker() }; });
      }).catch(function (e) { kitP = null; throw e; });
    }
    return kitP;
  }

  function Viewer(root, onClose) {
    var self = this;
    root.classList.add("vc-view");
    root.innerHTML =
      '<div class="vc-vbar"><span class="vc-vtitle" aria-live="polite"></span><span class="vc-page"></span>' +
        '<span class="vc-tools" hidden>' +
          '<button type="button" data-do="turn" aria-label="Rotate this chart" title="Rotate">' + I.turn + "</button>" +
          '<button type="button" data-do="out" aria-label="Zoom out" title="Zoom out">' + I.minus + "</button>" +
          '<button type="button" data-do="fit" class="vc-fit" aria-label="Zoom: back to fit" title="Back to fit">100%</button>' +
          '<button type="button" data-do="in" aria-label="Zoom in" title="Zoom in">' + I.plus + "</button></span>" +
        '<span class="vc-steps"><button type="button" data-do="prev" aria-label="Previous chart" title="Previous chart">' + I.prev + "</button>" +
          '<button type="button" data-do="next" aria-label="Next chart" title="Next chart">' + I.next + "</button></span>" +
        '<a class="vc-save" download aria-label="Download this chart" title="Download">' + I.save + "</a>" +
        '<a class="vc-full" target="_blank" rel="noopener" title="Full screen">' + I.full + "<span>Full screen</span></a>" +
        (onClose ? '<button type="button" data-do="close" aria-label="Close chart" title="Close (Esc)">' + I.close + "</button>" : "") +
      "</div>" +
      '<div class="vc-body"><div class="vc-pdf" tabindex="0" role="region" aria-label="The open chart"><div class="pdfViewer"></div></div>' +
        '<div class="vc-says" role="status" hidden></div></div>';
    var q = function (s) { return root.querySelector(s); };
    var box = q(".vc-pdf"), body = q(".vc-body"), says = q(".vc-says"), tools = q(".vc-tools");
    var list = [], at = 0, turn = 0, task = null, viewer = null, links = null, whole = 1, fitted = true, on = false;
    this.root = root;

    function say(html) { says.innerHTML = html || ""; says.hidden = !html; }
    function drop() {                                // the viewer first, or it goes on drawing a PDF that's gone
      if (viewer) { viewer.setDocument(null); links.setDocument(null); }
      if (task) { task.destroy(); task = null; }
    }
    function label() { q(".vc-fit").textContent = Math.round(viewer.currentScale / whole * 100) + "%"; }
    // 100% is the size at which the whole first page fits; on a narrow screen, its width
    function refit() {
      var p = viewer && viewer.getPageView(0);
      if (!p || !box.clientWidth) return;
      box.style.overflow = "hidden";                 // scrollbars would change the size it fits to
      var w = (box.clientWidth - 24) / p.width * p.scale, h = (box.clientHeight - 16) / p.height * p.scale;
      whole = NARROW.matches && innerWidth > innerHeight ? w : Math.min(w, h);
      fitted = true;
      viewer.currentScale = whole;
      box.style.overflow = "";
      label();
    }
    function zoom(by, x, y) {
      if (!on) return;
      var b = box.getBoundingClientRect();
      fitted = false;
      viewer.updateScale({ scaleFactor: by, origin: [x === undefined ? b.width / 2 : x - b.left, y === undefined ? b.height / 2 : y - b.top], drawingDelay: x === undefined ? 0 : 300 });
    }
    function ready(k) {
      if (viewer) return;
      var bus = new k.v.EventBus();
      links = new k.v.PDFLinkService({ eventBus: bus });
      viewer = new k.v.PDFViewer({ container: box, viewer: q(".pdfViewer"), eventBus: bus, linkService: links, textLayerMode: 0,
        annotationMode: k.lib.AnnotationMode.DISABLE, annotationEditorMode: k.lib.AnnotationEditorType.DISABLE,
        maxCanvasPixels: Math.pow(2, NARROW.matches ? 23 : 25) });
      links.setViewer(viewer);
      function pages() { q(".vc-page").textContent = viewer.pagesCount > 1 ? "Page " + viewer.currentPageNumber + " of " + viewer.pagesCount : ""; }
      bus.on("scalechanging", label);
      bus.on("pagesinit", function () { refit(); box.scrollTop = 0; pages(); });
      bus.on("pagechanging", pages);
      bus.on("pagerendered", function () { if (on) say(""); });   // until then the page is blank
      if (window.ResizeObserver) new ResizeObserver(function () { if (on && fitted) refit(); }).observe(body);
    }

    this.show = function (l, i) {
      list = l; at = i;
      var c = list[at], mine = ++turn;
      on = false;
      tools.hidden = true;
      q(".vc-vtitle").textContent = c.name;
      q(".vc-page").textContent = "";
      q(".vc-full").href = c.url;
      q(".vc-save").href = c.url + (/\/public\/files\//.test(c.url) ? "?download=" + encodeURIComponent(c.name) : "");
      q('[data-do="prev"]').disabled = at <= 0;
      q('[data-do="next"]').disabled = at >= list.length - 1;
      say('<span class="vc-spin" aria-hidden="true"></span>Loading chart…');
      drop();
      kit().then(function (k) {
        if (mine !== turn) return;
        ready(k);
        var t = task = k.lib.getDocument({ url: c.url, worker: k.worker, standardFontDataUrl: PDFJS + "fonts/", wasmUrl: PDFJS + "wasm/" });
        return t.promise.then(function (doc) {
          if (mine !== turn) return;
          on = true;
          tools.hidden = false;
          viewer.pagesRotation = 0;
          viewer.setDocument(doc);
          links.setDocument(doc);
        });
      }).catch(function (e) {
        if (mine !== turn) return;
        console.warn("Chart viewer:", e && e.message || e);
        say('<span>This chart can’t be shown here. <a href="' + esc(c.url) + '" target="_blank" rel="noopener">Open the PDF</a></span>');
      });
      if (self.onshow) self.onshow(c);
    };
    this.list = function (l) {                       // the list beside it changed: keep the open chart, renumber the arrows
      var c = list[at];
      list = l;
      at = c ? l.findIndex(function (x) { return x.id === c.id; }) : -1;
      q('[data-do="prev"]').disabled = at <= 0;
      q('[data-do="next"]').disabled = at === l.length - 1 || !l.length;
    };
    this.step = function (by) { if (list[at + by]) self.show(list, at + by); };
    this.stop = function () { turn++; on = false; drop(); };

    root.addEventListener("click", function (e) {
      var b = e.target.closest("[data-do]"), d = b && b.getAttribute("data-do");
      if (d === "prev") self.step(-1);
      else if (d === "next") self.step(1);
      else if (d === "in") zoom(1.25);
      else if (d === "out") zoom(0.8);
      else if (d === "fit") refit();
      else if (d === "turn") { viewer.pagesRotation = (viewer.pagesRotation + 90) % 360; refit(); }
      else if (d === "close") onClose();
    });
    // full screen: this viewer over the whole screen; a new tab where a browser can't
    q(".vc-full").addEventListener("click", function (e) {
      if (!root.requestFullscreen || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      var href = this.href;
      (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(function () { window.open(href, "_blank", "noopener"); });
    });
    root.addEventListener("fullscreenchange", function () {
      q(".vc-full span").textContent = document.fullscreenElement === root ? "Exit full screen" : "Full screen";
    });
    // as on vatphil.com: with the pointer on the chart itself the wheel zooms (with Shift it scrolls); on the grey
    // round it, it scrolls. Pinching on a trackpad, or Ctrl and the wheel, zooms on either
    box.addEventListener("wheel", function (e) {
      var pinched = e.ctrlKey || e.metaKey;
      if (!pinched && (e.shiftKey || !e.deltaY || !e.target.closest(".page"))) return;
      e.preventDefault();
      var most = pinched ? 40 : 20;                  // one notch of a wheel: about a fifth bigger or smaller
      var by = Math.max(-most, Math.min(most, e.deltaMode ? e.deltaY * 16 : e.deltaY));
      zoom(Math.exp(-by / 100), e.clientX, e.clientY);
    }, { passive: false });
    // dragging moves the page
    var from = null;
    box.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button) return;
      var b = box.getBoundingClientRect();
      if (e.clientX - b.left >= box.clientWidth || e.clientY - b.top >= box.clientHeight) return;   // the scrollbars
      from = { x: e.clientX, y: e.clientY, l: box.scrollLeft, t: box.scrollTop };
      box.setPointerCapture(e.pointerId);
      box.classList.add("moving");
    });
    box.addEventListener("pointermove", function (e) {
      if (from) { box.scrollLeft = from.l - (e.clientX - from.x); box.scrollTop = from.t - (e.clientY - from.y); }
    });
    ["pointerup", "pointercancel"].forEach(function (n) { box.addEventListener(n, function () { from = null; box.classList.remove("moving"); }); });
    // touch: one finger scrolls by itself, two zoom
    var pinch = null;
    function mid(t) { return { x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2, d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) }; }
    box.addEventListener("touchstart", function (e) { if (e.touches.length === 2) { e.preventDefault(); pinch = mid(e.touches); } }, { passive: false });
    box.addEventListener("touchmove", function (e) {
      if (!pinch || e.touches.length !== 2) return;
      e.preventDefault();
      var n = mid(e.touches);
      box.scrollLeft += pinch.x - n.x; box.scrollTop += pinch.y - n.y;
      if (Math.abs(n.d - pinch.d) < 2) { n.d = pinch.d; pinch = n; return; }
      zoom(n.d / pinch.d, n.x, n.y);
      pinch = n;
    }, { passive: false });
    box.addEventListener("touchend", function (e) {
      if (!pinch || e.touches.length > 1) return;
      pinch = null;
      if (on && viewer.currentScale < whole) refit();
    });
  }

  // the viewer over the page (one, created on first use)
  var modal = null, over = null, back = null;
  function openOver(list, i, link) {
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "vc vc-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "Chart viewer");
      modal.innerHTML = "<div></div>";
      over = new Viewer(modal.firstChild, closeOver);
      modal.addEventListener("click", function (e) { if (e.target === modal) closeOver(); });
    }
    document.body.appendChild(modal);
    back = link || null;
    modal.classList.add("open");
    document.documentElement.classList.add("vc-lock");
    over.show(list, i);
    modal.querySelector('[data-do="close"]').focus();
  }
  function closeOver() {
    if (!modal || !modal.classList.contains("open")) return;
    if (document.fullscreenElement) document.exitFullscreen();
    modal.classList.remove("open");
    document.documentElement.classList.remove("vc-lock");
    over.stop();                                    // a big PDF may still be downloading
    if (back && document.body.contains(back)) back.focus();
  }
  document.addEventListener("keydown", function (e) {
    if (!modal || !modal.classList.contains("open")) return;
    if (e.key === "Escape") { closeOver(); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { over.step(-1); e.preventDefault(); }
    else if (e.key === "ArrowRight") { over.step(1); e.preventDefault(); }
    else if (e.key === "Tab") {                      // stay inside the dialog
      var f = Array.prototype.filter.call(modal.querySelectorAll("button, a[href], [tabindex]"), function (x) { return !x.disabled && x.getClientRects().length; });
      var i = f.indexOf(document.activeElement);
      if (i === -1 || (e.shiftKey ? i === 0 : i === f.length - 1)) { f[e.shiftKey ? f.length - 1 : 0].focus(); e.preventDefault(); }
    }
  });
  // a plain click opens the viewer; ctrl/cmd/shift/middle-click keep their usual new-tab meaning
  function plain(e) { return e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey; }

  // ---- the kinds, runways, search and list of one aerodrome; shared by both ----
  //   ui: { cats, rwys, search, list } elements
  function Lister(ui, opts) {
    var all = [], cat = "all", rwy = "", before = null, shown = [], self = this;
    function chip(on, attr, text) { return '<button type="button" aria-pressed="' + on + '" ' + attr + ">" + text + "</button>"; }
    function onIt(c, w) { return w ? c.routes.filter(function (r) { return r.indexOf(w.toUpperCase()) === 0; }) : []; }
    function draw() {
      var cats = CATS.filter(function (k) { return all.some(function (c) { return c.cat === k[0]; }); });
      if (cat !== "all" && !cats.some(function (k) { return k[0] === cat; })) cat = "all";
      ui.cats.innerHTML = [["all", "All"]].concat(cats).map(function (k) { return chip(k[0] === cat, 'data-k="' + k[0] + '"', k[1]); }).join("");
      ui.cats.hidden = cats.length < 2;
      // a runway hides the charts for other runways; charts that name none always stay. Only offered where it would hide something
      var kind = all.filter(function (c) { return cat === "all" || c.cat === cat; });
      function fitsOn(r) { return kind.filter(function (c) { return !r || !c.rwy.length || c.rwy.indexOf(r) !== -1; }); }
      var rwys = [];
      kind.forEach(function (c) { c.rwy.forEach(function (r) { if (rwys.indexOf(r) === -1) rwys.push(r); }); });
      rwys.sort();
      var useful = rwys.some(function (r) { return fitsOn(r).length < kind.length; });
      if (!useful || rwys.indexOf(rwy) === -1) rwy = "";
      ui.rwys.parentNode.hidden = !useful;
      ui.rwys.innerHTML = [""].concat(rwys).map(function (r) { return chip(r === rwy, 'data-r="' + r + '"', r || "All"); }).join("");

      var words = ui.search.value.trim().toLowerCase().split(/\s+/).filter(Boolean), joined = words.join("");   // "cab 3r" is CAB3R
      var fits = fitsOn(rwy).filter(function (c) {
        return !words.length || onIt(c, joined).length || words.every(function (w) {
          return c.words.indexOf(w) !== -1 || c.words.replace(/\s/g, "").indexOf(w) !== -1 || onIt(c, w).length;
        });
      });
      // the route searched for, under a chart whose name doesn't say it
      function which(c) {
        if (!words.length) return "";
        var r = onIt(c, joined);
        if (!r.length) words.forEach(function (w) { if (c.words.indexOf(w) === -1) r = r.concat(onIt(c, w)); });
        r = r.filter(function (x, i) { return r.indexOf(x) === i && !new RegExp("\\b" + x.match(/^[A-Z]*/)[0] + "\\d").test(c.name); });
        return r.length ? "<small>" + esc(r.join(", ")) + "</small>" : "";
      }
      shown = [];
      ui.list.innerHTML = cats.map(function (k) {
        var mine = fits.filter(function (c) { return c.cat === k[0]; });
        if (!mine.length) return "";
        return '<div class="vc-group">' + (cat === "all" ? '<div class="vc-gh">' + k[1] + "</div>" : "") + mine.map(function (c) {
          shown.push(c);
          return '<a class="vc-item" href="' + esc(c.url) + '" target="_blank" rel="noopener" data-i="' + (shown.length - 1) + '" data-id="' + esc(c.id) + '"><span>' + esc(c.name) + which(c) + "</span></a>";
        }).join("") + "</div>";
      }).join("") || '<div class="vc-none">No chart matches that.</div>';
      ui.list.classList.toggle("one", cat !== "all");
      if (opts.drawn) opts.drawn(shown);
    }
    ui.cats.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      cat = b.getAttribute("data-k"); if (before !== null) before = cat;
      draw(); var on = ui.cats.querySelector("[aria-pressed=true]"); if (on) on.focus();
    });
    ui.rwys.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      rwy = b.getAttribute("data-r");
      draw(); var on = ui.rwys.querySelector("[aria-pressed=true]"); if (on) on.focus();
    });
    // a search looks through every kind of chart; the open tab comes back when it's cleared
    ui.search.addEventListener("input", function () {
      if (ui.search.value.trim()) { if (before === null) { before = cat; cat = "all"; } } else if (before !== null) { cat = before; before = null; }
      draw();
    });
    ui.list.addEventListener("click", function (e) {
      var a = e.target.closest(".vc-item");
      if (!a || !plain(e)) return;
      e.preventDefault();
      opts.open(shown.slice(), +a.getAttribute("data-i"), a);
    });
    this.set = function (charts) { all = charts; cat = "all"; rwy = ""; before = null; ui.search.value = ""; draw(); };
    this.shown = function () { return shown; };
  }
  var SEGS = '<div class="vc-seg vc-cats" role="group" aria-label="Kind of chart"></div>';
  var RWYS = '<div class="vc-rwy"><span>Runway</span><div class="vc-seg" role="group" aria-label="Runway"></div></div>';
  function parts(el) {
    return { cats: el.querySelector(".vc-cats"), rwys: el.querySelector(".vc-rwy .vc-seg"), search: el.querySelector(".vc-search input"), list: el.querySelector(".vc-list") };
  }
  function searchBox(label) {
    return '<div class="vc-search">' + I.lens + '<input type="search" placeholder="Search charts, SIDs, STARs…" aria-label="' + esc(label) + '" autocomplete="off"></div>';
  }

  // ---- one aerodrome, on its briefing ----
  function renderPicker(el, icao, data) {
    var only = (el.getAttribute("data-charts") || "").split(/[\s,]+/).filter(Boolean);
    if (only.length) {
      var some = data.charts[icao].filter(function (c) { return only.indexOf(String(c.id)) !== -1; });
      if (some.length) {
        el.innerHTML = '<div class="vc vc-picker vc-few"><div class="vc-bar">' + SEGS + RWYS + searchBox("Search these charts") + '</div><div class="vc-list"></div></div>';
        new Lister(parts(el), { open: openOver }).set(some);
        return;
      }
    }
    el.innerHTML = '<div class="vc vc-picker"><div class="vc-bar">' + SEGS + RWYS + searchBox("Search the charts of " + icao) + "</div>" +
      '<div class="vc-list"></div><div class="vc-note">' + source(data, icao) + "</div></div>";
    new Lister(parts(el), { open: openOver }).set(data.charts[icao]);
  }

  // ---- every aerodrome, on the Charts page ----
  function renderBrowser(el, data) {
    var aero = data.aero, icaos = Object.keys(data.charts).sort(), here = "", first = true;
    el.innerHTML = '<div class="vc vc-reader"><div class="vc-rbar">' +
        '<button type="button" class="vc-port" aria-expanded="false"><b></b><span></span>' + I.down + "</button>" + SEGS + RWYS +
        '<div class="vc-ports" hidden><div class="vc-search">' + I.lens + '<input type="search" autocomplete="off" aria-label="Search by airport, city or ICAO code" placeholder="Airport, city or ICAO code"></div><div class="vc-portsin"></div></div>' +
      "</div>" +
      '<div class="vc-side">' + searchBox("Search the charts of this airport") + '<div class="vc-list"></div>' +
        '<div class="vc-note"></div></div><section aria-label="Open chart"></section></div>';
    var root = el.firstChild, port = el.querySelector(".vc-port"), box = el.querySelector(".vc-ports"), q = box.querySelector("input");
    var ui = parts(el);
    ui.search = el.querySelector(".vc-side .vc-search input");
    var pane = new Viewer(el.querySelector("section"));
    var now = null;
    function mark() {
      ui.list.querySelectorAll(".vc-item").forEach(function (a) {
        if (now && !NARROW.matches && a.getAttribute("data-id") === String(now.id)) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }
    pane.onshow = function (c) { now = c; mark(); };
    var lister = new Lister(ui, {
      open: function (list, i, a) { if (NARROW.matches) openOver(list, i, a); else pane.show(list, i); },
      drawn: function (list) { pane.list(list); mark(); }
    });
    function go(icao, push) {
      here = icao;
      now = null;
      port.querySelector("b").textContent = icao;
      port.querySelector("span").textContent = aero[icao].name;
      el.querySelector(".vc-note").innerHTML = source(data, icao) +
        (aero[icao].brief ? ' <a href="' + BASE + "briefings/" + esc(aero[icao].brief) + '/">Pilot briefing for this airport</a>' : "");
      lister.set(data.charts[icao]);
      if (!NARROW.matches) pane.show(lister.shown().slice(), 0);
      if (push) history.replaceState(history.state, "", location.pathname + "?icao=" + icao + location.hash);
    }
    function item(ic) {
      var a = aero[ic];
      return '<button type="button" data-ic="' + esc(ic) + '"' + (MAIN.indexOf(ic) !== -1 ? ' class="main"' : "") + (ic === here ? ' aria-current="true"' : "") + "><b>" + esc(ic) + "</b><span>" +
        esc(a.name.replace(" International", " Intl")) + (a.city && a.city !== a.name ? "<small>" + esc(a.city) + "</small>" : "") + "</span></button>";
    }
    function ports() {
      var t = q.value.trim().toLowerCase(), into = box.querySelector(".vc-portsin");
      if (!t) {
        into.className = "vc-portsin";
        into.innerHTML = REGIONS.map(function (r) {
          var mine = icaos.filter(function (ic) { return aero[ic].region === r || (r === "Enroute" && REGIONS.indexOf(aero[ic].region) === -1); });
          return mine.length ? '<div class="vc-region vc-' + r.toLowerCase() + '"><div class="vc-gh">' + r + "</div><div>" + mine.map(item).join("") + "</div></div>" : "";
        }).join("");
        return;
      }
      function score(ic) {
        var a = aero[ic], n = a.name.toLowerCase(), c = a.city.toLowerCase(), i = ic.toLowerCase();
        return i.indexOf(t) === 0 ? 0 : c.indexOf(t) === 0 ? 1 : n.indexOf(t) === 0 ? 2 : (n + " " + c).indexOf(t) !== -1 ? 3 : i.indexOf(t) !== -1 ? 4 : 9;
      }
      var found = icaos.filter(function (ic) { return score(ic) < 9; }).sort(function (a, b) { return score(a) - score(b); });
      into.className = "vc-portsin found";
      into.innerHTML = found.length ? found.map(item).join("") : '<div class="vc-none">No airport matches that.</div>';
    }
    function drop(open) {
      box.hidden = !open;
      port.setAttribute("aria-expanded", open);
      if (open) { q.value = ""; ports(); if (window.matchMedia("(hover: hover)").matches) q.focus({ preventScroll: true }); }
    }
    port.addEventListener("click", function () { drop(box.hidden); });
    q.addEventListener("input", ports);
    q.addEventListener("keydown", function (e) { if (e.key === "Enter") { var b = box.querySelector("[data-ic]"); if (b) b.click(); } });
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ic]");
      if (b) { drop(false); port.focus({ preventScroll: true }); go(b.getAttribute("data-ic"), true); }
    });
    root.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) { drop(false); port.focus(); e.stopPropagation(); } });
    el._cpAway = function (e) { if (!box.hidden && !box.contains(e.target) && !port.contains(e.target)) drop(false); };
    var asked = (new URLSearchParams(location.search).get("icao") || "").toUpperCase();
    go(data.charts[asked] ? asked : data.charts.RPLL ? "RPLL" : icaos[0], false);
    NARROW.addEventListener("change", function () { if (!NARROW.matches && !now && document.body.contains(el)) pane.show(lister.shown().slice(), 0); mark(); });
  }
  document.addEventListener("pointerdown", function (e) {
    document.querySelectorAll(".chart-browser").forEach(function (el) { if (el._cpAway) el._cpAway(e); });
  });

  function init() {
    closeOver();                                    // instant navigation: don't carry a viewer across pages
    var pickers = document.querySelectorAll(".chart-picker[data-icao]");
    var browsers = document.querySelectorAll(".chart-browser");
    if (!pickers.length && !browsers.length) return;
    function each(els, fn) {
      els.forEach(function (el) { if (!el._cpDone && document.body.contains(el)) { el._cpDone = true; fn(el); } });
    }
    load().then(function (data) {
      each(pickers, function (el) {
        var icao = el.getAttribute("data-icao").toUpperCase();
        if (data.charts[icao]) renderPicker(el, icao, data);
        else el.innerHTML = '<div class="vc-none">No charts are published for ' + esc(icao) + " yet.</div>";
      });
      each(browsers, function (el) { renderBrowser(el, data); });
    }).catch(function (e) {
      console.warn("Charts:", e);
      pickers.forEach(function (el) {
        var icao = esc(el.getAttribute("data-icao"));
        el.innerHTML = '<div class="vc-none">Couldn’t load the chart list. <a href="' + PAGE + icao + '" target="_blank" rel="noopener">' + icao + " charts on vatphil.com</a></div>";
      });
      browsers.forEach(function (el) {
        el.innerHTML = '<div class="vc-none">Couldn’t load the chart list. <a href="https://vatphil.com/charts" target="_blank" rel="noopener">Charts on vatphil.com</a></div>';
      });
    });
  }

  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(init);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
