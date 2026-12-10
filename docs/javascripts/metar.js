/*
 * METAR widget for aerodrome pages.
 *
 *   <div class="metar-widget" data-icao="RPLL">
 *     <div class="metar-loading" id="metar-loading-RPLL">Fetching METAR...</div>
 *     <div class="metar-card" id="metar-card-RPLL" style="display:none;"></div>
 *   </div>
 *
 * metar.vatsim.net is behind Cloudflare and rate-limits busy clients (HTTP 429,
 * which the browser reports as a CORS "Failed to fetch"). So:
 *   - one request per aerodrome on load, then a refresh every 10 minutes while
 *     the tab is visible (METARs are issued every 30–60 minutes);
 *   - results are kept in localStorage for 5 minutes, so moving between pages
 *     does not refetch;
 *   - on failure, back off (30 s, 1, 2, 4 … up to 15 minutes) and show the last
 *     METAR we have, if any;
 *   - timers belong to the current page and are cleared on instant navigation.
 */
(function () {
  var API = "https://metar.vatsim.net/";
  var FRESH_MS = 5 * 60 * 1000;          // reuse a cached METAR this long
  var STALE_MS = 3 * 60 * 60 * 1000;     // still worth showing when the API is down
  var REFRESH_MS = 10 * 60 * 1000;
  var BACKOFF_MIN = 30 * 1000, BACKOFF_MAX = 15 * 60 * 1000;

  var timers = [];
  var inflight = {};

  function now() { return Date.now(); }
  function key(icao) { return "vatphil-metar:" + icao; }
  function load(icao) {
    try { return JSON.parse(localStorage.getItem(key(icao)) || "null"); } catch (e) { return null; }
  }
  function save(icao, metar) {
    try { localStorage.setItem(key(icao), JSON.stringify({ t: now(), metar: metar })); } catch (e) { /* private mode */ }
  }
  function age(ms) {
    var m = Math.round(ms / 60000);
    return m < 1 ? "just now" : m < 60 ? m + " min ago" : Math.floor(m / 60) + " h " + (m % 60) + " min ago";
  }

  function fetchMetar(icao) {
    if (inflight[icao]) return inflight[icao];
    var p = fetch(API + encodeURIComponent(icao) + "?format=json", { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (data) {
        var metar = data && data.length && data[0].metar ? String(data[0].metar).trim() : null;
        save(icao, metar);                  // null = this aerodrome publishes no METAR
        return metar;
      })
      .finally(function () { delete inflight[icao]; });
    inflight[icao] = p;
    return p;
  }

  function Widget(el) {
    this.el = el;
    this.icao = (el.getAttribute("data-icao") || "").toUpperCase();
    this.loading = document.getElementById("metar-loading-" + this.icao);
    this.card = document.getElementById("metar-card-" + this.icao);
    this.backoff = BACKOFF_MIN;
  }
  Widget.prototype.show = function (text, note, muted) {
    if (!this.card) return;
    this.card.textContent = "";
    var raw = document.createElement("div");
    raw.className = "metar-raw";
    raw.textContent = text;
    if (muted) raw.style.color = "var(--md-default-fg-color--light)";
    this.card.appendChild(raw);
    if (note) {
      var n = document.createElement("div");
      n.className = "metar-note";
      n.textContent = note;
      n.style.cssText = "font-size:.62rem;color:var(--md-default-fg-color--light);letter-spacing:.02em";
      this.card.appendChild(n);
    }
    this.card.style.display = "";
    if (this.loading) this.loading.style.display = "none";
  };
  Widget.prototype.showCached = function (c, note) {
    if (c.metar) this.show(c.metar, note);
    else this.show("No METAR is published for " + this.icao + ".", null, true);
  };
  Widget.prototype.schedule = function (ms) {
    var self = this;
    var id = setTimeout(function () { self.update(false); }, ms);
    timers.push(id);
  };
  Widget.prototype.update = function (first) {
    var self = this;
    if (!document.body.contains(this.el)) return;             // page changed
    if (document.hidden) {                                    // wait until the tab is visible again
      var onVis = function () {
        if (document.hidden) return;
        document.removeEventListener("visibilitychange", onVis);
        self.update(false);
      };
      document.addEventListener("visibilitychange", onVis);
      return;
    }
    var c = load(this.icao);
    if (first && c && now() - c.t < FRESH_MS) {               // recent enough: no request
      this.showCached(c);
      this.schedule(REFRESH_MS - (now() - c.t));
      return;
    }
    fetchMetar(this.icao).then(function (metar) {
      self.backoff = BACKOFF_MIN;
      if (metar) self.show(metar);
      else self.show("No METAR is published for " + self.icao + ".", null, true);
      self.schedule(REFRESH_MS);
    }).catch(function () {
      var c2 = load(self.icao);
      if (c2 && now() - c2.t < STALE_MS) {
        self.showCached(c2, "Live update unavailable, showing the METAR from " + age(now() - c2.t) + ". Retrying automatically.");
      } else {
        self.show("METAR temporarily unavailable. Retrying automatically.", null, true);
      }
      self.schedule(self.backoff);
      self.backoff = Math.min(self.backoff * 2, BACKOFF_MAX);
    });
  };

  function init() {
    timers.forEach(clearTimeout);
    timers = [];
    var els = document.querySelectorAll(".metar-widget[data-icao]");
    for (var i = 0; i < els.length; i++) new Widget(els[i]).update(true);
  }

  if (window.document$ && typeof window.document$.subscribe === "function") window.document$.subscribe(init);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
