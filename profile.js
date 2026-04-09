const API_KEY = "b2bbaf65660c4562c7fbb59c27441378";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

// ── STATE from localStorage ──
function getRatings() { return JSON.parse(localStorage.getItem("verani_ratings") || "[]"); }
function getWatchlist() { return JSON.parse(localStorage.getItem("verani_watchlist") || "[]"); }
function getDiary() { return JSON.parse(localStorage.getItem("verani_diary") || "[]"); }
function getFavorites() { return JSON.parse(localStorage.getItem("verani_favorites") || "[null,null,null,null]"); }
function getProfile() {
  return JSON.parse(localStorage.getItem("verani_profile") || JSON.stringify({
    name: "ნინო გელაშვილი", handle: "@nino.gel",
    bio: "კინომანიაკი. ოტარ იოსელიანის ფანი. ვეძებ ფილმებს, რომლებიც გაფიქრებინებს.",
    initials: "ნგ"
  }));
}

// ── TABS ──
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("tab-" + tab.dataset.tab).classList.add("active");
  });
});

// ── PROFILE HEADER ──
function renderProfile() {
  const p = getProfile();
  document.getElementById("profileName").textContent = p.name;
  document.querySelector(".profile-handle").textContent = p.handle;
  document.querySelector(".profile-bio").textContent = p.bio;
  document.getElementById("avatarEl").textContent = p.initials;
  document.getElementById("editName").value = p.name;
  document.getElementById("editHandle").value = p.handle;
  document.getElementById("editBio").value = p.bio;
  document.getElementById("editInitials").value = p.initials;
  const ratings = getRatings();
  const diary = getDiary();
  document.getElementById("statFilms").textContent = ratings.length;
  document.getElementById("statReviews").textContent = diary.length;
}

// ── EDIT MODAL ──
document.getElementById("editBtn").addEventListener("click", () => {
  document.getElementById("editModal").classList.add("open");
});
document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("cancelEdit").addEventListener("click", closeModal);
document.getElementById("editModal").addEventListener("click", e => {
  if (e.target === document.getElementById("editModal")) closeModal();
});
function closeModal() { document.getElementById("editModal").classList.remove("open"); }

document.getElementById("saveEdit").addEventListener("click", () => {
  const p = {
    name: document.getElementById("editName").value.trim() || "ნინო გელაშვილი",
    handle: document.getElementById("editHandle").value.trim() || "@user",
    bio: document.getElementById("editBio").value.trim(),
    initials: document.getElementById("editInitials").value.trim().slice(0,2) || "VR"
  };
  localStorage.setItem("verani_profile", JSON.stringify(p));
  renderProfile();
  closeModal();
});

// ── SHARE ──
document.getElementById("shareBtn").addEventListener("click", () => {
  if (navigator.share) {
    navigator.share({ title: "Verani Profile", url: window.location.href });
  } else {
    navigator.clipboard.writeText(window.location.href);
    alert("ბმული დაკოპირდა!");
  }
});

// ── RATINGS TAB ──
function starsString(n) { return "★".repeat(n) + "☆".repeat(5 - n); }

async function renderRatings() {
  const grid = document.getElementById("ratingsGrid");
  const ratings = getRatings();
  if (!ratings.length) { grid.innerHTML = `<div class="empty-state"><p>ჯერ არ გაქვს შეფასებული ფილმები.</p><a href="index.html" class="btn-primary" style="display:inline-block;margin-top:16px;text-decoration:none;">ფილმების ძებნა</a></div>`; return; }

  const sort = document.getElementById("ratingSort").value;
  let sorted = [...ratings];
  if (sort === "highest") sorted.sort((a,b) => b.rating - a.rating);
  else if (sort === "lowest") sorted.sort((a,b) => a.rating - b.rating);
  else sorted.sort((a,b) => new Date(b.date) - new Date(a.date));

  grid.innerHTML = sorted.map(r => `
    <div class="rating-card" onclick="window.location.href='movie.html?id=${r.id}'">
      <button class="remove-btn" onclick="event.stopPropagation();removeRating(${r.id})">✕</button>
      <img src="${r.poster ? IMG_URL + r.poster : 'https://via.placeholder.com/300x450/141414/c9a96e?text=V'}" alt="${r.title}" loading="lazy"/>
      <div class="rating-card-info">
        <div class="rating-card-title">${r.title}</div>
        <div class="rating-card-stars">${starsString(r.rating)}</div>
        <div class="rating-card-date">${new Date(r.date).toLocaleDateString("ka-GE")}</div>
      </div>
    </div>
  `).join("");

  renderRatingChart(sorted);
}

function removeRating(id) {
  const ratings = getRatings().filter(r => r.id !== id);
  localStorage.setItem("verani_ratings", JSON.stringify(ratings));
  renderRatings();
  renderProfile();
}

document.getElementById("ratingSort").addEventListener("change", renderRatings);

// ── WATCHLIST TAB ──
function renderWatchlist() {
  const grid = document.getElementById("watchlistGrid");
  const list = getWatchlist();
  document.getElementById("watchlistCount").textContent = list.length + " ფილმი";
  if (!list.length) { grid.innerHTML = `<div class="empty-state"><p>სანახავი სია ცარიელია.</p><a href="index.html" class="btn-primary" style="display:inline-block;margin-top:16px;text-decoration:none;">ფილმების დამატება</a></div>`; return; }
  grid.innerHTML = list.map(m => `
    <div class="rating-card" onclick="window.location.href='movie.html?id=${m.id}'">
      <button class="remove-btn" onclick="event.stopPropagation();removeWatchlist(${m.id})">✕</button>
      <img src="${m.poster ? IMG_URL + m.poster : 'https://via.placeholder.com/300x450/141414/c9a96e?text=V'}" alt="${m.title}" loading="lazy"/>
      <div class="rating-card-info">
        <div class="rating-card-title">${m.title}</div>
        <div class="rating-card-date">${new Date(m.date).toLocaleDateString("ka-GE")}</div>
      </div>
    </div>
  `).join("");
}

function removeWatchlist(id) {
  const list = getWatchlist().filter(m => m.id !== id);
  localStorage.setItem("verani_watchlist", JSON.stringify(list));
  renderWatchlist();
}

// ── DIARY TAB ──
async function renderDiary() {
  const container = document.getElementById("diaryList");
  const diary = getDiary();
  if (!diary.length) { container.innerHTML = `<div class="empty-state"><p>დღიური ცარიელია. შეაფასე ფილმი და ჩაწერე შთაბეჭდილება.</p></div>`; return; }
  const sorted = [...diary].sort((a,b) => new Date(b.date) - new Date(a.date));
  container.innerHTML = sorted.map(entry => {
    const d = new Date(entry.date);
    const day = d.getDate();
    const month = d.toLocaleDateString("ka-GE", { month: "short" });
    return `
      <div class="diary-entry">
        <div class="diary-date-col">
          <div class="diary-day">${day}</div>
          <div class="diary-month">${month}</div>
        </div>
        <img class="diary-poster" src="${entry.poster ? IMG_URL + entry.poster : 'https://via.placeholder.com/100x150/141414/c9a96e?text=V'}" alt="${entry.title}" loading="lazy"/>
        <div class="diary-info">
          <div class="diary-title" onclick="window.location.href='movie.html?id=${entry.id}'">${entry.title}</div>
          <div class="diary-stars">${starsString(entry.rating)}</div>
          ${entry.review ? `<div class="diary-review">"${entry.review}"</div>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

// ── FAVORITES TAB ──
function renderFavorites() {
  const favs = getFavorites();
  const grid = document.getElementById("favoritesGrid");
  grid.innerHTML = favs.map((fav, i) => {
    if (!fav) return `
      <div class="fav-slot empty-slot" onclick="pickFavorite(${i})">
        <div class="fav-plus">+</div>
        <span>ფილმის არჩევა</span>
      </div>`;
    return `
      <div class="fav-slot" onclick="window.location.href='movie.html?id=${fav.id}'">
        <img src="${fav.poster ? IMG_URL + fav.poster : 'https://via.placeholder.com/300x450/141414/c9a96e?text=V'}" alt="${fav.title}"/>
        <div class="fav-slot-overlay">
          <span class="fav-remove" onclick="event.stopPropagation();removeFavorite(${i})">✕</span>
        </div>
      </div>`;
  }).join("");
}

window.pickFavorite = function(slot) {
  const query = prompt("ფილმის სახელი:");
  if (!query || query.trim().length < 2) return;
  fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)
    .then(r => r.json())
    .then(data => {
      if (!data.results.length) { alert("ფილმი ვერ მოიძებნა."); return; }
      const movie = data.results[0];
      const favs = getFavorites();
      favs[slot] = { id: movie.id, title: movie.title, poster: movie.poster_path };
      localStorage.setItem("verani_favorites", JSON.stringify(favs));
      renderFavorites();
    });
};

window.removeFavorite = function(slot) {
  const favs = getFavorites();
  favs[slot] = null;
  localStorage.setItem("verani_favorites", JSON.stringify(favs));
  renderFavorites();
};

// ── RATING DISTRIBUTION CHART ──
function renderRatingChart(ratings) {
  const bars = document.getElementById("ratingBars");
  const counts = [0,0,0,0,0];
  ratings.forEach(r => { if (r.rating >= 1 && r.rating <= 5) counts[r.rating-1]++; });
  const max = Math.max(...counts, 1);
  const labels = ["★", "★★", "★★★", "★★★★", "★★★★★"];
  bars.innerHTML = labels.map((l, i) => `
    <div class="rating-row">
      <span class="rating-row-label">${l.length}</span>
      <div class="rating-bar-track">
        <div class="rating-bar-fill" style="width:${Math.round((counts[i]/max)*100)}%"></div>
      </div>
      <span class="rating-row-count">${counts[i]}</span>
    </div>
  `).reverse().join("");
}

// ── SEED DEMO DATA if empty ──
async function seedDemoData() {
  if (getRatings().length) return;
  const ids = [238, 424, 389, 129, 372058, 19404];
  try {
    const movies = await Promise.all(ids.map(id =>
      fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`).then(r => r.json()).catch(() => null)
    ));
    const ratings = movies.filter(Boolean).map((m, i) => ({
      id: m.id, title: m.title, poster: m.poster_path,
      rating: [5,4,5,3,4,5][i] || 4,
      date: new Date(Date.now() - i * 4 * 86400000).toISOString()
    }));
    localStorage.setItem("verani_ratings", JSON.stringify(ratings));

    const watchlist = movies.slice(0,3).filter(Boolean).map(m => ({
      id: m.id, title: m.title, poster: m.poster_path,
      date: new Date().toISOString()
    }));
    localStorage.setItem("verani_watchlist", JSON.stringify(watchlist));

    const diary = ratings.slice(0,3).map((r, i) => ({
      ...r,
      review: ["ბრწყინვალე ნამუშევარი. ყველა ადამიანმა უნდა ნახოს.",
               "ღრმად გამაფიქრებელი ფილმი.", "კინოს ისტორიაში ერთ-ერთი საუკეთესო."][i]
    }));
    localStorage.setItem("verani_diary", JSON.stringify(diary));
    renderAll();
  } catch(e) { console.error(e); }
}

function renderAll() {
  renderProfile();
  renderRatings();
  renderWatchlist();
  renderDiary();
  renderFavorites();
}

renderAll();
seedDemoData();
