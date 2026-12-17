/* ==========================================================================
   CARTA DE NAVIDAD PARA SANTA — Lógica de la experiencia
   --------------------------------------------------------------------------
   Módulos:
     · Util        → utilidades (texto con negrillas, segmentación, etc.)
     · Falling     → esferas y copos que caen suavemente
     · Router      → navegación entre pantallas con transición de papel de regalo
     · Letter      → pergaminos con escritura letra por letra
     · Rules       → instrucciones de la lista de deseos
     · Wishlist    → catálogo de regalos + lista de Santa (marcar conseguidos)
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.CARTA;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReduced = () => reduceMotion.matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ======================================================================
     UTIL
     ====================================================================== */
  const Util = {
    escape(str) {
      return str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    },
    /** Convierte **negrilla** en <strong> (texto escapado). */
    rich(str) {
      return Util.escape(str).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    },
    /** Divide un texto en segmentos { text, bold }. */
    segments(str) {
      const out = [];
      const re = /\*\*(.+?)\*\*/g;
      let last = 0, m;
      while ((m = re.exec(str))) {
        if (m.index > last) out.push({ text: str.slice(last, m.index), bold: false });
        out.push({ text: m[1], bold: true });
        last = re.lastIndex;
      }
      if (last < str.length) out.push({ text: str.slice(last), bold: false });
      return out;
    },
    /** Separa en grafemas para no partir emojis como 🎅🏻 o ❤️. */
    graphemes: (function () {
      if (window.Intl && Intl.Segmenter) {
        const seg = new Intl.Segmenter('es', { granularity: 'grapheme' });
        return (str) => Array.from(seg.segment(str), (s) => s.segment);
      }
      return (str) => Array.from(str);
    })(),
    plain(str) { return str.replace(/\*\*/g, ''); },
    rand: (min, max) => min + Math.random() * (max - min),
    pick: (arr) => arr[Math.floor(Math.random() * arr.length)]
  };

  /* ======================================================================
     ONDA EN LOS BOTONES
     ====================================================================== */
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn || prefersReduced()) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const dot = document.createElement('span');
    dot.className = 'ripple';
    dot.style.width = dot.style.height = size + 'px';
    dot.style.left = (e.clientX - rect.left - size / 2) + 'px';
    dot.style.top = (e.clientY - rect.top - size / 2) + 'px';
    btn.appendChild(dot);
    dot.addEventListener('animationend', () => dot.remove());
  });

  /* ======================================================================
     ESFERAS Y COPOS CAYENDO
     ====================================================================== */
  const Falling = (function () {
    const layer = $('#fallLayer');
    // Combinaciones de color tomadas de la foto de esferas de referencia
    const palettes = [
      ['#FBD3DF', '#E58FAA'], // rosado pastel
      ['#F4B6C8', '#C2527A'], // rosado intenso
      ['#F6D8C6', '#C99076'], // oro rosa
      ['#FFFFFF', '#EBCFD8'], // perla
      ['#E3889F', '#8E2F4F'], // vinotinto
      ['#FBE6C8', '#D2AA63']  // dorado suave
    ];
    let uid = 0;

    function bauble() {
      const [c1, c2] = Util.pick(palettes);
      const id = 'bg' + (uid++);
      const glitter = Math.random() < 0.5;
      let dots = '';
      if (glitter) {
        for (let i = 0; i < 10; i++) {
          const a = Math.random() * Math.PI * 2, r = Math.random() * 14;
          dots += `<circle cx="${(20 + Math.cos(a) * r).toFixed(1)}" cy="${(28 + Math.sin(a) * r).toFixed(1)}" r="${Util.rand(.5, 1.2).toFixed(1)}" fill="#fff" opacity="${Util.rand(.4, .9).toFixed(2)}"/>`;
        }
      }
      return `<svg viewBox="0 0 40 46" aria-hidden="true"><defs><radialGradient id="${id}" cx="35%" cy="38%" r="72%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".22" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs>` +
        `<path d="M20 0v4" stroke="#C9A45C" stroke-width="1.4"/><rect x="15" y="4" width="10" height="7" rx="2" fill="#D9B46A"/><rect x="15" y="8.5" width="10" height="1.4" fill="#B89048"/>` +
        `<circle cx="20" cy="28" r="17" fill="url(#${id})"/>${dots}<ellipse cx="13.5" cy="21" rx="3.6" ry="6" fill="#fff" opacity=".5" transform="rotate(32 13.5 21)"/></svg>`;
    }

    function snowflake() {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-snow"/></svg>';
    }

    function build() {
      layer.innerHTML = '';
      const w = window.innerWidth;
      const total = w < 640 ? 11 : w < 1100 ? 15 : 19;
      for (let i = 0; i < total; i++) {
        const isSnow = i % 3 === 2;
        const el = document.createElement('div');
        el.className = 'faller' + (isSnow ? ' faller--snow' : '');
        const size = isSnow ? Util.rand(12, 20) : Util.rand(22, w < 640 ? 38 : 48);
        const dur = Util.rand(16, 30);
        el.style.setProperty('--x', Util.rand(-2, 98).toFixed(1) + 'vw');
        el.style.setProperty('--size', size.toFixed(0) + 'px');
        el.style.setProperty('--dur', dur.toFixed(1) + 's');
        el.style.setProperty('--delay', (-Util.rand(0, dur)).toFixed(1) + 's');
        el.style.setProperty('--drift', Util.rand(-8, 8).toFixed(1) + 'vw');
        el.style.setProperty('--spin', Util.rand(-40, 40).toFixed(0) + 'deg');
        el.style.opacity = isSnow ? Util.rand(.6, .95).toFixed(2) : Util.rand(.75, 1).toFixed(2);
        el.innerHTML = isSnow ? snowflake() : bauble();
        layer.appendChild(el);
      }
    }

    let lastW = 0;
    function init() {
      if (prefersReduced()) return;
      lastW = window.innerWidth;
      build();
      let t;
      window.addEventListener('resize', () => {
        clearTimeout(t);
        t = setTimeout(() => {
          // Solo reconstruir si cambia el ancho de verdad (no al ocultarse la barra del móvil)
          if (Math.abs(window.innerWidth - lastW) > 120) { lastW = window.innerWidth; build(); }
        }, 300);
      });
    }
    return { init };
  })();

  // Pausar animaciones cuando la pestaña no está visible (ahorra batería)
  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('is-paused', document.hidden);
  });

  /* ======================================================================
     ROUTER — navegación entre pantallas
     ====================================================================== */
  const Router = (function () {
    const order = ['portada', 'carta', 'instrucciones', 'wishlist'];
    const names = { portada: 'Portada', carta: 'La carta', instrucciones: 'Instrucciones de la lista de deseos', wishlist: 'Mi lista de regalos' };
    const veil = $('#veil');
    const topbar = $('#topbar');
    const announcer = $('#announcer');
    const visited = new Set(JSON.parse(sessionStorage.getItem('carta-visited') || '["portada"]'));
    let current = null;
    let busy = false;
    const hooks = {};

    function on(screen, fn) { hooks[screen] = fn; }

    function updateChrome() {
      topbar.hidden = current === 'portada';
      document.body.dataset.screen = current;
      $$('.steps button').forEach((b) => {
        const s = b.dataset.go;
        b.classList.toggle('is-current', s === current);
        b.classList.toggle('is-done', visited.has(s) && s !== current);
        b.disabled = !visited.has(s);
        if (s === current) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
    }

    function show(screen) {
      $$('.screen').forEach((el) => {
        const active = el.dataset.screen === screen;
        el.hidden = !active;
        el.classList.toggle('is-active', active);
        el.classList.remove('is-entering');
      });
      current = screen;
      visited.add(screen);
      sessionStorage.setItem('carta-visited', JSON.stringify([...visited]));
      window.scrollTo({ top: 0, behavior: 'instant' });
      updateChrome();
      const el = $('#' + screen);
      void el.offsetWidth; // reinicia la animación de entrada
      el.classList.add('is-entering');
      announcer.textContent = names[screen];
      if (hooks[screen]) hooks[screen]();
    }

    async function go(screen, { push = true } = {}) {
      if (busy || screen === current || !order.includes(screen)) return;
      busy = true;
      if (push) history.pushState({ screen }, '', screen === 'portada' ? location.pathname + location.search : '#' + screen);

      if (prefersReduced() || current === null) {
        show(screen);
      } else {
        veil.classList.add('is-on');
        void veil.offsetWidth;
        veil.classList.add('is-closed');
        await wait(900);
        show(screen);
        await wait(120);
        veil.classList.remove('is-closed');
        await wait(650);
        veil.classList.remove('is-on');
      }
      $('#app').focus({ preventScroll: true });
      busy = false;
    }

    function back() {
      const i = order.indexOf(current);
      if (i > 0) go(order[i - 1]);
    }

    function init() {
      document.addEventListener('click', (e) => {
        const t = e.target.closest('[data-go]');
        if (t && !t.disabled) { e.preventDefault(); go(t.dataset.go); }
        if (e.target.closest('[data-action="back"]')) back();
      });
      window.addEventListener('popstate', (e) => {
        const s = (e.state && e.state.screen) || hashScreen() || 'portada';
        go(s, { push: false });
      });
      const start = hashScreen();
      // Solo se puede entrar directo a una sección ya visitada en esta sesión
      const first = start && visited.has(start) ? start : 'portada';
      history.replaceState({ screen: first }, '', first === 'portada' ? location.pathname + location.search : '#' + first);
      go(first, { push: false });
    }

    function hashScreen() {
      const h = location.hash.replace('#', '');
      return order.includes(h) ? h : null;
    }

    return { init, go, on, get current() { return current; } };
  })();

  /* ======================================================================
     LETTER — pergaminos con escritura letra por letra
     ====================================================================== */
  const Letter = (function () {
    const pages = DATA.letterPages;
    const scroll = $('#letterScroll');
    const paper = $('.scroll__paper', scroll);
    const textEl = $('#letterText');
    const a11yEl = $('#letterA11y');
    const quill = $('#quill');
    const counter = $('#pageCounter');
    const dotsEl = $('#pageDots');
    const prevBtn = $('#prevPageBtn');
    const nextBtn = $('#nextPageBtn');
    const skipBtn = $('#skipBtn');
    const fastBtn = $('#fastBtn');
    const finale = $('#letterFinale');

    const done = new Set(JSON.parse(sessionStorage.getItem('carta-pages') || '[]'));
    let index = 0;
    let chars = [];
    let pos = 0;
    let raf = null;
    let fast = false;
    let typing = false;
    let animating = false;
    let lastUserScroll = 0;

    // Ritmo de escritura (ms): base por letra + pausas en la puntuación
    const PACE = { base: 22, comma: 160, stop: 320, para: 480 };
    const EMOJI = /\p{Extended_Pictographic}/u;

    ['wheel', 'touchmove', 'keydown'].forEach((ev) =>
      window.addEventListener(ev, () => { lastUserScroll = performance.now(); }, { passive: true }));

    function buildDots() {
      dotsEl.innerHTML = pages.map(() => '<span></span>').join('');
    }

    function updateMeta() {
      counter.textContent = `Pergamino ${index + 1} de ${pages.length}`;
      $$('span', dotsEl).forEach((d, i) => {
        d.classList.toggle('is-current', i === index);
        d.classList.toggle('is-done', done.has(i) && i !== index);
      });
      prevBtn.hidden = index === 0;
    }

    /** Construye el pergamino con cada letra en su <span> (oculta). */
    function render(i) {
      const blocks = pages[i];
      textEl.innerHTML = '';
      textEl.classList.remove('is-complete');
      chars = [];
      const frag = document.createDocumentFragment();
      blocks.forEach((b, bi) => {
        const p = document.createElement('p');
        if (b.t === 'greeting') p.className = 'greeting';
        if (b.t === 'sign') p.className = 'sign';
        Util.segments(b.text).forEach((seg) => {
          const host = seg.bold ? document.createElement('strong') : p;
          Util.graphemes(seg.text).forEach((g) => {
            const s = document.createElement('span');
            s.className = EMOJI.test(g) ? 'ch emoji' : 'ch';
            s.textContent = g;
            host.appendChild(s);
            chars.push({ el: s, g, end: false });
          });
          if (seg.bold) p.appendChild(host);
        });
        if (chars.length) chars[chars.length - 1].end = true;
        frag.appendChild(p);
      });
      textEl.appendChild(frag);
      a11yEl.innerHTML = blocks.map((b) => `<p>${Util.rich(b.text)}</p>`).join('');
      pos = 0;
    }

    function delayFor(c) {
      if (c.end) return PACE.para;
      if (/[.!?…]/.test(c.g)) return PACE.stop;
      if (/[,;:]/.test(c.g)) return PACE.comma;
      return PACE.base;
    }

    function placeQuill(el) {
      const pr = paper.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const x = r.right - pr.left - 4;
      const y = r.bottom - pr.top - 44;
      quill.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      // Mantener visible la línea que se está escribiendo (si la persona no está desplazándose)
      if (performance.now() - lastUserScroll > 2500) {
        const limit = window.innerHeight - 140;
        if (r.bottom > limit) window.scrollBy({ top: r.bottom - limit + 40, behavior: 'smooth' });
      }
    }

    function type() {
      typing = true;
      quill.classList.add('is-writing');
      skipBtn.hidden = false; fastBtn.hidden = false; nextBtn.hidden = true;
      let acc = 0;
      let last = performance.now();
      let gap = 0;

      const step = (now) => {
        acc += now - last; last = now;
        const mult = fast ? 0.28 : 1;
        let revealed = null;
        while (pos < chars.length && acc >= gap * mult) {
          acc -= gap * mult;
          const c = chars[pos];
          c.el.classList.add('on');
          revealed = c.el;
          gap = delayFor(c);
          pos++;
        }
        if (revealed) placeQuill(revealed);
        if (pos < chars.length) raf = requestAnimationFrame(step);
        else finish();
      };
      raf = requestAnimationFrame(step);
    }

    function stop() {
      cancelAnimationFrame(raf);
      raf = null;
      typing = false;
      quill.classList.remove('is-writing');
    }

    function complete() {
      stop();
      chars.forEach((c) => c.el.classList.add('on'));
      textEl.classList.add('is-complete');
      pos = chars.length;
      finish();
    }

    function finish() {
      stop();
      textEl.classList.add('is-complete');
      done.add(index);
      sessionStorage.setItem('carta-pages', JSON.stringify([...done]));
      updateMeta();
      skipBtn.hidden = true; fastBtn.hidden = true;
      const isLast = index === pages.length - 1;
      nextBtn.hidden = isLast;
      if (isLast) showFinale();
    }

    function showFinale() {
      if (!finale.hidden) return;
      finale.hidden = false;
      setTimeout(() => finale.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'center' }), 250);
    }

    function scrollToScroll() {
      const top = scroll.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: Math.max(0, top), behavior: prefersReduced() ? 'auto' : 'smooth' });
    }

    /** Muestra un pergamino: enrolla el anterior, desenrolla el nuevo y escribe. */
    async function goTo(i, { first = false } = {}) {
      if (animating || i < 0 || i >= pages.length) return;
      animating = true;
      stop();
      finale.hidden = true;
      nextBtn.hidden = true;

      if (!first && !prefersReduced()) {
        scroll.style.setProperty('--paper-h', paper.offsetHeight + 'px');
        scroll.classList.remove('is-unrolling');
        scroll.classList.add('is-rolling');
        await wait(480);
        scrollToScroll();
      }

      index = i;
      render(i);
      updateMeta();
      scroll.classList.remove('is-rolling');

      const instant = done.has(i) || prefersReduced();
      if (instant) { chars.forEach((c) => c.el.classList.add('on')); textEl.classList.add('is-complete'); }

      if (!prefersReduced()) {
        scroll.style.setProperty('--paper-h', paper.offsetHeight + 'px');
        void scroll.offsetWidth;
        scroll.classList.add('is-unrolling');
        await wait(first ? 1100 : 950);
        scroll.classList.remove('is-unrolling');
      }
      animating = false;

      if (instant) finish();
      else type();
    }

    function init() {
      buildDots();
      nextBtn.addEventListener('click', () => goTo(index + 1));
      prevBtn.addEventListener('click', () => goTo(index - 1));
      skipBtn.addEventListener('click', complete);
      fastBtn.addEventListener('click', () => {
        fast = !fast;
        fastBtn.setAttribute('aria-pressed', String(fast));
        $('span', fastBtn).textContent = fast ? 'Velocidad normal' : 'Escribir más rápido';
      });
      Router.on('carta', () => {
        finale.hidden = true;
        // Primera visita: espera a que termine la transición antes de escribir
        setTimeout(() => goTo(0, { first: true }), prefersReduced() ? 0 : 700);
      });
    }

    return { init, stop };
  })();

  /* ======================================================================
     RULES — instrucciones de la lista de deseos
     ====================================================================== */
  const Rules = (function () {
    let observer = null;

    function render() {
      const d = DATA.instructions;
      $('#rulesStop').textContent = d.stop;
      $('#rulesTitle').textContent = d.title;
      $('#rulesIntro').innerHTML = Util.rich(d.intro);
      $('#rulesList').innerHTML = d.steps.map((s, i) => `
        <li class="rule${s.important ? ' rule--important' : ''}">
          <span class="rule__icon" aria-hidden="true">
            <svg><use href="#ic-${s.icon}"/></svg>
            <span class="rule__num">${i + 1}</span>
          </span>
          <h3 class="rule__title"><span class="sr-only">Instrucción ${i + 1}: </span>${s.important ? '<span class="rule__badge">Importante</span>' : ''}${Util.rich(s.title)}</h3>
          <div class="rule__body">${s.body.map((p) => `<p>${Util.rich(p)}</p>`).join('')}</div>
        </li>`).join('');
      $('#rulesRemember').innerHTML = `<p>${Util.rich(d.remember)}</p>`;
      $('#rulesOutro').innerHTML = d.outro.map((p) => `<p>${Util.rich(p)}</p>`).join('');
    }

    function reveal() {
      const items = $$('.rule');
      if (prefersReduced() || !('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-visible')); return; }
      if (observer) observer.disconnect();
      items.forEach((el) => el.classList.remove('is-visible'));
      observer = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('is-visible'); observer.unobserve(en.target); }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
      items.forEach((el) => observer.observe(el));
    }

    function init() {
      render();
      Router.on('instrucciones', () => { Letter.stop(); reveal(); });
    }
    return { init };
  })();

  /* ======================================================================
     WISHLIST — catálogo de regalos
     ====================================================================== */
  const Wishlist = (function () {
    const KEY = 'carta-santa-conseguidos';
    const checked = new Set(JSON.parse(localStorage.getItem(KEY) || '[]'));
    const swatches = { Pimiento: '#7A1F35', Hielo: '#E8EEF1', Espiga: '#D9BC8C', Negro: '#2C2729' };
    const total = DATA.gifts.length + DATA.mandatory.length;
    let observer = null;

    function detailHTML(d) {
      let html = `<div class="detail${d.important ? ' detail--important' : ''}">`;
      if (d.label) html += `<span class="detail__label">${Util.escape(d.label)}</span>`;
      if (d.chips) html += `<div class="chips">${d.chips.map((c) => `<span class="chip"><i style="background:${swatches[c] || '#fff'}"></i>${Util.escape(c)}</span>`).join('')}</div>`;
      if (d.chipsPlain) html += `<div class="chips">${d.chipsPlain.map((c) => `<span class="chip chip--plain">${Util.escape(c)}</span>`).join('')}</div>`;
      if (d.text) html += `<p>${Util.rich(d.text)}</p>`;
      if (d.list) html += `<ul>${d.list.map((li) => `<li>${Util.rich(li)}</li>`).join('')}</ul>`;
      return html + '</div>';
    }

    function cardHTML(g, n, { mandatory = false } = {}) {
      const isOn = checked.has(g.id);
      const num = String(n).padStart(2, '0');
      const facts = mandatory ? `
          <dl class="gift__facts">
            <div class="fact"><dt aria-label="Precio">🏷️</dt><dd><span class="fact__price">Sin valor monetario</span><span class="fact__note">Obligatorio y no negociable</span></dd></div>
          </dl>` : `
          <dl class="gift__facts">
            ${g.price ? `<div class="fact"><dt aria-label="Precio">🏷️</dt><dd><span class="fact__price">${Util.escape(g.price.label)}</span>${g.price.approx ? '<span class="fact__approx">aprox.</span>' : ''}${g.price.note ? `<span class="fact__note">${Util.escape(g.price.note)}</span>` : ''}</dd></div>` : ''}
            ${g.store ? `<div class="fact"><dt aria-label="Tienda">🛍️</dt><dd>${Util.escape(g.store)}</dd></div>` : ''}
          </dl>`;

      let action = '';
      if (!mandatory && g.link) {
        action = `<a class="btn btn--primary gift__link" href="${Util.escape(g.link.url)}" target="_blank" rel="noopener noreferrer">${Util.escape(g.link.label)} <svg class="ico"><use href="#i-link"/></svg><span class="sr-only"> (se abre en otra pestaña)</span></a>`;
      }

      return `
      <article class="gift${g.wide ? ' gift--wide' : ''}${isOn ? ' is-checked' : ''}" data-id="${g.id}" aria-labelledby="gift-${g.id}">
        ${mandatory ? '<span class="gift__ribbon">No negociable</span>' : ''}
        <div class="gift__media">
          <span class="gift__num" aria-hidden="true">${num}</span>
          ${mandatory ? '' : '<svg class="gift__bow" aria-hidden="true"><use href="#i-bow"/></svg>'}
          ${g.giftCard ? '<span class="gift__giftcard">Gift card</span>' : ''}
          <img src="${g.img}" alt="${Util.escape(g.alt)}" loading="lazy" decoding="async" style="object-fit:${g.imgFit || 'cover'};object-position:${g.imgPos || '50% 50%'}">
        </div>
        <div class="gift__body">
          <h3 class="gift__name" id="gift-${g.id}"><span class="sr-only">Regalo ${n}: </span>${Util.escape(g.name)}</h3>
          <p class="gift__variant">${Util.escape(g.variant)}</p>
          ${facts}
          <div class="gift__details">${g.details.map(detailHTML).join('')}</div>
          <div class="gift__actions">
            ${action}
            <button class="gift__check" type="button" aria-pressed="${isOn}" data-check="${g.id}">
              <svg class="ico"><use href="#i-check"/></svg><span>${isOn ? 'Conseguido' : 'Marcar conseguido'}</span>
            </button>
          </div>
        </div>
      </article>`;
    }

    function render() {
      $('#giftCardRule').innerHTML = Util.rich(DATA.giftCardRule);
      $('#giftGrid').innerHTML = DATA.gifts.map((g, i) => cardHTML(g, i + 1)).join('');
      $('#mandatoryGrid').innerHTML = DATA.mandatory.map((g, i) => cardHTML(g, DATA.gifts.length + i + 1, { mandatory: true })).join('');
      updateProgress();
    }

    function updateProgress() {
      const n = checked.size;
      $('#progressText').textContent = n === 0
        ? `Lista de Santa: marca lo que vayas consiguiendo (0 de ${total})`
        : `Lista de Santa: ${n} de ${total} conseguidos`;
      $('#progressBar').style.width = (n / total * 100) + '%';
    }

    function toggle(btn) {
      const id = btn.dataset.check;
      const on = !checked.has(id);
      on ? checked.add(id) : checked.delete(id);
      localStorage.setItem(KEY, JSON.stringify([...checked]));
      btn.setAttribute('aria-pressed', String(on));
      $('span', btn).textContent = on ? 'Conseguido' : 'Marcar conseguido';
      btn.closest('.gift').classList.toggle('is-checked', on);
      updateProgress();
    }

    function reveal() {
      const cards = $$('.gift');
      if (prefersReduced() || !('IntersectionObserver' in window)) { cards.forEach((c) => c.classList.add('is-visible')); return; }
      if (observer) observer.disconnect();
      // Las tarjetas visibles al entrar aparecen en cascada; el resto, al desplazarse
      observer = new IntersectionObserver((entries) => {
        let k = 0;
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const el = en.target;
            el.style.transitionDelay = (k++ * 90) + 'ms';
            el.classList.add('is-visible');
            setTimeout(() => { el.style.transitionDelay = ''; }, 900 + k * 90);
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.08 });
      cards.forEach((c) => observer.observe(c));
    }

    function init() {
      render();
      document.addEventListener('click', (e) => {
        const b = e.target.closest('[data-check]');
        if (b) toggle(b);
      });
      $('#toTopBtn').addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' }));
      Router.on('wishlist', () => { Letter.stop(); reveal(); });
    }
    return { init };
  })();

  /* ======================================================================
     INICIO
     ====================================================================== */
  function boot() {
    Falling.init();
    Letter.init();
    Rules.init();
    Wishlist.init();
    Router.on('portada', () => Letter.stop());
    Router.init();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
