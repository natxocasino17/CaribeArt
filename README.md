# Caribe Ink · Puerto Viejo 🖤

Web profesional para estudio de tatuajes en Puerto Viejo de Talamanca, Costa Rica.
HTML/CSS/JS puro, sin dependencias ni build: se puede desplegar en cualquier hosting
estático (GitHub Pages, Netlify, Vercel, Cloudflare Pages…).

## Páginas

| Página | Archivo | Descripción |
|---|---|---|
| **Web pública** | `index.html` | Portafolio: hero con foto real, estilos, galería con fotos reales (filtros + lightbox), artistas, banda social, equipo & marcas, reseñas, FAQ, formulario de reserva, mapa y contacto. |
| **Administración** | `admin.html` | Panel privado: reservas recibidas, galería, artistas, equipo & marcas, reseñas y ajustes del estudio. |

## Acceso al panel de admin

- URL: `admin.html` (también enlazado en el pie de la web pública como "Acceso administración").
- **PIN por defecto: `2604`** — cámbialo en *Ajustes → PIN de admin* la primera vez.

## Cómo funcionan los datos

Los contenidos (galería, artistas, reseñas, reservas, contacto) viven en el
`localStorage` del navegador y se siembran desde `js/data.js`. El panel de admin
edita ese almacén y la web pública lo lee, así que los cambios se ven al instante
en el mismo navegador.

- **Fotos reales**: en *Admin → Galería*, pega la URL de una foto (por ejemplo, de
  tu Instagram) y sustituye el arte flash de esa pieza.
- **Respaldo**: en *Admin → Ajustes* puedes exportar/importar un JSON con todo.
- **Contenido de fábrica**: para cambiar lo que ve un visitante nuevo (que aún no
  tiene localStorage), edita `SEED_DB` en `js/data.js`.

> Nota: al ser una web 100% estática no hay servidor; las reservas del formulario
> se guardan en el navegador donde se enviaron. Para recibirlas de forma
> centralizada, conecta el formulario a un servicio (Formspree, un backend propio…)
> o usa el botón de WhatsApp, que ya está integrado.

## Desarrollo local

```bash
# cualquier servidor estático sirve
python3 -m http.server 8080
# → http://localhost:8080 (pública) · http://localhost:8080/admin.html (admin)
```

## Estructura

```
index.html        # web pública
admin.html        # panel de administración
css/styles.css    # estilos de la web pública
css/admin.css     # estilos del panel
js/data.js        # datos semilla + acceso a localStorage + arte flash SVG
js/main.js        # render y animaciones de la web pública
js/admin.js       # lógica del panel de administración
img/gallery/      # fotos reales de tatuajes (recortadas del Instagram del estudio)
img/studio/       # fotos de ambiente: fachada, sesiones, fondo del hero
```
