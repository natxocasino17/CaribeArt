/* ============================================================
   CARIBE INK — panel de administración
   ============================================================ */

(() => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  let db = ciLoadDB();
  const save = () => ciSaveDB(db);
  const esc = s => String(s ?? '').replace(/[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const styleLabel = key => (db.styles.find(s => s.key === key) || { label: key || '—' }).label;

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg, isErr = false) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.toggle('err', isErr);
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  /* ---------- login ---------- */
  const SESSION_KEY = 'caribeink_admin_session';
  const loginScreen = $('#loginScreen');
  const app = $('#adminApp');

  function enter() {
    loginScreen.classList.add('hidden');
    app.classList.add('authed');
    renderAll();
  }

  $('#loginCard').addEventListener('submit', e => {
    e.preventDefault();
    const pin = $('#pinInput').value.trim();
    if (pin === db.settings.adminPin) {
      sessionStorage.setItem(SESSION_KEY, '1');
      enter();
    } else {
      const card = $('#loginCard');
      card.classList.remove('error');
      void card.offsetWidth; // reinicia la animación
      card.classList.add('error');
      $('#pinInput').value = '';
      $('#pinInput').focus();
    }
  });

  $('#logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    location.reload();
  });

  if (sessionStorage.getItem(SESSION_KEY) === '1') enter();

  /* ---------- pestañas ---------- */
  $$('.side-btn[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.side-btn[data-tab]').forEach(b => b.classList.toggle('active', b === btn));
      $$('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + btn.dataset.tab));
    });
  });

  /* ============================================================
     RESUMEN
     ============================================================ */
  function renderDashboard() {
    const nuevas = db.bookings.filter(b => b.status === 'nueva').length;
    const confirmadas = db.bookings.filter(b => b.status === 'confirmada').length;
    const hechas = db.bookings.filter(b => b.status === 'hecha').length;
    $('#metricsGrid').innerHTML = `
      <div class="metric metric-red"><b>${nuevas}</b><small>Reservas nuevas</small></div>
      <div class="metric metric-green"><b>${confirmadas}</b><small>Confirmadas</small></div>
      <div class="metric"><b>${hechas}</b><small>Completadas</small></div>
      <div class="metric"><b>${db.gallery.length}</b><small>Piezas en galería</small></div>
      <div class="metric"><b>${db.artists.length}</b><small>Artistas</small></div>
      <div class="metric"><b>${db.reviews.length}</b><small>Reseñas</small></div>
    `;
    const badge = $('#bookingsBadge');
    badge.hidden = nuevas === 0;
    badge.textContent = nuevas;

    const recent = db.bookings.slice(0, 4);
    $('#recentBookings').innerHTML = recent.length
      ? recent.map(bookingRowHTML).join('')
      : `<div class="empty-note">Todavía no hay reservas. Cuando alguien envíe el formulario de la web aparecerá aquí.</div>`;
  }

  /* ============================================================
     RESERVAS
     ============================================================ */
  const STATUS_FLOW = ['nueva', 'confirmada', 'hecha', 'descartada'];

  function bookingRowHTML(b) {
    const when = new Date(b.createdAt).toLocaleString('es-CR', { dateStyle: 'medium', timeStyle: 'short' });
    return `
      <div class="data-row" data-id="${b.id}">
        <div class="row-main">
          <b>${esc(b.name)} <span class="status-tag status-${b.status}">${b.status}</span></b>
          <div class="row-meta">
            <em>${esc(b.contact)}</em>
            ${b.style ? ' · ' + esc(styleLabel(b.style)) : ''}
            ${b.date ? ' · fecha: ' + esc(b.date) : ''}
            ${b.size ? ' · ' + esc(b.size) : ''}
            ${b.placement ? ' · ' + esc(b.placement) : ''}
            · recibida ${when}
          </div>
        </div>
        <div class="row-actions">
          ${b.status === 'nueva' ? `<button class="chip green" data-act="confirmar">CONFIRMAR</button>` : ''}
          ${b.status === 'confirmada' ? `<button class="chip gold" data-act="hecha">MARCAR HECHA</button>` : ''}
          ${b.status !== 'descartada' ? `<button class="chip danger" data-act="descartar">DESCARTAR</button>` : ''}
          <button class="chip danger" data-act="borrar">BORRAR</button>
        </div>
        <div class="row-idea">${esc(b.idea)}</div>
      </div>`;
  }

  function renderBookings() {
    const list = $('#bookingsList');
    list.innerHTML = db.bookings.length
      ? db.bookings.map(bookingRowHTML).join('')
      : `<div class="empty-note">Sin reservas por ahora. Comparte la web para empezar a recibir solicitudes ✦</div>`;
  }

  function handleBookingAction(id, act) {
    const b = db.bookings.find(x => x.id === id);
    if (!b) return;
    if (act === 'confirmar') { b.status = 'confirmada'; toast('Reserva confirmada ✓'); }
    if (act === 'hecha') { b.status = 'hecha'; toast('¡Otro tatuaje terminado! 🖤'); }
    if (act === 'descartar') { b.status = 'descartada'; toast('Reserva descartada'); }
    if (act === 'borrar') {
      if (!confirm(`¿Borrar definitivamente la solicitud de ${b.name}?`)) return;
      db.bookings = db.bookings.filter(x => x.id !== id);
      toast('Reserva borrada');
    }
    save();
    renderBookings();
    renderDashboard();
  }

  for (const listId of ['#bookingsList', '#recentBookings']) {
    $(listId).addEventListener('click', e => {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      handleBookingAction(btn.closest('.data-row').dataset.id, btn.dataset.act);
    });
  }

  /* ============================================================
     GALERÍA
     ============================================================ */
  const MOTIF_LABELS = {
    palm: 'Palmera', hibiscus: 'Hibisco', frog: 'Rana', turtle: 'Tortuga',
    toucan: 'Tucán', lettering: 'Lettering', sloth: 'Perezoso', fern: 'Helecho',
    wave: 'Ola', paw: 'Huella jaguar', sun: 'Sol', dragonfly: 'Libélula'
  };
  let editingGalleryId = null;

  const galleryForm = $('#galleryEditor');
  galleryForm.elements.style.innerHTML =
    db.styles.map(s => `<option value="${s.key}">${s.label}</option>`).join('');
  galleryForm.elements.motif.innerHTML =
    Object.entries(MOTIF_LABELS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');

  function renderGallery() {
    $('#galleryList').innerHTML = db.gallery.map(g => `
      <div class="data-row" data-id="${g.id}">
        <div class="row-with-thumb">
          <div class="g-thumb">${g.img ? `<img src="${esc(g.img)}" alt="">` : ciFlashSVG(g.motif)}</div>
          <div class="row-main">
            <b>${esc(g.title)}</b>
            <div class="row-meta"><em>${esc(styleLabel(g.style))}</em> · ${g.img ? 'foto' : 'arte flash: ' + (MOTIF_LABELS[g.motif] || g.motif)}</div>
          </div>
        </div>
        <div class="row-actions">
          <button class="chip" data-act="editar">EDITAR</button>
          <button class="chip danger" data-act="borrar">BORRAR</button>
        </div>
      </div>
    `).join('') || `<div class="empty-note">La galería está vacía. Añade tu primera pieza arriba.</div>`;
  }

  galleryForm.addEventListener('submit', e => {
    e.preventDefault();
    const f = galleryForm.elements;
    if (!f.title.value.trim()) return;
    const data = {
      title: f.title.value.trim(),
      style: f.style.value,
      motif: f.motif.value,
      img: f.img.value.trim()
    };
    if (editingGalleryId) {
      Object.assign(db.gallery.find(g => g.id === editingGalleryId), data);
      toast('Pieza actualizada ✓');
    } else {
      db.gallery.unshift({ id: ciUid('g'), ...data });
      toast('Pieza añadida a la galería ✓');
    }
    save();
    resetGalleryForm();
    renderGallery();
    renderDashboard();
  });

  function resetGalleryForm() {
    editingGalleryId = null;
    galleryForm.reset();
    $('#galleryEditorTitle').textContent = 'AÑADIR PIEZA';
    $('#gallerySubmit').textContent = 'AÑADIR';
    $('#galleryCancel').hidden = true;
  }
  $('#galleryCancel').addEventListener('click', resetGalleryForm);

  $('#galleryList').addEventListener('click', e => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const id = btn.closest('.data-row').dataset.id;
    const g = db.gallery.find(x => x.id === id);
    if (btn.dataset.act === 'borrar') {
      if (!confirm(`¿Borrar "${g.title}" de la galería?`)) return;
      db.gallery = db.gallery.filter(x => x.id !== id);
      save();
      renderGallery();
      renderDashboard();
      toast('Pieza borrada');
    }
    if (btn.dataset.act === 'editar') {
      editingGalleryId = id;
      const f = galleryForm.elements;
      f.title.value = g.title;
      f.style.value = g.style;
      f.motif.value = g.motif;
      f.img.value = g.img || '';
      $('#galleryEditorTitle').textContent = 'EDITAR PIEZA';
      $('#gallerySubmit').textContent = 'GUARDAR';
      $('#galleryCancel').hidden = false;
      galleryForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  /* ============================================================
     ARTISTAS
     ============================================================ */
  let editingArtistId = null;
  const artistForm = $('#artistEditor');

  function renderArtists() {
    $('#artistsList').innerHTML = db.artists.map(a => `
      <div class="data-row" data-id="${a.id}">
        <div class="row-main">
          <b>${esc(a.name)}</b>
          <div class="row-meta"><em>${esc(a.role)}</em> · ${esc(a.styles)} · @${esc(a.ig)}</div>
        </div>
        <div class="row-actions">
          <button class="chip" data-act="editar">EDITAR</button>
          <button class="chip danger" data-act="borrar">BORRAR</button>
        </div>
      </div>
    `).join('') || `<div class="empty-note">Sin artistas. Añade el primero arriba.</div>`;
  }

  artistForm.addEventListener('submit', e => {
    e.preventDefault();
    const f = artistForm.elements;
    if (!f.name.value.trim()) return;
    const data = {
      name: f.name.value.trim(),
      role: f.role.value.trim(),
      styles: f.styles.value.trim(),
      ig: f.ig.value.trim().replace(/^@/, ''),
      bio: f.bio.value.trim()
    };
    if (editingArtistId) {
      Object.assign(db.artists.find(a => a.id === editingArtistId), data);
      toast('Artista actualizado ✓');
    } else {
      db.artists.push({ id: ciUid('a'), ...data });
      toast('Artista añadido ✓');
    }
    save();
    resetArtistForm();
    renderArtists();
    renderDashboard();
  });

  function resetArtistForm() {
    editingArtistId = null;
    artistForm.reset();
    $('#artistEditorTitle').textContent = 'AÑADIR ARTISTA';
    $('#artistSubmit').textContent = 'AÑADIR';
    $('#artistCancel').hidden = true;
  }
  $('#artistCancel').addEventListener('click', resetArtistForm);

  $('#artistsList').addEventListener('click', e => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const id = btn.closest('.data-row').dataset.id;
    const a = db.artists.find(x => x.id === id);
    if (btn.dataset.act === 'borrar') {
      if (!confirm(`¿Borrar a ${a.name}?`)) return;
      db.artists = db.artists.filter(x => x.id !== id);
      save();
      renderArtists();
      renderDashboard();
      toast('Artista borrado');
    }
    if (btn.dataset.act === 'editar') {
      editingArtistId = id;
      const f = artistForm.elements;
      f.name.value = a.name; f.role.value = a.role;
      f.styles.value = a.styles; f.ig.value = a.ig; f.bio.value = a.bio;
      $('#artistEditorTitle').textContent = 'EDITAR ARTISTA';
      $('#artistSubmit').textContent = 'GUARDAR';
      $('#artistCancel').hidden = false;
      artistForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  /* ============================================================
     EQUIPO & MARCAS
     ============================================================ */
  let editingGearId = null;
  const gearForm = $('#gearEditor');

  function renderGear() {
    $('#gearList').innerHTML = (db.gear || []).map(q => `
      <div class="data-row" data-id="${q.id}">
        <div class="row-main">
          <b>${esc(q.brand)} — ${esc(q.name)}</b>
          <div class="row-meta"><em>${esc(q.category)}</em> · ${esc(q.desc)}</div>
        </div>
        <div class="row-actions">
          <button class="chip" data-act="editar">EDITAR</button>
          <button class="chip danger" data-act="borrar">BORRAR</button>
        </div>
      </div>
    `).join('') || `<div class="empty-note">Sin equipo registrado. Añade la primera marca arriba.</div>`;
  }

  gearForm.addEventListener('submit', e => {
    e.preventDefault();
    const f = gearForm.elements;
    if (!f.category.value.trim() || !f.brand.value.trim()) return;
    const data = {
      category: f.category.value.trim(),
      brand: f.brand.value.trim(),
      name: f.name.value.trim(),
      desc: f.desc.value.trim()
    };
    if (editingGearId) {
      Object.assign(db.gear.find(q => q.id === editingGearId), data);
      toast('Equipo actualizado ✓');
    } else {
      db.gear.push({ id: ciUid('q'), ...data });
      toast('Equipo añadido ✓');
    }
    save();
    resetGearForm();
    renderGear();
  });

  function resetGearForm() {
    editingGearId = null;
    gearForm.reset();
    $('#gearEditorTitle').textContent = 'AÑADIR EQUIPO';
    $('#gearSubmit').textContent = 'AÑADIR';
    $('#gearCancel').hidden = true;
  }
  $('#gearCancel').addEventListener('click', resetGearForm);

  $('#gearList').addEventListener('click', e => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const id = btn.closest('.data-row').dataset.id;
    const q = db.gear.find(x => x.id === id);
    if (btn.dataset.act === 'borrar') {
      if (!confirm(`¿Borrar ${q.brand} — ${q.name}?`)) return;
      db.gear = db.gear.filter(x => x.id !== id);
      save();
      renderGear();
      toast('Equipo borrado');
    }
    if (btn.dataset.act === 'editar') {
      editingGearId = id;
      const f = gearForm.elements;
      f.category.value = q.category; f.brand.value = q.brand;
      f.name.value = q.name; f.desc.value = q.desc;
      $('#gearEditorTitle').textContent = 'EDITAR EQUIPO';
      $('#gearSubmit').textContent = 'GUARDAR';
      $('#gearCancel').hidden = false;
      gearForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  /* ============================================================
     RESEÑAS
     ============================================================ */
  let editingReviewId = null;
  const reviewForm = $('#reviewEditor');

  function renderReviews() {
    $('#reviewsList').innerHTML = db.reviews.map(r => `
      <div class="data-row" data-id="${r.id}">
        <div class="row-main">
          <b>${esc(r.name)} · <span style="color:var(--gold)">${'★'.repeat(r.stars)}</span></b>
          <div class="row-meta"><em>${esc(r.origin)}</em> · “${esc(r.text)}”</div>
        </div>
        <div class="row-actions">
          <button class="chip" data-act="editar">EDITAR</button>
          <button class="chip danger" data-act="borrar">BORRAR</button>
        </div>
      </div>
    `).join('') || `<div class="empty-note">Sin reseñas todavía.</div>`;
  }

  reviewForm.addEventListener('submit', e => {
    e.preventDefault();
    const f = reviewForm.elements;
    if (!f.name.value.trim() || !f.text.value.trim()) return;
    const data = {
      name: f.name.value.trim(),
      origin: f.origin.value.trim(),
      stars: parseInt(f.stars.value, 10),
      text: f.text.value.trim()
    };
    if (editingReviewId) {
      Object.assign(db.reviews.find(r => r.id === editingReviewId), data);
      toast('Reseña actualizada ✓');
    } else {
      db.reviews.push({ id: ciUid('r'), ...data });
      toast('Reseña añadida ✓');
    }
    save();
    resetReviewForm();
    renderReviews();
    renderDashboard();
  });

  function resetReviewForm() {
    editingReviewId = null;
    reviewForm.reset();
    $('#reviewEditorTitle').textContent = 'AÑADIR RESEÑA';
    $('#reviewSubmit').textContent = 'AÑADIR';
    $('#reviewCancel').hidden = true;
  }
  $('#reviewCancel').addEventListener('click', resetReviewForm);

  $('#reviewsList').addEventListener('click', e => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const id = btn.closest('.data-row').dataset.id;
    const r = db.reviews.find(x => x.id === id);
    if (btn.dataset.act === 'borrar') {
      if (!confirm(`¿Borrar la reseña de ${r.name}?`)) return;
      db.reviews = db.reviews.filter(x => x.id !== id);
      save();
      renderReviews();
      renderDashboard();
      toast('Reseña borrada');
    }
    if (btn.dataset.act === 'editar') {
      editingReviewId = id;
      const f = reviewForm.elements;
      f.name.value = r.name; f.origin.value = r.origin;
      f.stars.value = r.stars; f.text.value = r.text;
      $('#reviewEditorTitle').textContent = 'EDITAR RESEÑA';
      $('#reviewSubmit').textContent = 'GUARDAR';
      $('#reviewCancel').hidden = false;
      reviewForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  /* ============================================================
     AJUSTES
     ============================================================ */
  const settingsForm = $('#settingsForm');

  function fillSettings() {
    const f = settingsForm.elements;
    for (const key of ['phone', 'whatsapp', 'instagram', 'email', 'hours', 'address', 'mapQuery', 'adminPin']) {
      f[key].value = db.settings[key] || '';
    }
  }

  settingsForm.addEventListener('submit', e => {
    e.preventDefault();
    const f = settingsForm.elements;
    const pin = f.adminPin.value.trim();
    if (pin.length < 4) { toast('El PIN debe tener al menos 4 caracteres', true); return; }
    for (const key of ['phone', 'instagram', 'email', 'hours', 'address', 'mapQuery']) {
      db.settings[key] = f[key].value.trim();
    }
    db.settings.whatsapp = f.whatsapp.value.replace(/\D/g, '');
    db.settings.adminPin = pin;
    save();
    toast('Ajustes guardados ✓ La web pública ya los muestra.');
  });

  /* copia de seguridad */
  $('#exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `caribeink-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast('Respaldo exportado ✓');
  });

  $('#importFile').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data.settings || !data.gallery) throw new Error('formato');
        db = data;
        save();
        renderAll();
        toast('Respaldo importado ✓');
      } catch {
        toast('Ese archivo no parece un respaldo válido', true);
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  $('#resetBtn').addEventListener('click', () => {
    if (!confirm('Esto borra TODOS los datos (reservas incluidas) y restaura los de fábrica. ¿Seguro?')) return;
    localStorage.removeItem(CI_DB_KEY);
    db = ciLoadDB();
    renderAll();
    toast('Datos restaurados de fábrica');
  });

  /* ============================================================ */
  function renderAll() {
    db = ciLoadDB();
    renderDashboard();
    renderBookings();
    renderGallery();
    renderArtists();
    renderGear();
    renderReviews();
    fillSettings();
  }
})();
