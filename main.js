{
  /* ================= Settings to fill in ================= */
  // WhatsApp number in international format, digits only (e.g. '573001234567').
  // Empty = WhatsApp opens and lets the visitor pick the contact.
  const WHATSAPP_NUMBER = '573004957501';
  // Exact location of the spa. For now: central Santa Marta.
  const SPA_LOCATION = { lng: -74.1990, lat: 11.2408, zoom: 14, address: 'Santa Marta, Colombia' };
  // Opening hours, Colombia time. Days: 0 = Sunday … 6 = Saturday.
  const HOURS = { days: [1, 2, 3, 4, 5, 6], open: 9, close: 19 };
  const ADVICE = 'No lo sé, estoy buscando asesoría';

  // One list drives the service carousel and the form's select.
  // Services and techniques taken from the spa's Instagram posts (Reductor 2×1, Combo depilación,
  // the October body/face poster and the "Ya estamos agendando" poster).
  const SERVICES = [
    { cat: 'Cuidado Facial', photo: 'facial', alt: 'Mujer relajada recibiendo un tratamiento facial',
      text: 'Estética facial y rejuvenecimiento para una piel limpia, hidratada y luminosa. Cada protocolo se adapta a tu tipo de piel y a lo que buscas, y lo completamos con depilación de cejas y bozo para un acabado impecable.',
      items: ['Estética facial', 'Rejuvenecimiento facial', 'Depilación de cejas y bozo'] },
    { cat: 'Cuerpo', photo: 'cuerpo', alt: 'Herramientas de madera para maderoterapia en una canasta',
      text: 'Reducción de medidas, tonificación, reafirmación y moldeamiento corporal con maderoterapia, crioterapia, carboxiterapia, gimnasia pasiva y manta térmica. También tratamos la celulitis y ofrecemos depilación de axila, media pierna y bikini.',
      items: ['Reducción de medidas', 'Maderoterapia', 'Crioterapia', 'Carboxiterapia', 'Gimnasia pasiva', 'Manta térmica', 'Tonificación y reafirmación', 'Tratamiento de celulitis', 'Moldeamiento corporal', 'Depilación corporal'] },
    { cat: 'Relajación y Salud', photo: 'relajacion', alt: 'Manos de terapeuta dando un masaje en la espalda',
      text: 'Masajes relajantes y drenaje linfático para liberar tensión, desinflamar y renovar tu energía. Un momento de spa y cuidado personal pensado para ti, que también puedes regalar con nuestros bonos de regalo.',
      items: ['Masaje relajante', 'Drenaje linfático', 'Spa y cuidado personal', 'Bonos de regalo'] }
  ];
  const START_SLIDE = 1; // "Cuerpo" opens in the centre

  const FAQ = [
    ['¿Cuánto dura una sesión?', 'Depende del tratamiento. Al agendar te contamos la duración exacta de tu sesión.'],
    ['¿Cómo agendo mi cita?', 'Escríbenos por WhatsApp o por mensaje directo en Instagram, o usa el formulario de esta página. Atendemos de lunes a sábado de 9am a 7pm.'],
    ['¿Qué medios de pago reciben?', 'Te confirmamos los medios de pago disponibles al momento de agendar.'],
    ['¿Puedo pedir una valoración antes de elegir un tratamiento?', 'Sí. Elige “No lo sé, estoy buscando asesoría” en el formulario y te orientamos según lo que buscas.'],
    ['¿Tienen bonos de regalo?', 'Sí, puedes regalar bienestar con un bono. Escríbenos para armarlo a tu medida.']
  ];

  const IG = [
    ['ig-1', 'Toallas enrolladas y velas en un estante de madera'],
    ['ig-2', 'Toalla, sales y vela encendida sobre una mesa'],
    ['ig-3', 'Vela aromática con toallas y flores secas'],
    ['ig-4', 'Velas encendidas junto a toallas blancas'],
    ['ig-5', 'Camilla de masaje con toalla enrollada y vela'],
    ['ig-6', 'Mujer con mascarilla facial en tratamiento']
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const waUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  /* ---------- Render services, select, FAQ, Instagram ---------- */
  $('[data-services]').innerHTML = SERVICES.map((s, i) => `
    <div class="slide" data-slide="${i}" role="group" aria-roledescription="tarjeta" aria-label="${i + 1} de ${SERVICES.length}: ${esc(s.cat)}">
      <article class="card">
        <div class="card-photo"><img data-swap="foto-${i}" src="assets/${s.photo}.jpg" alt="${esc(s.alt)}" draggable="false"></div>
        <div class="card-body">
          <h3>${esc(s.cat)}</h3>
          <p>${esc(s.text)}</p>
        </div>
      </article>
    </div>`).join('');

  const select = $('[data-select]');
  select.insertAdjacentHTML('beforeend', SERVICES.map((s) =>
    `<optgroup label="${esc(s.cat)}">${s.items.map((it) => `<option>${esc(it)}</option>`).join('')}</optgroup>`).join('') +
    `<option value="${esc(ADVICE)}">${esc(ADVICE)}</option>`);

  $('[data-faq]').innerHTML = FAQ.map(([q, a]) => `
    <details class="faq-item"><summary><span>${esc(q)}</span><span class="pm" aria-hidden="true"></span></summary><p>${esc(a)}</p></details>`).join('');

  $('[data-ig]').innerHTML = IG.map(([id, alt], i) => `
    <a href="https://www.instagram.com/centroesteticoblissspa/" target="_blank" rel="noopener" data-fade style="--i:${i}" aria-label="Ver en Instagram: ${esc(alt)}">
      <img src="assets/${id}.jpg" alt="${esc(alt)}" loading="lazy"></a>`).join('');

  $$('[data-year]').forEach((n) => { n.textContent = new Date().getFullYear(); });

  /* ---------- Fade-up on scroll ---------- */
  const fadeIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); fadeIO.unobserve(e.target); } });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('[data-fade]').forEach((el) => {
    // stagger siblings inside the hero copy, about copy and contact intro
    if (!el.style.getPropertyValue('--i') && el.parentElement.matches('.hero-copy, .about-copy, .contact-intro, .foot-in')) {
      el.style.setProperty('--i', [...el.parentElement.children].indexOf(el));
    }
    fadeIO.observe(el);
  });

  /* ---------- Hero video ---------- */
  const video = $('.hero-video');
  if (video && !reduced) {
    video.src = video.dataset.src;
    video.play().catch(() => {});
  }

  /* ---------- Services: swipe carousel (small screens only) ---------- */
  // On computers the cards are a plain three-column grid; this only runs while the screen is 900px or narrower.
  const carousel = $('[data-carousel]');
  const stage = $('[data-services]', carousel);
  const slides = $$('.slide', stage);
  const small = matchMedia('(max-width: 900px)');
  let active = START_SLIDE;
  const go = (n) => {
    active = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((s, i) => {
      const d = i - active;
      s.style.setProperty('--d', d);
      s.style.setProperty('--ad', Math.abs(d));
      s.classList.toggle('is-active', d === 0);
      s.classList.toggle('is-far', Math.abs(d) > 1);
      // in carousel mode, screen readers read the centre card only
      s.toggleAttribute('aria-hidden', small.matches && d !== 0);
    });
  };
  go(active);
  small.addEventListener('change', () => go(active));

  // swipe: the cards follow the finger, then settle on the nearest card
  let startX = null, dx = 0, dragging = false, justDragged = false;
  stage.addEventListener('pointerdown', (e) => {
    if (!small.matches || (e.pointerType === 'mouse' && e.button !== 0)) return;
    startX = e.clientX; dx = 0; dragging = false;
  });
  stage.addEventListener('pointermove', (e) => {
    if (startX === null) return;
    dx = e.clientX - startX;
    if (!dragging && Math.abs(dx) > 8) {
      dragging = true;
      carousel.classList.add('is-dragging');
      stage.setPointerCapture(e.pointerId);
    }
    if (dragging) {
      const atEdge = (active === 0 && dx > 0) || (active === slides.length - 1 && dx < 0);
      stage.style.setProperty('--drag', `${(dx * (atEdge ? 0.25 : 0.7)).toFixed(1)}px`);
    }
  });
  const endDrag = () => {
    if (startX === null) return;
    if (dragging) {
      const limit = slides[active].offsetWidth * 0.18;
      if (dx < -limit) go(active + 1);
      else if (dx > limit) go(active - 1);
      justDragged = true;
      setTimeout(() => { justDragged = false; }, 0);
    }
    startX = null; dragging = false;
    carousel.classList.remove('is-dragging');
    stage.style.setProperty('--drag', '0px');
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  // tap: left of the centre card goes back, right of it goes forward
  // (listens on the whole section so the side margins next to the cards count too)
  stage.closest('section').addEventListener('click', (e) => {
    if (!small.matches || justDragged) return;
    // compare with where the centre card rests (not where it is mid-animation), so quick taps work
    const s = stage.getBoundingClientRect();
    if (e.clientY < s.top || e.clientY > s.bottom) return;
    const half = slides[active].offsetWidth / 2;
    const mid = s.left + s.width / 2;
    if (e.clientX < mid - half) go(active - 1);
    else if (e.clientX > mid + half) go(active + 1);
  });
  // keyboard: arrow keys while the carousel has focus
  carousel.addEventListener('keydown', (e) => {
    if (!small.matches) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('.menu-btn');
  const nav = $('#nav');
  const top = $('[data-top]');
  const hero = $('.hero');
  // header is transparent over the hero video, solid cream once scrolled past it (or while the menu is open)
  const setHeader = () => {
    // turn solid as soon as the page moves, so the logo never sits on top of the hero text
    const overHero = scrollY < 40;
    top.classList.toggle('on-hero', overHero && !nav.classList.contains('open'));
  };
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    setHeader();
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('scroll', setHeader, { passive: true });
  addEventListener('resize', setHeader);
  setHeader();

  /* ---------- Open / closed badge (Colombia time) ---------- */
  const fmtHour = (h) => (h === 12 ? '12pm' : h > 12 ? `${h - 12}pm` : `${h}am`);
  const dayNames = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const updateStatus = () => {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Bogota', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
    const t = Number(parts.hour) + Number(parts.minute) / 60;
    const openToday = HOURS.days.includes(day);
    const isOpen = openToday && t >= HOURS.open && t < HOURS.close;
    let text;
    if (isOpen) text = `Abierto ahora · cierra a las ${fmtHour(HOURS.close)}`;
    else if (openToday && t < HOURS.open) text = `Cerrado · abre hoy a las ${fmtHour(HOURS.open)}`;
    else {
      let n = 1;
      while (!HOURS.days.includes((day + n) % 7) && n < 7) n++;
      const when = n === 1 ? 'mañana' : `el ${dayNames[(day + n) % 7]}`;
      text = `Cerrado · abre ${when} a las ${fmtHour(HOURS.open)}`;
    }
    $$('[data-status]').forEach((el) => {
      el.classList.toggle('is-open', isOpen);
      el.classList.toggle('is-closed', !isOpen);
      $('.status-text', el).textContent = text;
    });
  };
  updateStatus();
  setInterval(updateStatus, 60000);

  /* ---------- WhatsApp links + floating button ---------- */
  $$('[data-wa]').forEach((a) => { a.href = waUrl('Hola Bliss Spa, quisiera información sobre sus servicios.'); });
  const fab = $('.wa-fab');
  const heroIO = new IntersectionObserver(([e]) => fab.classList.toggle('show', !e.isIntersecting), { threshold: 0.1 });
  heroIO.observe(hero);

  /* ---------- Map (MapLibre + OpenFreeMap) ---------- */
  const dirUrl = `https://www.google.com/maps/dir/?api=1&destination=${SPA_LOCATION.lat},${SPA_LOCATION.lng}`;
  $$('[data-directions]').forEach((a) => { a.href = dirUrl; });
  $('[data-address]').textContent = SPA_LOCATION.address;
  const mapEl = $('#map');
  const showMapFallback = () => { $('.map-fallback', mapEl).hidden = false; };
  let mapStarted = false;
  const startMap = () => {
    if (mapStarted) return;
    mapStarted = true;
    if (!window.maplibregl) { showMapFallback(); return; }
    let loaded = false;
    try {
      const map = new maplibregl.Map({
        container: mapEl,
        style: 'https://tiles.openfreemap.org/styles/positron',
        center: [SPA_LOCATION.lng, SPA_LOCATION.lat],
        zoom: SPA_LOCATION.zoom,
        cooperativeGestures: true,
        attributionControl: { compact: true }
      });
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
      const pin = document.createElement('div');
      pin.className = 'map-pin';
      pin.innerHTML = '<svg aria-hidden="true"><use href="#lotus"/></svg>';
      new maplibregl.Marker({ element: pin, anchor: 'bottom-left', offset: [-4, 4] })
        .setLngLat([SPA_LOCATION.lng, SPA_LOCATION.lat]).addTo(map);
      map.on('load', () => {
        loaded = true;
        // tint the neutral basemap toward the brand colours
        const tint = { background: '#F8F4EE', water: '#CFE3E6', park: '#E7EFE4' };
        map.getStyle().layers.forEach((l) => {
          if (l.type === 'background') map.setPaintProperty(l.id, 'background-color', tint.background);
          if (l.type === 'fill' && /water/.test(l.id)) map.setPaintProperty(l.id, 'fill-color', tint.water);
          if (l.type === 'fill' && /park|landcover|wood/.test(l.id)) map.setPaintProperty(l.id, 'fill-color', tint.park);
          if (l.type === 'fill' && /building/.test(l.id)) map.setPaintProperty(l.id, 'fill-color', '#EFE7DE');
        });
      });
      map.on('error', () => { if (!loaded) showMapFallback(); });
      setTimeout(() => { if (!loaded) showMapFallback(); }, 8000);
    } catch (err) { showMapFallback(); }
  };
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { startMap(); io.disconnect(); } }, { rootMargin: '300px' }).observe(mapEl);

  /* ---------- Form: draft + WhatsApp ---------- */
  const form = $('[data-form]');
  const preview = $('[data-preview]');
  const err = $('[data-error]');
  const ready = $('[data-ready]');
  const readyLink = $('[data-ready-link]');
  const draft = () => {
    const name = form.elements.name.value.trim();
    const service = form.elements.service.value;
    const msg = form.elements.msg.value.trim();
    const phone = form.elements.phone.value.trim();
    let text = `Hola Bliss Spa${name ? `, soy ${name}` : ''}.`;
    if (service === ADVICE) text += ' No sé qué tratamiento elegir y estoy buscando asesoría.';
    else if (service) text += ` Me interesa ${service}.`;
    else text += ' Quisiera agendar una cita.';
    if (msg) text += `\n\n${msg}`;
    if (phone) text += `\n\nMi número: ${phone}`;
    return text;
  };
  const refresh = () => { preview.textContent = draft(); ready.hidden = true; };
  form.addEventListener('input', refresh);
  form.addEventListener('change', refresh);
  refresh();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const missing = ['name', 'phone', 'service'].filter((k) => !form.elements[k].value.trim());
    $$('.field', form).forEach((f) => f.classList.remove('invalid'));
    missing.forEach((k) => form.elements[k].closest('.field').classList.add('invalid'));
    if (missing.length) {
      err.textContent = 'Completa tu nombre, tu teléfono y el servicio que te interesa.';
      err.hidden = false;
      form.elements[missing[0]].focus();
      return;
    }
    err.hidden = true;
    const url = waUrl(draft());
    readyLink.href = url;
    ready.hidden = false;
    try { window.open(url, '_blank', 'noopener'); } catch (_) { /* the link below stays available */ }
  });

  $('[data-copy]').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try { await navigator.clipboard.writeText(draft()); btn.textContent = 'Copiado'; }
    catch (_) { btn.textContent = 'No se pudo copiar'; }
    setTimeout(() => { btn.textContent = 'Copiar mensaje'; }, 2000);
  });

  /* ---------- Squircles: G2-continuous corners (iOS-style smoothing) ----------
     Each rounded box keeps its CSS border-radius as the base radius; the corner is
     redrawn as Bezier + arc + Bezier so curvature eases in instead of jumping, and
     applied as a clip-path that follows the element's size. */
  const SMOOTHING = 0.6;
  const SQUIRCLE = '.card, .about-photo, .hours, .map, .preview, .form, .form-ready, .faq, .faq > summary, .faq-item, .faq-item > summary, .ig-grid a';
  const rad = (deg) => (deg * Math.PI) / 180;
  const cornerParams = (radius, w, h) => {
    const max = Math.min(w, h) / 2;
    const r = Math.min(radius, max);
    const p = Math.min((1 + SMOOTHING) * r, max);
    const s = r > 0 ? Math.min(SMOOTHING, p / r - 1) : 0;
    const arcMeasure = 90 * (1 - s);
    const arc = Math.sin(rad(arcMeasure / 2)) * r * Math.SQRT2;
    const alpha = (90 - arcMeasure) / 2;
    const p34 = r * Math.tan(rad(alpha / 2));
    const beta = 45 * s;
    const c = p34 * Math.cos(rad(beta));
    const d = c * Math.tan(rad(beta));
    const b = (p - arc - c - d) / 3;
    return { r, p, arc, a: 2 * b, b, c, d };
  };
  const f = (n) => Math.round(n * 100) / 100;
  const squirclePath = (w, h, [tl, tr, br, bl]) => {
    const TL = cornerParams(tl, w, h), TR = cornerParams(tr, w, h), BR = cornerParams(br, w, h), BL = cornerParams(bl, w, h);
    const corner = (k, sx, sy, swap) => {
      // one corner, drawn in relative coords; sx/sy flip direction, swap turns x/y for vertical entry
      const { r, arc, a, b, c, d } = k;
      const pt = (x, y) => (swap ? `${f(sx * y)} ${f(sy * x)}` : `${f(sx * x)} ${f(sy * y)}`);
      const end = `${f(sx * arc)} ${f(sy * arc)}`;
      return `c ${pt(a, 0)} ${pt(a + b, 0)} ${pt(a + b + c, d)} a ${f(r)} ${f(r)} 0 0 1 ${end} c ${pt(d, c)} ${pt(d, b + c)} ${pt(d, a + b + c)}`;
    };
    return `M ${f(w - TR.p)} 0 ${corner(TR, 1, 1, false)} L ${f(w)} ${f(h - BR.p)} ${corner(BR, -1, 1, true)} `
      + `L ${f(BL.p)} ${f(h)} ${corner(BL, -1, -1, false)} L 0 ${f(TL.p)} ${corner(TL, 1, -1, true)} Z`;
  };
  const shapeOf = (el) => {
    const w = el.offsetWidth, h = el.offsetHeight;
    if (!w || !h) return;
    const cs = getComputedStyle(el);
    const radii = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map((k) => parseFloat(cs[`border${k}Radius`]) || 0);
    if (!radii.some(Boolean)) { el.style.clipPath = ''; return; }
    el.style.clipPath = `path('${squirclePath(w, h, radii)}')`;
  };
  // Where the browser draws squircles itself (CSS corner-shape), use that: box-shadow then follows the
  // curve, while a clip-path would cut the shadow off. corner-shape bends the curve over the radius alone,
  // so the radius is stretched by (1 + SMOOTHING) to span the same length as the drawn corner above.
  const NATIVE = CSS.supports('corner-shape', 'squircle');
  // without native support, cards that carry a shadow keep plain rounded corners so the shadow still shows
  const SHADOWED = '.card, .faq, .form, .preview, .hours, .map, .form-ready';
  const squircleRO = new ResizeObserver((entries) => entries.forEach((e) => shapeOf(e.target)));
  $$(SQUIRCLE).forEach((el) => {
    el.classList.add('squircle');
    if (NATIVE) {
      const cs = getComputedStyle(el);
      el.style.borderRadius = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft']
        .map((k) => `${(parseFloat(cs[`border${k}Radius`]) || 0) * (1 + SMOOTHING)}px`).join(' ');
      el.classList.add('squircle-native');
    } else if (!el.matches(SHADOWED)) {
      squircleRO.observe(el);
    }
  });

  /* ---------- Parallax: Sobre nosotros photo ---------- */
  const aboutPhoto = $('.about-photo');
  const aboutImg = aboutPhoto && $('img', aboutPhoto);
  if (aboutImg && !reduced) {
    aboutPhoto.classList.add('has-parallax');
    let ticking = false, inView = false;
    const update = () => {
      ticking = false;
      const r = aboutPhoto.getBoundingClientRect();
      // -1 when the photo enters at the bottom, +1 when it leaves at the top
      const progress = Math.max(-1, Math.min(1, (innerHeight / 2 - (r.top + r.height / 2)) / ((innerHeight + r.height) / 2)));
      aboutImg.style.transform = `translate3d(0, ${(progress * r.height * 0.15).toFixed(1)}px, 0)`;
    };
    const onScroll = () => { if (inView && !ticking) { ticking = true; requestAnimationFrame(update); } };
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) update(); }).observe(aboutPhoto);
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
  }
}
