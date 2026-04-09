const API_KEY = "b2bbaf65660c4562c7fbb59c27441378";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p";

const movieDetail = document.getElementById("movieDetail");
const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

// ── localStorage helpers ──
function getWatchlist() { return JSON.parse(localStorage.getItem("verani_watchlist") || "[]"); }
function getRatings() { return JSON.parse(localStorage.getItem("verani_ratings") || "[]"); }

function isInWatchlist(id) { return getWatchlist().some(m => m.id === id); }
function isRated(id) { return getRatings().find(r => r.id === id); }

function saveToWatchlist(movie) {
  const list = getWatchlist();
  if (list.some(m => m.id === movie.id)) return false;
  list.unshift({ id: movie.id, title: movie.title, poster: movie.poster_path, date: new Date().toISOString() });
  localStorage.setItem("verani_watchlist", JSON.stringify(list));
  return true;
}

function saveRating(movie, rating) {
  const ratings = getRatings().filter(r => r.id !== movie.id);
  ratings.unshift({ id: movie.id, title: movie.title, poster: movie.poster_path, rating, date: new Date().toISOString() });
  localStorage.setItem("verani_ratings", JSON.stringify(ratings));
}

// ── Toast notification ──
function showToast(msg) {
  let toast = document.getElementById("verani-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "verani-toast";
    toast.style.cssText = `
      position: fixed; bottom: 32px; left: 50%; transform: translateX(-50%) translateY(12px);
      background: #1c1c1c; color: #f0ece4; font-family: 'DM Sans', sans-serif;
      font-size: 13px; font-weight: 400; padding: 12px 22px;
      border: 0.5px solid rgba(240,236,228,0.12); border-radius: 8px;
      opacity: 0; transition: opacity 0.2s, transform 0.2s; z-index: 999;
      white-space: nowrap;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = "1";
  toast.style.transform = "translateX(-50%) translateY(0)";
  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(12px)";
  }, 2500);
}

// ── Format helpers ──
function formatRuntime(mins) {
  if (!mins) return "—";
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h ? `${h}სთ ${m}წთ` : `${m}წთ`;
}
function formatDate(str) {
  if (!str) return "—";
  return new Date(str).toLocaleDateString("ka-GE", { year: "numeric", month: "long", day: "numeric" });
}

// ── Star rating UI ──
function buildStars(existingRating) {
  return `
    <div class="rate-section">
      <div class="rate-label">${existingRating ? `შეფასდა: ${"★".repeat(existingRating)}` : "შეაფასე"}</div>
      <div class="stars">
        ${[1,2,3,4,5].map(i => `<span class="star ${existingRating && i <= existingRating ? "active" : ""}" data-val="${i}">★</span>`).join("")}
      </div>
    </div>
  `;
}

function initStars(container, movie) {
  const stars = container.querySelectorAll(".star");
  const label = container.querySelector(".rate-label");

  stars.forEach(star => {
    star.addEventListener("mouseenter", () => {
      const val = +star.dataset.val;
      stars.forEach(s => s.classList.toggle("active", +s.dataset.val <= val));
    });
    star.addEventListener("mouseleave", () => {
      const saved = isRated(movie.id);
      stars.forEach(s => s.classList.toggle("active", saved && +s.dataset.val <= saved.rating));
    });
    star.addEventListener("click", () => {
      const val = +star.dataset.val;
      saveRating(movie, val);
      stars.forEach(s => s.classList.toggle("active", +s.dataset.val <= val));
      label.textContent = `შეფასდა: ${"★".repeat(val)}`;
      showToast(`"${movie.title}" შეფასდა ${val} ★-ით`);

      // update watchlist button if it's showing
      const wBtn = document.getElementById("watchlistBtn");
      if (wBtn) updateWatchlistBtn(wBtn, movie);
    });
  });
}

// ── Watchlist button state ──
function updateWatchlistBtn(btn, movie) {
  const inList = isInWatchlist(movie.id);
  btn.textContent = inList ? "✓ სიაში დამატებულია" : "+ სიაში დამატება";
  btn.style.background = inList ? "transparent" : "";
  btn.style.border = inList ? "0.5px solid rgba(201,169,110,0.4)" : "";
  btn.style.color = inList ? "#c9a96e" : "";
}

// ── Fetch & display ──
async function getMovieDetails() {
  if (!movieId) {
    movieDetail.innerHTML = `<p style="padding:80px 48px;color:var(--text-muted);">ფილმი ვერ მოიძებნა.</p>`;
    return;
  }
  try {
    const [movieRes, creditsRes] = await Promise.all([
      fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=ka`),
      fetch(`${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`)
    ]);
    const movie = await movieRes.json();
    const credits = await creditsRes.json();
    document.title = `Verani — ${movie.title}`;
    displayMovie(movie, credits);
  } catch (err) {
    console.error(err);
    movieDetail.innerHTML = `<p style="padding:80px 48px;color:var(--text-muted);">შეცდომა ფილმის ჩატვირთვისას.</p>`;
  }
}

function displayMovie(movie, credits) {
  const backdrop = movie.backdrop_path ? `${IMG_BASE}/original${movie.backdrop_path}` : null;
  const poster = movie.poster_path ? `${IMG_BASE}/w500${movie.poster_path}` : `https://via.placeholder.com/500x750/141414/c9a96e?text=Verani`;
  const genres = (movie.genres || []).map(g => `<span class="genre-tag">${g.name}</span>`).join("");
  const director = (credits.crew || []).find(p => p.job === "Director");
  const cast = (credits.cast || []).slice(0, 4).map(p => p.name).join(", ");
  const rating = movie.vote_average ? `★ ${movie.vote_average.toFixed(1)}` : "—";
  const votes = movie.vote_count ? `${movie.vote_count.toLocaleString()} ხმა` : "";
  const existingRating = isRated(movie.id);

  movieDetail.innerHTML = `
    ${backdrop ? `
    <div class="backdrop">
      <img class="backdrop-img" src="${backdrop}" alt="${movie.title}"/>
      <div class="backdrop-fade"></div>
    </div>` : `<div style="height:200px;"></div>`}

    <div class="movie-layout">
      <div class="movie-poster">
        <img src="${poster}" alt="${movie.title}"/>
      </div>

      <div class="movie-info">
        <div class="movie-genres">${genres}</div>
        <h1 class="movie-title">${movie.title}</h1>
        ${movie.original_title && movie.original_title !== movie.title
          ? `<div class="movie-original-title">${movie.original_title}</div>` : ""}

        <div class="movie-meta">
          <div class="meta-item">
            <span class="meta-label">რეიტინგი</span>
            <span class="meta-value rating">${rating}</span>
          </div>
          ${votes ? `<div class="meta-item"><span class="meta-label">ხმები</span><span class="meta-value">${votes}</span></div>` : ""}
          <div class="meta-item">
            <span class="meta-label">გამოშვება</span>
            <span class="meta-value">${formatDate(movie.release_date)}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">ხანგრძლივობა</span>
            <span class="meta-value">${formatRuntime(movie.runtime)}</span>
          </div>
          ${director ? `<div class="meta-item"><span class="meta-label">რეჟისორი</span><span class="meta-value">${director.name}</span></div>` : ""}
        </div>

        ${movie.overview ? `<p class="movie-overview">${movie.overview}</p>` : ""}
        ${cast ? `<p style="font-size:13px;color:var(--text-muted);font-weight:300;margin-bottom:36px;"><span style="color:var(--text-dim);font-size:10px;letter-spacing:.1em;text-transform:uppercase;display:block;margin-bottom:6px;">მსახიობები</span>${cast}</p>` : ""}

        ${buildStars(existingRating?.rating)}

        <div class="movie-actions">
          <button class="btn-primary" id="watchlistBtn">+ სიაში დამატება</button>
          <button class="btn-outline">გაზიარება</button>
          <button class="btn-outline" onclick="history.back()">← უკან</button>
        </div>
      </div>
    </div>
  `;

  // init stars with save logic
  initStars(movieDetail, movie);

  // init watchlist button
  const wBtn = document.getElementById("watchlistBtn");
  updateWatchlistBtn(wBtn, movie);
  wBtn.addEventListener("click", () => {
    if (isInWatchlist(movie.id)) {
      showToast("უკვე სიაშია დამატებული");
      return;
    }
    saveToWatchlist(movie);
    updateWatchlistBtn(wBtn, movie);
    showToast(`"${movie.title}" სიაში დაემატა ✓`);
  });

  // share button
  document.querySelector(".btn-outline").addEventListener("click", () => {
    if (navigator.share) {
      navigator.share({ title: movie.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast("ბმული დაკოპირდა ✓");
    }
  });
}

getMovieDetails();
