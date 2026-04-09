const API_KEY = "b2bbaf65660c4562c7fbb59c27441378";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

const movieGrid = document.getElementById("movieGrid");
const trendingGrid = document.getElementById("trendingGrid");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

// ── Hero: quadrant cards ──
function createQuadrantCard(movie) {
  const div = document.createElement("div");
  div.classList.add("hero-quadrant");
  const poster = movie.poster_path ? IMG_URL + movie.poster_path : "";
  div.innerHTML = `
    ${poster ? `<img src="${poster}" alt="${movie.title}" loading="lazy"/>` : ""}
    <div class="quadrant-info">
      <span class="quadrant-title">${movie.title}</span>
      <span class="quadrant-meta">★ ${movie.vote_average.toFixed(1)}</span>
    </div>
  `;
  div.addEventListener("click", () => window.location.href = `movie.html?id=${movie.id}`);
  return div;
}

// ── Trending/search: standard cards ──
function createMovieCard(movie) {
  const card = document.createElement("div");
  card.classList.add("card");
  const poster = movie.poster_path
    ? IMG_URL + movie.poster_path
    : "https://via.placeholder.com/300x450/0d0d0d/c9a96e?text=V";
  card.innerHTML = `
    <img src="${poster}" alt="${movie.title}" loading="lazy"/>
    <div class="overlay">
      <h4>${movie.title}</h4>
      <span>★ ${movie.vote_average.toFixed(1)}</span>
    </div>
  `;
  card.addEventListener("click", () => window.location.href = `movie.html?id=${movie.id}`);
  return card;
}

async function getGeorgianMovies() {
  try {
    const res = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_original_language=ka&sort_by=popularity.desc`);
    const data = await res.json();
    movieGrid.innerHTML = "";
    const movies = data.results.length ? data.results : await getFallbackMovies();
    movies.slice(0, 4).forEach(m => movieGrid.appendChild(createQuadrantCard(m)));
  } catch {
    const fallback = await getFallbackMovies();
    movieGrid.innerHTML = "";
    fallback.slice(0, 4).forEach(m => movieGrid.appendChild(createQuadrantCard(m)));
  }
}

async function getFallbackMovies() {
  const ids = [44217, 340275, 454293, 381284];
  const movies = await Promise.all(
    ids.map(id => fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`).then(r => r.json()).catch(() => null))
  );
  return movies.filter(Boolean);
}

async function getTrendingMovies() {
  try {
    const res = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
    const data = await res.json();
    trendingGrid.innerHTML = "";
    data.results.slice(0, 10).forEach(m => trendingGrid.appendChild(createMovieCard(m)));
  } catch {
    trendingGrid.innerHTML = `<p style="color:var(--text-muted);padding:20px;font-size:13px;">Error loading movies.</p>`;
  }
}

let searchTimeout;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimeout);
  const query = searchInput.value.trim();
  if (query.length < 2) { searchResults.innerHTML = ""; return div; }
  searchTimeout = setTimeout(async () => {
    try {
      const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=ka`);
      const data = await res.json();
      searchResults.innerHTML = "";
      if (!data.results.length) {
        searchResults.innerHTML = `<p style="color:var(--text-muted);padding:10px 0;font-size:13px;font-weight:300;">ვერ მოიძებნა: "${query}"</p>`;
        return div;
      }
      data.results.slice(0, 10).forEach(m => searchResults.appendChild(createMovieCard(m)));
    } catch { console.error("Search failed"); }
  }, 350);
});

getGeorgianMovies();
getTrendingMovies();
