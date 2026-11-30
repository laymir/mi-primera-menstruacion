# Mi Primera Menstruación 🌸

### Guía educativa sobre la primera menstruación

Sitio web educativo, responsive y accesible dirigido a adolescentes, familias y docentes. Explica qué es la menstruación, cuándo puede llegar, cómo prepararse, higiene, productos menstruales, mitos, señales de alarma y preguntas frecuentes.

> **Aviso:** este sitio tiene finalidad educativa y no sustituye la valoración de un profesional de salud.

---

## ¿Cómo abrir el proyecto?

No necesitas instalar nada para verlo:

1. Abre la carpeta del proyecto.
2. Haz doble clic en **`index.html`** (o clic derecho → Abrir con → tu navegador).

Todo funciona sin conexión a internet, **excepto** las fuentes de Google y el video de YouTube (si se configura). Las imágenes, el cómic y la guía PDF son locales.

Si quieres servirlo con un servidor local (recomendado para probar rutas y PDF):

```bash
# Opción 1: Python
python -m http.server 8080

# Opción 2: Node.js
npx serve .
```

Luego abre `http://localhost:8080`.

---

## Estructura del proyecto

```
mi-primera-menstruacion/
│
├── index.html                    ← Página principal (todo el contenido)
├── styles.css                    ← Estilos, variables y responsive
├── script.js                     ← Interactividad (menú, modal, FAQ, mitos…)
├── render.yaml                   ← Configuración de despliegue en Render
├── README.md                     ← Este archivo
│
└── assets/
    ├── favicon.svg               ← Icono del sitio
    ├── hero.jpg                  ← Foto de portada
    ├── que-es.jpg                ← Foto de la sección "¿Qué es?"
    ├── cuidados.jpg              ← Foto de la sección "Cuidados"
    ├── pedir-ayuda.jpg           ← Foto de la sección "Pedir ayuda"
    │
    ├── comic-1.webp              ← Cómic: página 1 (900 × 1200, ~110 KB)
    ├── comic-2.webp              ← Cómic: página 2 (900 × 1200)
    ├── comic-3.webp              ← Cómic: página 3 (900 × 1200)
    ├── comic-4.webp              ← Cómic: página 4 (900 × 1200)
    │
    ├── producto-toalla.svg       ← Ilustración: toalla desechable
    ├── producto-toalla-tela.svg  ← Ilustración: toalla de tela
    ├── producto-calzon.svg       ← Ilustración: calzón menstrual
    ├── producto-copa.svg         ← Ilustración: copa menstrual
    ├── producto-tampon.svg       ← Ilustración: tampón
    │
    ├── guia-educativa.html       ← Fuente imprimible de la guía
    └── guia-educativa.pdf        ← Guía completa en PDF (10 páginas)
```

---

## Secciones de la página

| Ancla | Contenido |
|---|---|
| `#inicio` | Portada y presentación |
| `#que-es` | Qué es la primera menstruación y la menarquia |
| `#cuando-llega` | Edades habituales y señales de la pubertad |
| `#preparate` | Qué hacer cuando llega y kit de emergencia |
| `#cuidados` | Higiene menstrual y hábitos saludables |
| `#productos` | Toalla, toalla de tela, calzón, copa y tampón |
| `#normal` | Qué puede ser normal y cuándo consultar |
| `#mitos` | Tarjetas interactivas mito / realidad |
| `#comic` | Cómic educativo de 4 páginas con visor |
| `#video` | Video educativo ilustrado de YouTube |
| `#pedir-ayuda` | Señales de alarma, apoyo y Hospital de la Mujer (La Paz) |
| `#faq` | Preguntas frecuentes en acordeón |

---

## ¿Cómo cambiar el cómic?

Las 4 páginas están en **`assets/comic-1.webp` … `comic-4.webp`**, con proporción **3:4** (900 × 1200 px, formato WebP optimizado).

- Para reemplazar una página, sustituye el archivo manteniendo el nombre, o cambia el `src` en `index.html`:

```html
<img src="assets/comic-1.webp" alt="Descripción de la página 1" ...>
```

- Se recomienda mantener la proporción 3:4 para que no se recorte en la galería.
- Si usas JPG, PNG o SVG, cambia también la extensión en el `src`.
- Si una imagen no carga, la tarjeta muestra un aviso de "Imagen no disponible" y el botón se desactiva automáticamente.

Para reemplazar la imagen de portada o las fotos de sección, sustituye `assets/hero.jpg`, `assets/que-es.jpg`, `assets/cuidados.jpg` o `assets/pedir-ayuda.jpg`.

---

## ¿Cómo cambiar el video de YouTube?

El sitio viene por defecto con un video educativo ilustrado verificado:
- **Título:** *El ciclo menstrual explicado: las 4 fases y las hormonas* (Sprouts Español)
- **ID configurado:** `dTZfGPnN6UM`

Si quieres cambiarlo por otro video:

1. Abre el video en YouTube y copia el **ID** (lo que aparece después de `?v=`).
   - Ejemplo: en `https://www.youtube.com/watch?v=abc123XYZ`, el ID es `abc123XYZ`.
2. Abre `index.html` y busca `id="video-container"`.
3. Actualiza el `src` del `<iframe>` o el atributo `data-video-id`:

```html
<iframe src="https://www.youtube-nocookie.com/embed/abc123XYZ" ...>
```

4. Guarda y recarga el navegador. El reproductor se adaptará automáticamente a cualquier pantalla.

---

## ¿Cómo actualizar el PDF?

El PDF se genera a partir de **`assets/guia-educativa.html`** (documento A4 con estilos de impresión).

1. Edita el contenido en `assets/guia-educativa.html`.
2. Genera de nuevo el PDF con Chrome o Edge en modo headless:

```powershell
# Windows (Edge)
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" `
  --headless=new --disable-gpu --no-pdf-header-footer `
  --print-to-pdf="assets\guia-educativa.pdf" `
  "file:///C:/ruta/al/proyecto/assets/guia-educativa.html"
```

```bash
# macOS / Linux (Chrome)
google-chrome --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="assets/guia-educativa.pdf" \
  "file:///ruta/al/proyecto/assets/guia-educativa.html"
```

También puedes abrir el HTML en el navegador y usar **Imprimir → Guardar como PDF**.

---

## ¿Cómo cambiar colores y tipografías?

Abre `styles.css` y edita las variables al inicio:

```css
:root {
    --primary:      #6D4AFF;   /* Morado principal */
    --primary-dark: #4F2FE0;   /* Morado oscuro */
    --pink:         #E879A0;   /* Rosa de acento */
    --lavender:     #C5B8FF;   /* Lavanda */
    --bg:           #FAFAF9;   /* Fondo general */
    --bg-tinted:    #F8F7FF;   /* Fondo de secciones alternas */

    --font-body:    'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-display: 'Merriweather', Georgia, serif;
}
```

Las fuentes se cargan desde Google Fonts en `index.html`. Si quieres funcionar 100 % sin internet, descárgalas y sírvelas localmente.

---

## ¿Cómo cambiar las respuestas del asistente?

El botón flotante **«¿Tienes dudas?»** abre un asistente que responde **solo con contenido del sitio**. No usa internet, no envía datos y no guarda la conversación.

Toda su información está en `script.js`, dentro de `initChatAssistant()`, en el objeto `TOPICS`. Cada tema tiene esta forma:

```js
'que-es': {
    label: '¿Qué es la menarquia?',              // texto del botón sugerido
    keywords: ['menarquia', 'primera regla'],    // palabras que activan la respuesta
    answer: 'La menarquia es el nombre de...',   // respuesta que verá la persona
    link: { href: '#que-es', text: 'Leer más' }, // enlace interno opcional
    next: ['cuando', 'duracion']                 // temas sugeridos después
}
```

- Para **agregar un tema**, copia un bloque, cambia la clave (`'mi-tema'`) y añádelo a `next` de los temas relacionados.
- Si un tema no debe aparecer en «Ver todos los temas», agrega `hidden: true`.
- Los mensajes sobre **crisis o abuso** están en `TOPICS.crisis` y `TOPICS.abuso`, y se activan con las listas `CRISIS_PATTERNS` y `ABUSE_PATTERNS`.
- Mantén las respuestas breves, sin diagnósticos y con la recomendación de consultar a un profesional cuando corresponda.

---

## Accesibilidad

El sitio incluye:

- Enlace **"Saltar al contenido principal"** para teclado.
- Navegación con `aria-expanded`, `aria-controls` y `aria-pressed`.
- Menú móvil con `inert` cuando está cerrado (no recibe foco por error).
- Lightbox con **foco atrapado**, cierre con `Escape` y retorno del foco al botón que lo abrió.
- Tarjetas de mitos operables con teclado (Enter y Espacio).
- Textos alternativos descriptivos e ilustraciones decorativas sin ruido para lectores de pantalla.
- Asistente de dudas con `aria-expanded`, anuncios `aria-live`, cierre con `Escape` y foco devuelto al botón flotante.
- Respeto a `prefers-reduced-motion`.
- Contraste de texto revisado y foco visible en todos los controles.

---

## Publicar en Render (gratis)

El proyecto ya incluye `render.yaml` configurado como sitio estático.

1. Sube el proyecto a **GitHub**.
2. Entra a [render.com](https://render.com) y crea una cuenta gratuita.
3. Haz clic en **New +** → **Static Site**.
4. Conecta tu repositorio.
5. Render detectará `render.yaml` automáticamente.
6. Haz clic en **Create Static Site**.

No requiere `npm`, build ni variables de entorno. El plan gratuito es suficiente y no pide tarjeta.

---

## ¿Cómo ver cuántas personas visitan el sitio?

El sitio usa **GoatCounter** para contar visitas de forma simple y privada: sin cookies, sin datos personales y sin banner de cookies.

- **Panel de estadísticas:** [miprimera-menstruacion.goatcounter.com](https://miprimera-menstruacion.goatcounter.com)
- El código está en `index.html`, antes de `script.js`.
- No cuenta visitas desde `localhost`, así que al probar en tu computadora no aparecerán registros: es normal.
- Los datos empiezan a contar desde la fecha de instalación (no hay histórico anterior).
- Si usas un bloqueador de anuncios, GoatCounter puede no registrar tu propia visita.

---

## Tecnologías

- **HTML5** semántico y accesible.
- **CSS3** con variables, Grid, Flexbox, animaciones y `prefers-reduced-motion`.
- **JavaScript vanilla**, sin frameworks ni dependencias.
- **Google Fonts**: Inter + Merriweather.
- **WebP** optimizado para el cómic, **SVG** para los productos y el favicon.
- **Asistente de dudas** por reglas en JavaScript, sin backend ni servicios externos.

---

## Créditos

- Fotos de portada y secciones: [Unsplash](https://unsplash.com) (licencia libre), con copias locales en `assets/`.
- Cómic e ilustraciones de productos: creación original en SVG para este proyecto.
- Recursos externos recomendados: [Menstrupedia](https://menstrupedia.com) y [Amaze.org](https://amaze.org).

---

*Hecho con 💜 para adolescentes y sus familias.*
