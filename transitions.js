// Verani — Cinematic page transitions
// Add <script src="transitions.js"></script> as the FIRST script on every page.
// Add <link rel="stylesheet" href="transitions.css"> in every <head>.

(function () {
  // ── 1. Inject curtain element ──
  var curtain = document.createElement('div');
  curtain.id = 'v-curtain';
  document.body.appendChild(curtain);

  // ── 2. Page enter: fade curtain OUT ──
  // The curtain starts solid (set via CSS), then slides away
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      curtain.classList.add('v-curtain-out');
    });
  });

  // ── 3. Intercept internal link clicks ──
  document.addEventListener('click', function (e) {
    var anchor = e.target.closest('a[href]');
    // also handle onclick="location.href=..." buttons via a custom attr
    var btn = e.target.closest('[data-nav]');

    var href = anchor ? anchor.getAttribute('href') : (btn ? btn.getAttribute('data-nav') : null);

    if (!href) return;
    // skip external, hash-only, mailto, tel links
    if (href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel')) return;
    // skip if modifier key held
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    e.preventDefault();
    navigateTo(href);
  });

  // also intercept onclick location.href calls via MutationObserver on buttons
  // by wrapping window.location assignment
  var _href = Object.getOwnPropertyDescriptor(window.location, 'href');
  // use history pushState interception instead — simpler
  var origAssign = window.location.assign.bind(window.location);

  // Expose global for programmatic navigation
  window.vNavigate = navigateTo;

  function navigateTo(href) {
    curtain.classList.remove('v-curtain-out');
    curtain.classList.add('v-curtain-in');
    setTimeout(function () {
      window.location.href = href;
    }, 420);
  }

  // ── 4. Handle browser back/forward ──
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      curtain.classList.remove('v-curtain-in');
      curtain.classList.add('v-curtain-out');
    }
  });
})();
