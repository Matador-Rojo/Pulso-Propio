<div align="center">

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./public/assets/pulso-logo-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./public/assets/pulso-logo-light.svg">
  <img alt="Pulso Propio" src="./public/assets/pulso-logo-light.svg" width="320">
</picture>

<h3>La IA propone. <em>Tú decides.</em></h3>

<p>
  <strong>Guía práctica digital multimedia, laboratorio musical Web Audio de 6 estaciones, generador DDEX y comunidad moderada</strong><br>
  para artistas emergentes del Perú que integran inteligencia artificial asistiva en sus canciones sin perder autoría ni transparencia.
</p>

<p>
  <a href="https://matadorrojo.pythonanywhere.com/">
    <img src="https://img.shields.io/badge/Demo_en_vivo-matadorrojo.pythonanywhere.com-9E2F1A?style=for-the-badge" alt="Demo en vivo">
  </a>
  <a href="https://www.instagram.com/pulsopropio_/">
    <img src="https://img.shields.io/badge/Instagram-%40pulsopropio__-181814?style=for-the-badge&logo=instagram&logoColor=F5F1E6" alt="Instagram @pulsopropio_">
  </a>
  <a href="https://youtu.be/g0jI5L6mdgc">
    <img src="https://img.shields.io/badge/Videopitch-YouTube-9E2F1A?style=for-the-badge&logo=youtube&logoColor=white" alt="Videopitch en YouTube">
  </a>
  <img src="https://img.shields.io/badge/Python-3.10%2B-181814?style=for-the-badge&logo=python&logoColor=F5F1E6" alt="Python 3.10+">
  <img src="https://img.shields.io/badge/Frontend-Vanilla_ESM_(0_build)-244738?style=for-the-badge" alt="Vanilla ESM sin build">
  <img src="https://img.shields.io/badge/SQLite-Local_%2B_WSGI-8C5A14?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite">
  <img src="https://img.shields.io/badge/WCAG-AAA_21:1_(0_axe)-181814?style=for-the-badge" alt="WCAG AAA 21:1">
</p>

<p>
  <a href="#qué-incluye">Qué incluye</a> ·
  <a href="#laboratorio-de-6-estaciones">Laboratorio</a> ·
  <a href="#estándar-ddex-y-misiones">DDEX y Misiones</a> ·
  <a href="#inicio-rápido">Inicio rápido</a> ·
  <a href="#despliegue-pythonanywhere-vs-github-pages">Despliegue</a> ·
  <a href="#arquitectura-y-librerías">Arquitectura</a> ·
  <a href="#verificación-y-calidad">Verificación</a>
</p>

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/preview-estudio.png">
  <source media="(prefers-color-scheme: light)" srcset="./docs/preview-papel.png">
  <img alt="Portada de Pulso Propio con carrusel de 4 vinilos originales, buscador Ctrl+K y recorrido guiado" src="./docs/preview-papel.png" width="100%">
</picture>

<sub>Portada interactiva en modos <strong>Papel</strong> y <strong>Estudio</strong> (más tema <strong>AAA 21:1</strong> con acento amarillo), buscador global <code>Ctrl + K</code>, recorrido guiado de 45 s (<code>Driver.js</code>) y carrusel de 4 vinilos originales.</sub>

</div>

---

## Por qué existe Pulso Propio

Los informes internacionales recientes con músicos independientes (**Ditto Music, Sonarworks, LANDR, Moises y Deezer/UMG, 2025–2026**) muestran tres realidades claras:

- **78 %–87 %** de artistas independientes integran IA en alguna fase, priorizando **IA asistiva**: **79 %** para mezcla/máster/restauración y **más del 71 %** para separación de *stems* y limpieza vocal — no para reemplazar su composición ni su voz.
- **Más del 80 %** de la audiencia exige **etiquetado transparente** cuando una canción incorpora IA.
- El estándar global **DDEX** divide ya los créditos IA en 4 ejes (*Voces, Instrumentación, Composición/letra y Mezcla/máster*) mientras cada plataforma aplica reglas distintas (**Spotify, Apple Music, Deezer y Bandcamp**).

**Pulso Propio** traduce esa realidad al contexto musical peruano (Indecopi / Decisión 351, D.L. 822, Ley 28131, Art. 15 del Código Civil, APDAYC, UNIMPRO y DS 115-2025-PCM, alineado a USCO Partes 1–2 y CISAC) en una plataforma local-first sin cuentas obligatorias, creada en la **Universidad Peruana de Ciencias Aplicadas (UPC)** para *Nuevos Medios y Nuevas Tendencias*.

---

## Qué incluye

| Sección | Ruta | Contenido principal |
| :--- | :--- | :--- |
| **Inicio y `Ctrl+K`** | `#/` | Portada con **carrusel de 4 vinilos originales** (*Surco abierto*, *Pulso andino*, *Aire limeño*, *Silencio final*), **buscador global `Ctrl+K`** (`Fuse.js`), **recorrido guiado de 45 s** (`Driver.js`) y accesos directos *«¿Por dónde empiezo hoy?»*. |
| **Guía multimedia** | `#/guia` | **5 etapas reales** (*Idear, Componer, Producir, Proteger, Publicar*) y **12 lecciones** con barra de salto rápido, fuentes colapsables, bloques *«IA propone vs. Tú decides»*, prompts ROCEF, videos **Plyr**, auto-lectura y marco 2025–2026 (DDEX, Fairly Trained, USCO, CISAC, UNIMPRO). |
| **Laboratorio musical** | `#/laboratorio` | **6 estaciones prácticas interactivas**: Mini-DAW con 5 presets peruanos + grabador vocal + MIDI/WAV, WaveSurfer A/B con medidor LUFS/Pico/BPM y 2 demos listos, Letras/ROCEF, Inspector de Estrenos, Mesa de Créditos Drag & Drop y **Armonía (`Tonal.js`) + Afinador vocal (`Pitchy`)**. |
| **Antes de publicar (DDEX)** | `#/checklist` | **Generador DDEX de 4 ejes + Semáforo en vivo de Spotify, Apple Music, Deezer y Bandcamp**, ficha editable de 8 dimensiones, plantillas de crédito y **exportación local a PDF** (`pdf-lib`). |
| **Catálogo (20 herramientas)** | `#/herramientas` | **20 herramientas documentadas** —incluyendo alternativas **Open-Source locales gratuitas** (*ACE-Step 1.5, Demucs, UVR5, Basic Pitch, Ollama*) e insignias **Fairly Trained / Fair Trade** (*Kits AI, Beatoven.ai, LANDR*)— con búsqueda fuzzy vía **Fuse.js**. |
| **Mi cuaderno y Misiones** | `#/cuaderno` | **5 misiones guiadas** con descarga de **Constancia / Sello de Producción Transparente (PDF)**, **respaldo portátil `.JSON`** (exportar/importar), respuestas correctas (`X/12`) y Bitácora creativa por canción. |
| **Comunidad y difusión** | `#/comunidad` | Foro abierto en **SQLite** con búsqueda aproximada (`Fuse.js`), filtros por categoría, insignias automáticas por plataforma (YouTube, Spotify, SoundCloud, Bandcamp), botón de envío directo desde el Laboratorio y **moderación en `#/admin`**. |
| **Videoteca, Casos y Galería** | `#/videos`, `#/casos`, `#/galeria` | **6 estudios audiovisuales** en **Plyr** (VP8/Opus + WebVTT), **6 casos reales Perú/LatAm** + 12 decisiones + 14 referencias internacionales, 3 afiches curatoriales en `<dialog>`, evaluación anónima y panel `#/admin`. |

---

## Laboratorio de 6 estaciones

<div align="center">
<table>
  <tr>
    <td width="50%">
      <img src="./docs/preview-daw.png" alt="Estudio Multipista Mini-DAW con 5 presets peruanos y grabador vocal">
      <br><sub><strong>01 · Estudio Multipista:</strong> 16 pasos, 5 presets peruanos/latinos (<em>Huayno, Festejo, Cumbia, Indie, Lo-fi</em>), <code>Ctrl+Z</code>, atajos, grabador de voz local y exportación real <code>.MIDI</code> y <code>.WAV</code>.</sub>
    </td>
    <td width="50%">
      <img src="./docs/preview-armonia.png" alt="Estación 06 Explorador Armónico Tonal.js y Afinador Pitchy">
      <br><sub><strong>06 · Armonía y Afinador:</strong> progresiones de acordes calculadas con <code>Tonal.js</code> (exportables a <code>.MIDI</code> y prompt ROCEF) + afinador y detector vocal en tiempo real con <code>Pitchy</code>.</sub>
    </td>
  </tr>
</table>
</div>

1. **`01 · Estudio Multipista`** (`#/laboratorio`) — Mini-DAW de 16 pasos con **5 presets peruanos/latinos**, historial `Ctrl+Z`, atajos (`Espacio`, `M`), **grabador local de voz/tarareo**, comparación frente al *Loop IA saturado* y descarga en **`.mid`** y **`.wav`**.
2. **`02 · Oído y A/B WaveSurfer`** (`#/laboratorio/oido`) — **Comparador A/B con `WaveSurfer.js`** que incluye **2 pares demo integrados** (*Mezcla cruda vs. Máster* y *Voz con ruido vs. Limpieza IA*), **medidor técnico en cliente (LUFS, Pico dBFS, Dinámica DR y BPM)**, botón **⚖ Auto-igualar LUFS** y el duelo arcade *Oído a Ciegas*.
3. **`03 · Letras y Prompts`** (`#/laboratorio/letras`) — Contador silábico en español (diptongos, hiatos y sinalefas), metatags en 1 clic, integración con acordes de la Estación 06, constructor ROCEF y botón **Compartir en Comunidad →**.
4. **`04 · Inspector de Estrenos`** (`#/laboratorio/semaforo`) — Simulador *Papers, Please* de auditoría con 3 sobres sellados de evidencia y sellos físicos (*APROBADO / RETENIDO / BLOQUEADO*).
5. **`05 · Mesa de Créditos`** (`#/laboratorio/creditos`) — Puzzle Drag & Drop (y accesible por teclado) de 4 canales de consola con fichas trampa y auditoría en vivo.
6. **`06 · Armonía y Afinador`** (`#/laboratorio/armonia`) — **Explorador Armónico (`Tonal.js`)** con 6 cadencias musicales, escucha en vivo y exportación `.MIDI` polifónica + **Afinador vocal en tiempo real (`Pitchy`)** por micrófono o tono de prueba `La 440 Hz`.

---

## Estándar DDEX y Misiones

<div align="center">
<table>
  <tr>
    <td width="50%">
      <img src="./docs/preview-ddex.png" alt="Generador DDEX y Semáforo de Plataformas Spotify, Apple Music, Deezer y Bandcamp">
      <br><sub><strong>Antes de publicar (DDEX):</strong> declara los 4 ejes IA, evalúa en vivo el impacto en Spotify, Apple Music, Deezer y Bandcamp, copia el JSON DDEX y exporta la Ficha PDF.</sub>
    </td>
    <td width="50%">
      <img src="./docs/preview-comunidad.png" alt="Comunidad y difusión multimedia con SQLite y Fuse.js">
      <br><sub><strong>Comunidad y difusión:</strong> busca con <code>Fuse.js</code>, detecta insignias de YouTube/Spotify/SoundCloud/Bandcamp, responde hilos en SQLite y modera desde <code>#/admin</code>.</sub>
    </td>
  </tr>
</table>
</div>

---

## Inicio rápido

### En Windows (un clic)
1. Asegúrate de tener **Python 3.10+** (probado en Python 3.14 con Chrome).
2. Ejecuta **`Iniciar.cmd`** o abre una terminal en la carpeta del proyecto:

```powershell
python server.py --open-browser
```

Se abrirá automáticamente en [`http://127.0.0.1:8765/`](http://127.0.0.1:8765/). Para usar otro puerto añade `--port 8770`.

### Configurar clave administrativa (`#/admin`)

```powershell
python server.py --set-password
```

Crea una clave local de 12 a 128 caracteres (derivada con `scrypt`). Desde **Administración** podrás revisar evaluaciones reales, descargar CSV compatible con Excel, editar notas editoriales y **moderar publicaciones de Comunidad**.

### Probar con celulares en la misma red Wi-Fi

```powershell
python server.py --host 0.0.0.0
```

Abre `http://<TU-IP-LOCAL>:8765/` desde el teléfono. La administración permanece bloqueada fuera de `localhost`.

---

## Despliegue: PythonAnywhere vs. GitHub Pages

| Capacidad | PythonAnywhere (`webapp.py`) | GitHub Pages (solo estático) |
| :--- | :---: | :---: |
| Inicio, 4 vinilos, `Ctrl+K`, Guía, 6 estaciones del Laboratorio, Videos, Catálogo, Cuaderno, DDEX y PDFs | ✅ Completo | ⚠️ Solo si se adaptan rutas a relativas |
| **Comunidad y difusión (`SQLite`, hilos y apoyos)** | ✅ **Completo** | ❌ Sin backend Python/SQLite |
| **Evaluaciones reales y exportación CSV** | ✅ **Completo** | ❌ Sin backend Python/SQLite |
| **Panel `#/admin` (moderación y notas en vivo)** | ✅ **Completo** | ❌ Sin backend Python/SQLite |

> **Recomendación oficial:** usa **GitHub** como repositorio fuente y despliega la aplicación en vivo en **PythonAnywhere** con [`webapp.py`](./webapp.py) (`application = app`), actualizando con `cd ~/Pulso-Propio && git pull origin main` y pulsando **Reload** en la pestaña **Web**.

---

## Arquitectura y librerías

Pulso Propio no requiere paso de *build* ni CDNs externos: todos los módulos, fuentes tipográficas OFL (*Work Sans*, *Playfair Display Italic*, *IBM Plex Mono*) y librerías cliente (100 % licencias permisivas `MIT` / `Apache-2.0` / `BSD`) se sirven localmente bajo **CSP estricta (`default-src 'self'; script-src 'self'; style-src 'self'`)**, compresión `gzip`, `ETag` y soporte **PWA offline** (`sw.js` v11).

### Librerías de código abierto integradas localmente (`public/vendor/`)
- **[Lenis](https://github.com/darkroomengineering/lenis)** (`MIT`) — Scroll suave con inercia (desactivado automáticamente con `prefers-reduced-motion`).
- **[Fuse.js](https://github.com/krisk/fuse)** (`Apache-2.0`) — Buscador global `Ctrl+K`, Catálogo de 20 herramientas y búsqueda en Comunidad.
- **[Plyr](https://github.com/sampotts/plyr)** (`MIT`) — Reproductor accesible de video con velocidad, subtítulos y PiP.
- **[WaveSurfer.js](https://github.com/katspaugh/wavesurfer.js)** (`BSD-3-Clause`) — Formas de onda sincronizadas para el Comparador A/B local + medidor LUFS/Peak/BPM.
- **[Tonal](https://github.com/tonaljs/tonal)** (`MIT`) — Teoría musical real: escalas, acordes y progresiones en la Estación 06.
- **[Pitchy](https://github.com/ianprime0509/pitchy)** (`MIT`) — Detección de afinación en tiempo real (algoritmo McLeod) desde micrófono.
- **[Driver.js](https://github.com/kamranahmedse/driver.js)** (`MIT`) — Recorrido guiado interactivo de 45 segundos accesible por teclado.
- **[pdf-lib 1.17.1](https://github.com/Hopding/pdf-lib)** (`MIT`) — Generación local de la Ficha DDEX y la Constancia/Sello de Producción Transparente en PDF.

---

## Verificación y calidad

```powershell
# 1. Compilación y pruebas unitarias del servidor (8 pruebas: API, Range, CSRF, Comunidad y moderación)
python -m compileall -q server.py webapp.py scripts tests
python -m unittest discover -s tests -v

# 2. Pruebas E2E en navegador real (20 herramientas, Ctrl+K, Tonal/Pitchy, WaveSurfer LUFS, DDEX, PDFs y móvil)
node tests/journey.cjs
node tests/checklist.cjs

# 3. Auditoría visual y de accesibilidad (19 rutas × 4 viewports × 3 temas = 228 revisiones)
$env:AUDIT_THEMES = "light,dark,contrast"
$env:AUDIT_STRICT = "1"
node tests/audit.cjs

# 4. Empaquetado limpio con base SQLite recién inicializada
python scripts/package_project.py
```

**Resultados verificados en esta versión:**
- **Pruebas unitarias (`unittest`):** `8/8 OK`.
- **Recorrido integrado (`journey.cjs`) y Ficha PDF (`checklist.cjs`):** `OK`.
- **Auditoría automatizada (`audit.cjs` — 19 rutas × 4 viewports `1440/1280/390/320` × 3 temas):** `0` errores de consola/CSP, `0` errores de página, `0` respuestas HTTP ≥ 400, `0` desbordamientos horizontales y **`0` incidencias `axe-core`** (críticas, serias, moderadas ni menores).

---

<div align="center">
  <sub>Proyecto académico · Universidad Peruana de Ciencias Aplicadas (UPC) · Lima, Perú · <em>La IA propone. Tú decides.</em></sub>
</div>
