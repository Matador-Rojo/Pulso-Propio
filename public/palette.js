// Buscador global Ctrl+K (Fuse.js) + Recorrido guiado interactivo (Driver.js) — 100 % local y accesible.
import Fuse from "./vendor/fuse.min.mjs";
import { driver } from "./vendor/driver.mjs";
import { lessons } from "./curriculum.js";
import { catalog } from "./catalog.js";
import { realCases } from "./cases.js";
import { films } from "./media/films.js";

const STATIONS = [
  { title: "01 · Estudio Multipista (Mini-DAW)", sub: "16 pasos, 5 presets peruanos, Ctrl+Z, voz local y exportar .MIDI/.WAV", href: "#/laboratorio", group: "Laboratorio", tags: "daw midi wav presets huayno festejo cumbia grabar voz" },
  { title: "02 · Oído y Comparador A/B (WaveSurfer)", sub: "Compara 2 audios con medidor LUFS, RMS, Pico, BPM y demos listas + Oído a Ciegas", href: "#/laboratorio/oido", group: "Laboratorio", tags: "wavesurfer lufs rms bpm master stems limpieza vocal a/b duelo" },
  { title: "03 · Taller de Letras y Prompts ROCEF", sub: "Contador silábico en español, metatags [Verse]/[Chorus] y constructor ROCEF", href: "#/laboratorio/letras", group: "Laboratorio", tags: "letras silabas metatags prompt rocef suno udio escribir" },
  { title: "04 · Inspector de Estrenos (Auditoría)", sub: "Abre sobres de evidencia y decide APROBADO, RETENIDO o BLOQUEADO", href: "#/laboratorio/semaforo", group: "Laboratorio", tags: "derechos indecopi permisos licencia juego semaforo auditoria" },
  { title: "05 · Mesa de Créditos (Drag & Drop)", sub: "Asigna aportes humanos e IA en 4 canales de consola sin trampas", href: "#/laboratorio/creditos", group: "Laboratorio", tags: "creditos transparencia consola drag drop apdayc" },
  { title: "06 · Armonía (Tonal) y Afinador Vocal (Pitchy)", sub: "Progresiones de acordes en vivo, transposición, MIDI y detector de nota por micrófono", href: "#/laboratorio/armonia", group: "Laboratorio", tags: "acordes armonia tonal afinador pitchy microfono escala progresion" },
];

const CORE_ROUTES = [
  { title: "Inicio · Portada y 4 vinilos originales", sub: "Carrusel interactivo, audio en vivo y acceso directo", href: "#/", group: "Sección", tags: "inicio portada vinilos home" },
  { title: "Guía multimedia (5 etapas · 12 lecciones)", sub: "Idear, Componer, Producir, Proteger y Publicar con enfoque +70 % IA asistiva", href: "#/guia", group: "Sección", tags: "guia etapas lecciones ruta aprender" },
  { title: "Antes de publicar · Generador DDEX y PDF", sub: "Ficha de 8 dimensiones, semáforo Spotify/Apple/Deezer/Bandcamp y exportación PDF", href: "#/checklist", group: "Sección", tags: "checklist ddex spotify apple deezer bandcamp pdf publicar" },
  { title: "Catálogo de 20 herramientas IA y Open-Source", sub: "Incluye Fairly Trained, Demucs, UVR5, ACE-Step, Suno, Synthesizer V y más", href: "#/herramientas", group: "Sección", tags: "herramientas catalogo fairly trained open source demucs uvr5 ace-step" },
  { title: "Comunidad y difusión multimedia", sub: "Comparte maquetas, busca colaboración y declara transparencia IA", href: "#/comunidad", group: "Sección", tags: "comunidad foro difusion colaborar compartir" },
  { title: "Mi cuaderno · Misiones, Sello PDF y Bitácora", sub: "5 misiones prácticas, Constancia PDF, respaldo JSON y decisiones guardadas", href: "#/cuaderno", group: "Sección", tags: "cuaderno misiones sello diploma pdf bitacora json respaldo" },
  { title: "Videoteca educativa (6 estudios en Plyr)", sub: "Escucha comparada, voces, créditos y circulación con subtítulos", href: "#/videos", group: "Sección", tags: "videos plyr subtitulos escucha" },
  { title: "Casos prácticos (6 casos Perú/LatAm)", sub: "Nelly Cahuana, Saigo, 12 decisiones de estudio y 14 referencias", href: "#/casos", group: "Sección", tags: "casos peru indecopi unimpro apdayc cisac usco" },
  { title: "Galería de 3 afiches curatoriales", sub: "Silencio, Anatomía de un arreglo y Que suenen los créditos", href: "#/galeria", group: "Sección", tags: "galeria afiches carteles chicha" },
  { title: "Evaluar la experiencia", sub: "Formulario anónimo de retroalimentación del prototipo", href: "#/evaluacion", group: "Sección", tags: "evaluacion feedback encuesta" },
  { title: "Instagram oficial · @pulsopropio_", sub: "Abre el canal de Pulso Propio en Instagram (pestaña nueva)", href: "https://www.instagram.com/pulsopropio_/", external: true, group: "Canal", tags: "instagram ig redes canal pulsopropio seguir novedades" },
  { title: "Videopitch oficial · Pulso Propio (YouTube)", sub: "Presentación audiovisual del proyecto en YouTube (pestaña nueva)", href: "https://youtu.be/g0jI5L6mdgc", external: true, group: "Canal", tags: "videopitch pitch youtube video presentacion proyecto" },
];

function buildIndex() {
  const items = [
    ...STATIONS,
    ...CORE_ROUTES,
    ...lessons.map((l, i) => ({
      title: `${String(i + 1).padStart(2, "0")} · ${l.title}`,
      sub: `${l.stage} · ${l.summary || ""}`.slice(0, 120),
      href: `#/guia/${l.id}`,
      group: "Lección",
      tags: `${l.stage} ${l.step || ""} ${l.summary || ""} ${(l.points || []).join(" ")}`,
    })),
    ...catalog.map((t) => ({
      title: t.name,
      sub: `${t.category} · ${t.access}${t.badge ? " · " + t.badge : ""} — ${t.summary}`,
      href: "#/herramientas",
      group: "Herramienta",
      tags: `${t.category} ${t.access} ${t.badge || ""} ${t.summary} ${t.practice || ""}`,
      searchPrefill: t.name,
    })),
    ...realCases.map((c) => ({
      title: c.title,
      sub: `${c.place} · ${c.lesson}`,
      href: "#/casos",
      group: "Caso real",
      tags: `${c.place} ${c.lesson} ${c.summary || ""}`,
    })),
    ...films.map((f) => ({
      title: f.title,
      sub: `${f.duration || ""} · ${f.summary || ""}`,
      href: "#/videos",
      group: "Video",
      tags: `${f.title} ${f.summary || ""}`,
    })),
  ];
  return items;
}

export function startGuidedTour(ctx) {
  const runTour = () => {
    const steps = [
      {
        element: ".brand",
        popover: {
          title: "Bienvenido a Pulso Propio",
          description: "Guía práctica, laboratorio sonoro y comunidad para músicos emergentes del Perú. Todo corre localmente con privacidad y sin cuentas obligatorias.",
          side: "bottom",
          align: "start",
        },
      },
      {
        element: "[data-open-palette]",
        popover: {
          title: "Buscador rápido (Ctrl + K)",
          description: "Encuentra al instante cualquier lección, herramienta (Demucs, Suno, ACE-Step), estación del laboratorio, caso legal o norma DDEX.",
          side: "bottom",
          align: "end",
        },
      },
      {
        element: ".prefs",
        popover: {
          title: "3 temas visuales y tamaño de texto",
          description: "Cambia entre Papel, Estudio oscuro y Alto contraste AAA 21:1, además de ajustar el tamaño tipográfico cuando quieras.",
          side: "bottom",
          align: "end",
        },
      },
      {
        element: ".cover-player",
        popover: {
          title: "4 vinilos originales con audio en vivo",
          description: "El carrusel rota cada 5 segundos y se congela automáticamente mientras escuchas cualquiera de las 4 piezas originales.",
          side: "left",
          align: "center",
        },
      },
      {
        element: ".quick-intents",
        popover: {
          title: "¿Por dónde empezar según tu necesidad?",
          description: "Elige tu objetivo directo: comparar stems/máster con medidor LUFS, componer acordes y letras, revisar DDEX por plataforma o abrir el Mini-DAW.",
          side: "top",
          align: "center",
        },
      },
      {
        element: ".notebook",
        popover: {
          title: "Mi cuaderno · Misiones y Sello PDF",
          description: "Completa las 5 misiones prácticas del laboratorio y descarga tu Constancia de Producción Transparente en PDF o respalda tu avance en JSON.",
          side: "bottom",
          align: "end",
        },
      },
    ].filter((s) => document.querySelector(s.element));

    if (!steps.length) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tour = driver({
      showProgress: true,
      animate: !reduced,
      allowClose: true,
      overlayOpacity: 0.62,
      stagePadding: 8,
      stageRadius: 12,
      nextBtnText: "Siguiente →",
      prevBtnText: "← Atrás",
      doneBtnText: "Empezar a explorar",
      progressText: "{{current}} de {{total}}",
      popoverClass: "pulso-driver-popover",
      steps,
    });
    tour.drive();
    ctx?.notify?.("Recorrido guiado iniciado. Usa las flechas o Escape para salir.");
  };

  const currentHash = location.hash.replace(/^#\/?/, "");
  if (currentHash && currentHash !== "inicio") {
    location.hash = "#/";
    setTimeout(runTour, 420);
  } else {
    runTour();
  }
}

export function initCommandPalette(ctx) {
  const items = buildIndex();
  const fuse = new Fuse(items, {
    keys: [
      { name: "title", weight: 0.5 },
      { name: "group", weight: 0.15 },
      { name: "sub", weight: 0.2 },
      { name: "tags", weight: 0.15 },
    ],
    threshold: 0.36,
    ignoreLocation: true,
  });

  const dialog = document.createElement("dialog");
  dialog.className = "cmd-dialog";
  dialog.setAttribute("aria-label", "Buscador rápido de Pulso Propio");
  dialog.innerHTML = `
    <div class="cmd-shell" data-lenis-prevent>
      <div class="cmd-head">
        <label class="cmd-label" for="cmd-input">Buscar en Pulso Propio</label>
        <input id="cmd-input" class="cmd-input" type="text" autocomplete="off" spellcheck="false"
          placeholder="Busca lecciones, herramientas (Demucs, Suno), DDEX, acordes, casos…">
        <button type="button" class="cmd-close" aria-label="Cerrar buscador">Esc</button>
      </div>
      <div class="cmd-quick-actions" aria-label="Acciones rápidas">
        <button type="button" class="cmd-chip" data-cmd-action="tour">Recorrido guiado (45 s)</button>
        <button type="button" class="cmd-chip" data-cmd-action="videopitch">▶ Videopitch ↗</button>
        <button type="button" class="cmd-chip" data-cmd-action="instagram">Instagram @pulsopropio_ ↗</button>
        <button type="button" class="cmd-chip" data-cmd-action="theme-light">Tema Papel</button>
        <button type="button" class="cmd-chip" data-cmd-action="theme-dark">Tema Estudio</button>
        <button type="button" class="cmd-chip" data-cmd-action="theme-contrast">AAA 21:1</button>
      </div>
      <ul class="cmd-list" role="listbox" aria-label="Resultados de búsqueda"></ul>
      <div class="cmd-foot">
        <span><kbd>↑</kbd> <kbd>↓</kbd> navegar · <kbd>Enter</kbd> abrir · <kbd>Esc</kbd> cerrar</span>
        <span class="cmd-count" data-cmd-count></span>
      </div>
    </div>
  `;
  document.body.append(dialog);

  const input = dialog.querySelector("#cmd-input");
  const list = dialog.querySelector(".cmd-list");
  const countEl = dialog.querySelector("[data-cmd-count]");
  const closeBtn = dialog.querySelector(".cmd-close");
  let results = [];
  let activeIdx = 0;

  function renderResults(query) {
    const q = (query || "").trim();
    results = q ? fuse.search(q, { limit: 12 }).map((r) => r.item) : items.slice(0, 10);
    activeIdx = 0;
    countEl.textContent = `${results.length} resultado${results.length === 1 ? "" : "s"}`;
    list.replaceChildren();
    if (!results.length) {
      const empty = document.createElement("li");
      empty.className = "cmd-empty";
      empty.textContent = "Sin coincidencias. Prueba con «stems», «DDEX», «acordes», «Indecopi» o «MIDI».";
      list.append(empty);
      return;
    }
    results.forEach((item, idx) => {
      const li = document.createElement("li");
      li.role = "option";
      li.className = "cmd-item" + (idx === 0 ? " is-active" : "");
      li.setAttribute("aria-selected", String(idx === 0));
      const button = document.createElement("button");
      button.type = "button";
      button.className = "cmd-item-btn";
      const badge = document.createElement("span");
      badge.className = "cmd-badge";
      badge.textContent = item.group;
      const body = document.createElement("span");
      body.className = "cmd-item-copy";
      const title = document.createElement("strong");
      title.textContent = item.title;
      const sub = document.createElement("small");
      sub.textContent = item.sub;
      body.append(title, sub);
      button.append(badge, body);
      button.addEventListener("click", () => selectItem(item));
      button.addEventListener("mouseenter", () => setActive(idx));
      li.append(button);
      list.append(li);
    });
  }

  function setActive(nextIdx) {
    const nodes = [...list.querySelectorAll(".cmd-item")];
    if (!nodes.length) return;
    activeIdx = (nextIdx + nodes.length) % nodes.length;
    nodes.forEach((n, i) => {
      const on = i === activeIdx;
      n.classList.toggle("is-active", on);
      n.setAttribute("aria-selected", String(on));
      if (on) n.scrollIntoView({ block: "nearest" });
    });
  }

  function selectItem(item) {
    dialog.close();
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    if (item.searchPrefill) {
      try { sessionStorage.setItem("pulso-propio:catalog-query", item.searchPrefill); } catch {}
    }
    location.hash = item.href;
  }

  function openPalette() {
    if (dialog.open) return;
    input.value = "";
    renderResults("");
    dialog.showModal();
    input.focus();
  }

  input.addEventListener("input", () => renderResults(input.value));
  closeBtn.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  dialog.querySelectorAll("[data-cmd-action]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const act = chip.dataset.cmdAction;
      dialog.close();
      if (act === "tour") startGuidedTour(ctx);
      else if (act === "videopitch") window.open("https://youtu.be/g0jI5L6mdgc", "_blank", "noopener,noreferrer");
      else if (act === "instagram") window.open("https://www.instagram.com/pulsopropio_/", "_blank", "noopener,noreferrer");
      else if (act === "theme-light") ctx.applyTheme?.("light");
      else if (act === "theme-dark") ctx.applyTheme?.("dark");
      else if (act === "theme-contrast") ctx.applyTheme?.("contrast");
    });
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); dialog.close(); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(activeIdx + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(activeIdx - 1); }
    else if (e.key === "Enter" && results[activeIdx]) { e.preventDefault(); selectItem(results[activeIdx]); }
  });

  document.addEventListener("keydown", (e) => {
    const tag = (document.activeElement?.tagName || "").toLowerCase();
    const editing = tag === "input" || tag === "textarea" || tag === "select" || document.activeElement?.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else openPalette();
    } else if (!editing && !dialog.open && e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openPalette();
    }
  });

  for (const trigger of document.querySelectorAll("[data-open-palette]")) {
    trigger.addEventListener("click", openPalette);
  }

  return { openPalette, startGuidedTour: () => startGuidedTour(ctx) };
}
