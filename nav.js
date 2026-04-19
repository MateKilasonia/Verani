// Verani — shared mobile nav
// Drop this script on every page. It reads the burger + mobile-menu already in the DOM.

(function () {
  var burger = document.getElementById('navBurger');
  var menu   = document.getElementById('mobileMenu');
  var body   = document.body;

  if (!burger || !menu) return;

  function open() {
    burger.classList.add('open');
    menu.classList.add('open');
    body.style.overflow = 'hidden';
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'მენიუს დახურვა');
  }

  function close() {
    burger.classList.remove('open');
    menu.classList.remove('open');
    body.style.overflow = '';
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'მენიუს გახსნა');
  }

  function toggle() {
    if (menu.classList.contains('open')) close(); else open();
  }

  burger.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });

  // close on backdrop click (outside menu content)
  menu.addEventListener('click', function (e) {
    if (e.target === menu) close();
  });

  // close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });

  // close on any link/button click inside menu
  menu.querySelectorAll('a, button').forEach(function (el) {
    el.addEventListener('click', function () {
      // small delay so navigation fires first
      setTimeout(close, 80);
    });
  });
})();

// ── Catalog dropdown ──
window.toggleCatalog = function () {
  var el = document.getElementById('navCatalog');
  if (el) el.classList.toggle('open');
};
document.addEventListener('click', function (e) {
  var el = document.getElementById('navCatalog');
  if (el && !el.contains(e.target)) el.classList.remove('open');
});

// ── Nav inline search widget ──
(function () {
  var API = 'https://api.themoviedb.org/3';
  var KEY = 'b2bbaf65660c4562c7fbb59c27441378';
  var IMG = 'https://image.tmdb.org/t/p/w92';

  var widget  = document.getElementById('navSearchWidget');
  var toggle  = document.getElementById('navSearchToggle');
  var input   = document.getElementById('navSearchInput');
  var closeBtn= document.getElementById('navSearchClose');
  var results = document.getElementById('navSearchResults');

  if (!widget || !toggle || !input) return;

  var timer;

  function openSearch() {
    widget.classList.add('open');
    setTimeout(function () { input.focus(); }, 320);
    // close catalog if open
    var cat = document.getElementById('navCatalog');
    if (cat) cat.classList.remove('open');
  }

  function closeSearch() {
    widget.classList.remove('open', 'has-results');
    input.value = '';
    results.innerHTML = '';
  }

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    if (widget.classList.contains('open')) closeSearch();
    else openSearch();
  });

  closeBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    closeSearch();
  });

  // close on outside click
  document.addEventListener('click', function (e) {
    if (!widget.contains(e.target)) closeSearch();
  });

  // Esc closes
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSearch();
    // Enter → go to search page with query
    if (e.key === 'Enter' && widget.classList.contains('open') && input.value.trim()) {
      window.location.href = 'search.html?q=' + encodeURIComponent(input.value.trim());
    }
  });

  // search on input
  input.addEventListener('input', function () {
    clearTimeout(timer);
    var q = input.value.trim();
    if (!q) { widget.classList.remove('has-results'); results.innerHTML = ''; return; }
    results.innerHTML = '<div class="nsr-loading">ძებნა...</div>';
    widget.classList.add('has-results');
    timer = setTimeout(function () { doSearch(q); }, 280);
  });

  async function doSearch(q) {
    try {
      var [mRes, tRes] = await Promise.all([
        fetch(API + '/search/movie?api_key=' + KEY + '&query=' + encodeURIComponent(q) + '&page=1'),
        fetch(API + '/search/tv?api_key=' + KEY + '&query=' + encodeURIComponent(q) + '&page=1')
      ]);
      var mData = await mRes.json();
      var tData = await tRes.json();

      var movies = (mData.results || []).slice(0, 4).map(function (m) {
        return { id: m.id, title: m.title, year: (m.release_date || '').slice(0, 4), poster: m.poster_path, type: 'film', page: 'movie.html' };
      });
      var shows = (tData.results || []).slice(0, 2).map(function (s) {
        return { id: s.id, title: s.name, year: (s.first_air_date || '').slice(0, 4), poster: s.poster_path, type: 'tv', page: 'tv-detail.html' };
      });

      var items = movies.concat(shows).slice(0, 6);
      if (!items.length) {
        results.innerHTML = '<div class="nsr-loading">ვერ მოიძებნა</div>';
        return;
      }

      results.innerHTML = '';
      items.forEach(function (item) {
        var a = document.createElement('a');
        a.className = 'nsr-item';
        a.href = item.page + '?id=' + item.id;
        a.innerHTML =
          (item.poster
            ? '<img class="nsr-poster" src="' + IMG + item.poster + '" alt="' + item.title + '" loading="lazy"/>'
            : '<div class="nsr-poster"></div>') +
          '<div class="nsr-info">' +
            '<div class="nsr-title">' + item.title + '</div>' +
            '<div class="nsr-meta">' + (item.year || '—') + '</div>' +
          '</div>' +
          '<span class="nsr-type">' + (item.type === 'tv' ? 'TV' : 'Film') + '</span>';
        a.addEventListener('click', function () { closeSearch(); });
        results.appendChild(a);
      });

      // "see all results" link
      var all = document.createElement('a');
      all.className = 'nsr-all';
      all.href = 'search.html?q=' + encodeURIComponent(q);
      all.textContent = 'ყველა შედეგი →';
      all.addEventListener('click', function () { closeSearch(); });
      results.appendChild(all);

    } catch (e) {
      results.innerHTML = '<div class="nsr-loading">შეცდომა</div>';
    }
  }
})();
