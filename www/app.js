(() => {
'use strict';

/* ================= Utilitaires ================= */
const $ = (s, r = document) => r.querySelector(s);
const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const CapG = window.Capacitor;
const CX = window.capacitorExports || {};
const isNative = !!(CapG && CapG.isNativePlatform && CapG.isNativePlatform());
const fileSrc = p => !p ? '' : /^(blob:|data:|https?:)/.test(p) ? p : CapG.convertFileSrc('file://' + p);
const Bars = isNative && CX.SystemBars ? CX.SystemBars : null;

const I = {
  back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  more: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
  save: '<svg viewBox="0 0 24 24"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6m4-6v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>',
  cover: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1.5"/></svg>',
  play: '<svg viewBox="0 0 24 24" style="fill:#fff;stroke:none"><path d="M7 4.8v14.4a1 1 0 0 0 1.5.9l11.6-7.2a1 1 0 0 0 0-1.8L8.5 3.9A1 1 0 0 0 7 4.8z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" style="fill:#fff;stroke:none"><rect x="6" y="4" width="4" height="16" rx="1.2"/><rect x="14" y="4" width="4" height="16" rx="1.2"/></svg>',
  loop: '<svg viewBox="0 0 24 24"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>',
  sound: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  mute: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9.5l5 5m0-5l-5 5"/></svg>',
  photos: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1.5"/></svg>',
  album: '<svg viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="14" rx="3"/><path d="M7 3h10"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  move: '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M10 13h6m-2.5-2.5L16 13l-2.5 2.5"/></svg>',
  addTo: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/></svg>',
  selectI: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.8 2.8L16.2 9.6"/></svg>',
  pencil: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/></svg>',
  zip: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M12 3v2m0 2v2m0 2v2"/><rect x="10.5" y="13" width="3" height="4" rx="1"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6c0 5.7-7.5 10.3-7.5 10.3z"/></svg>',
  heartOn: '<svg viewBox="0 0 24 24" style="fill:#fff"><path d="M12 20.5s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6c0 5.7-7.5 10.3-7.5 10.3z"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".6" style="fill:#fff"/></svg>',
  sort: '<svg viewBox="0 0 24 24"><path d="M7 4v16m0 0l-3-3m3 3l3-3M17 20V4m0 0l-3 3m3-3l3 3"/></svg>',
  auto: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/></svg>'
};

/* ================= Plugin natif (+ repli navigateur) ================= */
const WebVault = {
  pickMedia({ multiple = true } = {}) {
    return new Promise(res => {
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = 'image/*,video/*'; inp.multiple = multiple;
      inp.onchange = () => res({ items: [...inp.files].map(f => {
        const v = f.type.startsWith('video/'), url = URL.createObjectURL(f);
        return { id: uid(), path: url, thumb: v ? '' : url, type: v ? 'video' : 'image', mime: f.type, name: f.name, taken: f.lastModified, added: Date.now(), duration: 0 };
      }) });
      inp.addEventListener('cancel', () => res({ items: [] }));
      inp.click();
    });
  },
  async saveToGallery({ path }) { const a = document.createElement('a'); a.href = fileSrc(path); a.download = 'secret'; a.click(); },
  async deleteFiles() {},
  async writeDb() {},
  async readDb() { return {}; },
  async importZip() { throw new Error('android'); },
  async canDeleteFromGallery() { return { available: false }; },
  async appInfo() { return { version: '' }; },
  async boost() {},
  async setLauncherIcon() {},
  async ensurePreviews() { return { previews: {} }; },
  async deleteFromGallery() { return { deleted: false }; },
  async exportZip() { throw new Error('android'); },
  async biometricAvailable() { return { available: false }; },
  async authenticate() { return { success: false }; },
  addListener() { return { remove() {} }; }
};
const Vault = isNative ? CX.registerPlugin('Vault') : WebVault;

/* ================= Données (localStorage + copie native) ================= */
const KEY = 'secret.db.v1';
const fresh = () => ({
  v: 1,
  cats: [{ id: 'c1', name: 'Privé', cover: null, albums: [] }, { id: 'c2', name: 'Souvenirs', cover: null, albums: [] }],
  albums: {}, media: {},
  settings: { loop: true, cols: 3, bio: true }
});
let db = fresh();
let backupTimer = 0;
function readLocal() { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.v === 1) return d; } catch (e) {} return null; }
function save() {
  const json = JSON.stringify(db);
  try { localStorage.setItem(KEY, json); } catch (e) { toast('Erreur de sauvegarde'); }
  clearTimeout(backupTimer);
  backupTimer = setTimeout(() => Vault.writeDb({ json }).catch(() => {}), 400);
}
async function loadDb() {
  let d = readLocal();
  if (!d && isNative) {
    try { const r = await Vault.readDb(); if (r && r.json) { const p = JSON.parse(r.json); if (p && p.v === 1) d = p; } } catch (e) {}
  }
  if (d) { db = d; db.settings = Object.assign(fresh().settings, db.settings); }
  purgeTrash();
  save();
}

const sortKey = m => m.taken || m.added || 0;
const SORTS = { old: 'Plus anciennes d’abord', new: 'Plus récentes d’abord', added: 'Ordre d’importation' };
const albumItems = a => {
  const l = a.items.map(id => db.media[id]).filter(Boolean);
  if (a.sort === 'added') return l;
  return a.sort === 'new' ? l.sort((x, y) => sortKey(y) - sortKey(x)) : l.sort((x, y) => sortKey(x) - sortKey(y));
};
const kindOf = () => 'all';
const viewItems = a => { const k = kindOf(); const l = albumItems(a); return k === 'all' ? l : l.filter(m => k === 'ai' ? m.ai : !m.ai); };
const albumCover = a => db.media[a.cover] || (a.items.length ? db.media[a.items[a.items.length - 1]] : null);
const catAlbums = c => c.albums.map(id => db.albums[id]).filter(Boolean);
const catCover = c => db.media[c.cover] || catAlbums(c).map(albumCover).find(Boolean) || null;
const catOf = a => a ? db.cats.find(c => c.id === a.cat) : null;

function isReferenced(id) {
  if (db.cats.some(c => c.cover === id)) return true;
  if ((db.trash || []).some(t => t.id === id || (t.album && (t.album.cover === id || t.album.items.includes(id))))) return true;
  return Object.values(db.albums).some(a => a.cover === id || a.items.includes(id));
}

/* Corbeille : les éléments et albums supprimés y restent 30 jours avant suppression définitive */
const TRASH_DAYS = 30;
const trashList = () => (db.trash = db.trash || []);
function purgeTrash() {
  const limit = Date.now() - TRASH_DAYS * 864e5, gone = [];
  db.trash = trashList().filter(t => { if (t.at >= limit) return true; gone.push(...(t.album ? [...t.album.items, t.album.cover] : [t.id])); return false; });
  if (gone.length) gc(gone.filter(Boolean));
}
function gc(ids) {
  const paths = [];
  for (const id of ids) {
    const m = db.media[id];
    if (!m || isReferenced(id)) continue;
    paths.push(m.path); if (m.thumb) paths.push(m.thumb); if (m.preview) paths.push(m.preview);
    delete db.media[id];
  }
  if (paths.length) Vault.deleteFiles({ paths }).catch(() => {});
}

/* ================= Historique / couches (bouton retour Android) ================= */
const layers = [];
let skipPop = 0, pendingPush = 0;
function openLayer(close) {
  layers.push(close);
  if (skipPop) pendingPush++; else history.pushState({ n: layers.length }, '');
}
function dismissTop() {
  const c = layers.pop(); if (!c) return;
  if (pendingPush) pendingPush--; else { skipPop++; history.back(); }
  c();
}
function dismissLayer(close) { if (layers[layers.length - 1] === close) dismissTop(); }
addEventListener('popstate', () => {
  if (skipPop) {
    skipPop--;
    if (!skipPop) for (; pendingPush > 0; pendingPush--) history.pushState({}, '');
    return;
  }
  const c = layers.pop(); if (c) c();
});

/* ================= Toast, feuilles, dialogues ================= */
function toast(msg, ms) {
  const t = $('#hud');
  if (ms === 0) { t.querySelector('span').textContent = msg; t.classList.add('show'); }
  else t.classList.remove('show');
}

function sheet({ title, msg, opts }) {
  return new Promise(res => {
    const L = $('#layer');
    const bd = h('<div class="backdrop"></div>');
    const head = title || msg ? `<div class="head">${title ? `<b>${esc(title)}</b>` : ''}${esc(msg || '')}</div>` : '';
    const sh = h(`<div class="sheet"><div class="group glass">${head}${opts.map((o, i) =>
      `<button class="opt ${o.danger ? 'danger' : ''} ${o.toggle ? 'row' : ''}" data-i="${i}">${esc(o.label)}${o.toggle ? `<span class="sw switch ${o.on ? 'on' : ''}"></span>` : ''}</button>`).join('')}</div>
      <div class="group glass"><button class="opt cancel" data-i="-1">${opts.some(o => !o.toggle) ? 'Annuler' : 'OK'}</button></div></div>`);
    L.append(bd, sh);
    requestAnimationFrame(() => requestAnimationFrame(() => { bd.classList.add('show'); sh.classList.add('show'); }));
    let result = null, done = false;
    const close = () => {
      if (done) return; done = true;
      bd.classList.remove('show'); sh.classList.remove('show');
      setTimeout(() => { bd.remove(); sh.remove(); }, 420);
      res(result);
    };
    openLayer(close);
    bd.onclick = () => dismissLayer(close);
    sh.onclick = e => {
      const b = e.target.closest('[data-i]'); if (!b) return;
      const i = +b.dataset.i, o = opts[i];
      if (o && o.toggle) { o.on = !o.on; b.querySelector('.switch').classList.toggle('on', o.on); o.toggle(o.on); return; }
      result = i < 0 ? null : i; dismissLayer(close);
    };
  });
}

function dialog({ title, msg, value, input, ok = 'OK', danger }) {
  return new Promise(res => {
    const L = $('#layer');
    const bd = h('<div class="backdrop"></div>');
    const dl = h(`<div class="dialog glass"><div class="body"><h3>${esc(title)}</h3>${msg ? `<p>${esc(msg)}</p>` : ''}
      ${input ? `<input type="text" maxlength="40" value="${esc(value || '')}" enterkeyhint="done">` : ''}</div>
      <div class="btns"><button data-a="0">Annuler</button><button data-a="1" class="${danger ? 'danger' : ''}">${esc(ok)}</button></div></div>`);
    L.append(bd, dl);
    requestAnimationFrame(() => requestAnimationFrame(() => { bd.classList.add('show'); dl.classList.add('show'); }));
    const inp = dl.querySelector('input');
    if (inp) setTimeout(() => { inp.focus(); inp.select(); }, 250);
    let result = null, done = false;
    const close = () => {
      if (done) return; done = true;
      if (inp) inp.blur();
      bd.classList.remove('show'); dl.classList.remove('show');
      setTimeout(() => { bd.remove(); dl.remove(); }, 300);
      res(result);
    };
    openLayer(close);
    const submit = () => { result = inp ? inp.value.trim() || null : true; dismissLayer(close); };
    dl.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === '1') submit(); else dismissLayer(close); };
    if (inp) inp.onkeydown = e => { if (e.key === 'Enter') submit(); };
  });
}

/* ================= Rendu des couvertures ================= */
let phN = 0;
/* Cadrage des couvertures : position, zoom et, pour une vidéo, extrait en boucle façon GIF */
const GIF_LEN = 3;
const posOf = (target, m) => (target && m && target.cover === m.id && target.coverPos) || null;
function frameAttr(p) {
  if (!p) return '';
  return ` style="object-position:${p.x}% ${p.y}%;transform:scale(${p.z});transform-origin:${p.x}% ${p.y}%"` + (p.t != null ? ` data-t0="${p.t}" data-len="${GIF_LEN}"` : '');
}
document.addEventListener('loadedmetadata', e => { const v = e.target; if (v instanceof HTMLVideoElement && v.dataset.t0) v.currentTime = +v.dataset.t0; }, true);
document.addEventListener('timeupdate', e => {
  const v = e.target; if (!(v instanceof HTMLVideoElement) || !v.dataset.t0) return;
  const t0 = +v.dataset.t0, len = +v.dataset.len || GIF_LEN;
  if (v.currentTime > t0 + len || v.currentTime < t0 - .3) v.currentTime = t0;
}, true);

function coverHTML(m, full, target) {
  if (!m) return `<div class="cover-empty ph-${phN++ % 4}">${I.photos}</div>`;
  const fa = frameAttr(posOf(target, m));
  if (m.type === 'video' && full) {
    return `${m.thumb ? `<img class="cover-media" src="${fileSrc(m.thumb)}" decoding="async" alt=""${fa}>` : ''}<video class="cover-media vfade" src="${fileSrc(m.path)}" muted loop autoplay playsinline preload="auto"${fa}></video>`;
  }
  const s = full && m.type === 'image' ? (m.preview || m.path) : (m.thumb || (m.type === 'image' ? m.path : ''));
  return s ? `<img class="cover-media" src="${fileSrc(s)}" decoding="async" alt=""${fa}>` : `<div class="cover-empty ph-${phN++ % 4}">${I.photos}</div>`;
}
const plural = (n, one, many) => `${n} ${n > 1 ? many : one}`;
function countLabel(items) {
  const v = items.filter(m => m.type === 'video').length, p = items.length - v;
  if (!items.length) return 'Vide';
  return [p && plural(p, 'photo', 'photos'), v && plural(v, 'vidéo', 'vidéos')].filter(Boolean).join(', ');
}
const fmtDur = s => { s = Math.max(0, Math.round(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

/* ================= Accueil ================= */
let homeKey = '';
function renderHome() {
  if (db.settings.ui !== 'classic') return;
  phN = 0;
  const box = $('#cats');
  const key = (db.settings.stack === false ? 'n' : 's') + db.cats.map(c => [c.name, c.cover, JSON.stringify(c.coverPos || ''), catAlbums(c).map(a => a.id + ':' + a.items.length + ':' + (albumCover(a) || {}).id).join(','), (catCover(c) || {}).id].join('|')).join('/');
  if (key === homeKey) return;
  homeKey = key;
  box.innerHTML = db.cats.map((c, i) => {
    const n = catAlbums(c).length;
    return `<div class="cat pressable" data-i="${i}">${coverHTML(catCover(c), true, c)}<div class="shade"></div>
      <button class="icon-btn glass more" data-more="${i}" aria-label="Options">${I.more}</button>
      <div class="label">${stackHTML(c)}<h2>${esc(c.name)}</h2><p>${n ? `${plural(n, 'album', 'albums')} · ${plural(catAlbums(c).reduce((t, a) => t + a.items.length, 0), 'élément', 'éléments')}` : 'Aucun album'}</p></div>
      <span class="icon-btn glass go">${I.chev}</span></div>`;
  }).join('');
  const total = Object.keys(db.media).length, nAl = Object.keys(db.albums).length;
  $('#homeSub').textContent = total ? `${plural(total, 'élément', 'éléments')} · ${plural(nAl, 'album', 'albums')}` : 'Votre album privé';
}
function stackHTML(c) {
  if (db.settings.stack === false) return '';
  const th = catAlbums(c).map(albumCover).filter(m => m && m.thumb).slice(0, 3);
  return th.length ? `<div class="stack">${th.map(m => `<span><img src="${fileSrc(m.thumb)}" alt=""></span>`).join('')}</div>` : '';
}
$('#cats').addEventListener('click', e => {
  const more = e.target.closest('[data-more]');
  if (more) { e.stopPropagation(); catMenu(db.cats[+more.dataset.more]); return; }
  const c = e.target.closest('.cat'); if (c) openCategory(db.cats[+c.dataset.i]);
});
longPress($('#cats'), '.cat', t => {
  const c = db.cats[+t.dataset.i];
  contextMenu(t, { kind: 'cat', title: c.name, actions: catActions(c), open: () => openCategory(c) });
});

async function pickCover(target) {
  clearTimeout(extT); busyExternal = true;
  try {
    const r = await Vault.pickMedia({ multiple: false });
    const m = r.items && r.items[0]; if (!m) return;
    db.media[m.id] = m;
    const old = target.cover; target.cover = m.id; target.coverPos = null;
    if (old) gc([old]);
    save(); refreshAll();
    endExternal();
    await editCover(target, m);
  } catch (e) { toast('Import impossible'); } finally { endExternal(); }
}

async function rename(obj, title) {
  const n = await dialog({ title, input: true, value: obj.name, ok: 'Enregistrer' });
  if (n) { obj.name = n; save(); refreshAll(); }
}
function catActions(c) {
  const list = [
    { label: 'Renommer', icon: I.pencil, run: () => rename(c, 'Renommer la catégorie') },
    { label: 'Couverture depuis le téléphone', icon: I.phone, run: () => pickCover(c) }
  ];
  if (c.cover && db.media[c.cover]) list.push({ label: 'Ajuster la couverture', icon: I.cover, run: () => editCover(c, db.media[c.cover]) });
  if (c.cover) list.push({ label: 'Couverture automatique', icon: I.auto, run: () => { const old = c.cover; c.cover = null; gc([old]); save(); refreshAll(); } });
  list.push(
    { label: 'Importer un ZIP', icon: I.zip, run: () => importZip(c, null) },
    { label: 'Exporter en ZIP', icon: I.save, run: () => exportZip(c.name, catAlbums(c).flatMap(a => albumItems(a).map(m => zipEntry(m, a.name)))) }
  );
  return list;
}
async function runSheet(title, actions) {
  const acts = actions.filter(Boolean);
  const i = await sheet({ title, opts: acts });
  if (i != null) acts[i].run();
}
const catMenu = c => runSheet(c.name, catActions(c));

/* ================= Pile d'écrans ================= */
const stack = [];
function topScreen() { return stack.length ? stack[stack.length - 1] : tabEl(activeTab); }
function pushScreen(el) {
  const prev = topScreen();
  $('#app').appendChild(el);
  el.classList.add('push-in', 'pushed');
  if (prev._feed) { prev._feed.pause(); prev._feed.visible = false; }
  prev.classList.remove('returning'); prev.classList.add('under');
  setTimeout(() => prev.querySelectorAll('video').forEach(v => v.pause()), 480);
  stack.push(el);
  const close = () => {
    stack.splice(stack.indexOf(el), 1);
    const p = topScreen(); p.classList.remove('under'); p.classList.add('returning');
    p.querySelectorAll('video.cover-media').forEach(v => v.play().catch(() => {}));
    if (p._feed) { p._feed.visible = true; p._feed.dirty ? p._feed.refresh() : p._feed.resume(); }
    if (el._feed) el._feed.visible = false;
    el.classList.remove('push-in'); el.classList.add('push-out');
    el.querySelectorAll('video').forEach(v => v.pause());
    setTimeout(() => el.remove(), 430);
  };
  el._close = close;
  openLayer(close);
  const sc = el.querySelector('.scroller'), nav = el.querySelector('.nav');
  if (sc && nav) {
    let on = false, raf = 0;
    sc.addEventListener('scroll', () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; const v = sc.scrollTop > 44; if (v !== on) { on = v; nav.classList.toggle('scrolled', v); } });
    }, { passive: true });
  }
  el.querySelector('.back')?.addEventListener('click', () => dismissLayer(close));
}
function refreshLight() { renderHome(); stack.forEach(s => s._render && s._render()); }
function refreshAll() {
  refreshLight();
  if (typeof renderSearch === 'function') { renderSearch(); markFeedsDirty(); }
}

/* ================= Catégorie ================= */
function openCategory(c) {
  const el = h(`<section class="screen"><div class="scroller">
    <div class="nav"><button class="icon-btn glass back" aria-label="Retour">${I.back}</button><span class="title-sm"></span>
      <div class="right"><button class="icon-btn glass" data-act="menu" aria-label="Options">${I.more}</button></div></div>
    <h1 class="big-title"></h1><p class="sub"></p><div class="albums"></div></div>
    <button class="fab glass" data-act="new" aria-label="Nouvel album">${I.plus}</button></section>`);
  el._render = () => {
    phN = 0;
    const list = catAlbums(c);
    el.querySelector('.title-sm').textContent = c.name;
    el.querySelector('.big-title').textContent = c.name;
    el.querySelector('.sub').textContent = plural(list.length, 'album', 'albums');
    el.querySelector('.albums').innerHTML = list.length ? list.map(a => `<button class="album" data-id="${a.id}">
        <div class="thumb">${coverHTML(albumCover(a), !!a.cover && (db.media[a.cover] || {}).type === 'video', a)}</div>
        <p class="name">${esc(a.name)}</p><p class="count">${a.items.length}</p></button>`).join('')
      : `<div class="empty" style="grid-column:1/-1">${I.album}<b>Aucun album</b>Touchez + pour créer votre premier album.</div>`;
  };
  el._render();
  el.addEventListener('click', async e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'new') {
      const name = await dialog({ title: 'Nouvel album', msg: 'Choisissez un nom pour cet album.', input: true, ok: 'Créer' });
      if (!name) return;
      const a = { id: uid(), name, cat: c.id, cover: null, items: [], created: Date.now() };
      db.albums[a.id] = a; c.albums.push(a.id); save(); refreshAll();
      openAlbum(a);
      return;
    }
    if (act === 'menu') { catMenu(c); return; }
    const al = e.target.closest('.album');
    if (al) openAlbum(db.albums[al.dataset.id]);
  });
  longPress(el.querySelector('.albums'), '.album', t => {
    const a = db.albums[t.dataset.id];
    contextMenu(t.querySelector('.thumb'), { kind: 'album', title: a.name, actions: albumActions(a), open: () => openAlbum(a) });
  });
  pushScreen(el);
}

function albumActions(a, fromAlbum) {
  const list = [
    { label: 'Renommer', icon: I.pencil, run: () => rename(a, "Renommer l'album") },
    { label: `Type : ${a.kind ? KINDS[a.kind] : 'à définir'} (Influ / IRL)`, icon: I.selectI, run: () => pickKind(a) },
    { label: a.hidden ? 'Afficher dans les suggestions' : 'Masquer des suggestions', icon: I.selectI, run: () => { a.hidden = !a.hidden; save(); refreshAll(); } },
    { label: 'Couverture depuis le téléphone', icon: I.phone, run: () => pickCover(a) }
  ];
  if (a.cover && db.media[a.cover]) list.push({ label: 'Ajuster la couverture', icon: I.cover, run: () => editCover(a, db.media[a.cover]) });
  if (a.cover) list.push({ label: 'Couverture automatique', icon: I.auto, run: () => { const old = a.cover; a.cover = null; gc([old]); save(); refreshAll(); } });
  db.cats.filter(c => c.id !== a.cat).forEach(c => list.push({
    label: `Déplacer vers « ${c.name} »`, icon: I.move, run: () => {
      const from = catOf(a); if (from) from.albums = from.albums.filter(x => x !== a.id);
      a.cat = c.id; c.albums.push(a.id); save(); refreshAll(); toast(`Album déplacé vers « ${c.name} »`);
    }
  }));
  list.push({ label: 'Exporter en ZIP', icon: I.save, run: () => exportZip(a.name, albumItems(a).map(m => zipEntry(m))) });
  list.push(null, { label: "Supprimer l'album", icon: I.trash, danger: true, run: async () => {
    const ok = await dialog({ title: `Supprimer « ${a.name} » ?`, msg: `L'album et ${plural(a.items.length, 'élément', 'éléments')} iront dans la corbeille pendant ${TRASH_DAYS} jours.`, ok: 'Supprimer', danger: true });
    if (!ok) return;
    const c = catOf(a); if (c) c.albums = c.albums.filter(x => x !== a.id);
    trashList().unshift({ album: JSON.parse(JSON.stringify(a)), cat: c ? c.id : null, at: Date.now() });
    delete db.albums[a.id]; save();
    const top = topScreen(); if (top._album === a) dismissLayer(top._close);
    refreshAll(); toast('Album supprimé');
  } });
  return list;
}
const albumMenu = a => runSheet(a.name, albumActions(a));

/* ================= Album (grille façon Photos) ================= */
function openAlbum(a) {
  const el = h(`<section class="screen"><div class="scroller">
    <div class="nav"><button class="icon-btn glass back" aria-label="Retour">${I.back}</button>
      <button class="pill glass hidden" data-act="all">Tout sélectionner</button><span class="title-sm"></span>
      <div class="right"><button class="pill glass" data-act="select">Sélectionner</button>
      <button class="icon-btn glass" data-act="menu" aria-label="Options">${I.more}</button></div></div>
    <h1 class="big-title"></h1><p class="sub"></p>
    <div class="grid"></div><div class="grid-foot"></div></div>
    <button class="fab glass" data-act="add" aria-label="Importer">${I.plus}</button>
    <div class="toolbar glass hidden">
      <button class="tb-btn" data-act="s-save" aria-label="Télécharger">${I.save}</button>
      <button class="tb-btn" data-act="s-zip" aria-label="Exporter en ZIP">${I.zip}</button>
      <button class="tb-btn" data-act="s-move" aria-label="Déplacer">${I.move}</button>
      <button class="tb-btn" data-act="s-add" aria-label="Ajouter à un album">${I.addTo}</button>
      <button class="tb-btn" data-act="s-cover" aria-label="Couverture">${I.cover}</button>
      <button class="tb-btn danger" data-act="s-del" aria-label="Supprimer">${I.trash}</button>
    </div></section>`);
  el._album = a;
  const grid = el.querySelector('.grid'), sc = el.querySelector('.scroller');
  let items = [], selecting = false; const sel = new Set();
  el._render = () => {
    if (!db.albums[a.id]) return;
    items = viewItems(a);
    const all = albumItems(a), nAi = all.filter(m => m.ai).length;
    el.querySelector('.big-title').textContent = a.name;
    el.querySelector('.sub').textContent = countLabel(all);
    const k = kindOf(), seg = el.querySelector('.seg') || document.createElement('div');
    seg.dataset.k = k;
    seg.querySelectorAll('[data-kind]').forEach(b => b.classList.toggle('on', b.dataset.kind === k));
    grid.className = `grid c${db.settings.cols}${selecting ? ' selecting' : ''}`;
    const key = k + '|' + items.map(m => m.id + (m.fav ? '*' : '') + (m.ai ? '~' : '')).join(',');
    if (key !== el._key && !el._defer) {
      el._key = key;
      let month = '';
      grid.innerHTML = items.map((m, i) => {
        const mo = new Date(sortKey(m) || Date.now()).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
        const head = a.sort !== 'added' && mo !== month ? `<div class="mhead">${esc(mo)}</div>` : '';
        month = mo;
        return `${head}<div class="cell${sel.has(m.id) ? ' sel' : ''}" data-i="${i}">
      ${m.thumb ? `<img src="${fileSrc(m.thumb)}" loading="lazy" decoding="async" draggable="false" alt="">` : `<div class="cover-empty ph-${i % 4}">${I.photos}</div>`}
      ${m.type === 'video' ? `<span class="dur">${fmtDur(m.duration)}</span>` : ''}${m.fav ? `<span class="favb">${I.heartOn}</span>` : ''}<span class="check">${I.check}</span></div>`;
      }).join('');
      if (!items.length) grid.innerHTML = all.length
        ? `<div class="empty" style="grid-column:1/-1">${I.photos}<b>Aucun élément ${k === 'ai' ? 'IA' : 'Real'}</b>${k === 'ai' ? 'Sélectionnez des photos puis touchez « IA » pour les marquer.' : 'Tous les éléments de cet album sont marqués IA.'}</div>`
        : `<div class="empty" style="grid-column:1/-1">${I.photos}<b>Album vide</b>Touchez + pour importer des photos et des vidéos.</div>`;
    }
    el.querySelector('.grid-foot').textContent = items.length ? countLabel(items) : '';
    updateSelUI();
  };
  function updateSelUI() {
    const selBtn = el.querySelector('[data-act="select"]');
    selBtn.textContent = 'Annuler'; selBtn.classList.toggle('hidden', !selecting);
    const all = el.querySelector('[data-act="all"]');
    all.classList.toggle('hidden', !selecting || !items.length);
    all.textContent = items.length && sel.size === items.length ? 'Tout désélectionner' : 'Tout sélectionner';
    el.querySelector('.toolbar').classList.toggle('hidden', !selecting);
    el.querySelector('.fab').classList.toggle('hidden', selecting);
    el.querySelector('.back').classList.toggle('hidden', selecting);
    el.querySelector('[data-act="menu"]').classList.toggle('hidden', selecting);
    el.querySelector('.title-sm').textContent = a.name;
    el.querySelector('.title-sm').classList.toggle('hidden', selecting);
    el.querySelector('.big-title').textContent = selecting ? (sel.size ? plural(sel.size, 'sélectionné', 'sélectionnés') : 'Sélectionnez des éléments') : a.name;
    el.querySelector('.nav').classList.toggle('scrolled', sc.scrollTop > 44);
    el.querySelectorAll('.toolbar .tb-btn').forEach(b => b.disabled = !sel.size);
    el.querySelector('[data-act="s-cover"]').disabled = sel.size !== 1;

  }
  function setSelecting(on) {
    selecting = on; sel.clear();
    grid.classList.toggle('selecting', on);
    grid.querySelectorAll('.cell.sel').forEach(c => c.classList.remove('sel'));
    updateSelUI();
  }
  el._defer = albumItems(a).length > 48;
  el._render();
  if (el._defer) setTimeout(() => {
    el._defer = false; el._render();
    if (a.sort !== 'new') requestAnimationFrame(() => { sc.scrollTop = sc.scrollHeight; });
  }, 470);
  const selectAll = () => { setSelecting(true); items.forEach(m => sel.add(m.id)); paintSel(); };
  const paintSel = () => { grid.querySelectorAll('.cell').forEach(c => c.classList.toggle('sel', sel.has(items[+c.dataset.i].id))); updateSelUI(); };
  const selected = () => items.filter(m => sel.has(m.id));

  el.addEventListener('click', async e => {
    if (dragDone) { dragDone = false; return; }
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'select') { setSelecting(!selecting); return; }
    if (act === 'all') { if (sel.size === items.length) sel.clear(); else items.forEach(m => sel.add(m.id)); paintSel(); return; }
    if (act === 's-move' || act === 's-add') {
      const ids = selected().map(m => m.id);
      if (await moveMedia(ids, a, act === 's-add')) setSelecting(false);
      return;
    }
    if (act === 'menu') {
      runSheet(a.name, [
        items.length && { label: 'Tout sélectionner', icon: I.selectI, run: selectAll },
        { label: `Trier : ${SORTS[a.sort || 'old']}`, icon: I.sort, run: async () => {
          const keys = Object.keys(SORTS);
          const i = await sheet({ title: 'Trier les éléments', opts: keys.map(k => ({ label: (k === (a.sort || 'old') ? '✓  ' : '') + SORTS[k] })) });
          if (i == null) return;
          a.sort = keys[i]; save(); el._key = ''; el._render();
        } },
        ...albumActions(a)
      ]);
      return;
    }
    const kb = e.target.closest('[data-kind]');
    if (kb) { db.settings.kind = kb.dataset.kind; save(); el._render(); sc.scrollTo({ top: 0 }); return; }
    if (act === 's-ai') {
      const list = selected(); if (!list.length) return;
      const i = await sheet({ title: plural(list.length, 'élément', 'éléments'), opts: [{ label: 'Mentionner « IA »' }, { label: 'Mentionner « Real »' }] });
      if (i == null) return;
      list.forEach(m => { m.ai = i === 0; });
      save(); setSelecting(false); refreshAll();
      return;
    }
    if (act === 'add') {
      const i = await sheet({ title: 'Importer', opts: [{ label: 'Photos et vidéos' }, { label: 'Fichier ZIP' }] });
      if (i === 0) importInto(a); else if (i === 1) importZip(catOf(a), a);
      return;
    }
    if (act === 's-save') { flashSave(e.target.closest('[data-act]'), selected()); return; }
    if (act === 's-zip') { const list = selected(); setSelecting(false); exportZip(`${a.name} (${list.length})`, list.map(m => zipEntry(m))); return; }
    if (act === 's-cover') { const [id] = sel; await chooseCover(db.media[id], a); setSelecting(false); return; }
    if (act === 's-del') {
      const ids = [...sel];
      if (await deleteMedia(a, ids)) setSelecting(false);
      return;
    }
    const cell = e.target.closest('.cell'); if (!cell) return;
    const m = items[+cell.dataset.i];
    if (selecting) { sel.has(m.id) ? sel.delete(m.id) : sel.add(m.id); cell.classList.toggle('sel', sel.has(m.id)); updateSelUI(); }
    else openViewer(a, +cell.dataset.i, cell);
  });
  longPress(grid, '.cell', (cell, p) => {
    if (selecting) return;
    const i = +cell.dataset.i, m = items[i];
    navigator.vibrate && navigator.vibrate(12);
    setSelecting(true); sel.add(m.id); paintSel();
    drag = { touch: !!p.touch, x: p.x, y: p.y, lx: p.x, ly: p.y, start: i, val: true, base: new Set(sel), active: true };
    listenDrag(true);
    requestAnimationFrame(autoScroll);
  });

  // Sélection par glissement (comme Photos iOS)
  let drag = null, dragDone = false;
  grid.addEventListener('pointerdown', e => {
    if (!selecting) return;
    const cell = e.target.closest('.cell'); if (!cell) return;
    const i = +cell.dataset.i;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, start: i, val: !sel.has(items[i].id), base: new Set(sel), active: false };
  });
  const applyDrag = () => {
    const c = document.elementFromPoint(drag.lx, drag.ly)?.closest('.cell'); if (!c || !grid.contains(c)) return;
    const j = +c.dataset.i, lo = Math.min(drag.start, j), hi = Math.max(drag.start, j);
    sel.clear(); drag.base.forEach(x => sel.add(x));
    for (let k = lo; k <= hi; k++) drag.val ? sel.add(items[k].id) : sel.delete(items[k].id);
    paintSel();
  };
  const autoScroll = () => {
    if (!drag || !drag.active) return;
    const r = sc.getBoundingClientRect();
    const v = drag.ly < r.top + 110 ? -(r.top + 110 - drag.ly) / 6 : drag.ly > r.bottom - 110 ? (drag.ly - (r.bottom - 110)) / 6 : 0;
    if (v) { sc.scrollTop += v; applyDrag(); }
    requestAnimationFrame(autoScroll);
  };
  grid.addEventListener('pointermove', e => {
    if (!drag || (drag.touch ? true : drag.id !== undefined && e.pointerId !== drag.id)) return;
    drag.lx = e.clientX; drag.ly = e.clientY;
    if (!drag.active) {
      const dx = Math.abs(e.clientX - drag.x), dy = Math.abs(e.clientY - drag.y);
      if (dx > 7 && dx > dy) { drag.active = true; listenDrag(true); try { grid.setPointerCapture(e.pointerId); } catch (_) {} requestAnimationFrame(autoScroll); }
      else if (dy > 10) { drag = null; return; }
      else return;
    }
    applyDrag();
  });
  const onDragTouch = e => {
    if (!drag || !drag.active) return;
    e.preventDefault();
    if (drag.touch) { const t = e.touches[0]; drag.lx = t.clientX; drag.ly = t.clientY; applyDrag(); }
  };
  let dragListen = false;
  const listenDrag = on => {
    if (on === dragListen) return; dragListen = on;
    on ? grid.addEventListener('touchmove', onDragTouch, { passive: false }) : grid.removeEventListener('touchmove', onDragTouch);
  };
  const endDrag = () => { if (drag && drag.active) dragDone = true; drag = null; listenDrag(false); setTimeout(() => { dragDone = false; }, 350); };
  grid.addEventListener('pointerup', e => { if (drag && !drag.touch) endDrag(); });
  grid.addEventListener('pointercancel', e => { if (drag && !drag.touch) endDrag(); });
  grid.addEventListener('touchend', () => { if (drag && drag.touch) endDrag(); });
  grid.addEventListener('touchcancel', () => { if (drag && drag.touch) endDrag(); });
  pinchColumns(sc, grid);
  pushScreen(el);
  if (!el._defer && a.sort !== 'new') requestAnimationFrame(() => { sc.scrollTop = sc.scrollHeight; });
}

function pinchColumns(sc, grid) {
  let d0 = 0;
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  sc.addEventListener('touchstart', e => { if (e.touches.length === 2) d0 = dist(e.touches); }, { passive: true });
  sc.addEventListener('touchmove', e => {
    if (e.touches.length !== 2 || !d0) return;
    const r = dist(e.touches) / d0, order = [2, 3, 5];
    let i = order.indexOf(db.settings.cols);
    if (r > 1.3 && i > 0) i--; else if (r < 0.75 && i < order.length - 1) i++; else return;
    d0 = dist(e.touches);
    db.settings.cols = order[i]; save();
    grid.classList.remove('c2', 'c3', 'c5'); grid.classList.add('c' + order[i]);
  }, { passive: true });
  sc.addEventListener('touchend', () => { d0 = 0; }, { passive: true });
}

function longPress(root, sel, fn) {
  let t = 0, x = 0, y = 0, fired = false, cur = null;
  const clear = () => { clearTimeout(t); cur && cur.classList.remove('pressing'); cur = null; };
  const start = (tg, cx, cy, touch) => {
    clear(); fired = false; x = cx; y = cy; cur = tg;
    tg.classList.add('pressing');
    t = setTimeout(() => { fired = true; tg.classList.remove('pressing'); cur = null; fn(tg, { x, y, touch }); }, 420);
  };
  root.addEventListener('touchstart', e => {
    if (e.touches.length > 1) { clear(); return; }
    const tg = e.target.closest(sel); if (!tg) return;
    start(tg, e.touches[0].clientX, e.touches[0].clientY, true);
  }, { passive: true });
  root.addEventListener('touchmove', e => { const p = e.touches[0]; if (cur && Math.hypot(p.clientX - x, p.clientY - y) > 10) clear(); }, { passive: true });
  root.addEventListener('touchend', clear); root.addEventListener('touchcancel', clear);
  root.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') return; const tg = e.target.closest(sel); if (tg) start(tg, e.clientX, e.clientY, false); });
  root.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' && cur && Math.hypot(e.clientX - x, e.clientY - y) > 10) clear(); });
  root.addEventListener('pointerup', e => { if (e.pointerType !== 'touch') clear(); });
  root.addEventListener('scroll', clear, { passive: true, capture: true });
  root.addEventListener('click', e => { if (fired) { e.stopPropagation(); e.preventDefault(); fired = false; } }, true);
  root.addEventListener('contextmenu', e => e.preventDefault());
  root.addEventListener('dragstart', e => e.preventDefault());
}

/* ================= Actions sur les médias ================= */
let busyExternal = false, extT = 0;
const endExternal = () => { clearTimeout(extT); extT = setTimeout(() => { busyExternal = false; }, 900); };
async function importInto(a) {
  clearTimeout(extT); busyExternal = true;
  let sub;
  try {
    sub = await Vault.addListener('importProgress', p => toast(`Importation ${p.done}/${p.total}…`, 0));
    const r = await Vault.pickMedia({ multiple: true });
    const list = (r && r.items) || [];
    if (!list.length) return;
    const sources = list.map(m => m.source).filter(Boolean);
    list.forEach(m => { delete m.source; db.media[m.id] = m; a.items.push(m.id); });
    save(); refreshAll();
    toast(null);
    const top = topScreen().querySelector('.scroller'); if (top) requestAnimationFrame(() => top.scrollTo({ top: top.scrollHeight, behavior: 'smooth' }));
    if (sources.length) await offerGalleryDelete(sources);
  } catch (e) { toast(null); }
  finally { endExternal(); sub && sub.remove && sub.remove(); }
}

async function offerGalleryDelete(uris) {
  try { if (!(await Vault.canDeleteFromGallery()).available) return; } catch (e) { return; }
  const n = uris.length;
  const i = await sheet({
    title: n > 1 ? `${n} éléments importés dans Secret` : 'Importé dans Secret',
    msg: n > 1 ? 'Supprimer les originaux de la galerie du téléphone ?' : "Supprimer l'original de la galerie du téléphone ?",
    opts: [{ label: n > 1 ? `Supprimer les ${n} originaux` : "Supprimer l'original", danger: true }, { label: 'Garder dans la galerie' }]
  });
  if (i !== 0) return;
  clearTimeout(extT); busyExternal = true;
  try { await Vault.deleteFromGallery({ uris }); } catch (e) {}
  finally { endExternal(); }
}

const safeName = n => String(n || '').replace(/[\\/:*?"<>|]/g, '_').trim() || 'Album';
function zipEntry(m, folder) {
  const ext = (m.path.match(/\.[a-z0-9]+$/i) || [''])[0];
  let name = m.name || (m.id.slice(0, 8) + ext);
  if (!/\.[a-z0-9]+$/i.test(name)) name += ext;
  return { path: m.path, name: (folder ? safeName(folder) + '/' : '') + safeName(name), time: m.taken || m.added || 0 };
}

async function importZip(cat, album) {
  if (!isNative) { toast('Disponible sur Android'); return; }
  clearTimeout(extT); busyExternal = true;
  let sub;
  try {
    sub = await Vault.addListener('zipProgress', p => toast(`Importation ${p.done}…`, 0));
    const r = await Vault.importZip();
    const list = (r && r.items) || [];
    if (!list.length) { if (r && r.zipName != null) toast('Aucune photo ou vidéo dans ce ZIP'); return; }
    let albumsTouched = 0;
    const add = (a, m) => { delete m.folder; db.media[m.id] = m; a.items.push(m.id); };
    if (album) list.forEach(m => add(album, m));
    else {
      const groups = new Map();
      list.forEach(m => { const k = m.folder || r.zipName || 'Import'; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(m); });
      for (const [name, ms] of groups) {
        let a = catAlbums(cat).find(x => x.name === name);
        if (!a) { a = { id: uid(), name, cat: cat.id, cover: null, items: [], created: Date.now() }; db.albums[a.id] = a; cat.albums.push(a.id); }
        ms.forEach(m => add(a, m)); albumsTouched++;
      }
    }
    save(); refreshAll();
    toast(`${plural(list.length, 'élément importé', 'éléments importés')}${albumsTouched ? ` dans ${plural(albumsTouched, 'album', 'albums')}` : ''}`, 2600);
  } catch (e) { toast('ZIP illisible'); }
  finally { endExternal(); sub && sub.remove && sub.remove(); }
}

async function exportZip(name, entries) {
  if (!isNative) { toast('Disponible sur Android'); return; }
  if (!entries.length) { toast('Rien à exporter'); return; }
  clearTimeout(extT); busyExternal = true;
  let sub;
  try {
    sub = await Vault.addListener('zipProgress', p => toast(`Export ${p.done}/${p.total}…`, 0));
    const r = await Vault.exportZip({ name: safeName(name), entries });
    toast(`${r.name} enregistré dans Téléchargements/Secret`, 3200);
  } catch (e) { toast("Échec de l'export"); }
  finally { endExternal(); sub && sub.remove && sub.remove(); }
}

async function saveMany(list) {
  if (!list.length) return 0;
  clearTimeout(extT); busyExternal = true;
  let ok = 0;
  for (const m of list) {
    if (list.length > 1) toast(`Téléchargement ${ok + 1}/${list.length}…`, 0);
    try { await Vault.saveToGallery({ path: m.path, mime: m.mime }); ok++; } catch (e) {}
  }
  endExternal();
  toast(null);
  return ok;
}

async function deleteMedia(a, ids) {
  if (!ids.length) return false;
  const ok = await dialog({ title: ids.length > 1 ? `Supprimer ${ids.length} éléments ?` : 'Supprimer cet élément ?', msg: `Ils iront dans la corbeille pendant ${TRASH_DAYS} jours (Réglages → Corbeille).`, ok: 'Supprimer', danger: true });
  if (!ok) return false;
  a.items = a.items.filter(x => !ids.includes(x));
  const now = Date.now();
  ids.forEach(id => { if (db.media[id]) trashList().unshift({ id, from: a.id, at: now }); });
  save(); refreshAll();
  return true;
}

async function chooseCover(m, a) {
  if (!m) return;
  const c = catOf(a);
  const i = await sheet({ title: 'Utiliser comme couverture', opts: [{ label: `Couverture de l'album « ${a.name} »` }, { label: `Couverture de « ${c ? c.name : 'la catégorie'} »` }] });
  if (i == null) return;
  const target = i === 0 ? a : c; if (!target) return;
  const old = target.cover; target.cover = m.id; target.coverPos = null;
  if (old && old !== m.id) gc([old]);
  save(); refreshAll();
  await editCover(target, m);
}

/* Éditeur de couverture : glisser pour placer, pincer/curseur pour zoomer, extrait vidéo en boucle */
function editCover(target, m) {
  return new Promise(res => {
    if (!target || !m) { res(false); return; }
    const p = Object.assign({ x: 50, y: 50, z: 1 }, posOf(target, m) || {});
    if (m.type === 'video' && p.t == null) p.t = 0;
    const isV = m.type === 'video';
    const src = fileSrc(isV ? m.path : (m.preview || m.path));
    const el = h(`<div class="cedit">
      <div class="ce-top"><button class="pill glass" data-ce="cancel">Annuler</button><b>Ajuster la couverture</b><button class="pill ce-ok" data-ce="ok">OK</button></div>
      <div class="ce-stage">${isV ? `<video class="ce-m" src="${src}" muted loop playsinline autoplay preload="auto"></video>` : `<img class="ce-m" src="${src}" alt="" draggable="false">`}<i class="ce-ring"></i></div>
      <p class="ce-hint">Glissez pour placer · pincez pour zoomer</p>
      <label class="ce-row"><span>Zoom</span><input type="range" class="ce-z" min="1" max="4" step="0.01" value="${p.z}"></label>
      ${isV ? `<label class="ce-row"><span>Extrait (GIF ${GIF_LEN} s)</span><input type="range" class="ce-t" min="0" max="0" step="0.1" value="${p.t}"></label>` : ''}
    </div>`);
    $('#layer').appendChild(el);
    const stage = el.querySelector('.ce-stage'), media = el.querySelector('.ce-m'), zIn = el.querySelector('.ce-z'), tIn = el.querySelector('.ce-t');
    const apply = () => {
      media.style.objectPosition = `${p.x}% ${p.y}%`;
      media.style.transformOrigin = `${p.x}% ${p.y}%`;
      media.style.transform = `scale(${p.z})`;
      if (isV) { media.dataset.t0 = p.t; media.dataset.len = GIF_LEN; }
    };
    apply();
    requestAnimationFrame(() => el.classList.add('show'));
    if (isV) media.addEventListener('loadedmetadata', () => { tIn.max = Math.max(0, (media.duration || 0) - GIF_LEN).toFixed(1); tIn.value = p.t; media.currentTime = p.t; });
    // Glisser / pincer
    const P = new Map(); let g = null;
    const overflow = () => {
      const W = stage.clientWidth, nw = media.naturalWidth || media.videoWidth || W, nh = media.naturalHeight || media.videoHeight || W;
      const k = Math.max(W / nw, W / nh);
      return { ox: Math.max(1, nw * k - W) + W * (p.z - 1), oy: Math.max(1, nh * k - W) + W * (p.z - 1) };
    };
    stage.addEventListener('pointerdown', e => {
      stage.setPointerCapture(e.pointerId); P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const pts = [...P.values()];
      g = pts.length === 2 ? { d: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), z: p.z } : { x: e.clientX, y: e.clientY, px: p.x, py: p.y };
    });
    stage.addEventListener('pointermove', e => {
      if (!P.has(e.pointerId) || !g) return;
      P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const pts = [...P.values()];
      if (pts.length === 2 && g.d) { p.z = clamp(g.z * Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) / g.d, 1, 4); zIn.value = p.z; }
      else if (pts.length === 1 && g.px != null) {
        const o = overflow();
        p.x = clamp(g.px - (e.clientX - g.x) / o.ox * 100, 0, 100);
        p.y = clamp(g.py - (e.clientY - g.y) / o.oy * 100, 0, 100);
      }
      apply();
    });
    const up = e => { P.delete(e.pointerId); const pts = [...P.values()]; g = pts.length === 1 ? { x: pts[0].x, y: pts[0].y, px: p.x, py: p.y } : null; };
    stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
    zIn.addEventListener('input', () => { p.z = +zIn.value; apply(); });
    if (tIn) tIn.addEventListener('input', () => { p.t = +tIn.value; apply(); media.currentTime = p.t; media.play().catch(() => {}); });
    let done = false, ok = false;
    const close = () => {
      if (done) return; done = true;
      if (ok) { target.coverPos = { x: +p.x.toFixed(1), y: +p.y.toFixed(1), z: +p.z.toFixed(2), ...(isV ? { t: +p.t.toFixed(1) } : {}) }; save(); homeKey = ''; refreshAll(); }
      el.classList.remove('show');
      setTimeout(() => { if (isV) { media.pause(); media.removeAttribute('src'); media.load(); } el.remove(); }, 300);
      res(ok);
    };
    openLayer(close);
    el.addEventListener('click', e => { const b = e.target.closest('[data-ce]'); if (!b) return; ok = b.dataset.ce === 'ok'; dismissLayer(close); });
  });
}

function mediaActions(m, a, onSelect) {
  const list = [
    { label: 'Enregistrer dans la galerie', icon: I.save, run: () => saveMany([m]) },
    { label: 'Déplacer vers un album', icon: I.move, run: () => moveMedia([m.id], a, false) },
    { label: 'Ajouter à un album', icon: I.addTo, run: () => moveMedia([m.id], a, true) },
    { label: 'Utiliser comme couverture', icon: I.cover, run: () => chooseCover(m, a) },
  ];
  if (onSelect) list.push({ label: 'Sélectionner', icon: I.selectI, run: onSelect });
  list.push(null, { label: 'Supprimer', icon: I.trash, danger: true, run: () => deleteMedia(a, [m.id]) });
  return list;
}

async function moveMedia(ids, from, copy) {
  if (!ids.length) return false;
  const to = await pickAlbum(copy ? 'Ajouter à un album' : 'Déplacer vers un album', from);
  if (!to) return false;
  ids.forEach(id => { if (!to.items.includes(id)) to.items.push(id); });
  if (!copy) from.items = from.items.filter(x => !ids.includes(x));
  save(); refreshAll();
  toast(`${plural(ids.length, 'élément', 'éléments')} ${copy ? 'ajouté' : 'déplacé'}${ids.length > 1 ? 's' : ''} vers « ${to.name} »`);
  if (V && !copy) {
    V.items = viewItems(V.a);
    if (!V.items.length) dismissLayer(closeViewer);
    else { V.idx = Math.min(V.idx, V.items.length - 1); resetZoom(); renderSlides(false); }
  }
  return true;
}

function pickAlbum(title, from) {
  return new Promise(res => {
    const L = $('#layer');
    const bd = h('<div class="backdrop"></div>');
    const rows = db.cats.map(c => {
      const al = catAlbums(c).filter(x => x !== from);
      return `<p class="phead">${esc(c.name)}</p>` + (al.length ? al.map(x => `<button class="prow" data-id="${x.id}">
        <span class="th">${coverHTML(albumCover(x), false)}</span><span class="pn"><b>${esc(x.name)}</b><small>${x.items.length}</small></span></button>`).join('')
        : '<p class="pnone">Aucun autre album</p>');
    }).join('');
    const sh = h(`<div class="sheet picker"><div class="group glass"><div class="head"><b>${esc(title)}</b></div>
      <div class="plist"><button class="prow new" data-new="1"><span class="th">${I.plus}</span><span class="pn"><b>Nouvel album…</b></span></button>${rows}</div></div>
      <div class="group glass"><button class="opt cancel" data-x="1">Annuler</button></div></div>`);
    L.append(bd, sh);
    requestAnimationFrame(() => requestAnimationFrame(() => { bd.classList.add('show'); sh.classList.add('show'); }));
    let result = null, done = false, creating = false;
    const close = () => {
      if (done) return; done = true;
      bd.classList.remove('show'); sh.classList.remove('show');
      setTimeout(() => { bd.remove(); sh.remove(); }, 420);
      if (!creating) res(result);
    };
    openLayer(close);
    bd.onclick = () => dismissLayer(close);
    sh.onclick = async e => {
      if (e.target.closest('[data-x]')) { dismissLayer(close); return; }
      if (e.target.closest('[data-new]')) {
        creating = true; dismissLayer(close);
        const name = await dialog({ title: 'Nouvel album', input: true, ok: 'Créer' });
        if (!name) { res(null); return; }
        const c = catOf(from) || db.cats[0];
        const na = { id: uid(), name, cat: c.id, cover: null, items: [], created: Date.now() };
        db.albums[na.id] = na; c.albums.push(na.id); save();
        res(na); return;
      }
      const r = e.target.closest('[data-id]'); if (!r) return;
      result = db.albums[r.dataset.id]; dismissLayer(close);
    };
  });
}

/* ================= Menu contextuel (appui long, style iOS) ================= */
function contextMenu(src, { kind, media, title, actions, open }) {
  const L = $('#layer');
  const vw = innerWidth, vh = innerHeight;
  const cs = getComputedStyle(document.documentElement);
  const sat = parseFloat(cs.getPropertyValue('--safe-area-inset-top')) || 0;
  const sab = parseFloat(cs.getPropertyValue('--safe-area-inset-bottom')) || 0;
  const r = src.getBoundingClientRect();
  const acts = actions;
  const bd = h('<div class="ctx-bd"></div>');
  const pv = h('<div class="ctx-prev"></div>');
  let pw, ph, ratio = 1;
  if (kind === 'media') {
    const img = src.querySelector('img');
    if (img && img.naturalWidth) ratio = img.naturalWidth / img.naturalHeight;
    pv.innerHTML = media.type === 'video'
      ? `<video src="${fileSrc(media.path)}" ${media.thumb ? `poster="${fileSrc(media.thumb)}"` : ''} muted autoplay loop playsinline></video>`
      : `<img src="${fileSrc(media.thumb || media.path)}" alt="">`;
    if (media.type === 'image') { const full = new Image(); full.onload = () => { const i = pv.querySelector('img'); if (i) i.src = full.src; }; full.src = fileSrc(media.path); }
    pw = Math.min(vw - 48, 360); ph = pw / ratio;
    const maxH = vh * 0.48; if (ph > maxH) { ph = maxH; pw = ph * ratio; }
  } else {
    pv.innerHTML = src.innerHTML;
    pv.querySelectorAll('.more,.go').forEach(x => x.remove());
    ratio = r.width / r.height;
    pw = Math.min(kind === 'cat' ? vw - 32 : 230, r.width * 1.08); ph = pw / ratio;
    const maxH = vh * 0.38; if (ph > maxH) { ph = maxH; pw = Math.min(vw - 32, ph * ratio); }
  }
  const menu = h(`<div class="ctx-menu glass">${title ? `<div class="ctx-title">${esc(title)}</div>` : ''}${acts.map((x, i) => x ? `<button class="ctx-item ${x.danger ? 'danger' : ''}" data-i="${i}"><span>${esc(x.label)}</span>${x.icon || ''}</button>` : '<div class="ctx-sep"></div>').join('')}</div>`);
  pv.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(src).borderRadius}`;
  L.append(bd, pv, menu);
  const mw = Math.min(290, vw - 32); menu.style.width = mw + 'px';
  const mh = menu.offsetHeight;
  const total = ph + 14 + mh;
  let top = clamp((vh - total) / 2, sat + 16, Math.max(sat + 16, vh - sab - 16 - total));
  const left = (vw - pw) / 2;
  const mLeft = clamp(r.left + r.width / 2 - mw / 2, 16, vw - 16 - mw);
  menu.style.cssText = `left:${kind === 'media' ? (vw - mw) / 2 : mLeft}px;top:${top + ph + 14}px;width:${mw}px`;
  navigator.vibrate && navigator.vibrate(10);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    bd.classList.add('show'); menu.classList.add('show'); pv.classList.add('lift');
    pv.style.left = left + 'px'; pv.style.top = top + 'px'; pv.style.width = pw + 'px'; pv.style.height = ph + 'px';
    pv.style.borderRadius = kind === 'cat' ? '30px' : '16px';
  }));
  let done = false;
  const close = (fast) => {
    if (done) return; done = true;
    bd.classList.remove('show'); menu.classList.remove('show');
    if (fast) pv.classList.add('fade');
    else { pv.style.left = r.left + 'px'; pv.style.top = r.top + 'px'; pv.style.width = r.width + 'px'; pv.style.height = r.height + 'px'; pv.classList.remove('lift'); }
    setTimeout(() => { pv.querySelectorAll('video').forEach(v => v.pause()); bd.remove(); pv.remove(); menu.remove(); }, 380);
  };
  let fast = false;
  const closer = () => close(fast);
  openLayer(closer);
  bd.onclick = () => dismissLayer(closer);
  pv.onclick = () => { if (done) return; fast = true; dismissLayer(closer); setTimeout(open, 60); };
  menu.onclick = e => {
    const b = e.target.closest('[data-i]'); if (!b || done) return;
    const act = acts[+b.dataset.i];
    fast = true; dismissLayer(closer);
    setTimeout(() => act.run(), 120);
  };
}

/* ================= Visionneuse (façon Photos iOS) ================= */
let V = null, closeAnimT = 0;
const isVid = e => e && e.tagName === 'VIDEO';
function openViewer(a, idx, cell) {
  const el = $('#viewer');
  clearTimeout(closeAnimT);
  el.innerHTML = `<div class="v-bg"></div><div class="track"></div>
    <div class="v-top">
      <button class="icon-btn glass" data-act="close" aria-label="Retour">${I.back}</button>
      <div class="v-date glass"><b></b><small></small></div>
      <button class="icon-btn glass" data-act="more" aria-label="Plus">${I.more}</button>
    </div>
    <div class="v-bottom">
      <div class="vctl glass hidden">
        <button class="tb-btn" data-act="play" aria-label="Lecture">${I.pause}</button>
        <span class="time t-cur">0:00</span>
        <div class="scrub"><div class="bar"><div class="fill"></div><div class="knob"></div></div></div>
        <span class="time t-dur">0:00</span>
        <button class="tb-btn" data-act="mute" aria-label="Son">${I.sound}</button>
        <button class="tb-btn" data-act="loop" aria-label="Lecture en boucle">${I.loop}</button>
      </div>
      <div class="film"><div class="film-in"></div></div>
      <div class="v-bar">
        <button class="icon-btn glass big" data-act="save" aria-label="Télécharger">${I.save}</button>
        <div class="v-mid glass">
          <button class="tb-btn" data-act="fav" aria-label="Favori">${I.heart}</button>
          <button class="tb-btn" data-act="info" aria-label="Infos">${I.info}</button>
          <button class="tb-btn" data-act="cover" aria-label="Couverture">${I.cover}</button>
        </div>
        <button class="icon-btn glass big" data-act="del" aria-label="Supprimer">${I.trash}</button>
      </div>
    </div>`;
  filmReset();
  document.querySelectorAll('#app video.cover-media').forEach(x => x.pause());
  V = { el, a, openedAt: performance.now(), items: viewItems(a), idx, slides: new Map(), s: 1, tx: 0, ty: 0, chrome: true, muted: false };
  el.classList.remove('hidden', 'chromeless', 'closing');
  el.style.background = '';
  buildFilm();
  renderSlides(false);
  openLayer(closeViewer);
  heroOpen(cell);
}

function fitRect(box, nw, nh) {
  const f = Math.min(box.width / nw, box.height / nh), w = nw * f, h = nh * f;
  return { left: box.left + (box.width - w) / 2, top: box.top + (box.height - h) / 2, width: w, height: h };
}
function ghost(src, r) {
  const g = document.createElement('img');
  g.className = 'v-ghost'; g.src = src;
  Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  return g;
}
function heroOpen(cell) {
  const img = cell && cell.querySelector('img');
  const el = V.el;
  if (!img || !img.naturalWidth) { el.classList.add('opening'); setTimeout(() => el.classList.remove('opening'), 320); return; }
  const from = cell.getBoundingClientRect();
  const to = fitRect({ left: 0, top: 0, width: el.clientWidth, height: el.clientHeight }, img.naturalWidth, img.naturalHeight);
  const g = ghost(img.src, from);
  el.appendChild(g); el.classList.add('hero');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    el.classList.add('hero-in');
    Object.assign(g.style, { left: to.left + 'px', top: to.top + 'px', width: to.width + 'px', height: to.height + 'px', borderRadius: '0' });
  }));
  const slideImg = curEl();
  const ready = slideImg && slideImg.tagName === 'IMG' && slideImg.decode ? Promise.race([slideImg.decode().catch(() => {}), sleep(700)]) : Promise.resolve();
  Promise.all([sleep(400), ready]).then(() => { el.classList.remove('hero', 'hero-in'); requestAnimationFrame(() => g.remove()); });
}
function closeViewer() {
  if (!V) return;
  const v = V; V = null;
  const el = v.el, m = v.items[v.idx], slide = v.slides.get(m && m.id);
  const media = slide && slide.querySelector('img,video');
  const grid = topScreen().querySelector('.grid');
  const cell = grid && grid.querySelector(`.cell[data-i="${v.idx}"]`);
  const cimg = cell && cell.querySelector('img');
  Bars && Bars.show().catch(() => {});
  setTimeout(() => topScreen().querySelectorAll('video.cover-media').forEach(x => x.play().catch(() => {})), 420);
  const cleanup = () => {
    v.slides.forEach(s => { const x = s.querySelector('video'); if (x) { x.pause(); x.removeAttribute('src'); x.load(); } });
    el.classList.add('hidden'); el.classList.remove('closing', 'chromeless'); el.innerHTML = ''; el.style.background = '';
  };
  const nw = media && (media.naturalWidth || media.videoWidth), nh = media && (media.naturalHeight || media.videoHeight);
  if (!cimg || !nw) { el.classList.add('closing'); closeAnimT = setTimeout(cleanup, 260); return; }
  cell.scrollIntoView({ block: 'nearest' });
  const from = fitRect(slide.getBoundingClientRect(), nw, nh), to = cell.getBoundingClientRect();
  const g = ghost(cimg.src, from);
  if (!isVid(media)) g.src = media.currentSrc || media.src;
  el.appendChild(g);
  el.classList.add('closing', 'hero');
  slide.style.visibility = 'hidden';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    Object.assign(g.style, { left: to.left + 'px', top: to.top + 'px', width: to.width + 'px', height: to.height + 'px' });
  }));
  closeAnimT = setTimeout(cleanup, 400);
}
const curMedia = () => V && V.items[V.idx];
const curSlide = () => V && V.slides.get(V.items[V.idx]?.id);
const curEl = () => { const s = curSlide(); return s && s.querySelector('img,video'); };

function makeSlide(m) {
  const s = document.createElement('div');
  s.className = 'slide';
  if (m.type === 'video') {
    s.innerHTML = `<video class="vfade" src="${fileSrc(m.path)}" playsinline preload="metadata"></video>${m.thumb ? `<img class="vposter" src="${fileSrc(m.thumb)}" alt="" draggable="false">` : ''}`;
  } else {
    s.innerHTML = `<img src="${fileSrc(m.preview || m.path)}" decoding="async" alt="" draggable="false">`;
  }
  return s;
}
function renderSlides(anim, dx = 0, fromFilm) {
  const keep = new Set();
  const track = V.el.querySelector('.track');
  for (let i = V.idx - 1; i <= V.idx + 1; i++) {
    const m = V.items[i]; if (!m) continue;
    keep.add(m.id);
    let s = V.slides.get(m.id);
    if (!s) { s = makeSlide(m); V.slides.set(m.id, s); track.appendChild(s); }
    s.classList.toggle('anim', !!anim);
    s.style.transform = `translateX(calc(${(i - V.idx) * 100}% + ${(i - V.idx) * 14}px + ${dx}px))`;
  }
  V.slides.forEach((s, id) => {
    if (keep.has(id)) return;
    const v = s.querySelector('video'); if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    s.remove(); V.slides.delete(id);
  });
  V.slides.forEach((s, id) => {
    const v = s.querySelector('video'); if (!v) return;
    if (id !== curMedia().id) { v.pause(); v.preload = 'none'; } else v.preload = 'auto';
  });
  fetchPreviews();
  if (!dx) updateViewerChrome(fromFilm);
}

/* Pellicule de miniatures */
function buildFilm() {
  const inner = V.el.querySelector('.film-in');
  inner.innerHTML = V.items.map((m, i) => `<button class="ft" data-fi="${i}">${m.thumb ? `<img src="${fileSrc(m.thumb)}" loading="lazy" decoding="async" alt="">` : ''}</button>`).join('');
  V.el.querySelector('.film').classList.toggle('hidden', V.items.length < 2);
}
function centerFilm(smooth) {
  const film = V.el.querySelector('.film'), t = film.querySelector(`[data-fi="${V.idx}"]`); if (!t) return;
  film.querySelectorAll('.ft.on').forEach(x => x !== t && x.classList.remove('on'));
  t.classList.add('on');
  const target = t.offsetLeft + 24 - film.clientWidth / 2;
  const instant = !smooth || !V.filmReady || Math.abs(film.scrollLeft - target) > film.clientWidth * 1.5;
  V.filmReady = true;
  if (instant) film.scrollLeft = target; else film.scrollTo({ left: target, behavior: 'smooth' });
}
let filmReset = () => {};
(function filmGestures() {
  const el = $('#viewer');
  let user = false, raf = 0, last = -1, still = 0;
  const film = () => el.querySelector('.film');
  const pick = () => {
    const f = film(); if (!f || !V || performance.now() - V.openedAt < 600) return;
    const mid = f.scrollLeft + f.clientWidth / 2;
    let best = V.idx, bd = 1e9;
    f.querySelectorAll('.ft').forEach(t => { const d = Math.abs(t.offsetLeft + t.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = +t.dataset.fi; } });
    if (best !== V.idx) {
      const v = curEl(); if (isVid(v)) v.pause();
      resetZoom(); V.idx = best; renderSlides(false, 0, true);
    }
  };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; user = false; const f = film(); f && f.classList.remove('scrubbing'); };
  filmReset = stop;
  // Suivi de l'inertie après le relâchement : uniquement après un geste réel sur la pellicule
  const momentum = () => {
    const f = film(); if (!f || !V || !user) { stop(); return; }
    pick();
    if (Math.abs(f.scrollLeft - last) < 0.5) still++; else still = 0;
    last = f.scrollLeft;
    if (still > 6) { stop(); centerFilm(true); return; }
    raf = requestAnimationFrame(momentum);
  };
  el.addEventListener('touchstart', e => {
    if (!V || !e.target.closest('.film')) return;
    cancelAnimationFrame(raf); raf = 0;
    user = true; film().classList.add('scrubbing');
  }, { passive: true });
  el.addEventListener('touchmove', e => { if (user && V) pick(); }, { passive: true });
  const release = () => { if (!user) return; last = -1; still = 0; raf = requestAnimationFrame(momentum); };
  el.addEventListener('touchend', release, { passive: true });
  el.addEventListener('touchcancel', release, { passive: true });
  el.addEventListener('click', e => {
    const t = e.target.closest('.ft'); if (!t || !V) return;
    const i = +t.dataset.fi; if (i === V.idx) return;
    const v = curEl(); if (isVid(v)) v.pause();
    resetZoom(); V.idx = i; renderSlides(false);
  });
})();

function updateViewerChrome(fromFilm) {
  const m = curMedia(); if (!m) return;
  const d = new Date(m.taken || m.added);
  const day = d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  V.el.querySelector('.v-date b').textContent = day;
  V.el.querySelector('.v-date small').textContent = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const fav = V.el.querySelector('[data-act="fav"]');
  fav.innerHTML = m.fav ? I.heartOn : I.heart; fav.classList.toggle('faved', !!m.fav);
  const ctl = V.el.querySelector('.vctl');
  ctl.classList.toggle('hidden', m.type !== 'video');
  V.el.querySelector('[data-act="loop"]').classList.toggle('on', db.settings.loop);
  V.el.querySelector('[data-act="mute"]').innerHTML = V.muted ? I.mute : I.sound;
  if (!fromFilm) centerFilm(true);
  else { const f = V.el.querySelector('.film'); f.querySelectorAll('.ft.on').forEach(x => x.classList.remove('on')); f.querySelector(`[data-fi="${V.idx}"]`)?.classList.add('on'); }
  if (m.type === 'video') bindVideo();
}
function bindVideo() {
  const v = curEl(); if (!isVid(v)) return;
  v.loop = db.settings.loop; v.muted = V.muted;
  if (v._bound) { v.play().catch(() => {}); return; }
  v._bound = true;
  const ctl = V.el.querySelector('.vctl');
  const fill = ctl.querySelector('.fill'), knob = ctl.querySelector('.knob');
  const bar = ctl.querySelector('.bar'), tCur = ctl.querySelector('.t-cur'), tDur = ctl.querySelector('.t-dur'), pb = ctl.querySelector('[data-act="play"]');
  let lastSec = -1, lastPaused = null, lastT = 0;
  const tick = now => {
    if (!V || curEl() !== v) return;
    if (!now || now - lastT > 90) {
      lastT = now || 0;
      const p = v.duration ? v.currentTime / v.duration : 0;
      fill.style.transform = `scaleX(${p})`; knob.style.transform = `translateX(${p * bar.clientWidth}px)`;
      const sec = Math.floor(v.currentTime);
      if (sec !== lastSec) { lastSec = sec; tCur.textContent = fmtDur(v.currentTime); tDur.textContent = fmtDur(v.duration); }
      if (v.paused !== lastPaused) { lastPaused = v.paused; pb.innerHTML = v.paused ? I.play : I.pause; }
    }
    if (!v.paused) requestAnimationFrame(tick);
  };
  v._tick = tick;
  ['play', 'pause', 'loadedmetadata', 'seeked', 'timeupdate', 'ended'].forEach(ev => v.addEventListener(ev, tick));
  v.play().catch(() => tick());
}

async function flashSave(btn, list) {
  if (!btn || btn.classList.contains('busy')) return;
  btn.classList.remove('done', 'fail'); btn.classList.add('busy');
  const ok = await saveMany(list);
  btn.classList.remove('busy'); btn.classList.add(ok === list.length ? 'done' : 'fail');
  navigator.vibrate && navigator.vibrate(ok === list.length ? 15 : [30, 40, 30]);
  setTimeout(() => btn.classList.remove('done', 'fail'), 1400);
}

function viewerAction(act, btn) {
  const m = curMedia(); if (!m) return;
  const v = curEl();
  if (act === 'close') dismissLayer(closeViewer);
  else if (act === 'play' && isVid(v)) { v.paused ? v.play().catch(() => {}) : v.pause(); }
  else if (act === 'mute') { V.muted = !V.muted; if (isVid(v)) v.muted = V.muted; updateViewerChrome(true); }
  else if (act === 'loop') {
    db.settings.loop = !db.settings.loop; save();
    if (isVid(v)) v.loop = db.settings.loop;
    updateViewerChrome(true);
  }
  else if (act === 'fav') {
    m.fav = !m.fav; save(); updateViewerChrome(true);
    btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');
    refreshLight();
  }
  else if (act === 'info') {
    const d = new Date(m.taken || m.added);
    const lines = [
      d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ' · ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      m.name || '',
      m.type === 'video' ? `Vidéo · ${fmtDur(m.duration)}` : 'Photo',
      `Album : ${V.a.name}`
    ].filter(Boolean);
    sheet({ title: 'Informations', msg: lines.join('\n'), opts: [] });
  }
  else if (act === 'more') runSheet('', mediaActions(m, V.a).filter(x => x && x.icon !== I.save && x.icon !== I.trash && x.icon !== I.cover));
  else if (act === 'save') flashSave(btn, [m]);
  else if (act === 'cover') chooseCover(m, V.a);
  else if (act === 'del') {
    const a = V.a;
    deleteMedia(a, [m.id]).then(ok => {
      if (!ok || !V) return;
      const s = V.slides.get(m.id); if (s) { s.remove(); V.slides.delete(m.id); }
      V.items = viewItems(a);
      if (!V.items.length) { dismissLayer(closeViewer); return; }
      V.idx = Math.min(V.idx, V.items.length - 1);
      buildFilm(); resetZoom(); renderSlides(false);
    });
  }
}

function setChrome(on) {
  V.chrome = on;
  V.el.classList.toggle('chromeless', !on);
  if (Bars) (on ? Bars.show() : Bars.hide()).catch(() => {});
}
function resetZoom(anim) {
  V.s = 1; V.tx = 0; V.ty = 0; applyZoom(anim);
}
function applyZoom(anim) {
  const e = curEl(); if (!e) return;
  e.style.transition = anim ? 'transform .3s cubic-bezier(.32,.72,0,1)' : 'none';
  e.style.transform = V.s === 1 && !V.tx && !V.ty ? '' : `translate(${V.tx}px,${V.ty}px) scale(${V.s})`;
}
function clampPan() {
  const e = curEl(); if (!e) return;
  const w = V.el.clientWidth, hh = V.el.clientHeight;
  const nw = e.naturalWidth || e.videoWidth || w, nh = e.naturalHeight || e.videoHeight || hh;
  const fit = Math.min(w / nw, hh / nh), cw = nw * fit, ch = nh * fit, ox = (w - cw) / 2, oy = (hh - ch) / 2, s = V.s;
  V.tx = cw * s >= w ? clamp(V.tx, w - (ox + cw) * s, -ox * s) : (w - cw * s) / 2 - ox * s;
  V.ty = ch * s >= hh ? clamp(V.ty, hh - (oy + ch) * s, -oy * s) : (hh - ch * s) / 2 - oy * s;
}
function zoomAt(px, py, ns) {
  ns = clamp(ns, 1, 5);
  V.tx = px - (px - V.tx) * (ns / V.s);
  V.ty = py - (py - V.ty) * (ns / V.s);
  V.s = ns;
}
let prevBusy = false;
async function fetchPreviews() {
  if (!isNative || prevBusy || !V) return;
  const need = [];
  for (let i = V.idx - 2; i <= V.idx + 2; i++) { const m = V.items[i]; if (m && m.type === 'image' && !m.preview && !m.noPrev) need.push(m); }
  if (!need.length) return;
  prevBusy = true;
  try {
    const r = await Vault.ensurePreviews({ items: need.map(m => ({ id: m.id, path: m.path })) });
    const map = (r && r.previews) || {};
    need.forEach(m => {
      const p = map[m.id];
      if (p) {
        m.preview = p;
        const sl = V && V.slides.get(m.id), img = sl && sl.querySelector('img');
        if (img && !(curMedia() === m && V.s > 1.01)) { const pre = new Image(); pre.src = fileSrc(p); pre.decode().then(() => { img.src = pre.src; }).catch(() => {}); }
      } else if (p === '') m.noPrev = true;
    });
    save();
  } catch (e) {}
  prevBusy = false;
  if (V && V.items.slice(Math.max(0, V.idx - 2), V.idx + 3).some(m => m.type === 'image' && !m.preview && !m.noPrev)) fetchPreviews();
}
function fullRes() {
  const m = curMedia(), img = curEl();
  if (!m || !img || m.type !== 'image' || !m.preview || img._full) return;
  img._full = true;
  const pre = new Image(); pre.src = fileSrc(m.path);
  pre.decode().then(() => { if (curEl() === img) img.src = pre.src; }).catch(() => {});
}
function go(dir) {
  const n = V.idx + dir;
  if (n < 0 || n >= V.items.length) { renderSlides(true); return; }
  const v = curEl(); if (v && v.tagName === 'VIDEO') v.pause();
  resetZoom(); V.idx = n; renderSlides(true);
}

(function viewerGestures() {
  const el = $('#viewer');
  const P = new Map();
  let mode = null, sx = 0, sy = 0, st = 0, lx = 0, ly = 0, lt = 0, vx = 0, vy = 0;
  let pinch = null, lastTap = 0, tapTimer = 0, moved = false;
  el.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && V) viewerAction(b.dataset.act, b); });
  el.addEventListener('pointerdown', e => {
    if (!V || e.target.closest('.v-top,.v-bottom')) return;
    el.setPointerCapture(e.pointerId);
    P.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (P.size === 1) { mode = null; moved = false; sx = lx = e.clientX; sy = ly = e.clientY; st = lt = e.timeStamp; vx = vy = 0; V.ptx = V.tx; V.pty = V.ty; }
    if (P.size === 2) {
      const [p1, p2] = [...P.values()];
      if (curMedia().type !== 'image') return;
      mode = 'pinch'; moved = true;
      pinch = { d: Math.hypot(p1.x - p2.x, p1.y - p2.y), s: V.s, tx: V.tx, ty: V.ty, cx: (p1.x + p2.x) / 2, cy: (p1.y + p2.y) / 2 };
    }
  });
  el.addEventListener('pointermove', e => {
    if (!V || !P.has(e.pointerId)) return;
    P.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const dt = Math.max(1, e.timeStamp - lt); vx = (e.clientX - lx) / dt; vy = (e.clientY - ly) / dt; lx = e.clientX; ly = e.clientY; lt = e.timeStamp;
    if (mode === 'pinch' && P.size === 2) {
      const [p1, p2] = [...P.values()];
      const d = Math.hypot(p1.x - p2.x, p1.y - p2.y), cx = (p1.x + p2.x) / 2, cy = (p1.y + p2.y) / 2;
      V.s = pinch.s; V.tx = pinch.tx + (cx - pinch.cx); V.ty = pinch.ty + (cy - pinch.cy);
      zoomAt(cx, cy, pinch.s * d / pinch.d);
      applyZoom(false);
      return;
    }
    if (P.size !== 1) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!mode) {
      if (Math.hypot(dx, dy) < 8) return;
      moved = true;
      mode = V.s > 1.01 ? 'pan' : Math.abs(dx) > Math.abs(dy) ? 'swipe' : dy > 0 ? 'dismiss' : 'none';
    }
    if (mode === 'pan') { V.tx = V.ptx + dx; V.ty = V.pty + dy; applyZoom(false); }
    else if (mode === 'swipe') {
      const edge = (V.idx === 0 && dx > 0) || (V.idx === V.items.length - 1 && dx < 0);
      renderSlides(false, edge ? dx * 0.35 : dx);
    } else if (mode === 'dismiss') {
      const s = curSlide(); if (!s) return;
      const k = clamp(1 - dy / 900, 0.7, 1);
      s.style.transform = `translate(${dx}px, ${dy}px) scale(${k})`;
      el.querySelector('.v-bg').style.opacity = clamp(1 - dy / 400, 0, 1);
      if (V.chrome) el.classList.add('chromeless');
    }
  });
  const end = e => {
    if (!V || !P.has(e.pointerId)) return;
    P.delete(e.pointerId);
    if (mode === 'pinch') {
      if (P.size === 0) {
        if (V.s < 1.05) resetZoom(true); else { clampPan(); applyZoom(true); if (V.s > 1.8) fullRes(); }
        mode = null;
      }
      return;
    }
    if (P.size) return;
    const dx = e.clientX - sx, dy = e.clientY - sy, w = el.clientWidth;
    if (mode === 'pan') { V.tx += vx * 120; V.ty += vy * 120; clampPan(); applyZoom(true); }
    else if (mode === 'swipe') {
      if (dx < -w * 0.22 || vx < -0.45) go(1); else if (dx > w * 0.22 || vx > 0.45) go(-1); else renderSlides(true);
    } else if (mode === 'dismiss') {
      const s = curSlide();
      if (dy > 110 || vy > 0.5) dismissLayer(closeViewer);
      else {
        s.style.transition = 'transform .3s cubic-bezier(.32,.72,0,1)'; s.style.transform = 'translateX(0)';
        el.querySelector('.v-bg').style.opacity = ''; el.classList.toggle('chromeless', !V.chrome);
        setTimeout(() => { if (s) s.style.transition = ''; }, 320);
      }
    } else if (!moved && e.type === 'pointerup') {
      const now = e.timeStamp;
      if (now - lastTap < 280) {
        clearTimeout(tapTimer); lastTap = 0;
        if (curMedia().type === 'image') {
          if (V.s > 1.01) resetZoom(true); else { zoomAt(e.clientX, e.clientY, 2.5); clampPan(); applyZoom(true); fullRes(); }
        }
      } else {
        lastTap = now;
        tapTimer = setTimeout(() => { if (V) setChrome(!V.chrome); }, 280);
      }
    }
    mode = null;
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);

  // Barre de lecture
  let scrubbing = false;
  const seek = e => {
    const v = curEl(); if (!v || v.tagName !== 'VIDEO' || !v.duration) return;
    const bar = el.querySelector('.scrub .bar').getBoundingClientRect();
    v.currentTime = clamp((e.clientX - bar.left) / bar.width, 0, 1) * v.duration;
    v._tick && v._tick();
  };
  el.addEventListener('pointerdown', e => {
    const sc = e.target.closest('.scrub'); if (!sc) return;
    scrubbing = true; sc.classList.add('drag'); sc.setPointerCapture(e.pointerId); seek(e);
  });
  el.addEventListener('pointermove', e => { if (scrubbing) seek(e); });
  const stopScrub = () => { if (!scrubbing) return; scrubbing = false; el.querySelector('.scrub')?.classList.remove('drag'); };
  el.addEventListener('pointerup', stopScrub); el.addEventListener('pointercancel', stopScrub);
})();


/* ================= Interface façon TikTok : onglets, flux, recherche, profils ================= */
const TI = {
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-8.5-5.1-8.5-11.4A4.8 4.8 0 0 1 12 6.7a4.8 4.8 0 0 1 8.5 2.9C20.5 15.9 12 21 12 21z"/></svg>',
  dl: '<svg viewBox="0 0 24 24"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19.5h14"/></svg>',
  more: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.4-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/></svg>',
  vids: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M10 9v6l5-3z"/></svg>',
  pics: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1.5"/></svg>',
  check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.8 2.8L16.2 9.6"/></svg>',
  full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  favs: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.5-7.5-10A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.6c0 5.5-7.5 10-7.5 10z"/></svg>'
};
let activeTab = 'foryou';
const TABS = { foryou: 'tabFeed', photos: 'tabPhotos', search: 'tabSearch', lib: 'home' };
const tabEl = t => document.getElementById(TABS[t]);
const ownerOf = new Map();
function buildOwners() {
  ownerOf.clear();
  db.cats.forEach(c => c.albums.forEach(aid => { const a = db.albums[aid]; if (a) a.items.forEach(id => { if (db.media[id] && !ownerOf.has(id)) ownerOf.set(id, a); }); }));
}
const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
const kindOk = (m, k) => k === 'all' || (k === 'ai' ? !!m.ai : !m.ai);
// Bulle de profil : une couverture vidéo s'anime en boucle (façon GIF) ; play = 'auto' | 'io' (lecture quand visible) | false
function avatarHTML(a, cls = '', play = 'auto') {
  const m = a && albumCover(a);
  if (!m || (!m.thumb && m.type !== 'image' && !play)) return `<span class="av av-l ${cls}">${esc(((a && a.name) || '?').slice(0, 1).toUpperCase())}</span>`;
  const fa = frameAttr(posOf(a, m));
  const img = m.thumb || m.type === 'image' ? `<img src="${fileSrc(m.thumb || m.preview || m.path)}" alt="" draggable="false"${fa}>` : '';
  const vid = m.type === 'video' && play ? `<video class="vfade" src="${fileSrc(m.path)}" muted loop playsinline preload="metadata"${play === 'auto' ? ' autoplay' : ''}${fa}></video>` : '';
  return `<span class="av ${cls}">${img}${vid}</span>`;
}
let avIO = null;
function watchAvatars(root) {
  if (avIO) avIO.disconnect();
  avIO = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting && canPlayNow() && activeTab === 'search') v.play().catch(() => {}); else v.pause(); }), { threshold: .1 });
  root.querySelectorAll('.av video').forEach(v => avIO.observe(v));
}
const fmtCount = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace('.', ',') + 'k' : String(n);

function canPlayNow() { return unlocked && !V && !document.hidden && $('#lock').classList.contains('hidden'); }

// Mode allégé : plus aucun bouton sur les vidéos/photos (mémorisé)
function setClean(v) {
  db.settings.clean = !!v; save();
  $('#app').classList.toggle('clean', !!v);
}

// Éléments déjà vus pendant cette session : ils ne reviennent pas dans Pour toi / Photos avant le prochain lancement
const seenMedia = new Set();
function createFeed(root, opts) {
  const F = { root, list: [], cur: -1, filled: new Set(), visible: false, dirty: true, order: null };
  let io = null;
  const itemEl = i => root.querySelector(`.fi[data-i="${i}"]`);
  const fill = i => {
    const el = itemEl(i), m = F.list[i]; if (!el || !m || F.filled.has(i)) return;
    F.filled.add(i);
    const a = ownerOf.get(m.id);
    const media = m.type === 'video'
      ? `<video class="vfade" src="${fileSrc(m.path)}" loop playsinline preload="metadata"></video>${m.thumb ? `<img class="fposter" src="${fileSrc(m.thumb)}" alt="" draggable="false">` : ''}<div class="fplay">${TI.play}</div><div class="ftime"></div><div class="fprog"><b><i></i><s></s></b></div>`
      : `<img class="fphoto" src="${fileSrc(m.preview || m.path)}" decoding="async" alt="" draggable="false">`;
    el.innerHTML = `<div class="fm">${media}</div><div class="fshade"></div>
      <div class="fside">
        <button class="f-av" data-act="profile">${avatarHTML(a, '', false)}</button>
        <button class="fbtn" data-act="save" aria-label="Enregistrer">${TI.dl}</button>
        <button class="fbtn" data-act="more" aria-label="Plus">${TI.more}</button>
        <button class="fbtn fbtn-sm" data-act="full" aria-label="Plein écran">${TI.full}</button>
      </div>
      <div class="finfo"><b data-act="profile">@${esc(a ? a.name : 'Secret')}</b></div>`;
  };
  const clear = i => {
    const el = itemEl(i); F.filled.delete(i); if (!el) return;
    const v = el.querySelector('video'); if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    el.innerHTML = '';
  };
  const curVideo = () => { const el = itemEl(F.cur); return el && el.querySelector('video'); };
  const activate = i => {
    if (i === F.cur) return;
    const prev = curVideo(); if (prev) { prev.pause(); prev.preload = 'metadata'; }
    F.cur = i;
    if (F.list[i]) seenMedia.add(F.list[i].id);
    const keep = new Set();
    for (let k = i - 1; k <= i + 2; k++) if (k >= 0 && k < F.list.length) { keep.add(k); fill(k); }
    [...F.filled].forEach(k => { if (!keep.has(k)) clear(k); });
    const v = curVideo();
    if (v) { v.preload = 'auto'; v.currentTime = 0; if (F.visible && canPlayNow()) v.play().catch(() => {}); }
    const next = itemEl(i + 1)?.querySelector('video'); if (next) next.preload = 'auto';
  };
  F.pause = () => { const v = curVideo(); if (v) v.pause(); };
  F.resume = () => { const v = curVideo(); if (v && F.visible && canPlayNow()) v.play().catch(() => {}); };
  F.current = () => F.list[F.cur];
  F.build = (ids, startId) => {
    if (io) io.disconnect();
    [...F.filled].forEach(clear); F.cur = -1;
    F.list = ids.map(id => db.media[id]).filter(Boolean);
    const endCard = `<div class="fi fend"><div class="fempty">${TI.check}<b>Vous avez tout vu</b>Les éléments déjà vus ne reviendront qu’au prochain lancement de l’app.<button class="p-btn fagain" data-again="1">Tout revoir</button></div></div>`;
    const hasSource = opts.source && opts.source().length;
    root.innerHTML = F.list.length
      ? F.list.map((m, i) => `<div class="fi" data-i="${i}"></div>`).join('') + (opts.source ? endCard : '')
      : hasSource ? endCard : `<div class="fempty">${opts.empty}</div>`;
    const start = startId ? Math.max(0, F.list.findIndex(m => m.id === startId)) : 0;
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) activate(+e.target.dataset.i); }), { root, threshold: 0.6 });
    root.querySelectorAll('.fi[data-i]').forEach(el => io.observe(el));
    root.scrollTop = start * root.clientHeight;
    if (F.list.length) activate(start);
    F.dirty = false;
  };
  F.refresh = (reshuffle, keepCur) => {
    if (!opts.source) return;
    const ids = opts.source();
    const curId = keepCur && F.current() && F.current().id;
    if (reshuffle || !F.order) {
      F.order = shuffle(ids.filter(id => !seenMedia.has(id) && id !== curId));
      if (curId && ids.includes(curId)) F.order.unshift(curId);
    }
    else {
      const set = new Set(ids), known = new Set(F.order);
      const fresh = shuffle(ids.filter(id => !known.has(id)));
      const kept = F.order.filter(id => set.has(id));
      const curId = F.current() && F.current().id, at = Math.max(0, kept.indexOf(curId) + 1);
      kept.splice(at, 0, ...fresh); F.order = kept;
    }
    const cur = F.current(), keepId = !reshuffle && cur && F.order.includes(cur.id) ? cur.id : null;
    F.build(F.order, keepId);
    if (reshuffle) root.scrollTop = 0;
  };

  root.addEventListener('click', e => {
    if (!e.target.closest('[data-again]') || !opts.source) return;
    e.stopPropagation();
    opts.source().forEach(id => seenMedia.delete(id));
    F.refresh(true);
  }, true);

  // Appui long sur l'image : alléger / réafficher l'interface (reste ainsi jusqu'au prochain appui long)
  let lpT = 0, lpX = 0, lpY = 0;
  const lpClear = () => clearTimeout(lpT);
  root.addEventListener('touchstart', e => {
    lpClear();
    if (e.touches.length !== 1 || !e.target.closest('.fm') || e.target.closest('.fprog')) return;
    lpX = e.touches[0].clientX; lpY = e.touches[0].clientY;
    lpT = setTimeout(() => { if (pz) return; pinchEnd = performance.now() + 400; clearTimeout(tapT); navigator.vibrate && navigator.vibrate(12); setClean(!db.settings.clean); }, 450);
  }, { passive: true });
  root.addEventListener('touchmove', e => { if (Math.hypot(e.touches[0].clientX - lpX, e.touches[0].clientY - lpY) > 10) lpClear(); }, { passive: true });
  root.addEventListener('touchend', lpClear, { passive: true });
  root.addEventListener('touchcancel', lpClear, { passive: true });
  root.addEventListener('scroll', lpClear, { passive: true });
  root.addEventListener('contextmenu', e => e.preventDefault());

  // Pincer pour zoomer (comme TikTok) : l'interface s'efface pendant le geste, tout revient au relâchement
  let pz = null, pinchEnd = 0;
  const host = () => root.parentElement;
  const onPinchMove = e => {
    if (!pz || e.touches.length < 2) return;
    e.preventDefault();
    const [p1, p2] = e.touches;
    const d = Math.hypot(p1.clientX - p2.clientX, p1.clientY - p2.clientY);
    const mx = (p1.clientX + p2.clientX) / 2, my = (p1.clientY + p2.clientY) / 2;
    const sc = clamp(d / pz.d, .85, 4);
    pz.el.style.transform = `translate3d(${mx - pz.mx}px, ${my - pz.my}px, 0) scale(${sc})`;
  };
  root.addEventListener('touchstart', e => {
    if (e.touches.length !== 2 || pz || F.cur < 0) return;
    const fm = itemEl(F.cur)?.querySelector('.fm'); if (!fm) return;
    clearTimeout(tapT);
    const [p1, p2] = e.touches, r = fm.getBoundingClientRect();
    const mx = (p1.clientX + p2.clientX) / 2, my = (p1.clientY + p2.clientY) / 2;
    fm.style.transition = 'none'; fm.style.transformOrigin = `${mx - r.left}px ${my - r.top}px`;
    pz = { el: fm, d: Math.max(20, Math.hypot(p1.clientX - p2.clientX, p1.clientY - p2.clientY)), mx, my };
    root.addEventListener('touchmove', onPinchMove, { passive: false });
    root.style.overflowY = 'hidden';
    root.scrollTop = F.cur * root.clientHeight;
    host().classList.add('zooming');
  }, { passive: true });
  const endPinch = e => {
    if (!pz || e.touches.length >= 2) return;
    const fm = pz.el; pz = null; pinchEnd = performance.now();
    root.removeEventListener('touchmove', onPinchMove);
    fm.style.transition = 'transform .38s cubic-bezier(.32,.72,0,1)'; fm.style.transform = '';
    root.style.overflowY = ''; root.scrollTop = F.cur * root.clientHeight;
    host().classList.remove('zooming');
    setClean(true);
  };
  root.addEventListener('touchend', endPinch, { passive: true });
  root.addEventListener('touchcancel', endPinch, { passive: true });

  // Gestes : un appui = pause/lecture, double appui = j'aime
  let lastTap = 0, tapT = 0;
  root.addEventListener('click', async e => {
    const b = e.target.closest('[data-act]');
    const item = e.target.closest('.fi'); if (!item) return;
    const m = F.list[+item.dataset.i]; if (!m) return;
    const a = ownerOf.get(m.id);
    if (b) {
      const act = b.dataset.act;
      if (act === 'like') { m.fav = !m.fav; save(); b.classList.toggle('on', !!m.fav); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); refreshLight(); }
      else if (act === 'save') flashSave(b, [m]);
      else if (act === 'profile') { if (a) openProfile(a); }
      else if (act === 'more' && a) runSheet('', mediaActions(m, a).filter(x => x && x.icon !== I.save));
      else if (act === 'full') setImmersive(true);
      return;
    }
    if (!e.target.closest('.fm') || e.target.closest('.fprog') || performance.now() - pinchEnd < 350) return;
    const now = e.timeStamp;
    if (now - lastTap < 280) {
      clearTimeout(tapT); lastTap = 0;
      if (!m.fav) { m.fav = true; save(); item.querySelector('[data-act="like"]')?.classList.add('on'); refreshLight(); }
      const r = root.getBoundingClientRect();
      const h = document.createElement('div'); h.className = 'burst'; h.innerHTML = TI.heart;
      h.style.left = (e.clientX - r.left) + 'px'; h.style.top = (e.clientY - r.top) + 'px';
      item.appendChild(h); setTimeout(() => h.remove(), 800);
      navigator.vibrate && navigator.vibrate(10);
    } else {
      lastTap = now;
      tapT = setTimeout(() => {
        const v = item.querySelector('video'); if (!v) return;
        if (v.paused) v.play().catch(() => {}); else v.pause();
      }, 280);
    }
  });
  root.addEventListener('play', e => { const f = e.target.closest('.fi'); f && f.classList.remove('paused'); }, true);
  root.addEventListener('pause', e => { const f = e.target.closest('.fi'); f && f.classList.add('paused'); }, true);
  // Barre fluide : une seule transition CSS linéaire jusqu'à la fin (aucun calcul par image), resynchronisée aux événements
  const syncBar = v => {
    const item = v.closest('.fi'); if (!item || item.classList.contains('scrub') || !v.duration) return;
    const bar = item.querySelector('.fprog i'), knob = item.querySelector('.fprog s'); if (!bar) return;
    const p = v.currentTime / v.duration;
    bar.style.transition = knob.style.transition = 'none';
    bar.style.transform = `scaleX(${p})`; knob.style.transform = `translateX(${p * 100}%)`;
    if (v.paused || v.ended) return;
    void bar.offsetWidth;
    const rest = (v.duration - v.currentTime) / (v.playbackRate || 1);
    bar.style.transition = knob.style.transition = `transform ${rest}s linear`;
    bar.style.transform = 'scaleX(1)'; knob.style.transform = 'translateX(100%)';
  };
  ['playing', 'pause', 'seeked', 'ratechange', 'loadedmetadata'].forEach(ev => root.addEventListener(ev, e => { if (e.target instanceof HTMLVideoElement) syncBar(e.target); }, true));
  root.addEventListener('timeupdate', e => {
    const v = e.target; if (!(v instanceof HTMLVideoElement)) return;
    if (v.currentTime + .3 < (v._lt || 0)) syncBar(v);   // retour au début (lecture en boucle)
    v._lt = v.currentTime;
  }, true);

  // Barre de progression utilisable : glisser pour avancer / revenir en arrière
  let scrub = null;
  const seekTo = x => {
    const r = scrub.pg.getBoundingClientRect(), p = clamp((x - r.left) / r.width, 0, 1);
    if (scrub.v.duration) scrub.v.currentTime = p * scrub.v.duration;
    const bi = scrub.pg.querySelector('i'), bs = scrub.pg.querySelector('s');
    bi.style.transition = bs.style.transition = 'none';
    bi.style.transform = `scaleX(${p})`; bs.style.transform = `translateX(${p * 100}%)`;
    scrub.item.querySelector('.ftime').innerHTML = `<b>${fmtDur(p * (scrub.v.duration || 0))}</b> / ${fmtDur(scrub.v.duration || 0)}`;
  };
  root.addEventListener('pointerdown', e => {
    const pg = e.target.closest('.fprog'); if (!pg || scrub) return;
    const item = pg.closest('.fi'), v = item && item.querySelector('video'); if (!v) return;
    try { pg.setPointerCapture(e.pointerId); } catch (_) {}
    scrub = { pg, v, item, id: e.pointerId, was: !v.paused };
    v.pause(); item.classList.add('scrub'); host().classList.add('scrubbing');
    seekTo(e.clientX);
  });
  root.addEventListener('pointermove', e => { if (scrub && e.pointerId === scrub.id) seekTo(e.clientX); });
  const endScrub = e => {
    if (!scrub || e.pointerId !== scrub.id) return;
    const { v, item, was } = scrub; scrub = null; pinchEnd = performance.now();
    item.classList.remove('scrub'); host().classList.remove('scrubbing');
    if (was) v.play().catch(() => {}); else syncBar(v);
  };
  root.addEventListener('pointerup', endScrub);
  root.addEventListener('pointercancel', endScrub);
  return F;
}

const feedKind = () => 'all';
/* Types d'album : Influ / IRL (champ optionnel `kind` sur l'album) ; filtre des flux `db.settings.feedCat` */
const KINDS = { influ: 'Influ', irl: 'IRL' };
const feedCat = () => db.settings.feedCat || 'all';
function mediaIds(type) {
  buildOwners();
  const fc = feedCat();
  return [...ownerOf.keys()].filter(id => {
    const m = db.media[id]; if (m.type !== type) return false;
    return fc === 'all' || (ownerOf.get(id) || {}).kind === fc;
  });
}
async function pickKind(a) {
  const keys = Object.keys(KINDS);
  const i = await sheet({ title: `« ${a.name} » est…`, opts: keys.map(k => ({ label: (a.kind === k ? '✓  ' : '') + KINDS[k] })) });
  if (i == null) return;
  a.kind = keys[i]; save(); refreshAll();
}
const feeds = {
  foryou: createFeed($('#feedV'), { source: () => mediaIds('video'), empty: `${TI.vids}<b>Aucune vidéo</b>Touchez + pour importer vos vidéos.` }),
  photos: createFeed($('#feedP'), { source: () => mediaIds('image'), empty: `${TI.pics}<b>Aucune photo</b>Touchez + pour importer vos photos.` })
};
$('#tabFeed')._feed = feeds.foryou; $('#tabPhotos')._feed = feeds.photos;
function markFeedsDirty() {
  Object.entries(feeds).forEach(([t, f]) => { f.dirty = true; if (t === activeTab && f.visible && !stack.length) f.refresh(); });
  stack.forEach(s => { if (s._feed) { s._feed.dirty = true; s._render && s._render(); } });
}
function syncFeedTop() {
  document.querySelectorAll('.ftop .ft-title').forEach(b => { b.querySelector('span').textContent = feedCat() === 'all' ? b.dataset.base : KINDS[feedCat()]; });
}
// Menu déroulant du titre : Pour toi (tout) / Influ / IRL
document.querySelectorAll('.ftop').forEach(t => t.addEventListener('click', e => {
  const b = e.target.closest('.ft-title'); if (!b) return;
  const host = t.parentElement;
  if (host.querySelector('.ft-menu')) return;
  const opts = [['all', b.dataset.base], ...Object.entries(KINDS)];
  const menu = h(`<div class="ft-menu glass">${opts.map(([k, l]) => `<button data-fc="${k}" class="${feedCat() === k ? 'on' : ''}"><span>${esc(l)}</span>${feedCat() === k ? I.check : ''}</button>`).join('')}</div>`);
  const bd = h('<div class="ft-bd"></div>');
  host.append(bd, menu);
  requestAnimationFrame(() => menu.classList.add('show'));
  let done = false;
  const close = () => { if (done) return; done = true; menu.classList.remove('show'); setTimeout(() => { menu.remove(); bd.remove(); }, 220); };
  openLayer(close);
  bd.addEventListener('click', () => dismissLayer(close));
  menu.addEventListener('click', ev => {
    const o = ev.target.closest('[data-fc]'); if (!o) return;
    const changed = o.dataset.fc !== feedCat();
    db.settings.feedCat = o.dataset.fc; save(); syncFeedTop(); dismissLayer(close);
    if (changed) { Object.values(feeds).forEach(f => { f.dirty = true; }); feeds[activeTab] && feeds[activeTab].refresh(true, true); }
  });
}));

/* Plein écran : masque toute l'interface, la barre du bas et la barre d'état */
let immersive = false;
const closeImmersive = () => setImmersive(false, true);
function setImmersive(on, fromLayer) {
  if (on === immersive) return;
  immersive = on;
  const f = topScreen()._feed;
  $('#app').classList.toggle('immersive', on);
  Bars && (on ? Bars.hide() : Bars.show()).catch(() => {});
  if (on) openLayer(closeImmersive); else if (!fromLayer) dismissLayer(closeImmersive);
  const fix = () => { if (f && f.cur >= 0) f.root.scrollTop = f.cur * f.root.clientHeight; };
  requestAnimationFrame(() => { fix(); requestAnimationFrame(fix); });
  setTimeout(fix, 250);
}
$('#immExit').addEventListener('click', () => setImmersive(false));

function resumeTop() {
  const t = topScreen();
  if (t && t._feed) { t._feed.visible = true; t._feed.resume(); }
}

/* Bouton caché : appui long sur « Réglages » → ancienne interface ; appui long sur le titre « Secret » → retour à l'interface TikTok */
function setUi(mode) {
  db.settings.ui = mode; save();
  $('#app').classList.toggle('classic', mode === 'classic');
  Vault.setLauncherIcon({ classic: mode === 'classic' }).catch(() => {});
  navigator.vibrate && navigator.vibrate(18);
  if (mode === 'classic') { homeKey = ''; showTab('lib', true); }
  else showTab('foryou', true);
}
function holdToTrigger(el, fn, ms = 700) {
  let t = 0, fired = false;
  el.addEventListener('pointerdown', () => { fired = false; clearTimeout(t); t = setTimeout(() => { fired = true; fn(); }, ms); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => el.addEventListener(ev, () => clearTimeout(t)));
  el.addEventListener('click', e => { if (fired) { e.stopImmediatePropagation(); e.preventDefault(); fired = false; } }, true);
  el.addEventListener('contextmenu', e => e.preventDefault());
}
holdToTrigger($('#settingsBtn'), () => setUi('classic'));
holdToTrigger($('#home .home-head h1'), () => setUi('tiktok'));

function showTab(name, force) {
  if (name === 'add') { quickImport(); return; }
  if (name === 'settings') return;
  if (stack.length && !force) return;
  const reselect = name === activeTab;
  Object.keys(TABS).forEach(t => {
    const el = tabEl(t), on = t === name;
    el.classList.toggle('off', !on);
    if (el._feed) { el._feed.visible = on; if (!on) el._feed.pause(); }
  });
  if (activeTab === 'lib' && name !== 'lib') document.querySelectorAll('#home video.cover-media').forEach(v => v.pause());
  activeTab = name;
  document.querySelectorAll('#tabbar [data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === name));
  $('#tabbar').classList.toggle('dark', name === 'foryou' || name === 'photos');
  const f = feeds[name];
  if (f) {
    if (reselect) f.refresh(true);
    else if (f.dirty || !f.order) f.refresh(!f.order);
    else f.resume();
  }
  if (name === 'search') renderSearch(); else document.querySelectorAll('#sList video').forEach(v => v.pause());
  if (name === 'lib') { renderHome(); document.querySelectorAll('#home video.cover-media').forEach(v => v.play().catch(() => {})); }
}
$('#tabbar').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) showTab(b.dataset.tab); });

async function quickImport() {
  if (!Object.keys(db.albums).length) {
    const name = await dialog({ title: 'Nouvel album', msg: 'Créez un album pour y importer vos photos et vidéos.', input: true, ok: 'Créer' });
    if (!name) return;
    const c = db.cats[0], na = { id: uid(), name, cat: c.id, cover: null, items: [], created: Date.now() };
    db.albums[na.id] = na; c.albums.push(na.id); save(); refreshAll();
    return importInto(na);
  }
  const a = await pickAlbum('Importer dans un album', null);
  if (a) importInto(a);
}

/* Recherche */
const norm = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function renderSearch() {
  buildOwners();
  const q = norm($('#sInput').value.trim());
  $('#sEye').classList.toggle('on', showHidden);
  const sc = db.settings.searchCat || 'all';
  document.querySelectorAll('#sChips [data-sc]').forEach(b => b.classList.toggle('on', b.dataset.sc === sc));
  const list = Object.values(db.albums).filter(a => (showHidden ? !!a.hidden : !a.hidden) && (sc === 'all' || a.kind === sc) && (!q || norm(a.name).includes(q)))
    .sort((x, y) => q ? norm(x.name).indexOf(q) - norm(y.name).indexOf(q) || y.items.length - x.items.length : y.items.length - x.items.length);
  $('#sLabel').textContent = showHidden ? (list.length ? 'Albums masqués' : 'Aucun album masqué') : q ? (list.length ? 'Résultats' : 'Aucun résultat') : 'Suggestions';
  $('#sList').innerHTML = list.map(a => {
    const its = albumItems(a), nv = its.filter(m => m.type === 'video').length, np = its.length - nv, c = catOf(a);
    return `<button class="s-row" data-id="${a.id}">${avatarHTML(a, '', 'io')}<span class="s-txt"><b>${esc(a.name)}</b><small>@${esc(a.name.toLowerCase().replace(/\s+/g, ''))}</small><small>${fmtCount(nv)} vidéos · ${fmtCount(np)} photos</small></span></button>`;
  }).join('') || (q ? '' : `<div class="empty">${I.album}<b>Aucun album</b>Touchez + pour créer un album et importer.</div>`);
  watchAvatars($('#sList'));
}
$('#sInput').addEventListener('input', renderSearch);
// Albums masqués des suggestions (ils restent dans Pour toi / Photos) ; l'œil les montre
let showHidden = false;
$('#sEye').addEventListener('click', () => { showHidden = !showHidden; renderSearch(); });
$('#sChips').addEventListener('click', e => { const b = e.target.closest('[data-sc]'); if (!b) return; db.settings.searchCat = b.dataset.sc; save(); renderSearch(); });
const toggleHidden = a => { a.hidden = !a.hidden; save(); renderSearch(); };
longPress($('#sList'), '.s-row', row => {
  const a = db.albums[row.dataset.id]; if (!a) return;
  navigator.vibrate && navigator.vibrate(12);
  runSheet(a.name, [
    ...Object.entries(KINDS).map(([k, l]) => ({ label: (a.kind === k ? '✓  ' : '') + l, icon: I.selectI, run: () => { a.kind = k; save(); refreshAll(); } })),
    { label: a.hidden ? 'Afficher dans les suggestions' : 'Masquer des suggestions', icon: I.selectI, run: () => toggleHidden(a) }
  ]);
});
$('#sList').addEventListener('click', e => { const k = e.target.closest('[data-kp]'); if (k) { e.stopPropagation(); pickKind(db.albums[k.dataset.kp]); return; } const r = e.target.closest('[data-id]'); if (r) { $('#sInput').blur(); openProfile(db.albums[r.dataset.id]); } });

/* Écran Corbeille */
function restoreEntry(t) {
  if (t.album) {
    const a = t.album; db.albums[a.id] = a;
    const c = db.cats.find(x => x.id === t.cat) || db.cats[0]; a.cat = c.id;
    if (!c.albums.includes(a.id)) c.albums.push(a.id);
  } else {
    let a = db.albums[t.from];
    if (!a) {
      a = Object.values(db.albums).find(x => x.name === 'Restaurés');
      if (!a) { const c = db.cats[0]; a = { id: uid(), name: 'Restaurés', cat: c.id, cover: null, items: [], created: Date.now() }; db.albums[a.id] = a; c.albums.push(a.id); }
    }
    if (!a.items.includes(t.id)) a.items.push(t.id);
  }
}
function openTrash() {
  const el = h(`<section class="screen prof"><div class="scroller">
    <div class="nav"><button class="icon-btn glass back" aria-label="Retour">${I.back}</button><span class="title-sm">Corbeille</span>
      <div class="right"><button class="icon-btn glass" data-act="menu" aria-label="Options">${I.more}</button></div></div>
    <h1 class="big-title">Corbeille</h1><p class="sub"></p><div class="tr-albums"></div><div class="p-grid tr-grid"></div></div></section>`);
  const entries = () => trashList();
  const daysLeft = t => Math.max(1, Math.ceil((t.at + TRASH_DAYS * 864e5 - Date.now()) / 864e5));
  el._render = () => {
    const list = entries(), albums = list.filter(t => t.album), meds = list.filter(t => !t.album && db.media[t.id]);
    el.querySelector('.sub').textContent = list.length ? `${plural(list.length, 'élément', 'éléments')} · supprimés définitivement après ${TRASH_DAYS} jours` : '';
    el.querySelector('.tr-albums').innerHTML = albums.map(t => `<button class="s-row" data-ti="${list.indexOf(t)}">${avatarHTML(t.album, '', false)}<span class="s-txt"><b>${esc(t.album.name)}</b><small>Album · ${plural(t.album.items.length, 'élément', 'éléments')} · ${daysLeft(t)} j restants</small></span></button>`).join('');
    el.querySelector('.tr-grid').innerHTML = meds.map(t => { const m = db.media[t.id]; return `<button class="pc" data-ti="${list.indexOf(t)}">${m.thumb ? `<img src="${fileSrc(m.thumb)}" loading="lazy" alt="">` : ''}${m.type === 'video' ? `<span class="pc-d">${TI.play}${fmtDur(m.duration)}</span>` : ''}<span class="tr-days">${daysLeft(t)} j</span></button>`; }).join('')
      || (albums.length ? '' : `<div class="empty" style="grid-column:1/-1">${I.trash}<b>Corbeille vide</b>Ce que vous supprimez arrive ici et peut être récupéré pendant ${TRASH_DAYS} jours.</div>`);
  };
  el._render();
  el.addEventListener('click', async e => {
    if (e.target.closest('[data-act="menu"]')) {
      if (!entries().length) return;
      const i = await sheet({ title: 'Corbeille', opts: [{ label: 'Tout récupérer' }, { label: 'Vider la corbeille', danger: true }] });
      if (i === 0) { entries().slice().reverse().forEach(restoreEntry); db.trash = []; save(); refreshAll(); }
      else if (i === 1 && await dialog({ title: 'Vider la corbeille ?', msg: 'Tout sera supprimé définitivement.', ok: 'Vider', danger: true })) {
        const ids = entries().flatMap(t => t.album ? [...t.album.items, t.album.cover] : [t.id]).filter(Boolean);
        db.trash = []; gc(ids); save(); refreshAll();
      }
      return;
    }
    const b = e.target.closest('[data-ti]'); if (!b) return;
    const t = entries()[+b.dataset.ti]; if (!t) return;
    const i = await sheet({ title: t.album ? t.album.name : '', opts: [{ label: 'Récupérer' }, { label: 'Supprimer définitivement', danger: true }] });
    if (i === 0) { restoreEntry(t); db.trash = entries().filter(x => x !== t); save(); refreshAll(); }
    else if (i === 1) { db.trash = entries().filter(x => x !== t); gc(t.album ? [...t.album.items, t.album.cover].filter(Boolean) : [t.id]); save(); refreshAll(); }
  });
  pushScreen(el);
}

/* Profil d'album façon TikTok */
function openProfile(a) {
  if (!a) return;
  let tab = 'v';
  const el = h(`<section class="screen prof"><div class="scroller">
    <div class="nav"><button class="icon-btn glass back" aria-label="Retour">${I.back}</button><span class="title-sm"></span>
      <div class="right"><button class="icon-btn glass" data-act="menu" aria-label="Options">${I.more}</button></div></div>
    <div class="p-head"><div class="p-av"></div><h2 class="p-name"></h2><p class="p-handle"></p>
      <div class="p-stats"><div><b data-s="v"></b><span>Vidéos</span></div><div><b data-s="p"></b><span>Photos</span></div><div><b data-s="f"></b><span>Favoris</span></div></div>
      <div class="p-btns"><button class="p-btn" data-act="edit">Modifier l'album</button><button class="p-btn" data-act="manage">Gérer</button><button class="p-btn sq" data-act="import" aria-label="Importer">${I.plus}</button></div>
    </div>
    <div class="p-tabs"><button data-pt="v">${TI.vids}</button><button data-pt="p">${TI.pics}</button><button data-pt="f">${TI.favs}</button><i class="p-ind"></i></div>
    <div class="p-grid"></div></div></section>`);
  el._album = a;
  const grid = el.querySelector('.p-grid');
  let list = [];
  el._render = () => {
    if (!db.albums[a.id]) return;
    const all = albumItems(a).slice().reverse();
    const vids = all.filter(m => m.type === 'video'), pics = all.filter(m => m.type === 'image'), favs = all.filter(m => m.fav);
    el.querySelector('.p-av').innerHTML = avatarHTML(a, 'big');
    el.querySelector('.p-name').textContent = a.name;
    el.querySelector('.title-sm').textContent = a.name;
    el.querySelector('.p-handle').textContent = '@' + a.name.toLowerCase().replace(/\s+/g, '');
    el.querySelector('[data-s="v"]').textContent = fmtCount(vids.length);
    el.querySelector('[data-s="p"]').textContent = fmtCount(pics.length);
    el.querySelector('[data-s="f"]').textContent = fmtCount(favs.length);
    el.querySelectorAll('[data-pt]').forEach((b, i) => { b.classList.toggle('on', b.dataset.pt === tab); if (b.dataset.pt === tab) el.querySelector('.p-ind').style.transform = `translateX(${i * 100}%)`; });
    list = tab === 'v' ? vids : tab === 'p' ? pics : favs;
    grid.innerHTML = list.length ? list.map((m, i) => `<button class="pc" data-i="${i}">${m.thumb ? `<img src="${fileSrc(m.thumb)}" loading="lazy" decoding="async" alt="" draggable="false">` : ''}
      ${m.type === 'video' ? `<span class="pc-d">${TI.play}${fmtDur(m.duration)}</span>` : ''}${m.fav && tab !== 'f' ? `<span class="pc-f">${I.heartOn}</span>` : ''}<span class="check">${I.check}</span></button>`).join('')
      : `<div class="empty" style="grid-column:1/-1">${tab === 'v' ? TI.vids : tab === 'p' ? TI.pics : TI.favs}<b>${tab === 'v' ? 'Aucune vidéo' : tab === 'p' ? 'Aucune photo' : 'Aucun favori'}</b>${tab === 'f' ? 'Touchez deux fois une vidéo ou une photo pour l’aimer.' : 'Touchez + pour importer.'}</div>`;
    el._sel && el._sel.paint();
  };
  el._render();
  el.addEventListener('click', e => {
    const pt = e.target.closest('[data-pt]'); if (pt) { tab = pt.dataset.pt; el._render(); return; }
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'menu' || act === 'edit') { runSheet(a.name, albumActions(a)); return; }
    if (act === 'manage') { openAlbum(a); return; }
    if (act === 'import') { importInto(a); return; }
    const c = e.target.closest('.pc'); if (!c) return;
    openFeedScreen(list.map(m => m.id), list[+c.dataset.i].id, a);
  });
  pushScreen(el);
  el._sel = makeSelectable({ el, grid, sc: el.querySelector('.scroller'), getItems: () => list, album: a });
}

/* Sélection multiple (appui long, glisser, Tout sélectionner) pour une grille de profil */
function makeSelectable({ el, grid, sc, getItems, album: a }) {
  const sel = new Set();
  let on = false, drag = null, dragDone = false;
  const nav = el.querySelector('.nav');
  nav.insertAdjacentHTML('beforeend', `<div class="sel-bar hidden"><button class="pill glass" data-sa="all">Tout sélectionner</button><span class="sel-count"></span><button class="pill glass" data-sa="cancel">Annuler</button></div>`);
  el.insertAdjacentHTML('beforeend', `<div class="toolbar glass hidden sel-tools">
    <button class="tb-btn" data-sa="s-save" aria-label="Télécharger">${I.save}</button>
    <button class="tb-btn" data-sa="s-zip" aria-label="Exporter en ZIP">${I.zip}</button>
    <button class="tb-btn" data-sa="s-move" aria-label="Déplacer">${I.move}</button>
    <button class="tb-btn" data-sa="s-add" aria-label="Ajouter à un album">${I.addTo}</button>
    <button class="tb-btn" data-sa="s-cover" aria-label="Couverture">${I.cover}</button>
    <button class="tb-btn danger" data-sa="s-del" aria-label="Supprimer">${I.trash}</button></div>`);
  const bar = nav.querySelector('.sel-bar'), tools = el.querySelector('.sel-tools');
  const selected = () => getItems().filter(m => sel.has(m.id));
  const paint = () => {
    const items = getItems(), ids = new Set(items.map(m => m.id));
    [...sel].forEach(id => { if (!ids.has(id)) sel.delete(id); });
    grid.classList.toggle('selecting', on);
    grid.querySelectorAll('.pc').forEach(c => c.classList.toggle('sel', sel.has(items[+c.dataset.i]?.id)));
    bar.querySelector('.sel-count').textContent = sel.size ? plural(sel.size, 'sélectionné', 'sélectionnés') : 'Sélectionner';
    bar.querySelector('[data-sa="all"]').textContent = items.length && sel.size === items.length ? 'Tout désélectionner' : 'Tout sélectionner';
    tools.querySelectorAll('.tb-btn').forEach(b => b.disabled = !sel.size);
    tools.querySelector('[data-sa="s-cover"]').disabled = sel.size !== 1;
  };
  const leave = () => setOn(false, true);
  function setOn(v, fromLayer) {
    if (v === on) return;
    on = v; sel.clear();
    el.classList.toggle('selecting-mode', v);
    bar.classList.toggle('hidden', !v); tools.classList.toggle('hidden', !v);
    if (v) openLayer(leave); else if (!fromLayer) dismissLayer(leave);
    paint();
  }
  // Appui long : sélectionne et permet de glisser pour étendre
  longPress(grid, '.pc', (cell, p) => {
    if (on) return;
    const i = +cell.dataset.i, items = getItems(); if (!items[i]) return;
    navigator.vibrate && navigator.vibrate(12);
    setOn(true); sel.add(items[i].id); paint();
    drag = { x: p.x, y: p.y, lx: p.x, ly: p.y, start: i, val: true, base: new Set(sel), active: true };
    grid.addEventListener('touchmove', onDrag, { passive: false });
    requestAnimationFrame(autoScroll);
  });
  const applyDrag = () => {
    const c = document.elementFromPoint(drag.lx, drag.ly)?.closest('.pc'); if (!c || !grid.contains(c)) return;
    const items = getItems(), j = +c.dataset.i, lo = Math.min(drag.start, j), hi = Math.max(drag.start, j);
    sel.clear(); drag.base.forEach(x => sel.add(x));
    for (let k = lo; k <= hi; k++) drag.val ? sel.add(items[k].id) : sel.delete(items[k].id);
    paint();
  };
  const autoScroll = () => {
    if (!drag || !drag.active) return;
    const r = sc.getBoundingClientRect();
    const v = drag.ly < r.top + 120 ? -(r.top + 120 - drag.ly) / 6 : drag.ly > r.bottom - 140 ? (drag.ly - (r.bottom - 140)) / 6 : 0;
    if (v) { sc.scrollTop += v; applyDrag(); }
    requestAnimationFrame(autoScroll);
  };
  function onDrag(e) {
    if (!drag) return;
    const t = e.touches[0];
    if (!drag.active) {
      const dx = Math.abs(t.clientX - drag.x), dy = Math.abs(t.clientY - drag.y);
      if (dx > 8 && dx > dy) { drag.active = true; requestAnimationFrame(autoScroll); }
      else if (dy > 10) { endDrag(); return; }
      else return;
    }
    e.preventDefault();
    drag.lx = t.clientX; drag.ly = t.clientY; applyDrag();
  }
  function endDrag() {
    if (drag && drag.active) { dragDone = true; setTimeout(() => { dragDone = false; }, 350); }
    drag = null; grid.removeEventListener('touchmove', onDrag);
  }
  // En sélection : glisser horizontalement depuis une miniature sélectionne une plage
  grid.addEventListener('touchstart', e => {
    if (!on || drag || e.touches.length > 1) return;
    const c = e.target.closest('.pc'); if (!c) return;
    const t = e.touches[0], items = getItems(), i = +c.dataset.i;
    drag = { x: t.clientX, y: t.clientY, lx: t.clientX, ly: t.clientY, start: i, val: !sel.has(items[i].id), base: new Set(sel), active: false };
    grid.addEventListener('touchmove', onDrag, { passive: false });
  }, { passive: true });
  grid.addEventListener('touchend', endDrag, { passive: true });
  grid.addEventListener('touchcancel', endDrag, { passive: true });
  grid.addEventListener('click', e => {
    if (dragDone) { e.stopPropagation(); e.preventDefault(); dragDone = false; return; }
    if (!on) return;
    if (e.defaultPrevented) { e.stopPropagation(); return; }
    e.stopPropagation();
    const c = e.target.closest('.pc'); if (!c) return;
    const m = getItems()[+c.dataset.i]; if (!m) return;
    sel.has(m.id) ? sel.delete(m.id) : sel.add(m.id); paint();
  }, true);
  el.addEventListener('click', async e => {
    const b = e.target.closest('[data-sa]'); if (!b || !on) return;
    e.stopPropagation();
    const act = b.dataset.sa, list = selected(), ids = list.map(m => m.id);
    if (act === 'cancel') setOn(false);
    else if (act === 'all') { const items = getItems(); if (sel.size === items.length) sel.clear(); else items.forEach(m => sel.add(m.id)); paint(); }
    else if (act === 's-save') flashSave(b, list);
    else if (act === 's-zip') { setOn(false); exportZip(`${a.name} (${list.length})`, list.map(m => zipEntry(m))); }
    else if (act === 's-move' || act === 's-add') { if (await moveMedia(ids, a, act === 's-add')) setOn(false); }
    else if (act === 's-ai') {
      const i = await sheet({ title: plural(list.length, 'élément', 'éléments'), opts: [{ label: 'Mentionner « IA »' }, { label: 'Mentionner « Real »' }] });
      if (i == null) return;
      list.forEach(m => { m.ai = i === 0; }); save(); setOn(false); refreshAll();
    }
    else if (act === 's-cover') { await chooseCover(list[0], a); setOn(false); }
    else if (act === 's-del') { if (await deleteMedia(a, ids)) setOn(false); }
  }, true);
  return { paint, isOn: () => on };
}

/* Flux plein écran ouvert depuis un profil */
function openFeedScreen(ids, startId, a) {
  const el = h(`<section class="screen feedscreen"><div class="feed"></div>
    <button class="icon-btn fs-back back" aria-label="Retour">${I.back}</button></section>`);
  pushScreen(el);
  const F = createFeed(el.querySelector('.feed'), { empty: 'Vide' });
  el._feed = F; F.visible = true;
  F.build(ids, startId);
  el._render = () => { if (F.dirty) { const cur = F.current(); F.build(ids.filter(id => db.media[id]), cur && cur.id); } };
}

/* Taux de rafraîchissement élevé seulement pendant les interactions (évite la chauffe) */
(function adaptiveRefresh() {
  if (!isNative) return;
  let on = false, t = 0;
  const up = () => { clearTimeout(t); if (!on) { on = true; Vault.boost({ on: true }).catch(() => {}); } };
  const idle = () => { clearTimeout(t); t = setTimeout(() => { on = false; Vault.boost({ on: false }).catch(() => {}); }, 1800); };
  document.addEventListener('touchstart', up, { passive: true, capture: true });
  document.addEventListener('touchend', idle, { passive: true, capture: true });
  document.addEventListener('touchcancel', idle, { passive: true, capture: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(t); on = false; Vault.boost({ on: false }).catch(() => {}); } });
})();

/* Vidéos : masquées jusqu'à la première image réellement affichée (évite les images parasites d'Android) */
document.addEventListener('playing', e => {
  const v = e.target; if (!(v instanceof HTMLVideoElement) || !v.classList.contains('vfade') || v.classList.contains('ready')) return;
  const show = () => v.classList.add('ready');
  if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(() => requestAnimationFrame(show)); else setTimeout(show, 120);
}, true);
document.addEventListener('emptied', e => { if (e.target instanceof HTMLVideoElement) e.target.classList.remove('ready'); }, true);

/* ================= Verrouillage ================= */
const PIN_KEY = 'secret.pin';
const lockEl = $('#lock'), dotsEl = $('#dots'), titleEl = $('#lockTitle');
let pinBuf = '', pinMode = 'enter', firstPin = '', unlocked = false, bioOK = false, fails = 0, blockedUntil = 0, onPinCancel = null;
async function hashPin(pin, salt) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + pin));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function getPin() { try { return JSON.parse(localStorage.getItem(PIN_KEY)); } catch (e) { return null; } }
async function setPin(pin) { const salt = uid(); localStorage.setItem(PIN_KEY, JSON.stringify({ salt, hash: await hashPin(pin, salt) })); }

function drawDots() { [...dotsEl.children].forEach((d, i) => d.classList.toggle('on', i < pinBuf.length)); }
function setLockTitle(t) { titleEl.textContent = t; }
function shake(msg) {
  dotsEl.classList.remove('shake'); void dotsEl.offsetWidth; dotsEl.classList.add('shake');
  navigator.vibrate && navigator.vibrate([30, 40, 30]);
  if (msg) setLockTitle(msg);
  setTimeout(() => { pinBuf = ''; drawDots(); }, 350);
}
function showPad(mode) {
  pinMode = mode; pinBuf = ''; drawDots();
  setLockTitle({ enter: 'Entrez votre code', create: 'Créez un code à 4 chiffres', confirm: 'Confirmez le code', verify: 'Entrez le code actuel' }[mode]);
  $('#bioBtn').classList.toggle('off', !(mode === 'enter' && bioOK && db.settings.bio));
  $('#cancelPin').classList.toggle('hidden', !onPinCancel);
  lockEl.classList.add('pin');
}
async function onPinComplete() {
  const pin = pinBuf;
  if (pinMode === 'create') { firstPin = pin; showPad('confirm'); return; }
  if (pinMode === 'confirm') {
    if (pin !== firstPin) { pinMode = 'create'; shake('Les codes ne correspondent pas'); setTimeout(() => showPad('create'), 900); return; }
    await setPin(pin);
    if (onPinCancel) { const c = onPinCancel; onPinCancel = null; c(true); toast('Code modifié'); return; }
    unlock(); return;
  }
  if (Date.now() < blockedUntil) { shake(`Réessayez dans ${Math.ceil((blockedUntil - Date.now()) / 1000)} s`); return; }
  const p = getPin();
  if (p && await hashPin(pin, p.salt) === p.hash) {
    fails = 0;
    if (pinMode === 'verify') { showPad('create'); return; }
    unlock();
  } else {
    fails++;
    if (fails >= 5) { blockedUntil = Date.now() + 30000; fails = 0; shake('Trop d’essais : patientez 30 s'); }
    else shake('Code incorrect');
  }
}
$('#pad').addEventListener('click', e => {
  const k = e.target.closest('[data-k]');
  if (k && pinBuf.length < 4) {
    pinBuf += k.dataset.k; drawDots();
    if (pinBuf.length === 4) setTimeout(onPinComplete, 120);
  }
});
$('#delBtn').addEventListener('click', () => { pinBuf = pinBuf.slice(0, -1); drawDots(); });
$('#bioBtn').addEventListener('click', () => tryBio());
$('#cancelPin').addEventListener('click', () => { const c = onPinCancel; onPinCancel = null; c && c(false); });

async function tryBio() {
  try {
    const r = await Vault.authenticate();
    if (r && r.success) { unlock(); return true; }
  } catch (e) {}
  return false;
}

function pauseAll() { document.querySelectorAll('video').forEach(v => v.pause()); }
// Après un déverrouillage, plus besoin du code pendant 10 minutes (même si l'app est fermée puis rouverte)
const GRACE_MS = 10 * 60 * 1000, GRACE_KEY = 'secret.unlockedAt';
const inGrace = () => { try { const t = +localStorage.getItem(GRACE_KEY); return t > 0 && Date.now() - t < GRACE_MS; } catch (e) { return false; } };
function openWithoutCode() {
  unlocked = true;
  lockEl.className = 'lock hidden';
  $('#app').classList.remove('hidden');
  resumeTop();
}
async function lock(initial, force) {
  if (force) { try { localStorage.removeItem(GRACE_KEY); } catch (e) {} }
  else if (getPin() && inGrace()) { if (!unlocked) openWithoutCode(); return; }
  unlocked = false; pauseAll();
  onPinCancel = null;
  lockEl.className = 'lock idle';
  lockEl.classList.remove('hidden');
  lockEl.querySelector('.shackle').style.cssText = '';
  if (!getPin()) { showPad('create'); return; }
  if (bioOK && db.settings.bio) {
    lockEl.classList.remove('pin');
    await sleep(initial ? 450 : 250);
    if (!(await tryBio())) showPad('enter');
  } else showPad('enter');
}
function unlock() {
  if (unlocked) return;
  unlocked = true;
  try { localStorage.setItem(GRACE_KEY, String(Date.now())); } catch (e) {}
  const app = $('#app');
  app.classList.remove('hidden', 'reveal'); void app.offsetWidth; app.classList.add('reveal');
  lockEl.classList.remove('idle', 'pin');
  lockEl.classList.add('unlocking', 'leaving');
  setTimeout(() => {
    lockEl.className = 'lock hidden'; app.classList.remove('reveal');
    if (activeTab === 'lib') document.querySelectorAll('#home video.cover-media').forEach(v => v.play().catch(() => {}));
    if (V) bindVideo();
    resumeTop();
  }, 1600);
}

function changePin() {
  lockEl.className = 'lock';
  onPinCancel = () => { lockEl.className = 'lock hidden'; };
  showPad('verify');
}

let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); if (!busyExternal) pauseAll(); return; }
  if (unlocked && !busyExternal && Date.now() - hiddenAt > 1500) lock(false);
  else if (unlocked) resumeTop();
});

/* ================= Réglages ================= */
$('#lockNow').addEventListener('click', () => lock(false, true));
$('#lockNow2').addEventListener('click', () => lock(false, true));
$('#settingsBtn2').addEventListener('click', () => $('#settingsBtn').click());
$('#settingsBtn').addEventListener('click', async () => {
  const opts = [];
  if (bioOK) opts.push({ label: 'Déverrouillage par empreinte', toggle: v => { db.settings.bio = v; save(); }, on: db.settings.bio });
  if (db.settings.ui === 'classic') opts.push({ label: 'Aperçu des albums sur les catégories', toggle: v => { db.settings.stack = v; save(); homeKey = ''; renderHome(); }, on: db.settings.stack !== false });
  opts.push({ label: 'Lecture en boucle des vidéos', toggle: v => { db.settings.loop = v; save(); }, on: db.settings.loop });
  opts.push({ label: `Corbeille (${trashList().length})` });
  opts.push({ label: 'Modifier le code' });
  let ver = '';
  try { ver = (await Vault.appInfo()).version || ''; } catch (e) {}
  sheet({ title: ver ? `Réglages · v${ver}` : 'Réglages', opts }).then(i => {
    if (i == null) return;
    if (opts[i].label === 'Modifier le code') changePin();
    else if (opts[i].label.startsWith('Corbeille')) openTrash();
  });
});

/* ================= Démarrage ================= */
(async function init() {
  await loadDb();
  try { bioOK = !!(await Vault.biometricAvailable()).available; } catch (e) { bioOK = false; }
  renderHome();
  syncFeedTop();
  $('#app').classList.toggle('clean', !!db.settings.clean);
  $('#app').classList.toggle('classic', db.settings.ui === 'classic');
  showTab(db.settings.ui === 'classic' ? 'lib' : 'foryou');
  await sleep(1150);
  const sp = $('#splash'); sp.classList.add('out'); setTimeout(() => sp.remove(), 400);
  lock(true);
})();

})();
