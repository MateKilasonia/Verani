
// ── Detect list media type from its films ──
function detectListType(films) {
  if (!films || !films.length) return 'mixed';
  // lists from addFilmToList have id, title, poster
  // TV items have 'name' key, films have 'title'
  var hasTV    = films.some(function(f){ return f.name && !f.title; });
  var hasFilm  = films.some(function(f){ return f.title; });
  if (hasTV && !hasFilm) return 'tv';
  if (hasFilm && !hasTV) return 'movie';
  return 'mixed';
}
function listTypeBadge(type) {
  var labels = { movie:'ფილმები', tv:'სერიალები', mixed:'შერეული' };
  var classes = { movie:'ltb-movie', tv:'ltb-tv', mixed:'ltb-mixed' };
  return '<span class="list-type-badge ' + (classes[type]||'ltb-mixed') + '">' + (labels[type]||'') + '</span>';
}

// Verani — Lists feature
// Shared across: lists.html, profile.html, movie.html

const LISTS_KEY = 'verani_lists';

function getLists()        { return JSON.parse(localStorage.getItem(LISTS_KEY) || '[]'); }
function saveLists(lists)  { localStorage.setItem(LISTS_KEY, JSON.stringify(lists)); }
function genId()           { return 'list_' + Date.now() + '_' + Math.random().toString(36).slice(2,7); }

function createList(name, desc) {
  const lists = getLists();
  const list = { id: genId(), name: name.trim(), desc: (desc||'').trim(), films: [], created: new Date().toISOString(), updated: new Date().toISOString() };
  lists.unshift(list);
  saveLists(lists);
  return list;
}

function updateList(id, name, desc) {
  const lists = getLists().map(l => l.id === id ? { ...l, name: name.trim(), desc: (desc||'').trim(), updated: new Date().toISOString() } : l);
  saveLists(lists);
}

function deleteList(id) {
  saveLists(getLists().filter(l => l.id !== id));
}

function addFilmToList(listId, film) {
  const lists = getLists().map(l => {
    if (l.id !== listId) return l;
    if (l.films.some(f => f.id === film.id)) return l;
    return { ...l, films: [...l.films, film], updated: new Date().toISOString() };
  });
  saveLists(lists);
}

function removeFilmFromList(listId, filmId) {
  const lists = getLists().map(l => {
    if (l.id !== listId) return l;
    return { ...l, films: l.films.filter(f => f.id !== filmId), updated: new Date().toISOString() };
  });
  saveLists(lists);
}

function formatListDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('ka-GE', { year: 'numeric', month: 'long', day: 'numeric' });
}

// ── Add-to-List modal (called from movie page) ──
function openAddToListModal(film) {
  const existing = document.getElementById('atl-modal');
  if (existing) existing.remove();

  const lists = getLists();

  const modal = document.createElement('div');
  modal.id = 'atl-modal';
  modal.style.cssText = 'position:fixed;inset:0;z-index:8000;background:rgba(0,0,0,0.88);display:flex;align-items:center;justify-content:center;padding:24px;';

  const listItems = lists.length
    ? lists.map(l => {
        const has = l.films.some(f => f.id === film.id);
        return `<div class="atl-item${has?' atl-has':''}" data-id="${l.id}">
          <div class="atl-item-info">
            <div class="atl-item-name">${l.name}</div>
            <div class="atl-item-count">${l.films.length} ფილმი</div>
          </div>
          <div class="atl-item-check">${has ? '✓' : '+'}</div>
        </div>`;
      }).join('')
    : '<div style="padding:20px 0;font-family:'Mersad',serif;font-size:13px;color:rgba(182,191,193,0.55);text-align:center;">სიები არ გაქვს. შექმენი პირველი სია.</div>';

  modal.innerHTML = `
    <style>
      #atl-modal .atl-inner{width:100%;max-width:460px;background:#0d0d0d;border:0.5px solid rgba(182,191,193,0.18);border-radius:3px;overflow:hidden;}
      #atl-modal .atl-head{padding:24px 28px 18px;border-bottom:0.5px solid rgba(182,191,193,0.1);display:flex;justify-content:space-between;align-items:center;}
      #atl-modal .atl-title{font-family:'Mersad',serif;font-size:18px;font-weight:700;color:#f5ecc2;}
      #atl-modal .atl-film{font-size:12px;color:#a62c37;margin-top:4px;letter-spacing:.04em;}
      #atl-modal .atl-x{font-size:20px;color:rgba(182,191,193,0.5);background:none;border:none;cursor:pointer;transition:color .2s;}
      #atl-modal .atl-x:hover{color:#f5ecc2;}
      #atl-modal .atl-list{max-height:280px;overflow-y:auto;padding:8px 0;}
      #atl-modal .atl-item{display:flex;align-items:center;justify-content:space-between;padding:14px 28px;cursor:pointer;transition:background .15s;}
      #atl-modal .atl-item:hover{background:rgba(182,191,193,0.07);}
      #atl-modal .atl-item.atl-has{opacity:.5;}
      #atl-modal .atl-item-name{font-family:'Mersad',serif;font-size:15px;font-weight:400;color:#f5ecc2;margin-bottom:3px;}
      #atl-modal .atl-item-count{font-size:11px;color:rgba(245,240,232,.3);}
      #atl-modal .atl-item-check{font-size:18px;color:#a62c37;}
      #atl-modal .atl-foot{padding:18px 28px 24px;border-top:0.5px solid rgba(182,191,193,0.1);display:flex;gap:10px;}
      #atl-modal .atl-new{flex:1;font-family:'Mersad',serif;font-size:14px;font-weight:400;padding:11px 0;background:#a62c37;color:#fff;border:none;border-radius:50px;cursor:pointer;transition:background .2s;}
      #atl-modal .atl-new:hover{background:#c23341;}
      #atl-modal .atl-cancel{font-family:'Mersad',sans-serif;font-size:12px;font-weight:300;padding:11px 0;background:none;color:rgba(245,240,232,.3);border:none;border-bottom:1px solid rgba(182,191,193,0.2);cursor:pointer;transition:color .2s;}
      #atl-modal .atl-cancel:hover{color:#f5ecc2;}
    </style>
    <div class="atl-inner">
      <div class="atl-head">
        <div>
          <div class="atl-title">სიაში დამატება</div>
          <div class="atl-film">${film.title || film.name || ''}</div>
        </div>
        <button class="atl-x" id="atlClose">✕</button>
      </div>
      <div class="atl-list" id="atlList">${listItems}</div>
      <div class="atl-foot">
        <button class="atl-cancel" id="atlCancel">გაუქმება</button>
        <button class="atl-new" id="atlNew">+ ახალი სია</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  function close() { modal.style.opacity='0'; modal.style.transition='opacity .2s'; setTimeout(()=>modal.remove(),200); }

  document.getElementById('atlClose').addEventListener('click', close);
  document.getElementById('atlCancel').addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target===modal) close(); });
  document.addEventListener('keydown', function esc(e){ if(e.key==='Escape'){close();document.removeEventListener('keydown',esc);} });

  // click list item
  modal.querySelectorAll('.atl-item').forEach(item => {
    item.addEventListener('click', () => {
      const listId = item.getAttribute('data-id');
      const has = item.classList.contains('atl-has');
      if (has) return;
      addFilmToList(listId, film);
      item.classList.add('atl-has');
      item.querySelector('.atl-item-check').textContent = '✓';
      const countEl = item.querySelector('.atl-item-count');
      const curCount = parseInt(countEl.textContent) || 0;
      countEl.textContent = (curCount+1) + ' ფილმი';
      if (window.showToast) showToast('სიაში დაემატა ✓');
      setTimeout(close, 700);
    });
  });

  // create new list
  document.getElementById('atlNew').addEventListener('click', () => {
    openCreateListModal(function(newList) {
      addFilmToList(newList.id, film);
      if (window.showToast) showToast('"'+newList.name+'" — შეიქმნა და ფილმი დაემატა ✓');
      close();
    });
  });
}

// ── Create/Edit list modal ──
function openCreateListModal(onSave, existing) {
  const m = document.createElement('div');
  m.id = 'cl-modal';
  m.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,0.9);display:flex;align-items:center;justify-content:center;padding:24px;';

  m.innerHTML = `
    <style>
      #cl-modal .cl-box{width:100%;max-width:460px;background:#0d0d0d;border:0.5px solid rgba(182,191,193,0.18);border-radius:3px;overflow:hidden;}
      #cl-modal .cl-head{padding:24px 28px 18px;border-bottom:0.5px solid rgba(182,191,193,0.1);display:flex;justify-content:space-between;align-items:center;}
      #cl-modal .cl-title{font-family:'Mersad',serif;font-size:18px;font-weight:700;color:#f5ecc2;}
      #cl-modal .cl-x{font-size:20px;color:rgba(182,191,193,0.5);background:none;border:none;cursor:pointer;}
      #cl-modal .cl-x:hover{color:#f5ecc2;}
      #cl-modal .cl-body{padding:24px 28px;display:flex;flex-direction:column;gap:16px;}
      #cl-modal .cl-label{font-size:9px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:rgba(166,44,55,.8);display:block;margin-bottom:6px;}
      #cl-modal .cl-input{width:100%;background:#161616;border:0.5px solid rgba(182,191,193,0.12);border-radius:50px;color:#f5ecc2;font-family:'Mersad',serif;font-size:15px;font-weight:300;padding:11px 14px;outline:none;transition:border-color .2s;}
      #cl-modal .cl-input:focus{border-color:rgba(166,44,55,.45);}
      #cl-modal .cl-textarea{min-height:88px;resize:vertical;line-height:1.6;}
      #cl-modal .cl-foot{padding:16px 28px 24px;display:flex;justify-content:flex-end;gap:12px;border-top:0.5px solid rgba(182,191,193,0.1);}
      #cl-modal .cl-save{font-family:'Mersad',serif;font-size:14px;font-weight:400;padding:12px 32px;background:#a62c37;color:#fff;border:none;border-radius:50px;cursor:pointer;transition:background .2s;}
      #cl-modal .cl-save:hover{background:#c23341;}
      #cl-modal .cl-cancel{font-family:'Mersad',sans-serif;font-size:12px;font-weight:300;padding:12px 0;background:none;color:rgba(245,240,232,.3);border:none;border-bottom:1px solid rgba(182,191,193,0.2);cursor:pointer;}
    </style>
    <div class="cl-box">
      <div class="cl-head">
        <div class="cl-title">${existing ? 'სიის რედაქტირება' : 'ახალი სია'}</div>
        <button class="cl-x" id="clX">✕</button>
      </div>
      <div class="cl-body">
        <div>
          <label class="cl-label">სიის სახელი *</label>
          <input class="cl-input" id="clName" type="text" placeholder="მაგ. საუკეთესო ქართული ფილმები" maxlength="60" value="${existing?existing.name:''}"/>
        </div>
        <div>
          <label class="cl-label">აღწერა (სურვილისამებრ)</label>
          <textarea class="cl-input cl-textarea" id="clDesc" placeholder="რაზეა ეს სია?">${existing?existing.desc:''}</textarea>
        </div>
      </div>
      <div class="cl-foot">
        <button class="cl-cancel" id="clCancel">გაუქმება</button>
        <button class="cl-save" id="clSave">შენახვა</button>
      </div>
    </div>
  `;

  document.body.appendChild(m);
  document.getElementById('clName').focus();

  function close() { m.style.opacity='0'; m.style.transition='opacity .2s'; setTimeout(()=>m.remove(),200); }
  document.getElementById('clX').addEventListener('click', close);
  document.getElementById('clCancel').addEventListener('click', close);
  m.addEventListener('click', e=>{ if(e.target===m) close(); });

  document.getElementById('clSave').addEventListener('click', () => {
    const name = document.getElementById('clName').value.trim();
    if (!name) { document.getElementById('clName').style.borderColor='rgba(166,44,55,.6)'; return; }
    let result;
    if (existing) { updateList(existing.id, name, document.getElementById('clDesc').value); result = { ...existing, name, desc: document.getElementById('clDesc').value }; }
    else { result = createList(name, document.getElementById('clDesc').value); }
    close();
    if (onSave) onSave(result);
  });

  m.querySelector('.cl-input').addEventListener('keydown', e => { if(e.key==='Enter') document.getElementById('clSave').click(); });
}
