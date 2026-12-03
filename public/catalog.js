// Editorial records are bundled with the site. Filtering uses local Fuse.js (krisk/fuse) with zero external calls.
import Fuse from './vendor/fuse.min.mjs';

export const catalog = [
  {
    name: 'AIVA', category: 'Composición', access: 'Freemium',
    summary: 'Explora una composición instrumental y llévala a tu editor como MIDI.',
    practice: 'Prueba una armonía para tu introducción. Cambia la inversión del segundo acorde y compara cómo conduce al estribillo.',
    accessNote: 'El plan gratuito permite tres descargas al mes, en MP3 o MIDI, de piezas de hasta tres minutos.',
    limit: 'AIVA exige crédito en el plan gratuito y limita esas composiciones a usos sin monetización. Revisa el plan con el que descargas la pieza.',
    links: [['Abrir AIVA', 'https://www.aiva.ai/'], ['Planes y condiciones de uso', 'https://www.aiva.ai/about-us']]
  },
  {
    name: 'Ollama · Qwen2.5 1.5B', category: 'Letras', access: 'Local', badge: 'Open-Source Local',
    summary: 'Trabaja con un modelo de texto en tu computadora para ensayar variantes de una estrofa.',
    practice: 'Escribe dos versos sobre una esquina que conoces. Pide tres remates de ocho sílabas. Cántalos y conserva el que mejor acomode tu acento.',
    accessNote: 'Ollama se distribuye con licencia MIT. La variante Qwen2.5 de 1,5 mil millones de parámetros usa Apache 2.0. Descarga el modelo para ejecutarlo localmente.',
    limit: 'El tamaño del modelo cambia el consumo de memoria y puede cambiar la licencia. Cuenta las sílabas tú mismo y revisa las frases que parezcan prestadas.',
    links: [['Ver el modelo', 'https://ollama.com/library/qwen2.5:1.5b'], ['Código y licencia de Ollama', 'https://github.com/ollama/ollama']]
  },
  {
    name: 'Synthesizer V (Dreamtonics)', category: 'Voces', access: 'Licencia perpetua',
    summary: 'Sintetizador vocal editable nota por nota con bancos comerciales y control fino de expresión, fonemas y vibrato.',
    practice: 'Escribe una melodía MIDI propia con tu letra en español. Ajusta el vibrato y la respiración en la última sílaba y compárala con tu propia toma cantada.',
    accessNote: 'Editor de pago único (licencia perpetua) más bancos de voz licenciados individualmente; permite uso comercial de las canciones renderizadas.',
    limit: 'Revisa el acuerdo específico de cada banco vocal de terceros si planeas usar el nombre comercial del personaje virtual en portada.',
    links: [['Sitio oficial de Synthesizer V', 'https://dreamtonics.com/synthesizerv/']]
  },
  {
    name: 'ACE Studio', category: 'Voces', access: 'Suscripción / Licencia',
    summary: 'Estudio de voces e instrumentos cantados por IA con edición MIDI, coros multicapa y licencias royalty-free.',
    practice: 'Usa una voz de biblioteca para ensayar armonías de coro a dos voces sobre tu estribillo y luego decide si las regrabas con tu grupo.',
    accessNote: 'Ofrece planes de suscripción y licencia perpetua; las voces preentrenadas incluidas en la biblioteca cuentan con derechos comerciales royalty-free.',
    limit: 'Asegúrate de tener derechos sobre cualquier audio de referencia o letra que subas para generar interpretaciones personalizadas.',
    links: [['Abrir ACE Studio', 'https://acestudio.ai/']]
  },
  {
    name: 'Kits AI', category: 'Voces', access: 'Freemium', badge: 'Fairly Trained ✓',
    summary: 'Cambia el timbre de una toma cantada y escucha qué rasgos de la interpretación se conservan.',
    practice: 'Graba una línea propia. Prueba una voz de la biblioteca y escucha la dicción de la última palabra. Anota la toma de origen y el modelo elegido.',
    accessNote: 'Certificado Fairly Trained (modelos entrenados con catálogos licenciados y compensación a vocalistas). El plan gratuito incluye 15 minutos de conversión al mes y cero minutos de descarga.',
    limit: 'La licencia del modelo regula el resultado. Usa una toma propia o autorizada y comprueba si elegiste una voz de artista o una voz con licencia royalty-free.',
    links: [['Abrir Kits AI', 'https://www.kits.ai/'], ['Planes', 'https://www.kits.ai/pricing'], ['Licencia de biblioteca', 'https://app.kits.ai/static/legal/royalty-free-license.pdf'], ['Licencia de artista', 'https://app.kits.ai/static/legal/artist-model-license.pdf']]
  },
  {
    name: 'Basic Pitch', category: 'Melodía', access: 'Código abierto', badge: 'Open-Source Local',
    summary: 'Convierte un tarareo o una toma instrumental en notas MIDI editables.',
    practice: 'Tararea cuatro compases y escucha el MIDI con otro instrumento. Contrasta cada nota con la grabación, especialmente donde hayas deslizado la voz.',
    accessNote: 'Spotify ofrece una demostración web gratuita y una biblioteca Python bajo Apache 2.0.',
    limit: 'El equipo recomienda un instrumento por toma. La transcripción admite polifonía, pero conviene revisar alturas, duración y notas duplicadas.',
    links: [['Probar el conversor', 'https://basicpitch.spotify.com/'], ['Código y documentación', 'https://github.com/spotify/basic-pitch']]
  },
  {
    name: 'Suno', category: 'Canciones completas', access: 'Freemium',
    summary: 'Escucha una maqueta cantada a partir de una idea o de tu propia letra.',
    practice: 'Genera dos lecturas del mismo estribillo. Marca qué palabras caen en el pulso fuerte y canta una tercera versión con tus propias decisiones.',
    accessNote: 'El plan gratuito admite creación para fines no comerciales. Suno distingue las canciones generadas durante una suscripción Pro o Premier.',
    limit: 'Una suscripción posterior no otorga automáticamente uso comercial a la canción anterior. Guarda la fecha, el plan y la procedencia de la letra.',
    links: [['Explorar la creación con letra', 'https://suno.com/tools/lyrics-generator'], ['Condiciones de distribución', 'https://help.suno.com/en/articles/2410177']]
  },
  {
    name: 'Udio', category: 'Canciones completas', access: 'Freemium',
    summary: 'Genera y extiende canciones por secciones (intro, verso, estribillo, cierre) controlando estructura y estilo.',
    practice: 'Usa tu propia letra para generar dos versiones del puente de 30 segundos y analiza qué cambio armónico te inspira a regrabar con instrumentos reales.',
    accessNote: 'Plan gratuito no comercial con créditos limitados; planes Standard y Pro orientados a uso comercial.',
    limit: 'Sus términos de descarga y distribución han cambiado durante acuerdos con sellos discográficos. Comprueba las condiciones vigentes antes de planificar un lanzamiento.',
    links: [['Abrir Udio', 'https://www.udio.com/']]
  },
  {
    name: 'ElevenLabs Music', category: 'Canciones completas', access: 'Freemium',
    summary: 'Generación musical, bases instrumentales y efectos de sonido por texto integrados en la plataforma de audio de ElevenLabs.',
    practice: 'Describe una atmósfera instrumental sobria sin batería para acompañar una lectura poética o introducción de canción y evalúa si deja espacio a tu voz.',
    accessNote: 'El plan gratuito (10 000 créditos/mes) es estrictamente no comercial; los planes de pago desde Starter habilitan derechos comerciales.',
    limit: 'Verifica siempre las condiciones específicas de Music Terms vigentes en tu cuenta antes de monetizar pistas o efectos generados.',
    links: [['Abrir ElevenLabs Music', 'https://elevenlabs.io/music']]
  },
  {
    name: 'Moises', category: 'Producción', access: 'Freemium',
    summary: 'Separa voces, batería y bajo de una mezcla para escuchar cómo dialogan las capas.',
    practice: 'Usa una maqueta propia. Silencia la batería durante el segundo verso y decide si ese espacio favorece la entrada del coro.',
    accessNote: 'El plan gratuito admite cinco archivos al mes de hasta cinco minutos y separaciones predefinidas de dos o cuatro pistas.',
    limit: 'Elegir otros instrumentos requiere un plan superior. Trabaja con grabaciones cuyo uso tengas autorizado y escucha los residuos de separación antes de reutilizar una pista.',
    links: [['Abrir Moises', 'https://moises.ai/'], ['Límites de separación', 'https://help.moises.ai/hc/en-us/articles/29530482524316-Which-instruments-can-be-separated-on-the-Free-plan']]
  },
  {
    name: 'Lalal.ai', category: 'Producción', access: 'Freemium',
    summary: 'Separación de stems de alta precisión (voz, batería, guitarra, piano) y reducción de eco o ruido de sala.',
    practice: 'Sube una toma casera propia con eco de cuarto y compara la pista procesada contra el original al mismo volumen para comprobar si conserva naturalidad.',
    accessNote: 'Ofrece vista previa gratuita sin licencia comercial; los paquetes de minutos y suscripciones de pago habilitan uso comercial sobre archivos autorizados.',
    limit: 'Debes poseer los derechos o permiso expreso del audio que subes; no uses stems extraídos de canciones ajenas para publicar remixes sin autorización.',
    links: [['Abrir Lalal.ai', 'https://www.lalal.ai/']]
  },
  {
    name: 'BandLab Mastering', category: 'Masterización', access: 'Freemium',
    summary: 'Compara tratamientos de masterización sobre una misma mezcla estéreo.',
    practice: 'Compara Tape y Clarity con el original a un volumen percibido parecido. Escucha los platos y las consonantes antes de elegir.',
    accessNote: 'Universal, Fire, Clarity y Tape están disponibles de forma gratuita. BandLab reserva otros ajustes para su membresía.',
    limit: 'Los ajustes actúan sobre la mezcla que entregas. Si una frase queda tapada por el bajo, vuelve al proyecto multipista para corregir su balance.',
    links: [['Abrir BandLab Mastering', 'https://www.bandlab.com/mastering'], ['Ajustes y planes', 'https://help.bandlab.com/hc/en-us/articles/360001374513-Using-BandLab-Mastering-on-your-songs']]
  },
  {
    name: 'LANDR Mastering', category: 'Masterización', access: 'Freemium', badge: 'Fair Trade AI',
    summary: 'Masterización asistida por IA con ajuste de intensidad y comparación de perfiles (Warm, Balanced, Open).',
    practice: 'Escucha la vista previa en audífonos y en el parlante del celular bajando el volumen del máster hasta igualar tu mezcla antes de decidir.',
    accessNote: 'Permite vistas previas gratuitas; las descargas en WAV/HD y funciones de revisión requieren pago por pista o suscripción.',
    limit: 'No corrige errores de mezcla ni sibilancias severas: trata el máster automático como referencia o último pulido de una mezcla ya equilibrada.',
    links: [['Abrir LANDR Mastering', 'https://www.landr.com/online-audio-mastering/']]
  },
  {
    name: 'Mubert Render', category: 'Música para video', access: 'Freemium',
    summary: 'Explora acompañamientos para sincronizar música con una pieza audiovisual.',
    practice: 'Monta el mismo plano con dos ambientes musicales. Escoge el que deje entender la voz y guarda la licencia junto al archivo.',
    accessNote: 'Ambassador es el plan gratuito para acompañar contenidos propios sin monetización. Exige crédito y enlace a Mubert.',
    limit: 'El acuerdo gratuito excluye promociones pagadas, trabajo para clientes y uso en aplicaciones o juegos. Comprueba el destino de la pieza antes de descargar.',
    links: [['Abrir Mubert Render', 'https://mubert.com/render'], ['Acuerdo de suscripción', 'https://mubert.com/es/render/docs/subscription-agreement']]
  },
  {
    name: 'Adobe Podcast', category: 'Producción', access: 'Freemium',
    summary: 'Mejora la inteligibilidad de una voz hablada para una presentación, entrevista o introducción musical.',
    practice: 'Graba una presentación de diez segundos. Compara cómo suenan las eses y la respiración en la toma original y en Enhance Speech.',
    accessNote: 'La tabla oficial del plan gratuito indica un máximo de 30 minutos por archivo y una hora de mejora al día.',
    limit: 'Enhance Speech está orientado al habla. Conserva el original para escuchar si el tratamiento cambia el carácter de tu toma.',
    links: [['Abrir Adobe Podcast', 'https://podcast.adobe.com/'], ['Comparar planes', 'https://podcast.adobe.com/en/plans']]
  },
  {
    name: 'MusicGen', category: 'Composición', access: 'Modelo local', badge: 'Open-Source Local',
    summary: 'Estudia cómo una descripción de ritmo, instrumentación o una melodía de referencia condiciona la generación.',
    practice: 'Cambia solo una instrucción de timbre entre dos ejemplos. Escucha si también cambió la densidad rítmica y documenta ambas diferencias.',
    accessNote: 'El código de AudioCraft usa MIT. Meta publica los pesos de MusicGen bajo CC BY-NC 4.0 para uso no comercial.',
    limit: 'La instalación necesita modelos y recursos de cómputo adicionales. Distingue en tus créditos el código, el modelo y cualquier melodía que hayas aportado.',
    links: [['Ficha oficial del modelo', 'https://github.com/facebookresearch/audiocraft/blob/main/model_cards/MUSICGEN_MODEL_CARD.md'], ['Proyecto AudioCraft', 'https://github.com/facebookresearch/audiocraft']]
  },
  {
    name: 'ACE-Step 1.5', category: 'Canciones completas', access: 'Código abierto', badge: 'Open-Source Local',
    summary: 'Modelo fundacional open-source (MIT) que genera y edita canciones completas localmente, convierte voz a acompañamiento y admite edición por secciones.',
    practice: 'Graba un boceto vocal propio y prueba el modo vocal-to-BGM para explorar dos arreglos posibles antes de grabar tu banda real.',
    accessNote: 'Distribuido bajo licencia MIT para uso comercial, ejecutable en equipos locales (incluso <4 GB VRAM con offload) sin suscripción mensual.',
    limit: 'Aunque la licencia MIT habilita uso comercial, registra siempre qué parte escribiste e interpretaste tú y declara su uso en metadatos DDEX si conservas audio generado.',
    links: [['Repositorio oficial ACE-Step', 'https://github.com/ace-step/ACE-Step']]
  },
  {
    name: 'Demucs (Meta)', category: 'Producción', access: 'Código abierto', badge: 'Open-Source Local',
    summary: 'Estándar open-source gratuito (MIT) para separar cualquier grabación en 4 stems locales (voz, batería, bajo y otros) sin límites mensuales.',
    practice: 'Separa una grabación de ensayo de tu propia banda en 4 pistas para aislar el bajo o el cajón y estudiar el balance de frecuencias en WaveSurfer.',
    accessNote: '100 % gratuito y local bajo licencia MIT (vía Python o interfaces de escritorio). No sube tus maquetas inéditas a servidores externos.',
    limit: 'Revisa artefactos metálicos en frecuencias agudas y utiliza únicamente grabaciones propias o con permiso expreso de sus titulares.',
    links: [['Repositorio oficial Demucs', 'https://github.com/facebookresearch/demucs']]
  },
  {
    name: 'UVR5 (Ultimate Vocal Remover)', category: 'Producción', access: 'Código abierto', badge: 'Open-Source Local',
    summary: 'Aplicación gratuita de escritorio con modelos especializados para aislar voces, quitar eco de cuarto y remover ruido sin pagar suscripción.',
    practice: 'Aplica un modelo De-Reverb suave sobre una toma grabada en sala viva y compárala al mismo volumen en el Comparador A/B de Pulso Propio.',
    accessNote: 'Software libre bajo licencia MIT que ejecuta localmente arquitecturas Demucs y MDX-Net en Windows, macOS y Linux.',
    limit: 'Evita sobreprocesar las respiraciones y consonantes: muchas veces mezclar 70 % toma limpia + 30 % original suena más natural.',
    links: [['Repositorio oficial UVR5', 'https://github.com/Anjok07/ultimatevocalremovergui']]
  },
  {
    name: 'Beatoven.ai', category: 'Composición', access: 'Freemium', badge: 'Fairly Trained ✓',
    summary: 'Generador musical certificado por Fairly Trained orientado a bases emocionales y bandas sonoras con catálogo entrenado bajo consentimiento.',
    practice: 'Genera una atmósfera instrumental por emociones para una introducción escénica o video musical y verifica la descarga de su licencia comercial.',
    accessNote: 'Certificado por Fairly Trained (acuerdos de compensación con músicos colaboradores). Ofrece pruebas gratuitas y licencias comerciales descargables.',
    limit: 'Adecuado para fondos y maquetas licenciadas; si buscas sello autoral en un sencillo, úsalo solo como referencia o capa secundaria acreditada.',
    links: [['Abrir Beatoven.ai', 'https://www.beatoven.ai/'], ['Certificación Fairly Trained', 'https://www.fairlytrained.org/']]
  }
];

function node(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function normalized(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es');
}

function filterSelect(label, all, values) {
  const control = node('label', 'catalog-field');
  const select = node('select');
  select.add(new Option(all, ''));
  for (const value of values) select.add(new Option(value, value));
  control.append(node('span', '', label), select);
  return { control, select };
}

function toolDetails(item) {
  const details = node('details', 'catalog-record');
  const summary = node('summary', 'catalog-summary');
  const title = node('span', 'catalog-identity');
  const nameRow = node('span', 'catalog-name-row');
  nameRow.append(node('span', 'catalog-name', item.name));
  if (item.badge) nameRow.append(node('span', 'catalog-badge', item.badge));
  title.append(nameRow, node('span', 'catalog-description', item.summary));
  const indicator = node('span', 'catalog-toggle', '+');
  indicator.setAttribute('aria-hidden', 'true');
  summary.append(title, node('span', 'catalog-meta', item.category), node('span', 'catalog-access', item.access), indicator);
  const body = node('div', 'catalog-body');
  for (const [label, description] of [['Prueba de escucha', item.practice], ['Acceso y licencia', item.accessNote], ['Antes de usar el resultado', item.limit]]) {
    const section = node('div');
    section.append(node('h3', '', label), node('p', '', description));
    body.append(section);
  }
  const links = node('div', 'catalog-links');
  for (const [label, url] of item.links) {
    const anchor = node('a', '', label + ' ↗');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.setAttribute('aria-label', label + ' (se abre en una pestaña nueva)');
    links.append(anchor);
  }
  body.append(links);
  details.append(summary, body);
  return details;
}

export function renderCatalog() {
  const page = node('section', 'catalog-page');
  const header = node('header', 'catalog-header');
  header.append(
    node('p', 'eyebrow', `${catalog.length} herramientas documentadas · 2025–2026`),
    node('h1', '', 'Catálogo de herramientas'),
    node('p', '', 'Elige una etapa de tu canción (letras, melodía, voces, canciones completas, separación o masterización). Incluye herramientas Open-Source locales sin suscripción e insignias Fairly Trained.')
  );
  const filters = node('div', 'catalog-filters');
  const searchLabel = node('label', 'catalog-field');
  const search = node('input');
  search.type = 'search';
  search.placeholder = 'Demucs, ACE-Step, Fairly Trained, Suno, MIDI…';
  try {
    const prefill = sessionStorage.getItem('pulso-propio:catalog-query');
    if (prefill) {
      search.value = prefill;
      sessionStorage.removeItem('pulso-propio:catalog-query');
    }
  } catch {}
  searchLabel.append(node('span', '', 'Buscar herramienta'), search);
  const unique = (field) => [...new Set(catalog.map(item => item[field]))].sort((a, b) => a.localeCompare(b, 'es'));
  const category = filterSelect('Etapa musical', 'Todas las etapas', unique('category'));
  const access = filterSelect('Tipo de acceso', 'Todos los accesos', unique('access'));
  const reset = node('button', 'catalog-reset', 'Limpiar filtros');
  reset.type = 'button';
  filters.append(searchLabel, category.control, access.control, reset);

  let badgeFilter = '';
  const quickBadges = node('div', 'catalog-quick-badges');
  quickBadges.setAttribute('role', 'group');
  quickBadges.setAttribute('aria-label', 'Filtros rápidos éticos y open-source');
  const badgeButtons = [];
  for (const [val, label] of [
    ['', 'Todas (20)'],
    ['Fairly', 'Fairly Trained / Fair Trade'],
    ['Open-Source', 'Open-Source local (gratis)'],
  ]) {
    const b = node('button', 'catalog-pill', label);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(val === ''));
    b.addEventListener('click', () => {
      badgeFilter = val;
      badgeButtons.forEach(([v, elBtn]) => elBtn.setAttribute('aria-pressed', String(v === badgeFilter)));
      update();
    });
    badgeButtons.push([val, b]);
    quickBadges.append(b);
  }
  const status = node('p', 'catalog-status');
  status.setAttribute('role', 'status');
  const results = node('div', 'catalog-list');
  const indexed = catalog.map((item) => ({
    item,
    name: normalized(item.name),
    category: normalized(item.category),
    access: normalized(item.access),
    summary: normalized(item.summary),
    practice: normalized(item.practice),
    limit: normalized(item.limit),
  }));
  const fuse = new Fuse(indexed, {
    keys: [
      { name: 'name', weight: 0.45 },
      { name: 'category', weight: 0.25 },
      { name: 'summary', weight: 0.2 },
      { name: 'practice', weight: 0.1 },
    ],
    threshold: 0.28,
    ignoreLocation: true,
    minMatchCharLength: 3,
  });

  function update() {
    const raw = search.value.trim();
    const term = normalized(raw);
    const byDropdown = catalog.filter(item =>
      (!category.select.value || item.category === category.select.value)
      && (!access.select.value || item.access === access.select.value)
      && (!badgeFilter || (item.badge && item.badge.includes(badgeFilter)))
    );
    let matches = byDropdown;
    if (term) {
      const exact = byDropdown.filter((item) =>
        normalized([item.name, item.category, item.access, item.badge || '', item.summary, item.practice, item.limit].join(' ')).includes(term)
      );
      if (exact.length > 0) {
        matches = exact;
      } else {
        const allowed = new Set(byDropdown);
        matches = fuse.search(term).map((r) => r.item.item).filter((item) => allowed.has(item));
      }
    }
    status.textContent = matches.length + (matches.length === 1 ? ' herramienta' : ' herramientas') + (term && !catalog.some(i => normalized([i.name, i.category, i.summary, i.badge || ''].join(' ')).includes(term)) && matches.length ? ' (coincidencia aproximada)' : '');
    reset.disabled = !search.value && !category.select.value && !access.select.value && !badgeFilter;
    results.replaceChildren(...matches.map(toolDetails));
    if (!matches.length) results.append(node('p', 'catalog-empty', 'No encontramos una herramienta con esos filtros. Prueba con otra etapa o limpia la búsqueda.'));
  }
  reset.addEventListener('click', () => {
    search.value = category.select.value = access.select.value = '';
    badgeFilter = '';
    badgeButtons.forEach(([v, elBtn]) => elBtn.setAttribute('aria-pressed', String(v === '')));
    update();
    search.focus();
  });
  search.addEventListener('input', update);
  category.select.addEventListener('change', update);
  access.select.addEventListener('change', update);
  const source = node('p', 'catalog-source', 'Condiciones revisadas en diciembre de 2026 (incluye herramientas MIT/Apache locales y certificación Fairly Trained). Confirma siempre el plan y la licencia vigente en la fuente oficial antes de publicar.');
  page.append(header, filters, quickBadges, status, results, source);
  update();
  return page;
}
