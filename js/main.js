/* ============================================================
   CARIBE INK — web pública: render de datos + animaciones
   ============================================================ */

(() => {
  const DB = ciLoadDB();
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ---------- preloader ---------- */
  window.addEventListener('load', () => {
    setTimeout(() => $('#preloader').classList.add('done'), 500);
  });
  // por si 'load' tarda demasiado (fuentes lentas), lo quitamos igualmente
  setTimeout(() => $('#preloader').classList.add('done'), 3200);

  /* ---------- cursor personalizado ---------- */
  const dot = $('.cursor-dot');
  const ring = $('.cursor-ring');
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mx = innerWidth / 2, my = innerHeight / 2;
    let rx = mx, ry = my;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    (function follow() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(follow);
    })();
    const hoverables = 'a, button, .g-item, .style-card, input, select, textarea';
    document.addEventListener('mouseover', e => {
      if (e.target.closest(hoverables)) ring.classList.add('is-hover');
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest(hoverables)) ring.classList.remove('is-hover');
    });
  }

  /* ---------- nav: fondo, ocultar al bajar, progreso ---------- */
  const nav = $('#nav');
  const progress = $('#scroll-progress');
  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 40);
    nav.classList.toggle('hidden', y > 300 && y > lastY && !$('#navLinks').classList.contains('open'));
    lastY = y;
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  }, { passive: true });

  /* menú móvil */
  const burger = $('#navBurger');
  const links = $('#navLinks');
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  links.addEventListener('click', e => {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      burger.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ---------- marquesina: duplica el contenido para loop infinito ---------- */
  const track = $('#marqueeTrack');
  track.innerHTML += track.innerHTML;

  /* ---------- parallax suave en el hero ---------- */
  const parallaxEls = $$('[data-parallax]');
  addEventListener('scroll', () => {
    for (const el of parallaxEls) {
      const f = parseFloat(el.dataset.parallax);
      el.style.transform = `translateY(${scrollY * f}px)`;
    }
  }, { passive: true });

  /* ---------- tilt 3D en la tarjeta visual ---------- */
  for (const el of $$('[data-tilt]')) {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  }

  /* ---------- revelado al hacer scroll ---------- */
  const io = new IntersectionObserver(entries => {
    for (const en of entries) {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    }
  }, { threshold: 0.14 });
  const observeReveals = () => $$('.reveal, .process-step').forEach(el => io.observe(el));

  /* ---------- contadores animados ---------- */
  const counterIO = new IntersectionObserver(entries => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      counterIO.unobserve(en.target);
      const el = en.target;
      const target = parseInt(el.dataset.count, 10);
      const t0 = performance.now();
      const dur = 1600;
      (function tick(t) {
        const p = Math.min((t - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + (p === 1 ? '+' : '');
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(el => counterIO.observe(el));

  /* ---------- estilos / servicios ---------- */
  const STYLE_CARDS = [
    { key: 'fineline',    title: 'FINE LINE',   ico: 'fern',      desc: 'Líneas finísimas y detalle botánico: helechos, flores de hibisco, fauna en miniatura. Delicado pero para siempre.' },
    { key: 'color',       title: 'COLOR',       ico: 'frog',      desc: 'El Caribe no es en blanco y negro. Tucanes, ranas de ojos rojos y atardeceres con color que no se apaga.' },
    { key: 'blackwork',   title: 'BLACKWORK',   ico: 'paw',       desc: 'Negro sólido, patrones tribales y contraste rotundo. Piezas con presencia que se leen desde lejos.' },
    { key: 'tradicional', title: 'TRADICIONAL', ico: 'wave',      desc: 'Old school con acento caribeño: líneas gruesas, paleta clásica y motivos marineros del Caribe Sur.' },
    { key: 'lettering',   title: 'LETTERING',   ico: 'lettering', desc: 'Caligrafía gótica, script y frases que importan. Del "Pura Vida" al nombre que llevas en el corazón.' },
    { key: 'realismo',    title: 'REALISMO',    ico: 'sloth',     desc: 'Retratos y fauna con profundidad fotográfica en negro y gris. Cada sombra cuenta.' }
  ];
  $('#stylesGrid').innerHTML = STYLE_CARDS.map((s, i) => `
    <article class="style-card reveal" style="--d:${i * 0.08}s" data-num="0${i + 1}">
      <div class="style-ico">${ciFlashSVG(s.ico, 'currentColor')}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </article>
  `).join('');

  /* ---------- galería ---------- */
  const styleLabel = key => (DB.styles.find(s => s.key === key) || { label: key }).label;

  const filtersEl = $('#galleryFilters');
  const usedStyles = [...new Set(DB.gallery.map(g => g.style))];
  filtersEl.innerHTML =
    `<button class="filter-btn active" data-filter="all">TODO</button>` +
    usedStyles.map(s => `<button class="filter-btn" data-filter="${s}">${styleLabel(s).toUpperCase()}</button>`).join('');

  const gridEl = $('#galleryGrid');
  gridEl.innerHTML = DB.gallery.map((g, i) => `
    <figure class="g-item reveal ${g.img ? 'has-photo' : ''}" style="--d:${(i % 4) * 0.07}s"
        data-style="${g.style}" data-index="${i}" tabindex="0" role="button"
        aria-label="${g.title}, estilo ${styleLabel(g.style)}">
      <div class="g-art">${g.img ? `<img src="${g.img}" alt="${g.title}" loading="lazy">` : ciFlashSVG(g.motif)}</div>
      <span class="g-frame"></span>
      <figcaption class="g-meta"><small>${styleLabel(g.style)}</small><b>${g.title}</b></figcaption>
    </figure>
  `).join('');

  filtersEl.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    $$('.filter-btn', filtersEl).forEach(b => b.classList.toggle('active', b === btn));
    const f = btn.dataset.filter;
    for (const item of $$('.g-item', gridEl)) {
      const show = f === 'all' || item.dataset.style === f;
      item.classList.toggle('hide-out', !show);
    }
  });

  /* lightbox */
  const lb = $('#lightbox');
  let lbIndex = 0;
  const visibleItems = () => $$('.g-item:not(.hide-out)', gridEl);

  function openLightbox(item) {
    const items = visibleItems();
    lbIndex = items.indexOf(item);
    renderLightbox();
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function renderLightbox() {
    const items = visibleItems();
    if (!items.length) return;
    lbIndex = (lbIndex + items.length) % items.length;
    const g = DB.gallery[parseInt(items[lbIndex].dataset.index, 10)];
    $('#lbArt').innerHTML = g.img ? `<img src="${g.img}" alt="${g.title}">` : ciFlashSVG(g.motif);
    $('#lbTitle').textContent = g.title;
    $('#lbStyle').textContent = styleLabel(g.style);
  }
  function closeLightbox() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
  gridEl.addEventListener('click', e => {
    const item = e.target.closest('.g-item');
    if (item) openLightbox(item);
  });
  gridEl.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const item = e.target.closest('.g-item');
      if (item) { e.preventDefault(); openLightbox(item); }
    }
  });
  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', () => { lbIndex--; renderLightbox(); });
  $('#lbNext').addEventListener('click', () => { lbIndex++; renderLightbox(); });
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') { lbIndex--; renderLightbox(); }
    if (e.key === 'ArrowRight') { lbIndex++; renderLightbox(); }
  });

  /* ---------- artistas ---------- */
  $('#artistsGrid').innerHTML = DB.artists.map((a, i) => `
    <article class="artist-card reveal" style="--d:${i * 0.1}s">
      <div class="artist-avatar">${a.name.charAt(0).toUpperCase()}</div>
      <h3>${a.name}</h3>
      <div class="artist-role">${a.role}</div>
      <p>${a.bio}</p>
      <div class="artist-styles">${a.styles}</div>
      <a class="artist-ig" href="https://instagram.com/${a.ig}" target="_blank" rel="noopener">@${a.ig} ↗</a>
    </article>
  `).join('');

  /* ---------- equipo & marcas ---------- */
  const gear = DB.gear || [];
  $('#gearGrid').innerHTML = gear.map((q, i) => `
    <article class="gear-card reveal" style="--d:${(i % 4) * 0.08}s">
      <span class="gear-cat">${q.category}</span>
      <div class="gear-brand">${q.brand}</div>
      <div class="gear-name">${q.name}</div>
      <p>${q.desc}</p>
    </article>
  `).join('');
  $('#brandsStrip').innerHTML = [...new Set(gear.map(q => q.brand))]
    .map(b => `<span>${b}</span>`).join('');

  /* ---------- reseñas: slider automático ---------- */
  const slider = $('#reviewsSlider');
  const dots = $('#reviewsDots');
  slider.innerHTML = DB.reviews.map((r, i) => `
    <blockquote class="review-slide ${i === 0 ? 'active' : ''}">
      <div class="review-stars" aria-label="${r.stars} de 5 estrellas">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
      <p class="review-text">“${r.text}”</p>
      <footer class="review-who"><b>${r.name}</b> · ${r.origin}</footer>
    </blockquote>
  `).join('');
  dots.innerHTML = DB.reviews.map((_, i) =>
    `<button aria-label="Reseña ${i + 1}" class="${i === 0 ? 'active' : ''}"></button>`).join('');

  let slideIdx = 0;
  let slideTimer;
  function goSlide(i) {
    slideIdx = (i + DB.reviews.length) % DB.reviews.length;
    $$('.review-slide', slider).forEach((s, j) => s.classList.toggle('active', j === slideIdx));
    $$('button', dots).forEach((d, j) => d.classList.toggle('active', j === slideIdx));
  }
  function armSlider() {
    clearInterval(slideTimer);
    if (DB.reviews.length > 1) slideTimer = setInterval(() => goSlide(slideIdx + 1), 5200);
  }
  dots.addEventListener('click', e => {
    const i = $$('button', dots).indexOf(e.target.closest('button'));
    if (i >= 0) { goSlide(i); armSlider(); }
  });
  armSlider();

  /* ---------- FAQ acordeón ---------- */
  $('#faqList').innerHTML = DB.faqs.map(f => `
    <div class="faq-item reveal">
      <button class="faq-q" aria-expanded="false">${f.q}</button>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>
  `).join('');
  $('#faqList').addEventListener('click', e => {
    const q = e.target.closest('.faq-q');
    if (!q) return;
    const item = q.parentElement;
    const answer = $('.faq-a', item);
    const isOpen = item.classList.contains('open');
    // cierra los demás
    for (const other of $$('.faq-item.open', $('#faqList'))) {
      if (other !== item) {
        other.classList.remove('open');
        $('.faq-a', other).style.maxHeight = null;
        $('.faq-q', other).setAttribute('aria-expanded', 'false');
      }
    }
    item.classList.toggle('open', !isOpen);
    q.setAttribute('aria-expanded', String(!isOpen));
    answer.style.maxHeight = isOpen ? null : answer.scrollHeight + 'px';
  });

  /* ---------- datos de contacto en la página ---------- */
  const S = DB.settings;
  const waUrl = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent('¡Hola Caribe Ink! Quiero información para tatuarme 🤙')}`;
  const igUrl = `https://instagram.com/${S.instagram}`;
  $('#infoHours').textContent = S.hours;
  $('#infoHours2').textContent = S.hours;
  $('#infoPhone').textContent = S.phone;
  $('#infoPhone2').textContent = S.phone;
  $('#infoIg').textContent = '@' + S.instagram;
  $('#infoEmail').textContent = S.email;
  $('#infoAddress').textContent = S.address;
  $('#waFloat').href = waUrl;
  $('#footerWa').href = waUrl;
  $('#footerIg').href = igUrl;
  $('#footerMail').href = 'mailto:' + S.email;
  const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(S.mapQuery);
  $('#mapsLink').href = mapsUrl;
  $('#socialIg').href = igUrl;
  $('#socialWa').href = waUrl;
  $('#socialMail').href = 'mailto:' + S.email;
  $('#socialMap').href = mapsUrl;
  $('#mapIframe').src = 'https://www.google.com/maps?q=' + encodeURIComponent(S.mapQuery) + '&output=embed';
  $('#year').textContent = new Date().getFullYear();

  /* ---------- formulario de reserva ---------- */
  const styleSelect = $('#bStyle');
  styleSelect.innerHTML =
    `<option value="">Sin preferencia</option>` +
    DB.styles.map(s => `<option value="${s.key}">${s.label}</option>`).join('');

  $('#bookingForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    if (!form.name.value.trim() || !form.contact.value.trim() || !form.idea.value.trim()) {
      form.reportValidity();
      return;
    }
    const db = ciLoadDB();
    db.bookings.unshift({
      id: ciUid('b'),
      name: form.name.value.trim(),
      contact: form.contact.value.trim(),
      style: form.style.value,
      date: form.date.value,
      size: form.size.value.trim(),
      placement: form.placement.value.trim(),
      idea: form.idea.value.trim(),
      status: 'nueva',
      createdAt: new Date().toISOString()
    });
    ciSaveDB(db);
    form.reset();
    const ok = $('#formSuccess');
    ok.classList.add('show');
    setTimeout(() => ok.classList.remove('show'), 6000);
  });

  /* activa los observers una vez todo está renderizado */
  observeReveals();
})();
