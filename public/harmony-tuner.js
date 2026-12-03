// Estación 06: Explorador Armónico (tonaljs/tonal, MIT) + Afinador y Detector Vocal (ianprime0509/pitchy, MIT).
import * as Tonal from "./vendor/tonal.mjs";
import { PitchDetector } from "./vendor/pitchy.mjs";

const NOTE_ES = {
  C: "Do", "C#": "Do#", Db: "Reb", D: "Re", "D#": "Re#", Eb: "Mib",
  E: "Mi", F: "Fa", "F#": "Fa#", Gb: "Solb", G: "Sol", "G#": "Sol#",
  Ab: "Lab", A: "La", "A#": "La#", Bb: "Sib", B: "Si",
};

const KEYS = [
  { tonic: "A", mode: "minor", label: "La menor (Am)" },
  { tonic: "E", mode: "minor", label: "Mi menor (Em)" },
  { tonic: "D", mode: "minor", label: "Re menor (Dm)" },
  { tonic: "C", mode: "major", label: "Do mayor (C)" },
  { tonic: "G", mode: "major", label: "Sol mayor (G)" },
  { tonic: "F", mode: "major", label: "Fa mayor (F)" },
];

const PROGRESSIONS = [
  { id: "huayno", label: "Huayno andino", numerals: ["Im", "bVII", "bVI", "V"], hint: "Cadencia andina melancólica ideal para charango, quena o guitarra acústica." },
  { id: "cumbia", label: "Cumbia limeña", numerals: ["Im", "bVII", "IVm", "V"], hint: "Base bailable con tensión dominante al final del cuarto compás." },
  { id: "vals", label: "Vals criollo", numerals: ["Im", "IVm", "V7", "Im"], hint: "Giro clásico de guitarra criolla y cajón peruano en compás ternario." },
  { id: "indie", label: "Indie / Pop luminoso", numerals: ["I", "V", "VIm", "IV"], hint: "Progresión abierta usada en indie latino y pop contemporáneo." },
  { id: "balada", label: "Balada emotiva", numerals: ["VIm", "IV", "I", "V"], hint: "Arranque íntimo en relativo menor que levanta hacia el estribillo." },
  { id: "dorica", label: "Dórica urbana / Neo-soul", numerals: ["Im7", "IV7", "bVIImaj7", "Im7"], hint: "Color moderno y cálido con séptimas para voces suaves o rap melódico." },
];

function el(tag, css, text) {
  const node = document.createElement(tag);
  if (css) node.className = css;
  if (text !== undefined) node.textContent = text;
  return node;
}

function btn(label, onClick, css) {
  const b = el("button", css, label);
  b.type = "button";
  b.addEventListener("click", onClick);
  return b;
}

function toEsNote(name) {
  const m = String(name || "").match(/^([A-G][#b]?)(-?\d+)?$/);
  if (!m) return name;
  return (NOTE_ES[m[1]] || m[1]) + (m[2] || "");
}

function midiToFreq(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

function chordToMidis(symbol) {
  const info = Tonal.Chord.get(symbol);
  const notes = info.notes && info.notes.length ? info.notes : ["A", "C", "E"];
  const midis = [];
  let prev = 52;
  for (const n of notes.slice(0, 4)) {
    let m = Tonal.Note.midi(n + "3");
    if (m == null) continue;
    while (m <= prev) m += 12;
    midis.push(m);
    prev = m;
  }
  return midis.length ? midis : [57, 60, 64];
}

function exportChordProgressionMidi(chords, bpm, keyLabel, progLabel) {
  const ppq = 480;
  const barTicks = ppq * 4;
  const events = [];
  const mpqn = Math.round(60000000 / bpm);
  events.push({ tick: 0, order: 0, bytes: [0xff, 0x51, 0x03, (mpqn >> 16) & 255, (mpqn >> 8) & 255, mpqn & 255] });

  chords.forEach((symbol, idx) => {
    const start = idx * barTicks;
    const end = start + Math.floor(barTicks * 0.94);
    for (const m of chordToMidis(symbol)) {
      events.push({ tick: start, order: 2, bytes: [0x90, m, 86] });
      events.push({ tick: end, order: 1, bytes: [0x80, m, 0] });
    }
  });

  events.sort((a, b) => a.tick - b.tick || a.order - b.order);
  const vlq = (v) => {
    let n = Math.max(0, Math.floor(v));
    const out = [n & 0x7f];
    n >>= 7;
    while (n > 0) { out.unshift((n & 0x7f) | 0x80); n >>= 7; }
    return out;
  };
  const track = [];
  let prev = 0;
  for (const ev of events) {
    track.push(...vlq(ev.tick - prev), ...ev.bytes);
    prev = ev.tick;
  }
  track.push(0x00, 0xff, 0x2f, 0x00);
  const u32 = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
  const header = [
    0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6,
    0, 0, 0, 1, (ppq >> 8) & 255, ppq & 255,
    0x4d, 0x54, 0x72, 0x6b, ...u32(track.length),
  ];
  const blob = new Blob([new Uint8Array([...header, ...track])], { type: "audio/midi" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `pulso-acordes-${progLabel.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${bpm}bpm.mid`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function playWarmChord(engine, dest, midis, duration = 1.45) {
  const now = engine.currentTime + 0.01;
  const master = engine.createGain();
  master.gain.setValueAtTime(0.001, now);
  master.gain.linearRampToValueAtTime(0.24, now + 0.04);
  master.gain.exponentialRampToValueAtTime(0.001, now + duration);

  const filter = engine.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2400, now);

  filter.connect(master);
  master.connect(dest);

  midis.forEach((m, i) => {
    const osc = engine.createOscillator();
    osc.type = i === 0 ? "triangle" : "sine";
    osc.frequency.setValueAtTime(midiToFreq(m), now);
    const g = engine.createGain();
    g.gain.setValueAtTime(i === 0 ? 0.42 : 0.28, now);
    osc.connect(g);
    g.connect(filter);
    osc.start(now + i * 0.018);
    osc.stop(now + duration + 0.05);
  });
}

export function renderHarmonyAndTuner(ctx, shared) {
  const stack = el("div", "harmony-stack");

  // ==================== PANEL 1: EXPLORADOR ARMÓNICO (TONAL.JS) ====================
  const harmCard = el("section", "game-card harmony-card");
  harmCard.append(
    el("p", "eyebrow", "Teoría musical real · Tonal.js (MIT) · Web Audio"),
    el("h2", "", "Explorador armónico y progresiones"),
    el("p", "game-hint", "Elige una tonalidad y una cadencia (huayno, cumbia, vals criollo o indie). Escucha cada acorde en vivo, expórtalos como MIDI polifónico para tu DAW o pásalos a tu prompt ROCEF.")
  );

  let selectedKey = KEYS[0];
  let selectedProg = PROGRESSIONS[0];
  let bpm = 96;
  let loopTimer = 0;
  let playing = false;
  let activeChordIdx = -1;

  const controls = el("div", "harmony-controls");
  const keyWrap = el("label", "studio-field");
  const keySel = el("select");
  KEYS.forEach((k, i) => keySel.append(new Option(k.label, String(i))));
  keyWrap.append(el("span", "", "Tonalidad"), keySel);

  const progWrap = el("label", "studio-field");
  const progSel = el("select");
  PROGRESSIONS.forEach((p, i) => progSel.append(new Option(p.label, String(i))));
  progWrap.append(el("span", "", "Cadencia musical"), progSel);

  const bpmWrap = el("label", "studio-field");
  const bpmRow = el("span", "studio-row");
  const bpmOut = el("output", "", bpm + " BPM");
  bpmRow.append(el("span", "", "Tempo"), bpmOut);
  const bpmInput = el("input");
  bpmInput.type = "range";
  bpmInput.min = "70";
  bpmInput.max = "136";
  bpmInput.step = "2";
  bpmInput.value = String(bpm);
  bpmWrap.append(bpmRow, bpmInput);
  controls.append(keyWrap, progWrap, bpmWrap);

  const progHint = el("p", "game-hint", selectedProg.hint);
  const chordsGrid = el("div", "chord-pads");
  const scaleInfo = el("p", "harmony-scale-note", "");
  const statusEl = el("p", "game-hint", "Pulsa cualquier tarjeta de acorde o reproduce los 4 compases seguidos.");
  statusEl.setAttribute("role", "status");

  function currentChords() {
    const raw = Tonal.Progression.fromRomanNumerals(selectedKey.tonic, selectedProg.numerals);
    return raw.map((c) => (c && c.trim() ? c : selectedKey.tonic));
  }

  function renderChords() {
    const chords = currentChords();
    const scaleNotes = Tonal.Scale.get(`${selectedKey.tonic} ${selectedKey.mode}`).notes;
    scaleInfo.textContent = `Notas de la escala ${selectedKey.label}: ${scaleNotes.map(toEsNote).join(" · ")}`;
    progHint.textContent = selectedProg.hint;
    chordsGrid.replaceChildren();

    chords.forEach((symbol, idx) => {
      const info = Tonal.Chord.get(symbol);
      const midis = chordToMidis(symbol);
      const pad = btn("", async () => {
        try {
          const eng = await shared.ensureEngine();
          playWarmChord(eng, shared.analyser || eng.destination, midis, 1.35);
          statusEl.textContent = `Acorde ${symbol} (${info.notes.map(toEsNote).join(" – ")})`;
          ctx.completeMission?.("armonia", "Explorador armónico con Tonal.js");
        } catch {}
      }, "chord-pad" + (idx === activeChordIdx ? " is-now" : ""));
      pad.dataset.chordIdx = String(idx);
      pad.append(
        el("span", "chord-roman", selectedProg.numerals[idx]),
        el("strong", "chord-symbol", symbol),
        el("small", "chord-notes", (info.notes || []).map(toEsNote).join(" · "))
      );
      chordsGrid.append(pad);
    });
  }

  function stopLoop() {
    clearInterval(loopTimer);
    loopTimer = 0;
    playing = false;
    activeChordIdx = -1;
    playProgBtn.textContent = "▶ Escuchar progresión (4 compases)";
    chordsGrid.querySelectorAll(".chord-pad").forEach((n) => n.classList.remove("is-now"));
  }

  async function toggleProg() {
    if (playing) {
      stopLoop();
      return;
    }
    try {
      const eng = await shared.ensureEngine();
      const chords = currentChords();
      playing = true;
      playProgBtn.textContent = "■ Detener progresión";
      ctx.completeMission?.("armonia", "Explorador armónico con Tonal.js");
      let step = 0;
      const barMs = (60000 / bpm) * 2;
      const trigger = () => {
        if (!playing) return;
        const idx = step % chords.length;
        activeChordIdx = idx;
        chordsGrid.querySelectorAll(".chord-pad").forEach((n, i) => n.classList.toggle("is-now", i === idx));
        playWarmChord(eng, shared.analyser || eng.destination, chordToMidis(chords[idx]), barMs / 1000 * 0.95);
        statusEl.textContent = `Sonando compás ${idx + 1}/4: ${chords[idx]} (${selectedProg.numerals[idx]})`;
        step++;
      };
      trigger();
      loopTimer = setInterval(trigger, barMs);
    } catch {
      statusEl.textContent = "Activa el audio del navegador para escuchar los acordes.";
    }
  }

  const playProgBtn = btn("▶ Escuchar progresión (4 compases)", toggleProg, "button");
  const midiBtn = btn("⬇ Exportar acordes .MIDI", () => {
    const chords = currentChords();
    exportChordProgressionMidi(chords, bpm, selectedKey.label, selectedProg.label);
    statusEl.textContent = `Progresión ${chords.join(" – ")} exportada en .MIDI (${bpm} BPM).`;
    ctx.completeMission?.("armonia", "Progresión armónica exportada en MIDI");
  }, "button secondary");
  const sendLyricsBtn = btn("Llevar acordes al Taller de Letras →", () => {
    const chords = currentChords();
    try {
      sessionStorage.setItem("pulso-propio:harmony-brief", JSON.stringify({
        key: selectedKey.label,
        progression: chords.join(" – "),
        style: selectedProg.label,
        bpm,
      }));
    } catch {}
    ctx.notify?.(`Progresión ${chords.join(" – ")} enviada al Taller de Letras.`);
    location.hash = "#/laboratorio/letras";
  }, "button secondary");

  const harmActions = el("div", "game-actions");
  harmActions.append(playProgBtn, midiBtn, sendLyricsBtn);

  keySel.addEventListener("change", () => { selectedKey = KEYS[Number(keySel.value)] || KEYS[0]; renderChords(); });
  progSel.addEventListener("change", () => { selectedProg = PROGRESSIONS[Number(progSel.value)] || PROGRESSIONS[0]; renderChords(); });
  bpmInput.addEventListener("input", () => {
    bpm = Number(bpmInput.value);
    bpmOut.textContent = bpm + " BPM";
    if (playing) { stopLoop(); toggleProg(); }
  });

  harmCard.append(controls, progHint, chordsGrid, scaleInfo, harmActions, statusEl);
  renderChords();

  // ==================== PANEL 2: AFINADOR Y DETECTOR VOCAL (PITCHY) ====================
  const tunerCard = el("section", "game-card tuner-card");
  tunerCard.append(
    el("p", "eyebrow", "Afinador y detector de melodía · Pitchy (MIT) · 100 % en tu navegador"),
    el("h2", "", "Afinador vocal e instrumental en tiempo real"),
    el("p", "game-hint", "Canta una frase o toca tu guitarra frente al micrófono para ver la nota exacta, su afinación en cents y qué escala encaja con tu voz. El audio nunca sale de tu dispositivo.")
  );

  const tunerDisplay = el("div", "tuner-display");
  const noteBig = el("div", "tuner-note", "—");
  const freqLine = el("div", "tuner-meta", "0.0 Hz · Esperando señal");
  const meterTrack = el("div", "tuner-meter");
  meterTrack.setAttribute("aria-hidden", "true");
  const meterCenter = el("span", "tuner-center");
  const meterNeedle = el("span", "tuner-needle");
  meterTrack.append(meterCenter, meterNeedle);
  const meterLabels = el("div", "tuner-scale-labels");
  meterLabels.append(el("span", "", "−50 cents (bajo)"), el("span", "", "Afinado"), el("span", "", "+50 cents (alto)"));
  tunerDisplay.append(noteBig, freqLine, meterTrack, meterLabels);

  const detectedWrap = el("div", "tuner-history");
  const detectedLabel = el("span", "eyebrow", "Notas detectadas en tu sesión");
  const detectedPills = el("div", "tuner-pills");
  detectedPills.append(el("span", "game-hint", "Activa el micrófono o prueba el tono de referencia La 440 Hz."));
  detectedWrap.append(detectedLabel, detectedPills);

  const tunerStatus = el("p", "game-hint", "Privacidad garantizada: el análisis de Pitchy ocurre localmente en memoria.");
  tunerStatus.setAttribute("role", "status");

  let micStream = null;
  let micCtx = null;
  let micRaf = 0;
  let recentNotes = [];

  function stopMic() {
    cancelAnimationFrame(micRaf);
    micRaf = 0;
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (micCtx && micCtx.state !== "closed") {
      micCtx.close().catch(() => {});
      micCtx = null;
    }
    micBtn.textContent = "🎙 Activar micrófono";
    micBtn.setAttribute("aria-pressed", "false");
  }

  function updateTunerReadout(pitch, clarity) {
    const midiFloat = 69 + 12 * Math.log2(pitch / 440);
    const nearest = Math.round(midiFloat);
    const cents = Math.round((midiFloat - nearest) * 100);
    const noteName = Tonal.Note.fromMidi(nearest) || "A4";
    const esName = toEsNote(noteName);
    noteBig.textContent = `${esName} (${noteName})`;
    freqLine.textContent = `${pitch.toFixed(1)} Hz · ${cents >= 0 ? "+" : ""}${cents} cents · Claridad ${Math.round(clarity * 100)} %`;
    const pct = Math.max(4, Math.min(96, 50 + cents));
    meterNeedle.style.left = pct + "%";
    meterNeedle.classList.toggle("is-tuned", Math.abs(cents) <= 10);

    const pc = noteName.replace(/-?\d+$/, "");
    if (!recentNotes.includes(pc)) {
      recentNotes = [...recentNotes.slice(-7), pc];
      detectedPills.replaceChildren(
        ...recentNotes.map((n) => el("span", "tuner-pill", `${toEsNote(n)} (${n})`))
      );
    }
  }

  async function toggleMic() {
    if (micStream) {
      stopMic();
      tunerStatus.textContent = "Micrófono detenido.";
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      tunerStatus.textContent = "Tu navegador no habilita acceso al micrófono en este contexto. Usa el botón de prueba 440 Hz.";
      return;
    }
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      const AC = window.AudioContext || window.webkitAudioContext;
      micCtx = new AC();
      const src = micCtx.createMediaStreamSource(micStream);
      const analyser = micCtx.createAnalyser();
      analyser.fftSize = 2048;
      src.connect(analyser);

      const detector = PitchDetector.forFloat32Array(analyser.fftSize);
      const buf = new Float32Array(detector.inputLength);
      micBtn.textContent = "■ Detener micrófono";
      micBtn.setAttribute("aria-pressed", "true");
      tunerStatus.textContent = "Escuchando en vivo… canta o toca una nota sostenida.";
      ctx.completeMission?.("armonia", "Detector de afinación Pitchy activado");

      const tick = () => {
        if (!micStream) return;
        analyser.getFloatTimeDomainData(buf);
        let rms = 0;
        for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
        rms = Math.sqrt(rms / buf.length);
        if (rms > 0.012) {
          const [pitch, clarity] = detector.findPitch(buf, micCtx.sampleRate);
          if (clarity > 0.85 && pitch >= 70 && pitch <= 1200) {
            updateTunerReadout(pitch, clarity);
          }
        }
        micRaf = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      stopMic();
      tunerStatus.textContent = "No se concedió permiso al micrófono. Puedes probar el detector con el tono de referencia La 440 Hz.";
    }
  }

  function testPitchyReference() {
    const sr = 44100;
    const len = 2048;
    const detector = PitchDetector.forFloat32Array(len);
    const buf = new Float32Array(len);
    const freq = 440;
    for (let i = 0; i < len; i++) buf[i] = Math.sin((2 * Math.PI * freq * i) / sr) * 0.65;
    const [pitch, clarity] = detector.findPitch(buf, sr);
    updateTunerReadout(pitch, clarity);
    tunerStatus.textContent = `Prueba verificada con Pitchy: señal sintética de 440 Hz detectada como ${pitch.toFixed(1)} Hz (${Math.round(clarity * 100)} % claridad).`;
    ctx.completeMission?.("armonia", "Afinador Pitchy verificado");
    shared.ensureEngine().then((eng) => {
      playWarmChord(eng, shared.analyser || eng.destination, [69], 0.75);
    }).catch(() => {});
  }

  const micBtn = btn("🎙 Activar micrófono", toggleMic, "button");
  micBtn.setAttribute("aria-pressed", "false");
  const refBtn = btn("Probar con tono La 440 Hz", testPitchyReference, "button secondary");
  const clearHistBtn = btn("Limpiar historial", () => {
    recentNotes = [];
    noteBig.textContent = "—";
    freqLine.textContent = "0.0 Hz · Esperando señal";
    meterNeedle.style.left = "50%";
    meterNeedle.classList.remove("is-tuned");
    detectedPills.replaceChildren(el("span", "game-hint", "Historial limpio."));
  }, "button secondary");

  const tunerActions = el("div", "game-actions");
  tunerActions.append(micBtn, refBtn, clearHistBtn);

  tunerCard.append(tunerDisplay, tunerActions, detectedWrap, tunerStatus);
  stack.append(harmCard, tunerCard);

  shared.onCleanup(() => {
    stopLoop();
    stopMic();
  });

  return stack;
}
