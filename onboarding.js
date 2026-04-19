// ═══════════════════════════════════════════════════════════════
// VERANI — Onboarding Wizard v2
// Triggered by VI_exit() via window.VOB_start
// Step 1: Rate 10 curated films (one at a time)
// Step 2: Pick genres
// Step 3: Find people (+ live search)
// ═══════════════════════════════════════════════════════════════

(function () {
  'use strict';

  // ── DEV RESET: add ?reset=1 to URL to force-show onboarding ──
  if (window.location.search.includes('reset=1')) {
    localStorage.removeItem('verani_onboarded');
  }
  // Expose reset for console testing: window.VOB_reset()
  window.VOB_reset = function() {
    localStorage.removeItem('verani_onboarded');
    location.reload();
  };

  var API_KEY = 'b2bbaf65660c4562c7fbb59c27441378';
  var BASE    = 'https://api.themoviedb.org/3';
  var IMG_W   = 'https://image.tmdb.org/t/p/w500';
  var IMG_BIG = 'https://image.tmdb.org/t/p/w780';

  // ── 10 CURATED FILMS — one per genre ──────────────────────
  var CURATED = [
    { id:238,    genre:'კრიმინალი',    hint:'კოპოლა, 1972' },
    { id:424,    genre:'დრამა',        hint:'სპილბერგი, 1993' },
    { id:27205,  genre:'სათავგადასავლო', hint:'ნოლანი, 2010' },
    { id:157336, genre:'სამეცნიერო',   hint:'ნოლანი, 2014' },
    { id:496243, genre:'კომედია',      hint:'ბონ ჯუნ-ჰო, 2019' },
    { id:597,    genre:'რომანტიკა',    hint:'კამერონი, 1997' },
    { id:155,    genre:'ექშენი',       hint:'ნოლანი, 2008' },
    { id:11458,  genre:'ქართული',      hint:'აბულაძე, 1984' },
    { id:454293, genre:'ომის',         hint:'ურუშაძე, 2013' },
    { id:680,    genre:'კრიმინალური',  hint:'ტარანტინო, 1994' },
  ];

  var GENRES = [
    { id:28,    ka:'აქცია',       em:'⚔' },
    { id:18,    ka:'დრამა',       em:'🎭' },
    { id:35,    ka:'კომედია',     em:'😄' },
    { id:27,    ka:'საშინელება', em:'👻' },
    { id:10749, ka:'რომანტიკა',   em:'♥' },
    { id:878,   ka:'ფანტასტიკა', em:'🚀' },
    { id:53,    ka:'თრილერი',     em:'🔪' },
    { id:99,    ka:'დოკუმენტური', em:'📽' },
    { id:16,    ka:'ანიმაცია',    em:'✏' },
    { id:80,    ka:'კრიმინალი',   em:'🕵' },
    { id:10752, ka:'საომარი',     em:'🎖' },
    { id:36,    ka:'ისტორიული',   em:'📜' },
  ];

  var DEMO_USERS = [
    { id:1, name:'ნინო გელაშვილი',     handle:'@nino.gel',  initials:'ნგ', films:142, reviews:38 },
    { id:2, name:'გიორგი კვარაცხელია', handle:'@giorgi.k',  initials:'გკ', films:89,  reviews:14 },
    { id:3, name:'მარიამ ჯაფარიძე',    handle:'@mariam.j',  initials:'მჯ', films:207, reviews:91 },
    { id:4, name:'ლუკა ცქვიტარიძე',    handle:'@luka.ts',   initials:'ლც', films:53,  reviews:7  },
    { id:5, name:'ანა ბერიძე',          handle:'@ana.b',     initials:'აბ', films:176, reviews:62 },
    { id:6, name:'დავით მახარაძე',      handle:'@davit.m',   initials:'დმ', films:31,  reviews:3  },
  ];

  // ── STATE ──────────────────────────────────────────────────
  var S = {
    filmIdx:   0,
    ratings:   {},      // tmdbId → 1-5
    genres:    [],
    following: JSON.parse(localStorage.getItem('verani_following')||'[]'),
    filmData:  [],      // loaded TMDB data
  };

  // ── ENTRY POINT ───────────────────────────────────────────
  window.VOB_start = function () {
    if (localStorage.getItem('verani_onboarded')) return;
    inject();
    loadFilms().then(function(){ renderStep1(); });
  };

  // If intro already gone when script loads (e.g. returning visit)

  // ── CSS ───────────────────────────────────────────────────
  var style = document.createElement('style');
  style.textContent = `
  #vob {
    position:fixed;inset:0;z-index:99998;
    background:#000;
    display:flex;align-items:center;justify-content:center;
    padding:20px;
    opacity:0;
    transition:opacity .35s ease;
  }
  #vob.show { opacity:1; }
  #vob-inner {
    width:100%;max-width:820px;
    max-height:92vh;overflow-y:auto;
    scrollbar-width:none;
    position:relative;
  }
  #vob-inner::-webkit-scrollbar{display:none}

  /* step wrap */
  .vob-step {
    animation: vob-up .38s cubic-bezier(.25,.46,.45,.94) both;
  }
  @keyframes vob-up {
    from{opacity:0;transform:translateY(18px)}
    to{opacity:1;transform:translateY(0)}
  }

  /* dots */
  .vob-dots { display:flex;gap:8px;justify-content:center;margin-bottom:28px; }
  .vob-dot  { height:3px;width:28px;border-radius:99px;background:rgba(182,191,193,.15);transition:all .3s; }
  .vob-dot.on{ width:44px;background:#a62c37; }

  /* head */
  .vob-logo  { height:26px;display:block;margin:0 auto 24px;opacity:.9; }
  .vob-title { font-family:'DachiTheLynx',sans-serif;font-size:clamp(28px,5vw,44px);color:#f5ecc2;line-height:.95;letter-spacing:-.01em;margin-bottom:8px;text-align:center; }
  .vob-sub   { font-family:'Mersad',serif;font-size:14px;font-weight:300;color:rgba(182,191,193,.55);line-height:1.6;text-align:center;margin-bottom:0; }

  /* ── FILM CARD (one at a time) ── */
  .vob-film-wrap {
    display:grid;
    grid-template-columns:240px 1fr;
    gap:40px;
    align-items:center;
    margin:32px 0 28px;
    min-height:340px;
  }
  .vob-poster-col { position:relative; }
  .vob-poster {
    width:100%;
    border-radius:16px;
    display:block;
    box-shadow:0 24px 60px rgba(0,0,0,.9);
    transition:opacity .3s;
  }
  .vob-poster.loading { opacity:0; }

  .vob-film-meta { display:flex;flex-direction:column;justify-content:center; }
  .vob-film-genre {
    font-size:10px;font-weight:500;
    letter-spacing:.22em;text-transform:uppercase;
    color:#a62c37;margin-bottom:12px;
  }
  .vob-film-title {
    font-family:'DachiTheLynx',sans-serif;
    font-size:clamp(24px,4vw,40px);
    color:#f5ecc2;line-height:.95;
    letter-spacing:-.01em;margin-bottom:6px;
    word-break:break-word;
  }
  .vob-film-hint {
    font-size:12px;font-weight:300;
    color:rgba(182,191,193,.4);
    margin-bottom:28px;letter-spacing:.04em;
  }
  .vob-film-overview {
    font-family:'Mersad',serif;
    font-size:13px;font-weight:300;
    color:rgba(182,191,193,.5);
    line-height:1.7;max-height:80px;
    overflow:hidden;
    margin-bottom:28px;
    display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;
  }

  /* stars */
  .vob-stars-label {
    font-size:10px;font-weight:500;
    letter-spacing:.18em;text-transform:uppercase;
    color:rgba(182,191,193,.35);margin-bottom:12px;
  }
  .vob-stars-row { display:flex;gap:10px;margin-bottom:20px; }
  .vob-star {
    font-size:34px;color:rgba(182,191,193,.15);
    cursor:pointer;
    transition:color .12s,transform .12s;
    line-height:1;user-select:none;
  }
  .vob-star:hover,.vob-star.lit { color:#a62c37; }
  .vob-star:active { transform:scale(.9); }

  /* progress bar */
  .vob-progress-wrap {
    display:flex;align-items:center;gap:12px;
    margin-bottom:8px;
  }
  .vob-progress-bar {
    flex:1;height:2px;background:rgba(182,191,193,.1);border-radius:99px;overflow:hidden;
  }
  .vob-progress-fill {
    height:100%;background:#a62c37;border-radius:99px;
    transition:width .4s cubic-bezier(.25,.46,.45,.94);
  }
  .vob-progress-label {
    font-size:11px;font-weight:300;color:rgba(182,191,193,.3);
    white-space:nowrap;min-width:44px;text-align:right;
  }
  /* nav arrows */
  .vob-film-nav {
    display:flex;gap:10px;align-items:center;
  }
  .vob-arrow {
    width:40px;height:40px;border-radius:50%;
    background:rgba(182,191,193,.06);
    border:0.5px solid rgba(182,191,193,.12);
    color:rgba(182,191,193,.4);
    display:flex;align-items:center;justify-content:center;
    cursor:pointer;font-size:18px;
    transition:background .2s,color .2s,border-color .2s;
    flex-shrink:0;
  }
  .vob-arrow:hover{background:rgba(182,191,193,.1);color:#f5ecc2;border-color:rgba(182,191,193,.25);}
  .vob-arrow:disabled{opacity:.25;cursor:default;}
  .vob-arrow.dim{opacity:.3;}
  .vob-skip-film {
    font-family:'Mersad',sans-serif;
    font-size:12px;font-weight:300;
    color:rgba(182,191,193,.3);
    background:none;border:none;cursor:pointer;
    padding:0;transition:color .2s;flex:1;text-align:left;
  }
  .vob-skip-film:hover{color:rgba(182,191,193,.6);}
  .vob-rated-check {
    font-size:12px;color:rgba(166,44,55,.7);
    display:none;align-items:center;gap:6px;flex:1;
  }
  .vob-rated-check.show{display:flex;}

  /* ── GENRE GRID ── */
  .vob-genre-grid {
    display:grid;grid-template-columns:repeat(4,1fr);gap:8px;
    margin:28px 0;
  }
  .vob-genre-pill {
    padding:16px 8px;
    border:0.5px solid rgba(182,191,193,.1);border-radius:14px;
    background:rgba(182,191,193,.03);text-align:center;cursor:pointer;
    font-family:'Mersad',serif;font-size:13px;font-weight:300;
    color:rgba(182,191,193,.55);
    transition:border-color .2s,background .2s,color .2s;
  }
  .vob-genre-pill:hover{border-color:rgba(166,44,55,.3);}
  .vob-genre-pill.on{border-color:rgba(166,44,55,.6);background:rgba(166,44,55,.1);color:#f5ecc2;}
  .vob-genre-em{font-size:22px;margin-bottom:6px;display:block;filter:grayscale(1) opacity(.4);transition:filter .2s;}
  .vob-genre-pill.on .vob-genre-em{filter:none;}

  /* ── PEOPLE ── */
  .vob-search-wrap {
    position:relative;margin-bottom:16px;
  }
  .vob-search-icon {
    position:absolute;left:14px;top:50%;transform:translateY(-50%);
    color:rgba(182,191,193,.3);pointer-events:none;
  }
  .vob-search-input {
    width:100%;background:rgba(182,191,193,.05);
    border:0.5px solid rgba(182,191,193,.12);
    border-radius:12px;
    color:#f5ecc2;font-family:'Mersad',sans-serif;
    font-size:14px;font-weight:300;
    padding:12px 14px 12px 42px;outline:none;
    transition:border-color .2s;
  }
  .vob-search-input:focus{border-color:rgba(166,44,55,.4);}
  .vob-search-input::placeholder{color:rgba(182,191,193,.3);}

  .vob-people-list {
    display:flex;flex-direction:column;
    border:0.5px solid rgba(182,191,193,.1);border-radius:16px;overflow:hidden;
    margin-bottom:8px;
  }
  .vob-person {
    display:flex;align-items:center;gap:14px;padding:14px 18px;
    background:rgba(182,191,193,.02);
    border-bottom:0.5px solid rgba(182,191,193,.06);
    transition:background .15s;
  }
  .vob-person:last-child{border-bottom:none;}
  .vob-person:hover{background:rgba(182,191,193,.05);}
  .vob-avatar {
    width:42px;height:42px;border-radius:50%;flex-shrink:0;
    background:rgba(166,44,55,.1);border:0.5px solid rgba(166,44,55,.25);
    display:flex;align-items:center;justify-content:center;
    font-family:'Mersad',serif;font-size:13px;font-weight:500;color:#a62c37;
  }
  .vob-person-info{flex:1;}
  .vob-person-name{font-family:'Mersad',serif;font-size:14px;font-weight:500;color:#f5ecc2;margin-bottom:2px;}
  .vob-person-meta{font-size:11px;color:rgba(182,191,193,.35);}
  .vob-follow-btn {
    font-family:'Mersad',serif;font-size:12px;font-weight:300;
    padding:7px 16px;background:none;color:#a62c37;
    border:0.5px solid rgba(166,44,55,.35);border-radius:99px;
    cursor:pointer;transition:all .2s;flex-shrink:0;
  }
  .vob-follow-btn:hover{background:#a62c37;color:#fff;}
  .vob-follow-btn.on{color:rgba(182,191,193,.3);border-color:rgba(182,191,193,.12);}
  .vob-no-results{
    padding:24px;text-align:center;
    font-size:13px;color:rgba(182,191,193,.3);
    font-family:'Mersad',serif;font-weight:300;
  }

  /* ── FOOTER ── */
  .vob-footer{display:flex;align-items:center;justify-content:space-between;padding-top:4px;}
  .vob-btn-skip{
    font-family:'Mersad',sans-serif;font-size:12px;font-weight:300;
    color:rgba(182,191,193,.3);background:none;border:none;
    border-bottom:1px solid rgba(182,191,193,.12);cursor:pointer;
    padding-bottom:1px;transition:color .2s,border-color .2s;
  }
  .vob-btn-skip:hover{color:rgba(182,191,193,.6);border-color:rgba(182,191,193,.3);}
  .vob-btn-next{
    font-family:'Mersad',serif;font-size:14px;font-weight:400;
    padding:13px 40px;background:#a62c37;color:#fff;
    border:none;border-radius:99px;cursor:pointer;
    box-shadow:0 4px 20px rgba(166,44,55,.35);
    transition:background .2s,transform .12s,box-shadow .2s;
  }
  .vob-btn-next:hover{background:#c23341;box-shadow:0 6px 28px rgba(166,44,55,.5);transform:translateY(-1px);}
  .vob-btn-next:active{transform:scale(.97);}

  @media(max-width:600px){
    .vob-film-wrap{grid-template-columns:1fr;gap:20px;}
    .vob-poster-col{max-width:200px;margin:0 auto;}
    .vob-genre-grid{grid-template-columns:repeat(3,1fr);}
  }
  @media(max-width:400px){
    .vob-genre-grid{grid-template-columns:repeat(2,1fr);}
  }
  `;
  document.head.appendChild(style);

  // ── BUILD SHELL ───────────────────────────────────────────
  var overlay, inner;

  function inject() {
    overlay = document.createElement('div');
    overlay.id = 'vob';
    inner = document.createElement('div');
    inner.id = 'vob-inner';
    overlay.appendChild(inner);
    document.body.appendChild(overlay);
    requestAnimationFrame(function(){
      requestAnimationFrame(function(){ overlay.classList.add('show'); });
    });
  }

  function dismiss() {
    overlay.style.opacity = '0';
    overlay.style.transition = 'opacity .3s';
    setTimeout(function(){ overlay.remove(); }, 300);
  }

  function finish() {
    if (S.genres.length)   localStorage.setItem('verani_genres', JSON.stringify(S.genres));
    localStorage.setItem('verani_following', JSON.stringify(S.following));
    // save ratings
    var existing = JSON.parse(localStorage.getItem('verani_ratings')||'[]');
    Object.keys(S.ratings).forEach(function(id){
      var d = S.filmData.find(function(f){ return String(f.id)===String(id); });
      if (!d) return;
      existing = existing.filter(function(r){ return r.id !== d.id; });
      existing.unshift({ id:d.id, title:d.title, poster:d.poster_path, rating:S.ratings[id], date:new Date().toISOString() });
    });
    localStorage.setItem('verani_ratings', JSON.stringify(existing));
    localStorage.setItem('verani_onboarded', '1');
    dismiss();
  }

  // ── HELPERS ───────────────────────────────────────────────
  function dots(n) {
    return '<div class="vob-dots">'+[1,2,3].map(function(i){
      return '<div class="vob-dot'+(i===n?' on':'')+'"></div>';
    }).join('')+'</div>';
  }

  // ── LOAD FILM DATA ────────────────────────────────────────
  async function loadFilms() {
    var results = await Promise.all(CURATED.map(function(c){
      return fetch(BASE+'/movie/'+c.id+'?api_key='+API_KEY+'&language=ka')
        .then(function(r){ return r.json(); })
        .then(function(d){ return Object.assign({}, d, { _genre: c.genre, _hint: c.hint }); })
        .catch(function(){
          return fetch(BASE+'/movie/'+c.id+'?api_key='+API_KEY)
            .then(function(r){ return r.json(); })
            .then(function(d){ return Object.assign({}, d, { _genre: c.genre, _hint: c.hint }); })
            .catch(function(){ return null; });
        });
    }));
    S.filmData = results.filter(Boolean);
  }

  // ── STEP 1: ONE FILM AT A TIME ────────────────────────────
  function renderStep1() {
    inner.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'vob-step';
    wrap.innerHTML =
      '<div style="text-align:center;margin-bottom:24px;">' +
        '<img src="logo.png" class="vob-logo" alt="ვერანი"/>' +
        dots(1) +
        '<div class="vob-title">შეაფასე ფილმები</div>' +
        '<div class="vob-sub">გაიარე ჩვენ მიერ შერჩეული ფილმები — შეაფასე ან გამოტოვე</div>' +
      '</div>' +
      '<div id="vob-progress-area">' +
        '<div class="vob-progress-wrap">' +
          '<div class="vob-progress-bar"><div class="vob-progress-fill" id="vobPFill" style="width:10%"></div></div>' +
          '<div class="vob-progress-label" id="vobPLabel">1 / '+S.filmData.length+'</div>' +
        '</div>' +
      '</div>' +
      '<div id="vob-film-area"></div>' +
      '<div class="vob-footer">' +
        '<button class="vob-btn-skip" id="vobSkip1">გამოტოვება</button>' +
        '<button class="vob-btn-next" id="vobNext1">შემდეგი →</button>' +
      '</div>';
    inner.appendChild(wrap);
    document.getElementById('vobSkip1').addEventListener('click', renderStep2);
    document.getElementById('vobNext1').addEventListener('click', function(){
      if (S.filmIdx < S.filmData.length - 1) {
        S.filmIdx++;
        renderFilmCard();
      } else {
        renderStep2();
      }
    });
    S.filmIdx = 0;
    renderFilmCard();
  }

  function renderFilmCard() {
    var film = S.filmData[S.filmIdx];
    if (!film) { renderStep2(); return; }
    var rated = S.ratings[film.id] || 0;
    var isLast = S.filmIdx === S.filmData.length - 1;

    // update progress
    var pct = Math.round(((S.filmIdx + 1) / S.filmData.length) * 100);
    var fill = document.getElementById('vobPFill');
    var label = document.getElementById('vobPLabel');
    if (fill) fill.style.width = pct + '%';
    if (label) label.textContent = (S.filmIdx+1) + ' / ' + S.filmData.length;

    // update next button
    var nextBtn = document.getElementById('vobNext1');
    if (nextBtn) nextBtn.textContent = isLast ? 'შემდეგი ნაბიჯი →' : 'შემდეგი ফিলმი →';

    var area = document.getElementById('vob-film-area');
    area.innerHTML = '';

    var card = document.createElement('div');
    card.className = 'vob-film-wrap';

    var posterSrc = film.poster_path ? IMG_W + film.poster_path : '';

    card.innerHTML =
      '<div class="vob-poster-col">' +
        (posterSrc
          ? '<img src="'+posterSrc+'" class="vob-poster loading" id="vobPosterImg" alt="'+film.title+'"/>'
          : '<div style="aspect-ratio:2/3;background:#111;border-radius:16px;"></div>'
        ) +
      '</div>' +
      '<div class="vob-film-meta">' +
        '<div class="vob-film-genre">'+film._genre+'</div>' +
        '<div class="vob-film-title">'+(film.title||film.original_title)+'</div>' +
        (film.original_title && film.original_title !== film.title
          ? '<div style="font-size:12px;font-weight:300;color:rgba(182,191,193,.3);font-style:italic;margin-bottom:4px;">'+film.original_title+'</div>'
          : '') +
        '<div class="vob-film-hint">'+film._hint+'</div>' +
        (film.overview ? '<div class="vob-film-overview">'+film.overview+'</div>' : '') +
        '<div class="vob-stars-label">'+(rated ? 'შეფასებული: '+'★'.repeat(rated) : 'შეაფასე')+'</div>' +
        '<div class="vob-stars-row" id="vobStarsRow">' +
          [1,2,3,4,5].map(function(v){
            return '<span class="vob-star'+(rated&&v<=rated?' lit':'')+'" data-v="'+v+'">★</span>';
          }).join('') +
        '</div>' +
        '<div class="vob-film-nav">' +
          (S.filmIdx > 0
            ? '<button class="vob-arrow" id="vobPrev">←</button>'
            : '<div style="width:40px"></div>') +
          '<button class="vob-skip-film" id="vobSkipFilm">'+(rated?'✓ გამოტოვება':'გამოტოვება')+'</button>' +
        '</div>' +
      '</div>';

    area.appendChild(card);
    area.style.animation = 'vob-up .3s cubic-bezier(.25,.46,.45,.94) both';

    // lazy-load poster
    if (posterSrc) {
      var img = document.getElementById('vobPosterImg');
      if (img.complete) { img.classList.remove('loading'); }
      else { img.onload = function(){ this.classList.remove('loading'); }; }
    }

    // wire stars
    var starsRow = document.getElementById('vobStarsRow');
    var starsLabel = card.querySelector('.vob-stars-label');
    starsRow.querySelectorAll('.vob-star').forEach(function(star){
      star.addEventListener('mouseenter', function(){
        var v = +star.dataset.v;
        starsRow.querySelectorAll('.vob-star').forEach(function(s){ s.classList.toggle('lit',+s.dataset.v<=v); });
      });
      star.addEventListener('mouseleave', function(){
        var r = S.ratings[film.id]||0;
        starsRow.querySelectorAll('.vob-star').forEach(function(s){ s.classList.toggle('lit',+s.dataset.v<=r); });
      });
      star.addEventListener('click', function(){
        var v = +star.dataset.v;
        S.ratings[film.id] = v;
        starsRow.querySelectorAll('.vob-star').forEach(function(s){ s.classList.toggle('lit',+s.dataset.v<=v); });
        if (starsLabel) starsLabel.textContent = 'შეფასებული: '+'★'.repeat(v);
        // wave animation
        starsRow.querySelectorAll('.vob-star').forEach(function(s, i){
          if (+s.dataset.v <= v) {
            setTimeout(function(){
              s.style.animation='none';
              void s.offsetWidth;
              s.style.animation='vob-star-pop .25s ease both';
            }, i * 40);
          }
        });
        // auto-advance after 600ms
        setTimeout(function(){
          if (S.filmIdx < S.filmData.length - 1) {
            S.filmIdx++;
            renderFilmCard();
          } else {
            renderStep2();
          }
        }, 700);
      });
    });

    // prev arrow
    var prevBtn = document.getElementById('vobPrev');
    if (prevBtn) prevBtn.addEventListener('click', function(){
      if (S.filmIdx > 0) { S.filmIdx--; renderFilmCard(); }
    });

    // skip film
    var skipFilm = document.getElementById('vobSkipFilm');
    if (skipFilm) skipFilm.addEventListener('click', function(){
      if (S.filmIdx < S.filmData.length - 1) { S.filmIdx++; renderFilmCard(); }
      else renderStep2();
    });
  }

  // star pop keyframe (injected once)
  var starAnimStyle = document.createElement('style');
  starAnimStyle.textContent = '@keyframes vob-star-pop{0%{transform:scale(1)}40%{transform:scale(1.4)}70%{transform:scale(.9)}100%{transform:scale(1)}}';
  document.head.appendChild(starAnimStyle);

  // ── STEP 2: GENRES ────────────────────────────────────────
  function renderStep2() {
    inner.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'vob-step';
    wrap.innerHTML =
      '<div style="text-align:center;margin-bottom:28px;">' +
        '<img src="logo.png" class="vob-logo" alt="ვერანი"/>' +
        dots(2) +
        '<div class="vob-title">შენი ჟანრები</div>' +
        '<div class="vob-sub">რა სახის ფილმები გიყვარს? (1 ან მეტი)</div>' +
      '</div>' +
      '<div class="vob-genre-grid" id="vobGenreGrid"></div>' +
      '<div class="vob-footer">' +
        '<button class="vob-btn-skip" id="vobSkip2">გამოტოვება</button>' +
        '<button class="vob-btn-next" id="vobNext2">შემდეგი →</button>' +
      '</div>';
    inner.appendChild(wrap);

    var grid = document.getElementById('vobGenreGrid');
    GENRES.forEach(function(g){
      var p = document.createElement('div');
      p.className = 'vob-genre-pill' + (S.genres.includes(g.id)?' on':'');
      p.innerHTML = '<span class="vob-genre-em">'+g.em+'</span>'+g.ka;
      p.addEventListener('click', function(){
        if (S.genres.includes(g.id)) { S.genres = S.genres.filter(function(x){return x!==g.id;}); p.classList.remove('on'); }
        else { S.genres.push(g.id); p.classList.add('on'); }
      });
      grid.appendChild(p);
    });

    document.getElementById('vobSkip2').addEventListener('click', renderStep3);
    document.getElementById('vobNext2').addEventListener('click', function(){
      if (S.genres.length) localStorage.setItem('verani_genres', JSON.stringify(S.genres));
      renderStep3();
    });
  }

  // ── STEP 3: PEOPLE + SEARCH ───────────────────────────────
  function renderStep3() {
    inner.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'vob-step';
    wrap.innerHTML =
      '<div style="text-align:center;margin-bottom:28px;">' +
        '<img src="logo.png" class="vob-logo" alt="ვერანი"/>' +
        dots(3) +
        '<div class="vob-title">იპოვე ადამიანები</div>' +
        '<div class="vob-sub">მიჰყვე სხვა ვერანელებს — ნახე, რას ყურებენ</div>' +
      '</div>' +
      '<div class="vob-search-wrap">' +
        '<div class="vob-search-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg></div>' +
        '<input class="vob-search-input" id="vobPeopleSearch" type="text" placeholder="სახელი ან @handle..."/>' +
      '</div>' +
      '<div class="vob-people-list" id="vobPeopleList"></div>' +
      '<div class="vob-footer">' +
        '<button class="vob-btn-skip" id="vobSkip3">გამოტოვება</button>' +
        '<button class="vob-btn-next" id="vobFinish">ვერანიში →</button>' +
      '</div>';
    inner.appendChild(wrap);

    renderPeopleList(DEMO_USERS);

    // live search filter
    document.getElementById('vobPeopleSearch').addEventListener('input', function(){
      var q = this.value.trim().toLowerCase();
      var filtered = !q ? DEMO_USERS : DEMO_USERS.filter(function(u){
        return u.name.toLowerCase().includes(q) || u.handle.toLowerCase().includes(q);
      });
      renderPeopleList(filtered);
    });

    document.getElementById('vobSkip3').addEventListener('click', finish);
    document.getElementById('vobFinish').addEventListener('click', finish);
  }

  function renderPeopleList(users) {
    var list = document.getElementById('vobPeopleList');
    list.innerHTML = '';
    if (!users.length) {
      list.innerHTML = '<div class="vob-no-results">ვერ მოიძებნა</div>';
      return;
    }
    users.forEach(function(u){
      var isFollowing = S.following.includes(u.id);
      var row = document.createElement('div');
      row.className = 'vob-person';
      row.innerHTML =
        '<div class="vob-avatar">'+u.initials+'</div>' +
        '<div class="vob-person-info">' +
          '<div class="vob-person-name">'+u.name+'</div>' +
          '<div class="vob-person-meta">'+u.handle+' · '+u.films+' ფილმი · '+u.reviews+' რეც.</div>' +
        '</div>' +
        '<button class="vob-follow-btn'+(isFollowing?' on':'')+'" data-uid="'+u.id+'">'+(isFollowing?'✓ მიყვები':'+ მიყვე')+'</button>';
      var btn = row.querySelector('.vob-follow-btn');
      btn.addEventListener('click', function(){
        if (S.following.includes(u.id)){
          S.following = S.following.filter(function(x){return x!==u.id;});
          btn.textContent='+ მიყვე'; btn.classList.remove('on');
        } else {
          S.following.push(u.id);
          btn.textContent='✓ მიყვები'; btn.classList.add('on');
        }
      });
      list.appendChild(row);
    });
  }

})();
