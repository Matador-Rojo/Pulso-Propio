"""Genera 2 pares de audio WAV demostrativos para el Comparador A/B con WaveSurfer.js.
Par 1: Mezcla cruda vs. Máster equilibrado (para demostrar sonoridad LUFS vs. dinámica).
Par 2: Toma casera con ruido de sala (60 Hz + aire) vs. Limpieza vocal IA.
"""
import math
import random
import struct
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "public" / "assets"
SR = 22050
DUR = 8.0
N = int(SR * DUR)


def write_wav(path: Path, samples: list[float]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        frames = bytearray()
        for s in samples:
            clamped = max(-0.99, min(0.99, s))
            frames.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(bytes(frames))


def soft_clip(x: float, drive: float = 1.0) -> float:
    return math.tanh(x * drive) / math.tanh(drive) if drive > 0 else x


def render_mix_pair() -> None:
    # 108 BPM -> 8 seconds = 14.4 beats (~3.5 bars) in A minor pentatonic / Andean-indie vibe
    bpm = 108.0
    beat = 60.0 / bpm
    chords = [
        (220.0, 261.63, 329.63),   # Am
        (196.0, 246.94, 293.66),   # G
        (174.61, 220.0, 261.63),   # F
        (164.81, 207.65, 246.94),  # E
    ]
    melody = [440.0, 523.25, 587.33, 523.25, 440.0, 392.0, 329.63, 392.0]

    raw = [0.0] * N
    master = [0.0] * N
    rng = random.Random(42)

    # Pre-generate short noise burst for cajon slap
    slap_noise = [rng.uniform(-1.0, 1.0) for _ in range(int(SR * 0.09))]

    for i in range(N):
        t = i / SR
        bar_idx = int((t / (beat * 4)) % len(chords))
        chord = chords[bar_idx]
        step_t = t % (beat * 0.5)
        step_idx = int(t / (beat * 0.5))

        # Plucked acoustic guitar / charango arpeggio
        arp_freq = chord[step_idx % 3] * (2.0 if step_idx % 4 == 3 else 1.0)
        arp_env = math.exp(-step_t * 9.5) * (1.0 - math.exp(-step_t * 140.0))
        arp = (
            0.55 * math.sin(2 * math.pi * arp_freq * t)
            + 0.28 * math.sin(4 * math.pi * arp_freq * t)
            + 0.14 * math.sin(6 * math.pi * arp_freq * t)
        ) * arp_env

        # Warm bass on beat 1 & 3
        bass_t = t % (beat * 2)
        bass_freq = chord[0] * 0.5
        bass_env = math.exp(-bass_t * 3.8)
        bass = (
            0.75 * math.sin(2 * math.pi * bass_freq * t)
            + 0.25 * math.sin(4 * math.pi * bass_freq * t)
        ) * bass_env

        # Cajon grave (beat 1 & 3) and agudo slap (beat 2 & 4)
        beat_pos = t % (beat * 4)
        kick = 0.0
        for b_off in (0.0, beat * 2.0, beat * 2.5):
            dt = beat_pos - b_off
            if 0.0 <= dt < 0.14:
                f_k = 108.0 * math.exp(-dt * 22.0) + 46.0
                kick += math.sin(2 * math.pi * f_k * dt) * math.exp(-dt * 26.0) * 0.65

        slap = 0.0
        for s_off in (beat, beat * 3.0):
            dt = beat_pos - s_off
            if 0.0 <= dt < 0.085:
                idx = min(len(slap_noise) - 1, int(dt * SR))
                slap += slap_noise[idx] * math.exp(-dt * 42.0) * 0.32

        # Soft melodic motif
        mel_t = t % beat
        mel_idx = int(t / beat) % len(melody)
        mel_freq = melody[mel_idx]
        mel_env = math.exp(-mel_t * 5.0) * (1.0 - math.exp(-mel_t * 60.0))
        mel = (
            0.65 * math.sin(2 * math.pi * mel_freq * t)
            + 0.20 * math.sin(6 * math.pi * mel_freq * t)
        ) * mel_env * 0.42

        # Muddy low-mid bump in raw mix
        mud = 0.11 * math.sin(2 * math.pi * 240.0 * t) * bass_env

        # Fade in/out
        fade = min(1.0, t / 0.15, (DUR - t) / 0.25)

        s_raw = (0.34 * arp + 0.30 * bass + 0.24 * kick + 0.16 * slap + 0.24 * mel + mud) * 0.52 * fade
        # Balanced master: cleaner low-mids (no mud), slightly brighter presence, controlled glue compression
        presence = 0.08 * math.sin(6 * math.pi * mel_freq * t) * mel_env
        s_clean = (0.38 * arp + 0.31 * bass + 0.28 * kick + 0.20 * slap + 0.28 * mel + presence) * fade
        s_master = soft_clip(s_clean * 1.48, drive=1.85) * 0.86

        raw[i] = s_raw
        master[i] = s_master

    write_wav(ASSETS / "demo-mezcla-cruda.wav", raw)
    write_wav(ASSETS / "demo-master-equilibrado.wav", master)


def render_vocal_pair() -> None:
    # Warm vocal-like phrase (formant synthesis) + realistic room hum (60 Hz) & fan hiss vs cleaned take
    phrases = [
        (0.3, 1.8, 293.66),  # D4
        (1.9, 3.2, 329.63),  # E4
        (3.3, 4.6, 392.00),  # G4
        (4.9, 6.2, 349.23),  # F4
        (6.3, 7.6, 293.66),  # D4
    ]
    noisy = [0.0] * N
    clean = [0.0] * N
    rng = random.Random(108)
    pink = 0.0

    for i in range(N):
        t = i / SR
        vox = 0.0
        for t0, t1, f0 in phrases:
            if t0 <= t <= t1:
                lt = t - t0
                dur = t1 - t0
                env = min(1.0, lt / 0.14) * min(1.0, (dur - lt) / 0.22)
                vib = 1.0 + 0.008 * math.sin(2 * math.pi * 5.2 * t)
                f = f0 * vib
                # Formant-weighted harmonics for natural sung vowel ("ah/oh")
                h1 = 0.62 * math.sin(2 * math.pi * f * t)
                h2 = 0.44 * math.sin(2 * math.pi * (f * 2.0) * t)
                h3 = 0.26 * math.sin(2 * math.pi * (f * 3.0) * t)
                h4 = 0.12 * math.sin(2 * math.pi * (f * 4.0) * t)
                h5 = 0.06 * math.sin(2 * math.pi * (f * 5.0) * t)
                vox += (h1 + h2 + h3 + h4 + h5) * env * 0.48

        # Realistic home-room noise: 60 Hz Peru electrical hum + 120/180 Hz + soft air fan noise
        white = rng.uniform(-1.0, 1.0)
        pink = 0.92 * pink + 0.08 * white
        hum = (
            0.055 * math.sin(2 * math.pi * 60.0 * t)
            + 0.032 * math.sin(2 * math.pi * 120.0 * t)
            + 0.018 * math.sin(2 * math.pi * 180.0 * t)
        )
        fan = pink * 0.14 + white * 0.018

        fade = min(1.0, t / 0.12, (DUR - t) / 0.20)
        noisy[i] = (vox + hum + fan) * fade
        # Cleaned take: hum & fan removed, subtle gentle warmth preserved
        clean[i] = soft_clip((vox + pink * 0.004) * 1.15, drive=1.15) * fade

    write_wav(ASSETS / "demo-voz-ruido.wav", noisy)
    write_wav(ASSETS / "demo-voz-limpia.wav", clean)


if __name__ == "__main__":
    render_mix_pair()
    render_vocal_pair()
    for name in (
        "demo-mezcla-cruda.wav",
        "demo-master-equilibrado.wav",
        "demo-voz-ruido.wav",
        "demo-voz-limpia.wav",
    ):
        p = ASSETS / name
        print(f"OK {name} ({p.stat().st_size} bytes)")
