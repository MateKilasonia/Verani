// Verani — Microanimations
// Scroll-aware nav + star wave animation
// Add <script src="microanimations.js"></script> to every page (after nav.js)

(function () {

  // ── 1. SCROLL-AWARE NAV ──────────────────────────────
  var nav = document.querySelector('.nav');
  if (nav) {
    function updateNav() {
      if (window.scrollY > 40) {
        nav.classList.remove('nav-top');
        nav.classList.add('nav-scrolled');
      } else {
        nav.classList.remove('nav-scrolled');
        nav.classList.add('nav-top');
      }
    }
    updateNav(); // set on load
    window.addEventListener('scroll', updateNav, { passive: true });
  }

  // ── 2. STAR RATING WAVE ──────────────────────────────
  // Intercept star clicks on movie + theater pages
  // Works for any .star elements added to the DOM later (event delegation)
  document.addEventListener('click', function (e) {
    var star = e.target.closest('.star, .th-modal-star, .sc-star');
    if (!star) return;

    var container = star.parentElement;
    var stars = Array.from(container.querySelectorAll('.star, .th-modal-star, .sc-star'));
    var idx = stars.indexOf(star);
    if (idx < 0) return;

    // wave: animate each star with staggered delay
    stars.forEach(function (s, i) {
      s.classList.remove('pop');
      if (i <= idx) {
        // trigger reflow then add class
        void s.offsetWidth;
        setTimeout(function () {
          s.classList.add('pop');
          setTimeout(function () { s.classList.remove('pop'); }, 300);
        }, i * 40);
      }
    });
  });

  // ── 3. INTERSECTION OBSERVER for fade-up ─────────────
  // Enhance any .fade-up elements not already observed
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  function observeFadeUps() {
    document.querySelectorAll('.fade-up:not(.visible)').forEach(function (el) {
      obs.observe(el);
    });
  }
  observeFadeUps();

  // Re-observe when new content is added (for dynamic grids)
  var mo = new MutationObserver(observeFadeUps);
  mo.observe(document.body, { childList: true, subtree: true });

})();
