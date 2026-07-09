/* ============================================================
   CARIBE INK — datos compartidos (público + admin)
   Los datos viven en localStorage bajo la clave "caribeink_db".
   La primera visita se siembra con SEED_DB. El panel de admin
   edita el mismo almacén, así que los cambios se reflejan en
   la web pública al instante.
   ============================================================ */

const CI_DB_KEY = 'caribeink_db';
const CI_DB_VERSION = 2;

const SEED_DB = {
  version: CI_DB_VERSION,

  settings: {
    name: 'Caribe Ink',
    tagline: 'Estudio de tatuajes · Puerto Viejo de Talamanca',
    phone: '+506 8888 8888',
    whatsapp: '50688888888',
    instagram: 'caribeink.cr',
    email: 'hola@caribeink.cr',
    address: 'Calle principal, Puerto Viejo, Limón, Costa Rica',
    hours: 'Lun – Sáb · 10:00 – 19:00 · Cita previa',
    mapQuery: 'Puerto Viejo de Talamanca, Limón, Costa Rica',
    adminPin: '2604'
  },

  artists: [
    {
      id: 'a1',
      name: 'Nacho',
      role: 'Fundador · Tatuador residente',
      styles: 'Fine line · Blackwork · Color caribeño',
      bio: 'Más de una década dibujando la selva y el mar del Caribe Sur sobre la piel. Cada pieza se diseña a mano, una sola vez, para una sola persona.',
      ig: 'caribeink.cr'
    },
    {
      id: 'a2',
      name: 'Artista invitado',
      role: 'Guest spots',
      styles: 'Rotativo · Consulta la agenda',
      bio: 'Recibimos artistas invitados de todo el mundo durante la temporada. Sigue nuestro Instagram para conocer las fechas de cada guest.',
      ig: 'caribeink.cr'
    }
  ],

  gallery: [
    { id: 'g1',  title: 'Tucán del Caribe',      style: 'color',      motif: 'toucan',    img: 'img/gallery/tucan-color.jpg' },
    { id: 'g2',  title: 'Hibisco fine line',     style: 'fineline',   motif: 'hibiscus',  img: 'img/gallery/hibisco-fineline.jpg' },
    { id: 'g3',  title: 'Lobo old school',       style: 'tradicional',motif: 'paw',       img: 'img/gallery/lobo-tradicional.jpg' },
    { id: 'g4',  title: 'Rana de ojos rojos',    style: 'color',      motif: 'frog',      img: 'img/gallery/rana-color.jpg' },
    { id: 'g5',  title: 'Tucán Pura Vida',       style: 'fineline',   motif: 'toucan',    img: 'img/gallery/tucan-puravida.jpg' },
    { id: 'g6',  title: 'Helecho de selva',      style: 'fineline',   motif: 'fern',      img: 'img/gallery/helecho-fineline.jpg' },
    { id: 'g7',  title: 'Palmera Pura Vida',     style: 'blackwork',  motif: 'palm',      img: 'img/gallery/palmera-espalda.jpg' },
    { id: 'g8',  title: 'Tortuga carey',         style: 'fineline',   motif: 'turtle',    img: 'img/gallery/tortuga-mini.jpg' },
    { id: 'g9',  title: 'Máscara oni',           style: 'blackwork',  motif: 'paw',       img: 'img/gallery/oni-blackwork.jpg' },
    { id: 'g10', title: 'Palmera acuarela',      style: 'color',      motif: 'palm',      img: 'img/gallery/palmera-acuarela.jpg' },
    { id: 'g11', title: 'Flor botánica',         style: 'fineline',   motif: 'hibiscus',  img: 'img/gallery/flor-fineline.jpg' },
    { id: 'g12', title: 'Araña de oro',          style: 'color',      motif: 'dragonfly', img: 'img/gallery/arana-color.jpg' },
    { id: 'g13', title: 'Perezoso Pura Vida',    style: 'blackwork',  motif: 'sloth',     img: 'img/gallery/perezoso-puravida.jpg' },
    { id: 'g14', title: 'Gecko Pura Vida',       style: 'fineline',   motif: 'turtle',    img: 'img/gallery/gecko-fineline.jpg' },
    { id: 'g15', title: 'Fénix en llamas',       style: 'color',      motif: 'sun',       img: 'img/gallery/fenix-color.jpg' },
    { id: 'g16', title: 'Tucán geométrico',      style: 'fineline',   motif: 'toucan',    img: 'img/gallery/tucan-rombo.jpg' },
    { id: 'g17', title: 'Kanji con acuarela',    style: 'lettering',  motif: 'lettering', img: 'img/gallery/kanji-lettering.jpg' },
    { id: 'g18', title: 'Tortuga blackwork',     style: 'blackwork',  motif: 'turtle',    img: 'img/gallery/tortuga-blackwork.jpg' },
    { id: 'g19', title: 'Jaguar tribal',         style: 'blackwork',  motif: 'paw',       img: 'img/gallery/jaguar-blackwork.jpg' },
    { id: 'g20', title: 'Pura Vida shaka',       style: 'lettering',  motif: 'lettering', img: 'img/gallery/puravida-lettering.jpg' },
    { id: 'g21', title: 'Hibisco Jeong',         style: 'fineline',   motif: 'hibiscus',  img: 'img/gallery/hibisco-acuarela.jpg' },
    { id: 'g22', title: 'Libélula roja',         style: 'fineline',   motif: 'dragonfly', img: 'img/gallery/libelula-roja.jpg' }
  ],

  gear: [
    { id: 'q1', category: 'Máquinas', brand: 'FK Irons',      name: 'Spektra Flux',        desc: 'Rotativa inalámbrica de precisión para líneas finas y relleno suave.' },
    { id: 'q2', category: 'Máquinas', brand: 'Cheyenne',      name: 'Hawk Pen',            desc: 'La pen alemana de referencia: silenciosa, estable y precisa.' },
    { id: 'q3', category: 'Tintas',   brand: 'Dynamic Ink',   name: 'Triple Black',        desc: 'Negro sólido vegano que cicatriza limpio incluso en clima húmedo.' },
    { id: 'q4', category: 'Tintas',   brand: 'Eternal Ink',   name: 'Serie de color',      desc: 'Colores vivos veganos certificados: el estándar para el color caribeño.' },
    { id: 'q5', category: 'Agujas',   brand: 'Kwadron',       name: 'Cartuchos estériles', desc: 'Un solo uso, sellados y abiertos siempre delante de ti.' },
    { id: 'q6', category: 'Higiene',  brand: 'Dermalize Pro', name: 'Film protector',      desc: 'Segunda piel transpirable para las primeras horas de cicatrización.' },
    { id: 'q7', category: 'Cuidado',  brand: 'Hustle Butter', name: 'Crema de cuidado',    desc: 'Vegana y sin petróleo: la que recomendamos para el calor del Caribe.' },
    { id: 'q8', category: 'Estación', brand: 'Nitrile Pro',   name: 'Material desechable', desc: 'Guantes de nitrilo, fundas y campos de un solo uso en cada sesión.' }
  ],

  styles: [
    { key: 'fineline',    label: 'Fine line' },
    { key: 'color',       label: 'Color' },
    { key: 'blackwork',   label: 'Blackwork' },
    { key: 'tradicional', label: 'Tradicional' },
    { key: 'lettering',   label: 'Lettering' },
    { key: 'realismo',    label: 'Realismo' }
  ],

  reviews: [
    {
      id: 'r1', name: 'Lena', origin: 'Alemania', stars: 5,
      text: 'Vine de vacaciones y me llevé el mejor recuerdo posible. Higiene impecable, diseño personalizado y una energía increíble. Pura vida de verdad.'
    },
    {
      id: 'r2', name: 'Marco', origin: 'San José', stars: 5,
      text: 'El fine line más limpio que he visto en Costa Rica. Me diseñó un tucán geométrico único; cicatrizó perfecto.'
    },
    {
      id: 'r3', name: 'Ashley', origin: 'EE. UU.', stars: 5,
      text: 'Walked in with an idea, walked out with art. Super professional, great vibes, and the studio is right in the heart of Puerto Viejo.'
    },
    {
      id: 'r4', name: 'Camille', origin: 'Francia', stars: 5,
      text: 'Une expérience inoubliable. Mon petit palmier est parfait. Merci Caribe Ink !'
    }
  ],

  faqs: [
    {
      q: '¿Cómo reservo una cita?',
      a: 'Envíanos el formulario de reserva o escríbenos por WhatsApp con tu idea, tamaño aproximado y zona del cuerpo. Confirmamos fecha con un depósito que se descuenta del precio final.'
    },
    {
      q: '¿Cuánto cuesta un tatuaje?',
      a: 'Depende del tamaño, el estilo y la zona. Piezas pequeñas fine line parten de $80 USD. Tras ver tu idea te pasamos un presupuesto cerrado, sin sorpresas.'
    },
    {
      q: '¿Aceptan walk-ins?',
      a: 'Cuando hay espacio en agenda, sí. En temporada alta te recomendamos reservar con unos días de antelación.'
    },
    {
      q: '¿Cómo cuido mi tatuaje con el clima del Caribe?',
      a: 'Te entregamos una guía de cuidados pensada para el calor y la humedad: nada de mar ni piscina las dos primeras semanas, sombra, ropa suelta y la crema que te recomendamos.'
    },
    {
      q: '¿Qué medidas de higiene tienen?',
      a: 'Material 100% desechable, agujas de un solo uso abiertas delante de ti, tintas veganas certificadas y estación esterilizada entre cliente y cliente.'
    }
  ],

  bookings: []
};

/* ---------- acceso a datos ---------- */

function ciLoadDB() {
  try {
    const raw = localStorage.getItem(CI_DB_KEY);
    if (!raw) {
      localStorage.setItem(CI_DB_KEY, JSON.stringify(SEED_DB));
      return structuredClone(SEED_DB);
    }
    const db = JSON.parse(raw);
    // rellena claves nuevas que no existieran en versiones antiguas
    for (const k of Object.keys(SEED_DB)) {
      if (db[k] === undefined) db[k] = structuredClone(SEED_DB[k]);
    }
    // migración: al subir de versión refrescamos el contenido que trae la web
    // (galería y equipo), conservando reservas, ajustes y el resto de ediciones
    if ((db.version || 1) < CI_DB_VERSION) {
      db.gallery = structuredClone(SEED_DB.gallery);
      db.gear = structuredClone(SEED_DB.gear);
      db.version = CI_DB_VERSION;
      localStorage.setItem(CI_DB_KEY, JSON.stringify(db));
    }
    return db;
  } catch (e) {
    console.warn('CaribeInk: no se pudo leer localStorage, usando datos de fábrica.', e);
    return structuredClone(SEED_DB);
  }
}

function ciSaveDB(db) {
  localStorage.setItem(CI_DB_KEY, JSON.stringify(db));
}

function ciUid(prefix) {
  return prefix + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
}

/* ---------- arte flash (SVG) para la galería ----------
   Cada motivo se dibuja como "flash" de tatuaje en línea,
   de modo que la galería luce intencional aunque aún no se
   hayan subido fotos reales. Desde el admin se puede pegar
   la URL de una foto y sustituye al flash. */

const CI_MOTIFS = {
  palm: `<path d="M100 165 C103 130 104 110 100 88" />
    <path d="M100 88 C80 70 58 66 40 74 C62 70 84 78 100 88Z" />
    <path d="M100 88 C120 70 142 66 160 74 C138 70 116 78 100 88Z" />
    <path d="M100 88 C92 62 76 48 56 44 C78 52 92 68 100 88Z" />
    <path d="M100 88 C108 62 124 48 144 44 C122 52 108 68 100 88Z" />
    <path d="M100 88 C98 60 104 42 116 30 C104 46 100 66 100 88Z" />
    <path d="M70 168 Q100 158 130 168" />`,
  hibiscus: `<circle cx="100" cy="100" r="14" />
    <path d="M100 86 C88 60 108 46 118 58 C130 70 116 84 100 86Z" />
    <path d="M113 95 C140 86 148 108 134 116 C120 124 110 110 113 95Z" />
    <path d="M108 113 C124 136 104 150 94 140 C82 130 94 116 108 113Z" />
    <path d="M90 110 C70 128 54 112 62 100 C70 88 84 96 90 110Z" />
    <path d="M89 92 C64 84 68 60 82 60 C96 60 94 78 89 92Z" />
    <path d="M100 100 L128 62" /><circle cx="130" cy="59" r="4" />`,
  frog: `<ellipse cx="100" cy="112" rx="34" ry="26" />
    <circle cx="82" cy="86" r="12" /><circle cx="118" cy="86" r="12" />
    <circle cx="82" cy="86" r="5" /><circle cx="118" cy="86" r="5" />
    <path d="M70 128 C56 136 50 146 52 154" /><path d="M130 128 C144 136 150 146 148 154" />
    <path d="M88 136 C84 146 84 152 86 158" /><path d="M112 136 C116 146 116 152 114 158" />`,
  turtle: `<ellipse cx="100" cy="104" rx="36" ry="30" />
    <path d="M100 78 L82 92 L88 116 L112 116 L118 92 Z" />
    <path d="M82 92 L64 84 M118 92 L136 84 M88 116 L72 132 M112 116 L128 132" />
    <circle cx="100" cy="58" r="10" />
    <path d="M94 66 L96 76 M106 66 L104 76" />`,
  toucan: `<path d="M96 70 C70 70 56 92 60 116 C64 140 86 152 106 146 C122 141 130 128 128 112" />
    <path d="M96 70 C112 58 148 56 160 70 C168 80 162 94 148 96 L118 100" />
    <path d="M96 70 C100 84 108 94 118 100" />
    <circle cx="92" cy="84" r="5" />
    <path d="M100 146 C100 156 98 164 94 170 M110 144 C112 154 112 162 110 168" />`,
  lettering: `<text x="100" y="112" text-anchor="middle" font-size="34"
      font-family="'Pirata One', cursive" fill="currentColor" stroke="none">Pura Vida</text>
    <path d="M46 128 Q100 146 154 128" />
    <path d="M60 74 Q100 58 140 74" />`,
  sloth: `<circle cx="100" cy="96" r="34" />
    <circle cx="88" cy="92" r="4" fill="currentColor" /><circle cx="112" cy="92" r="4" fill="currentColor" />
    <path d="M80 84 C72 78 66 78 60 82 M120 84 C128 78 134 78 140 82" />
    <path d="M92 108 Q100 114 108 108" />
    <path d="M76 122 C64 138 62 152 68 164 M124 122 C136 138 138 152 132 164" />`,
  fern: `<path d="M100 170 C100 130 100 80 100 38" />
    <path d="M100 60 C88 54 78 56 70 64 M100 60 C112 54 122 56 130 64" />
    <path d="M100 84 C84 76 72 78 62 88 M100 84 C116 76 128 78 138 88" />
    <path d="M100 110 C82 102 68 104 58 116 M100 110 C118 102 132 104 142 116" />
    <path d="M100 138 C84 132 72 134 64 144 M100 138 C116 132 128 134 136 144" />`,
  wave: `<path d="M40 130 C60 96 96 84 122 96 C142 105 148 124 138 134 C130 142 116 140 112 130 C109 122 116 114 124 117" />
    <path d="M40 148 Q70 138 100 148 T160 148" />
    <path d="M52 112 Q60 104 70 104" />`,
  paw: `<ellipse cx="100" cy="122" rx="26" ry="22" />
    <ellipse cx="66" cy="92" rx="10" ry="13" /><ellipse cx="89" cy="76" rx="10" ry="13" />
    <ellipse cx="112" cy="76" rx="10" ry="13" /><ellipse cx="134" cy="92" rx="10" ry="13" />`,
  sun: `<circle cx="100" cy="100" r="26" />
    <path d="M100 56 L100 40 M100 160 L100 144 M144 100 L160 100 M40 100 L56 100
             M131 69 L142 58 M58 142 L69 131 M131 131 L142 142 M58 58 L69 69" />
    <path d="M88 100 Q100 110 112 100" />
    <circle cx="92" cy="94" r="2" fill="currentColor" /><circle cx="108" cy="94" r="2" fill="currentColor" />`,
  dragonfly: `<path d="M100 60 C104 60 106 64 106 70 L104 130 C104 142 102 152 100 160 C98 152 96 142 96 130 L94 70 C94 64 96 60 100 60Z" />
    <circle cx="100" cy="52" r="7" />
    <path d="M97 78 C70 64 44 66 36 78 C48 88 78 88 97 82Z" />
    <path d="M103 78 C130 64 156 66 164 78 C152 88 122 88 103 82Z" />
    <path d="M97 92 C74 88 54 94 48 104 C60 110 84 104 97 96Z" />
    <path d="M103 92 C126 88 146 94 152 104 C140 110 116 104 103 96Z" />`
};

function ciFlashSVG(motif, tone) {
  const art = CI_MOTIFS[motif] || CI_MOTIFS.sun;
  const color = tone || '#ece5d8';
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"
      fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"
      style="color:${color}">${art}</svg>`;
}
