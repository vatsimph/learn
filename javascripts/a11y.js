// Accessibility fixes for what the theme and Leaflet leave out, on every page. The colours, focus ring and target sizes
// are in stylesheets/vatphil.css ("Accessibility").
(function () {
  // Leaflet calls every marker a "button" but gives it no name. Use its tooltip or popup; one that does nothing isn't a button.
  function name(m) {
    var el = m.getElement && m.getElement();
    if (!el || el.getAttribute("role") !== "button") return;
    var says = m.getTooltip() || m.getPopup(), c = says && says.getContent();
    if (typeof c === "function") c = c(m);
    if (typeof c === "string") {
      var d = new DOMParser().parseFromString(c.replace(/<(br|\/div|\/p)\b[^>]*>/gi, "$&, "), "text/html");
      c = d.body.textContent.replace(/\s+/g, " ").replace(/( ?, ?)+/g, ", ").replace(/^, |, $/g, "").trim();
    } else c = c ? c.textContent.trim() : "";
    if (c) el.setAttribute("aria-label", c);
    if (!m.getPopup() && !m.listens("click") && !m.listens("keypress")) {
      el.setAttribute("role", "img");
      el.removeAttribute("tabindex");
      if (!c) { el.removeAttribute("role"); el.setAttribute("aria-hidden", "true"); }
    }
  }
  if (window.L && L.Marker) L.Marker.addInitHook(function () {
    this.on("add", function () { var m = this; setTimeout(function () { name(m); }, 0); });   // the tooltip is often added after the marker
  });

  function init() {
    function label(sel, text) { document.querySelectorAll(sel).forEach(function (el) { if (!el.getAttribute("aria-label")) el.setAttribute("aria-label", text); }); }
    label(".md-search[role=dialog]", "Search");
    document.querySelectorAll("aside.md-source-file").forEach(function (el) { el.setAttribute("role", "note"); el.setAttribute("aria-label", "Page history"); });
    label(".md-post .md-nav--primary, .md-content--post .md-nav--primary", "Back to the updates");
    label(".md-post .md-nav:not([aria-labelledby]), .md-content--post .md-nav:not([aria-labelledby])", "About this post");
    document.querySelectorAll("nav.md-post__action").forEach(function (el) {
      var h = el.closest(".md-post") && el.closest(".md-post").querySelector("h2, h1"), a = el.querySelector("a");
      if (!h || !a) return;
      var t = h.textContent.replace("¶", "").trim();
      el.setAttribute("aria-label", t);
      a.setAttribute("aria-label", a.textContent.trim() + ": " + t);      // not just "Continue reading"
    });
    // Two menus with the same name: say which part of the site the inner one is for
    document.querySelectorAll('nav.md-nav[data-md-level="1"][aria-labelledby]').forEach(function (el) {
      var t = document.getElementById(el.getAttribute("aria-labelledby"));
      if (t) { el.setAttribute("aria-label", t.textContent.trim() + " pages"); el.removeAttribute("aria-labelledby"); }
    });
    // Wide tables scroll sideways: let the keyboard scroll them too
    document.querySelectorAll(".md-typeset__scrollwrap, .md-typeset__table").forEach(function (el) {
      if (el.scrollWidth > el.clientWidth + 1 && !el.hasAttribute("tabindex")) { el.tabIndex = 0; el.setAttribute("role", "group"); el.setAttribute("aria-label", "Table, scrolls sideways"); }
    });
  }
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(function () { setTimeout(init, 0); });
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
