// The light/dark switch in the header: the new colours spread out in a circle from where it was pressed, as on the
// portal (its ThemeToggle.tsx). The theme does the switching; this only wraps it. Styles: "Dark mode" in stylesheets/vatphil.css.
(function () {
  var root = document.documentElement, press = null, replay = false;

  // where the switch was pressed (a keyboard press has no point: the middle of the button is used)
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-md-component=palette] label");
    if (!b) return;
    var r = b.getBoundingClientRect();
    press = { x: e.clientX || r.left + r.width / 2, y: e.clientY || r.top + r.height / 2 };
  }, true);

  document.addEventListener("change", function (e) {
    var input = e.target;
    if (replay || !input.closest || !input.closest("[data-md-component=palette]")) return;
    e.stopImmediatePropagation();                         // hold the switch until the picture of the old colours is taken
    function apply() {
      replay = true;
      try { input.dispatchEvent(new Event("change", { bubbles: true })); } finally { replay = false; }
    }
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("theme-fade");                   // no circle: a quick colour fade instead
      apply();
      setTimeout(function () { root.classList.remove("theme-fade"); }, 400);
      return;
    }
    var x = press ? press.x : innerWidth, y = press ? press.y : 0;
    press = null;
    var radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add("theme-spread");
    var t = document.startViewTransition(apply);
    t.ready.then(function () {
      root.animate({ clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + radius + "px at " + x + "px " + y + "px)"] },
        { duration: 550, easing: "cubic-bezier(.4, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" });
    }).catch(function () {});
    function done() { root.classList.remove("theme-spread"); }
    t.finished.then(done, done);
  }, true);
})();
