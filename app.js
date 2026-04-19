var API_KEY = "b2bbaf65660c4562c7fbb59c27441378";
var BASE_URL = "https://api.themoviedb.org/3";
var IMG_URL  = "https://image.tmdb.org/t/p/w500";
var IMG_BIG  = "https://image.tmdb.org/t/p/w780";

// ── DOM refs ──
var heroBg       = document.getElementById("heroBg");
var trendingGrid = document.getElementById("trendingGrid");
var discGrid     = document.getElementById("discGrid");
var searchInput  = document.getElementById("searchInput");
var searchResults = document.getElementById("searchResults");
var ppFilms      = [
  document.getElementById("ppf0"),
  document.getElementById("ppf1"),
  document.getElementById("ppf2"),
  document.getElementById("ppf3")
];

// ── Cursor ──
var cursor = document.getElementById("cursor");
if (cursor) {
  document.addEventListener("mousemove", function(e) {
    cursor.style.left = e.clientX + "px";
    cursor.style.top  = e.clientY + "px";
  });
  function addGrow(els) {
    if (!els) return;
    (els.length !== undefined ? Array.from(els) : [els]).forEach(function(el) {
      el.addEventListener("mouseenter", function() { cursor.classList.add("grow"); });
      el.addEventListener("mouseleave", function() { cursor.classList.remove("grow"); });
    });
  }
  addGrow(document.querySelectorAll("button, .poster-card, .nav-links li, .disc-cat, .sec-all, .footer-links span"));
}

// ── Create poster card ──
function makeCard(movie, big) {
  var card = document.createElement("div");
  card.className = "poster-card";
  var src = (big ? IMG_BIG : IMG_URL) + (movie.poster_path || "");
  if (!movie.poster_path) {
    card.classList.add("pc-skel");
    card.style.animation = "none";
    card.style.background = "#111";
    return card;
  }
  var rating = movie.vote_average ? movie.vote_average.toFixed(1) : "—";
  card.innerHTML =
    '<img src="' + src + '" alt="' + movie.title + '" loading="lazy"/>' +
    '<div class="poster-overlay">' +
      '<div class="po-title">' + movie.title + '</div>' +
      '<div class="po-rating">★ ' + rating + '</div>' +
    '</div>';
  card.addEventListener("click", function() {
    window.location.href = "movie.html?id=" + movie.id;
  });
  if (cursor) {
    card.addEventListener("mouseenter", function() { cursor.classList.add("grow"); });
    card.addEventListener("mouseleave", function() { cursor.classList.remove("grow"); });
  }
  return card;
}

// ── Hero background cells ──
async function loadHero() {
  try {
    var res = await fetch(BASE_URL + "/discover/movie?api_key=" + API_KEY + "&with_original_language=ka&sort_by=popularity.desc");
    var data = await res.json();
    var movies = data.results && data.results.length ? data.results : await fallback();
    if (heroBg) {
      heroBg.innerHTML = "";
      movies.slice(0, 4).forEach(function(m) {
        var cell = document.createElement("div");
        cell.className = "hc";
        if (m.poster_path) {
          var img = document.createElement("img");
          img.src = IMG_BIG + m.poster_path;
          img.alt = m.title;
          img.loading = "eager";
          cell.appendChild(img);
          cell.addEventListener("click", function() { window.location.href = "movie.html?id=" + m.id; });
        }
        heroBg.appendChild(cell);
      });
    }
  } catch(e) { console.warn("Hero load failed", e); }
}

// ── Trending ──
async function loadTrending() {
  try {
    var res = await fetch(BASE_URL + "/trending/movie/week?api_key=" + API_KEY);
    var data = await res.json();
    if (trendingGrid) {
      trendingGrid.innerHTML = "";
      data.results.slice(0, 12).forEach(function(m) { trendingGrid.appendChild(makeCard(m)); });
    }
  } catch(e) {}
}

// ── Discovery / popular ──
async function loadDisc(type) {
  var urls = {
    popular: BASE_URL + "/movie/popular?api_key=" + API_KEY,
    classic: BASE_URL + "/discover/movie?api_key=" + API_KEY + "&sort_by=vote_average.desc&vote_count.gte=5000&primary_release_date.lte=1990-01-01",
    georgian: BASE_URL + "/discover/movie?api_key=" + API_KEY + "&with_original_language=ka",
    new: BASE_URL + "/movie/now_playing?api_key=" + API_KEY
  };
  var url = urls[type] || urls.popular;
  try {
    var res = await fetch(url);
    var data = await res.json();
    if (discGrid) {
      discGrid.innerHTML = "";
      data.results.slice(0, 8).forEach(function(m) { discGrid.appendChild(makeCard(m)); });
    }
  } catch(e) {}
}

// ── Profile preview posters ──
async function loadProfileFilms() {
  var ids = [238, 424, 389, 129];
  var movies = await Promise.all(ids.map(function(id) {
    return fetch(BASE_URL + "/movie/" + id + "?api_key=" + API_KEY).then(function(r) { return r.json(); }).catch(function() { return null; });
  }));
  movies.forEach(function(m, i) {
    var slot = ppFilms[i];
    if (!slot || !m || !m.poster_path) return;
    var img = document.createElement("img");
    img.src = IMG_URL + m.poster_path;
    img.alt = m.title;
    img.loading = "lazy";
    slot.appendChild(img);
  });
}

// ── Fallback ──
async function fallback() {
  var ids = [44217, 340275, 454293, 381284];
  var r = await Promise.all(ids.map(function(id) {
    return fetch(BASE_URL + "/movie/" + id + "?api_key=" + API_KEY).then(function(r) { return r.json(); }).catch(function() { return null; });
  }));
  return r.filter(Boolean);
}

// ── Search ──
var sTimer;
if (searchInput) {
  searchInput.addEventListener("input", function() {
    clearTimeout(sTimer);
    var q = searchInput.value.trim();
    if (q.length < 2) { if(searchResults) searchResults.innerHTML = ""; return; }
    sTimer = setTimeout(async function() {
      try {
        var res = await fetch(BASE_URL + "/search/movie?api_key=" + API_KEY + "&query=" + encodeURIComponent(q));
        var data = await res.json();
        if (!searchResults) return;
        searchResults.innerHTML = "";
        if (!data.results.length) {
          searchResults.innerHTML = '<p style="color:var(--muted);padding:10px 0;font-size:13px;">ვერ მოიძებნა: "' + q + '"</p>';
          return;
        }
        data.results.slice(0, 8).forEach(function(m) { searchResults.appendChild(makeCard(m)); });
      } catch(e) {}
    }, 350);
  });
}

// ── Discovery category tabs ──
document.querySelectorAll(".disc-cat").forEach(function(cat) {
  cat.addEventListener("click", function() {
    document.querySelectorAll(".disc-cat").forEach(function(c) { c.classList.remove("active"); });
    cat.classList.add("active");
    var map = { "პოპულარული": "popular", "კლასიკა": "classic", "ქართული": "georgian", "ახალი": "new" };
    loadDisc(map[cat.textContent] || "popular");
  });
});

// ── Scroll fade-in ──
function initFadeIn() {
  var els = document.querySelectorAll(".spotlight-content, .about-text, .pp-right, .review-card, .sec-head, .fc-inner");
  els.forEach(function(el) { el.classList.add("fade-up"); });
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
  }, { threshold: 0.15 });
  els.forEach(function(el) { obs.observe(el); });
}

// ── Init ──
loadHero();
loadTrending();
loadDisc("popular");
loadProfileFilms();
initFadeIn();
