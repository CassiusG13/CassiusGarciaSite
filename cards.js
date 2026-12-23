/* =========================================================
   Card deck engine — shared by the Basketball and Tech pages.
   Reads window.CARDS (from data/*.js). No need to edit this
   file to change content.
   ========================================================= */
{
  const items = window.CARDS || [];
  const root = document.querySelector('[data-deck]');
  if (root && items.length) {
    const n = items.length;
    const $ = s => root.querySelector(s);
    const track = $('.track'), dotsEl = $('.dots'), indexEl = $('.index'),
          listEl = $('.listview'), status = $('.deck-status'),
          toggle = $('.view-toggle'), prev = $('.prev'), next = $('.next');
    // keeps " · " separators from starting a new line
    const org = s => esc(s).replace(/ · /g, '\u00a0· ');
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const svg = d => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const ICONS = {
      court: svg('<rect x="4" y="8" width="40" height="32" rx="2"/><path d="M24 8v32"/><circle cx="24" cy="24" r="6"/><path d="M4 17h6a7 7 0 0 1 0 14H4M44 17h-6a7 7 0 0 0 0 14h6"/>'),
      film: svg('<rect x="5" y="10" width="38" height="28" rx="3"/><path d="M20 17v14l11-7z"/>'),
      chart: svg('<path d="M6 6v36h36"/><path d="M14 34V24M22 34V16M30 34V20M38 34V10"/>'),
      tv: svg('<rect x="5" y="9" width="38" height="25" rx="3"/><path d="M17 41h14M11 27l7-6 6 3 9-9"/>'),
      badge: svg('<path d="M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11z"/><path d="M16 24l6 6 10-12"/>'),
      code: svg('<path d="M17 14L7 24l10 10M31 14l10 10-10 10M27 9l-6 30"/>'),
      team: svg('<circle cx="16" cy="17" r="5"/><circle cx="32" cy="17" r="5"/><path d="M6 38c1-7 5-11 10-11s9 4 10 11M22 38c1-7 5-11 10-11s9 4 10 11"/>'),
      flask: svg('<path d="M19 6h10M21 6v13L9 39a3 3 0 0 0 3 4h24a3 3 0 0 0 3-4L27 19V6"/><path d="M14 31h20"/>'),
      rocket: svg('<path d="M24 5c7 5 10 13 8 23l-4 6h-8l-4-6c-2-10 1-18 8-23z"/><circle cx="24" cy="18" r="3"/><path d="M16 28l-6 6 4 6 6-6M32 28l6 6-4 6-6-6"/>')
    };

    const PHOTO = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="38" height="28" rx="4"/><circle cx="24" cy="25" r="7"/><path d="M17 11l3-5h8l3 5"/></svg>';
    // imagePos "X% Y%" slides the photo inside its frame; imageZoom 1 = normal, 1.3 = 30% closer, 0.9 = a bit farther (a soft blur fills the edges)
    const num = (v, d) => (Number.isFinite(+v) && +v >= 0.5 && +v <= 3 ? +v : d);
    const photoStyle = c => {
      const pos = /^\d{1,3}% \d{1,3}%$/.test(c.imagePos || '') ? c.imagePos : '50% 20%';
      const lift = Math.min(40, Math.max(0, parseFloat(c.imageLift) || 0));   // imageLift "15%" raises the photo (the panel hides the gap below)
      return `object-position:${pos};transform:translateY(-${lift}%) scale(${num(c.imageZoom, 1)});transform-origin:${pos}`;
    };
    const media = c => c.image
      ? `${num(c.imageZoom, 1) < 1 || parseFloat(c.imageLift) > 0 ? `<img class="fill" src="${esc(c.image)}" alt="" aria-hidden="true" loading="lazy">` : ''}<img src="${esc(c.image)}" alt="${esc(c.imageAlt || '')}" loading="lazy" style="${photoStyle(c)}">`
      : `<span class="ph">${PHOTO}<span>Photo</span></span>`;
    const chip = c => c.logo
      ? `<span class="f-chip logo"><img src="${esc(c.logo)}" alt="${esc(c.logoAlt || '')}"></span>`
      : `<span class="f-chip" aria-hidden="true">${ICONS[c.icon] || ICONS.court}</span>`;
    const pad = x => String(x).padStart(2, '0');
    const setNo = i => `${pad(i + 1)} / ${pad(n)}`;
    const EDITION = '2026 Edition';

    const stats = c => `<dl class="f-stats">${c.stats.map(([v, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
    const titleBlock = c => `<div><p class="f-type">${esc(c.type)}</p><h2 class="f-title">${esc(c.title)}</h2><p class="f-org">${org(c.org)}</p></div>`;
    const flipBtn = cls => `<button type="button" class="flip-btn${cls}" data-flip>Details <span aria-hidden="true">↻</span></button>`;
    // A card with a photo: the photo fills the card, text sits on a dark panel at the bottom
    const frontPhoto = (c, i) => `
            <div class="f-media">${media(c)}</div>
            <div class="f-top">${chip(c)}<span class="f-set">${setNo(i)}<br>${esc(c.dates)}</span></div>
            <div class="f-spacer"></div>
            ${flipBtn(' f-photo-btn')}
            <div class="f-panel">${titleBlock(c)}${stats(c)}</div>`;
    // A card without a photo yet: icon placeholder in a frame
    const frontPlain = (c, i) => `
            <div class="f-top">${chip(c)}<span class="f-set">${setNo(i)}<br>${esc(c.dates)}</span></div>
            <div class="f-media">${media(c)}${flipBtn('')}</div>
            ${titleBlock(c)}${stats(c)}`;

    // ---------- Render cards ----------
    track.innerHTML = items.map((c, i) => `
      <div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${n}: ${esc(c.title)}">
        <button type="button" class="peek" data-go="${i}" tabindex="-1" aria-hidden="true"></button>
        <div class="flip" role="group" tabindex="0" data-i="${i}" aria-label="${esc(c.title)}, ${esc(c.org)}. Press Enter or Space to flip.">
          <div class="face front${c.image ? ' photo' : ''}"><div class="foil" style="height:100%"><div class="stock">
            <div class="sheen" aria-hidden="true"></div>
            ${c.image ? frontPhoto(c, i) : frontPlain(c, i)}
          </div></div></div>
          <div class="face back" inert><div class="foil" style="height:100%"><div class="stock">
            <div class="sheen" aria-hidden="true"></div>
            <div class="b-head"><h3>${esc(c.title)}</h3><p>${esc(c.orgFull || c.org)} · ${esc(c.dates)}</p><p class="f-set">${setNo(i)} · ${EDITION}</p></div>
            <div class="b-body">
              <ul class="b-list">${c.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
              <ul class="chips" aria-label="Skills">${c.skills.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
            </div>
            <div class="b-actions">
              <button type="button" class="flip-btn" data-flip><span aria-hidden="true">↺</span> Front</button>
              ${c.link ? `<a class="b-link" href="${esc(c.link.href)}" target="_blank" rel="noopener">${esc(c.link.label)} <span aria-hidden="true">↗</span></a>` : ''}
            </div>
          </div></div></div>
        </div>
      </div>`).join('');

    dotsEl.innerHTML = items.map((c, i) =>
      `<button type="button" class="dot" data-go="${i}" aria-label="Card ${i + 1}: ${esc(c.title)}"></button>`).join('');

    if (indexEl) indexEl.innerHTML = items.map((c, i) =>
      `<li><button type="button" data-go="${i}"><b>${esc(c.title)}</b><span>${esc(c.dates)}</span></button></li>`).join('');

    listEl.innerHTML = items.map(c => `
      <article class="li-card">
        <p class="li-meta">${esc(c.type)} · ${esc(c.dates)}</p>
        <h2>${esc(c.title)}</h2>
        <p class="li-org">${org(c.orgFull || c.org)}</p>
        <ul class="li-stats">${c.stats.map(([v, l]) => `<li><b>${esc(v)}</b> ${esc(l)}</li>`).join('')}</ul>
        <ul class="li-details">${c.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
        <ul class="chips light" aria-label="Skills">${c.skills.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        ${c.link ? `<a class="li-link" href="${esc(c.link.href)}" target="_blank" rel="noopener">${esc(c.link.label)} ↗</a>` : ''}
      </article>`).join('');

    const slides = [...track.children];
    const flips = slides.map(s => s.querySelector('.flip'));
    const dots = [...dotsEl.children];
    const idxBtns = indexEl ? [...indexEl.querySelectorAll('button')] : [];
    let cur = -1;

    // ---------- Flip ----------
    const isFlipped = i => flips[i].classList.contains('flipped');
    function setFlip(i, on) {
      const f = flips[i]; if (!f) return;
      const [front, back] = f.children;
      const a = document.activeElement;
      const moveFocus = a && a !== f && f.contains(a);
      f.classList.toggle('flipped', on);
      front.inert = on; back.inert = !on;
      if (moveFocus) (on ? back : front).querySelector('[data-flip]').focus();
      if (on) fade(back.querySelector('.b-body'));
    }
    // turn the current card over; a second tap in the first quarter second is ignored so the turn never blinks
    let flippedAt = -1000;
    function turn() {
      const now = performance.now();
      if (now - flippedAt < 250) return;
      flippedAt = now;
      setFlip(cur, !isFlipped(cur));
    }
    // fades the bottom of a card's back while there's more to scroll
    function fade(el) { el.classList.toggle('more', el.scrollHeight - el.clientHeight - el.scrollTop > 4); }
    root.addEventListener('scroll', e => { if (e.target.classList?.contains('b-body')) fade(e.target); }, true);

    // ---------- Move between cards (revolver: center, back-left, back-right) ----------
    const wrap = i => (i + n) % n;
    function go(i) { update(wrap(i)); }
    function update(i) {
      if (i === cur) return;
      if (cur > -1) setFlip(cur, false);
      cur = i;
      slides.forEach((s, k) => {
        const off = wrap(k - i);
        const pos = off === 0 ? 'center' : off === 1 ? 'right' : off === n - 1 ? 'left' : 'hidden';
        s.dataset.pos = pos;
        flips[k].inert = pos !== 'center';
        s.setAttribute('aria-hidden', pos === 'center' ? 'false' : 'true');
      });
      dots.forEach((d, k) => d.setAttribute('aria-current', k === i ? 'true' : 'false'));
      idxBtns.forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'));
      $('.count').textContent = `${i + 1} / ${n}`;
      status.textContent = `Card ${i + 1} of ${n}: ${items[i].title}`;
    }

    // ---------- Swipe (touch, pen or mouse drag) ----------
    let startX = 0, startY = 0, swiped = false, down = false;
    track.addEventListener('pointerdown', e => { down = true; swiped = false; startX = e.clientX; startY = e.clientY; });
    track.addEventListener('pointerup', e => {
      if (!down) return; down = false;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) { swiped = true; go(cur + (dx < 0 ? 1 : -1)); }
    });
    track.addEventListener('pointercancel', () => { down = false; });

    // ---------- Events ----------
    prev.addEventListener('click', () => go(cur - 1));
    next.addEventListener('click', () => go(cur + 1));
    root.addEventListener('click', e => {
      // ignore the click that ends a swipe on the cards, but never a tap on the dots or buttons
      if (swiped) { swiped = false; if (e.target.closest('.track')) return; }
      const g = e.target.closest('[data-go]');
      if (g) { go(+g.dataset.go); return; }
      if (e.target.closest('a')) return;
      const f = e.target.closest('.flip');
      if (f && +f.dataset.i === cur) turn();
    });

    document.addEventListener('keydown', e => {
      if (root.classList.contains('is-list') || document.querySelector('.nav.open')) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;   // leave browser shortcuts (Alt+Left = back) alone
      if (e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
      else if ((e.key === 'Enter' && e.target === document.body) || ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('flip'))) {
        e.preventDefault(); if (!e.repeat) turn();
      }
    });

    // ---------- List view (also opens from a #list link) ----------
    function setView(list, push) {
      root.classList.toggle('is-list', list);
      toggle.setAttribute('aria-pressed', String(list));
      toggle.textContent = list ? 'View as cards' : 'View all as list';
      if (push) {
        try { history.replaceState(null, '', list ? '#list' : location.pathname + location.search); } catch (_) {}
      }
      if (list) root.scrollTop = 0;
    }
    toggle.addEventListener('click', () => setView(!root.classList.contains('is-list'), true));
    addEventListener('hashchange', () => setView(location.hash === '#list', false));

    update(0);
    setView(location.hash === '#list', false);
  }
}
