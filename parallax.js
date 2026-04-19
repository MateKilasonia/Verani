// Verani — Hero Parallax
// Moves hero backgrounds at 40% of scroll speed.
// Works with both background-position and <img> transform approaches.
// Add <script src="parallax.js"></script> on every page (after nav.js).

(function () {
  var elements = [];

  function collect() {
    elements = [];

    // bg-position elements (Georgian hero, theater hero background)
    ['.g-hero-bg', '.th-hero-img', '.tv-hc img'].forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        elements.push({ el: el, type: 'bgpos', speed: 0.38 });
      });
    });

    // <img> backdrop (movie detail, TV detail)
    document.querySelectorAll('.backdrop-img').forEach(function (el) {
      elements.push({ el: el, type: 'transform', speed: 0.35 });
    });

    // hero section bg images set via inline style (Georgian page)
    var gBg = document.getElementById('gHeroBg');
    if (gBg) elements.push({ el: gBg, type: 'bgpos', speed: 0.38 });
  }

  function update() {
    var y = window.scrollY;
    elements.forEach(function (item) {
      var offset = y * item.speed;
      if (item.type === 'bgpos') {
        item.el.style.backgroundPosition = 'center ' + offset + 'px';
      } else {
        item.el.style.transform = 'translate3d(0,' + offset + 'px,0) scale(1.12)';
      }
    });
  }

  // wait for DOM + dynamic content (movie.js sets backdrop after API call)
  function init() {
    collect();
    update();
    window.addEventListener('scroll', update, { passive: true });
    // re-collect after a short delay to catch JS-rendered backdrops
    setTimeout(function () { collect(); update(); }, 600);
    setTimeout(function () { collect(); update(); }, 1800);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
