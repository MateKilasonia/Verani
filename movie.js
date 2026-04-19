const API_KEY = "b2bbaf65660c4562c7fbb59c27441378";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p";

const movieDetail = document.getElementById("movieDetail");
const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

// Render skeleton immediately while data loads
movieDetail.innerHTML = `
  <div class="movie-skel v-appear">
    <div class="movie-skel-hero">
      <div class="movie-skel-bg skel"></div>
      <div class="movie-skel-content">
        <div class="movie-skel-poster skel"></div>
        <div class="movie-skel-info">
          <div class="skel-tags">
            <div class="skel skel-tag"></div>
            <div class="skel skel-tag"></div>
            <div class="skel skel-tag"></div>
          </div>
          <div class="skel skel-title"></div>
          <div class="skel skel-sub"></div>
          <div class="skel-meta">
            <div class="skel skel-meta-item"></div>
            <div class="skel skel-meta-item"></div>
            <div class="skel skel-meta-item"></div>
            <div class="skel skel-meta-item"></div>
          </div>
          <div class="skel skel-block"></div>
          <div class="skel-actions">
            <div class="skel skel-btn"></div>
            <div class="skel skel-btn-sm"></div>
            <div class="skel skel-btn-sm"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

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
      background: #1c1c1c; color: #f0ece4; font-family: 'Mersad', sans-serif;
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

      // update watchlist button if it is showing
      const wBtn = document.getElementById("watchlistBtn");
      if (wBtn) updateWatchlistBtn(wBtn, movie);

      // open review modal after short delay
      setTimeout(() => openReviewModal(movie, val), 400);
    });
  });
}

// ── Watchlist button state ──
function updateWatchlistBtn(btn, movie) {
  const inList = isInWatchlist(movie.id);
  btn.textContent = inList ? "✓ სიაში დამატებულია" : "+ სიაში დამატება";
  btn.style.background = inList ? "transparent" : "";
  btn.style.border = inList ? "0.5px solid rgba(166,44,55,0.4)" : "";
  btn.style.color = inList ? "var(--red)" : "";
}

// ── Fetch & display ──
async function getMovieDetails() {
  if (!movieId) {
    movieDetail.innerHTML=''; movieDetail.appendChild(vsMovieNotFound());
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
    movieDetail.innerHTML=''; movieDetail.appendChild(vsNetworkError(function(){ movieDetail.innerHTML=''; getMovieDetails(); }));
  }
}

function displayMovie(movie, credits) {
  const backdrop = movie.backdrop_path ? `${IMG_BASE}/original${movie.backdrop_path}` : null;
  const poster = movie.poster_path ? `${IMG_BASE}/w500${movie.poster_path}` : `https://via.placeholder.com/500x750/141414/BB0000?text=Verani`;
  const genres = (movie.genres || []).map(g => `<span class="genre-tag">${g.name}</span>`).join("");
  const director = (credits.crew || []).find(p => p.job === "Director");
  const castMembers = (credits.cast || []).slice(0, 8);
  const castGrid = castMembers.length ? `
    <div class="cast-grid">
      ${castMembers.map(p => `
        <div class="cast-card">
          <img class="cast-photo" src="${p.profile_path ? 'https://image.tmdb.org/t/p/w185'+p.profile_path : 'data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'72\' height=\'72\'><rect width=\'72\' height=\'72\' fill=\'%23111\'/>\</svg>'}" alt="${p.name}" loading="lazy"/>
          <div class="cast-name">${p.name}</div>
          <div class="cast-char">${p.character || ''}</div>
        </div>`).join('')}
    </div>` : '';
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
        ${castGrid}

        ${buildStars(existingRating?.rating)}

        <div class="movie-actions">
          <button class="btn-primary" id="watchlistBtn">+ სიაში დამატება</button>
          <button class="btn-action-list" id="addToListBtn">+ სიაში შენახვა</button>
          <button class="btn-action-share" id="shareBtn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>გაზიარება</button>
          
        </div>
      </div>
    </div>
  `;

  // animate content in
  movieDetail.style.animation = 'v-appear 0.5s ease both';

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

  // add to list button
  const atlBtn = document.getElementById("addToListBtn");
  if (atlBtn) {
    atlBtn.addEventListener("click", () => {
      openAddToListModal({
        id: movie.id,
        title: movie.title,
        poster: movie.poster_path
      });
    });
  }

  // share button
  const shareEl = document.getElementById("shareBtn"); if(shareEl) shareEl.addEventListener("click", () => {
    if (navigator.share) {
      navigator.share({ title: movie.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href).then(()=>showToast("ბმული დაკოპირდა ✓"));
    }
  });
}

getMovieDetails();

// ── REVIEW MODAL ────────────────────────────────────────────────────
function getDiary() { return JSON.parse(localStorage.getItem("verani_diary") || "[]"); }

function saveDiaryEntry(movie, rating, reviewText) {
  const diary = getDiary().filter(e => e.id !== movie.id);
  diary.unshift({
    id: movie.id,
    title: movie.title,
    poster: movie.poster_path,
    rating,
    review: reviewText.trim(),
    date: new Date().toISOString()
  });
  localStorage.setItem("verani_diary", JSON.stringify(diary));
}

function openReviewModal(movie, rating) {
  // remove existing modal if any
  const existing = document.getElementById("reviewModal");
  if (existing) existing.remove();

  const stars = "★".repeat(rating) + "☆".repeat(5 - rating);
  const existing_entry = getDiary().find(e => e.id === movie.id);

  const modal = document.createElement("div");
  modal.id = "reviewModal";
  modal.style.cssText = `
    position:fixed; inset:0; z-index:8000;
    background:rgba(0,0,0,0.85);
    display:flex; align-items:center; justify-content:center;
    padding:24px;
    animation:rmFadeIn 0.3s ease;
  `;

  modal.innerHTML = `
    <style>
      @keyframes rmFadeIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
      #reviewModal textarea:focus { outline:none; border-color:rgba(166,44,55,0.5); }
    </style>
    <div style="
      width:100%; max-width:520px;
      background:#0d0d0d;
      border:0.5px solid rgba(182,191,193,0.18);
      border-radius:4px;
      overflow:hidden;
    ">
      <!-- header -->
      <div style="padding:28px 32px 20px; border-bottom:0.5px solid rgba(182,191,193,0.1);">
        <div style="font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:#a62c37;margin-bottom:10px;">Review</div>
        <div style="font-family:'Mersad',Georgia,serif;font-size:22px;font-weight:700;color:#f5ecc2;margin-bottom:6px;">${movie.title}</div>
        <div style="font-size:18px;color:#a62c37;letter-spacing:2px;">${stars}</div>
      </div>

      <!-- body -->
      <div style="padding:24px 32px;">
        <div style="font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:rgba(182,191,193,0.5);margin-bottom:10px;">შენი რეცენზია</div>
        <textarea id="rmText" placeholder="რა გრძნობები გამოიწვია ამ ფილმმა?..."
          style="
            width:100%; min-height:140px;
            background:#161616;
            border:0.5px solid rgba(182,191,193,0.12);
            border-radius:3px;
            color:#f5ecc2;
            font-family:'Mersad',Georgia,serif;
            font-size:14px; font-weight:300;
            line-height:1.7;
            padding:14px 16px;
            resize:vertical;
          ">${existing_entry ? existing_entry.review || '' : ''}</textarea>
      </div>

      <!-- footer -->
      <div style="padding:16px 32px 28px; display:flex; gap:12px; justify-content:flex-end;">
        <button id="rmSkip" style="
          font-family:'Mersad',sans-serif;
          font-size:12px; font-weight:300;
          letter-spacing:0.04em;
          color:rgba(182,191,193,0.55);
          background:none; border:none; cursor:pointer;
          padding:10px 0;
          border-bottom:1px solid rgba(182,191,193,0.2);
        ">გამოტოვება</button>
        <button id="rmSave" style="
          font-family:'Mersad',Georgia,serif;
          font-size:14px; font-weight:400;
          color:#fff; background:#a62c37;
          border:none; border-radius:3px;
          padding:12px 32px; cursor:pointer;
        ">შენახვა</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // focus textarea
  setTimeout(() => { const ta = document.getElementById("rmText"); if(ta) ta.focus(); }, 100);

  function closeModal() { modal.style.opacity="0"; modal.style.transition="opacity 0.2s"; setTimeout(()=>modal.remove(),200); }

  document.getElementById("rmSkip").addEventListener("click", closeModal);

  document.getElementById("rmSave").addEventListener("click", () => {
    const text = document.getElementById("rmText").value;
    saveDiaryEntry(movie, rating, text);
    closeModal();
    showToast(text.trim() ? "რეცენზია შენახულია ✓" : "შეფასება შენახულია ✓");
  });

  // close on backdrop click
  modal.addEventListener("click", (e) => { if(e.target === modal) closeModal(); });

  // close on Escape
  document.addEventListener("keydown", function esc(e) {
    if(e.key === "Escape") { closeModal(); document.removeEventListener("keydown", esc); }
  });
}
