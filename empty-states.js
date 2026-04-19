// Verani — Empty & Error State System
// Factory functions used across all pages.
// Add <link rel="stylesheet" href="empty-states.css"> and
//     <script src="empty-states.js"></script> to every page.

// ── SVG ICONS ──────────────────────────────────────────
const VS_ICONS = {
  film: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 9h5M2 15h5M17 9h5M17 15h5"/></svg>`,
  search: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>`,
  list: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3" cy="6" r="1.5" fill="currentColor"/><circle cx="3" cy="12" r="1.5" fill="currentColor"/><circle cx="3" cy="18" r="1.5" fill="currentColor"/></svg>`,
  star: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  wifi: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.56 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
  alert: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  diary: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
  heart: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  plus: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
  tv: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
};

// ── MAIN FACTORY ────────────────────────────────────────

/**
 * vsEmpty(options) — render an empty state
 * options: {
 *   tag       — red label above title (e.g. "Empty")
 *   title     — Bebas Neue headline
 *   sub       — Noto Serif Georgian body text
 *   icon      — key from VS_ICONS
 *   letter    — ghost letter watermark (e.g. "E")
 *   actions   — array of { label, href?, onClick?, ghost? }
 *   variant   — 'error' | 'offline' | 'success' | '' (default)
 *   small     — boolean, use v-empty-sm
 * }
 */
function vsEmpty(opts) {
  var el = document.createElement('div');
  el.className = 'v-empty' + (opts.variant ? ' v-' + opts.variant : '') + (opts.small ? ' v-empty-sm' : '');
  if (opts.letter) el.setAttribute('data-letter', opts.letter);

  var html = '';

  if (opts.icon && VS_ICONS[opts.icon]) {
    html += '<div class="v-empty-icon">' + VS_ICONS[opts.icon] + '</div>';
  }
  if (opts.tag) {
    html += '<div class="v-empty-tag">' + opts.tag + '</div>';
  }
  if (opts.title) {
    html += '<div class="v-empty-title">' + opts.title + '</div>';
  }
  if (opts.sub) {
    html += '<div class="v-empty-sub">' + opts.sub + '</div>';
  }
  if (opts.actions && opts.actions.length) {
    html += '<div class="v-empty-actions">';
    opts.actions.forEach(function(a) {
      if (a.href) {
        html += '<a href="' + a.href + '" class="' + (a.ghost ? 'btn-ghost' : 'btn-red') + '" style="text-decoration:none;">' + a.label + '</a>';
      } else {
        html += '<button class="' + (a.ghost ? 'btn-ghost' : 'btn-red') + '" data-action="' + (a.id || '') + '">' + a.label + '</button>';
      }
    });
    html += '</div>';
  }

  el.innerHTML = html;

  // wire action buttons
  if (opts.actions) {
    opts.actions.forEach(function(a) {
      if (a.onClick && a.id) {
        var btn = el.querySelector('[data-action="' + a.id + '"]');
        if (btn) btn.addEventListener('click', a.onClick);
      }
    });
  }

  return el;
}

// ── PRESET STATES ──────────────────────────────────────

// Movie not found
function vsMovieNotFound() {
  return vsEmpty({
    letter: 'F',
    tag: 'Not Found',
    icon: 'film',
    title: 'ფილმი ვერ მოიძებნა',
    sub: 'ეს ფილმი არ არსებობს ან წაიშალა. სცადე სხვა ფილმის ძებნა.',
    actions: [
      { label: 'ძებნა', href: 'search.html' },
      { label: '← უკან', ghost: true, id: 'back', onClick: function(){ history.back(); } }
    ]
  });
}

// API / network error
function vsNetworkError(onRetry) {
  return vsEmpty({
    letter: '!',
    tag: 'შეცდომა',
    icon: 'wifi',
    variant: 'error',
    title: 'კავშირი ვერ დამყარდა',
    sub: 'ინტერნეტ კავშირი შეწყდა ან სერვერი დროებით მიუწვდომელია. სცადე ხელახლა.',
    actions: onRetry ? [
      { label: 'ხელახლა ცდა', id: 'retry', onClick: onRetry },
      { label: 'მთავარი', href: 'index.html', ghost: true }
    ] : [
      { label: 'მთავარი', href: 'index.html' }
    ]
  });
}

// Empty ratings tab
function vsEmptyRatings() {
  return vsEmpty({
    letter: '★',
    tag: 'შეფასებები',
    icon: 'star',
    small: true,
    title: 'ჯერ არ შეგიფასებია',
    sub: 'შეაფასე ფილმი და ის აქ გამოჩნდება. ვარსკვლავები — შენი.',
    actions: [{ label: 'ფილმების ძებნა', href: 'search.html' }]
  });
}

// Empty watchlist
function vsEmptyWatchlist() {
  return vsEmpty({
    letter: 'W',
    tag: 'სანახავი სია',
    icon: 'film',
    small: true,
    title: 'სია ცარიელია',
    sub: 'ფილმის გვერდზე "+ სიაში დამატება" — ის აქ გამოჩნდება.',
    actions: [{ label: 'ფილმების ძებნა', href: 'search.html' }]
  });
}

// Empty diary
function vsEmptyDiary() {
  return vsEmpty({
    letter: 'D',
    tag: 'დღიური',
    icon: 'diary',
    small: true,
    title: 'დღიური ცარიელია',
    sub: 'შეაფასე ფილმი და ჩაწერე შენი შთაბეჭდილება — ის შენ დღიურში შეინახება.',
    actions: [{ label: 'ფილმის ძებნა', href: 'search.html' }]
  });
}

// Empty favorites
function vsEmptyFavorites() {
  return vsEmpty({
    letter: '♥',
    tag: 'საყვარელი',
    icon: 'heart',
    small: true,
    title: '4 ადგილი გელოდება',
    sub: '4 ფილმი, რომელიც შენ ხარ. + ღილაკი — და ის შენია.',
    actions: []
  });
}

// Empty lists
function vsEmptyLists(onCreate) {
  return vsEmpty({
    letter: 'L',
    tag: 'სიები',
    icon: 'list',
    small: true,
    title: 'სიები ჯერ არ გაქვს',
    sub: 'შექმენი პირველი სია — "საუკეთესო ქართული ფილმები", "Watch Before You Die" — შენი.',
    actions: onCreate ? [
      { label: '+ ახალი სია', id: 'create', onClick: onCreate }
    ] : [
      { label: '+ ახალი სია', href: 'lists.html' }
    ]
  });
}

// Empty search results
function vsEmptySearch(query) {
  return vsEmpty({
    letter: '?',
    tag: 'ძებნა',
    icon: 'search',
    title: 'ვერ მოიძებნა',
    sub: query
      ? '"' + query + '" — ასეთი ფილმი ან სერიალი ვერ მოიძებნა. სხვა სიტყვებით სცადე ან გაასუფთავე ფილტრები.'
      : 'სხვა სიტყვებით სცადე ან შეცვალე ფილტრები.',
    actions: [
      { label: 'ფილტრების გასუფთავება', id: 'clear', ghost: true, onClick: function(){
        var e = document.getElementById('clearFilters');
        if(e) e.click();
      }}
    ]
  });
}

// Empty list detail (no films yet)
function vsEmptyListDetail(onAdd) {
  return vsEmpty({
    letter: '+',
    tag: 'სია',
    icon: 'plus',
    small: true,
    title: 'სია ცარიელია',
    sub: 'დაამატე ფილმები — ძებნა, + ღილაკი, სია მზადაა.',
    actions: onAdd ? [
      { label: '+ ფილმის დამატება', id: 'add', onClick: onAdd }
    ] : []
  });
}

// TV show not found
function vsTVNotFound() {
  return vsEmpty({
    letter: 'T',
    tag: 'Not Found',
    icon: 'tv',
    variant: 'error',
    title: 'სერიალი ვერ მოიძებნა',
    sub: 'ეს სერიალი არ არსებობს ან წაიშალა.',
    actions: [
      { label: 'სერიალები', href: 'tv.html' },
      { label: '← უკან', ghost: true, id: 'back', onClick: function(){ history.back(); } }
    ]
  });
}

// ── ERROR TOAST ─────────────────────────────────────────

var _errToast = null;
var _errTimer = null;

function vsErrorToast(msg, onRetry) {
  if (!_errToast) {
    _errToast = document.createElement('div');
    _errToast.className = 'v-error-toast';
    _errToast.innerHTML =
      '<div class="v-error-toast-dot"></div>' +
      '<span id="vetMsg"></span>' +
      (onRetry ? '<button class="v-error-toast-retry" id="vetRetry">სცადე ხელახლა</button>' : '');
    document.body.appendChild(_errToast);
  }

  _errToast.querySelector('#vetMsg').textContent = msg || 'კავშირი შეწყდა';

  var retryBtn = _errToast.querySelector('#vetRetry');
  if (retryBtn && onRetry) {
    retryBtn.onclick = function() { vsHideErrorToast(); onRetry(); };
  }

  _errToast.classList.add('show');
  clearTimeout(_errTimer);
  if (!onRetry) {
    _errTimer = setTimeout(vsHideErrorToast, 4000);
  }
}

function vsHideErrorToast() {
  if (_errToast) _errToast.classList.remove('show');
}
