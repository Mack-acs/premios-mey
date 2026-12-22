// Sonidos sintetizados: aplausos, redoble, fanfarria y un pad suave. Todo con WebAudio.
const SND = (() => {
  let ac = null, mudo = false, ruido = null;
  const ctx = () => { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (ac.state === "suspended") ac.resume(); return ac; };
  const buf = () => { const a = ctx(); if (!a) return null; if (!ruido) { ruido = a.createBuffer(1, a.sampleRate * 2, a.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return ruido; };
  const puede = () => !mudo && ctx();
  function nota(f, t0, dur, tipo, vol) { const a = puede(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = tipo || "triangle"; o.frequency.value = f; const t = a.currentTime + t0; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.05); }
  function ruidoBanda(t0, dur, f, q, vol) { const a = puede(), b = buf(); if (!a || !b) return; const s = a.createBufferSource(); s.buffer = b; s.playbackRate.value = 0.8 + Math.random() * 0.5; const fl = a.createBiquadFilter(); fl.type = "bandpass"; fl.frequency.value = f; fl.Q.value = q; const g = a.createGain(); const t = a.currentTime + t0; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(fl); fl.connect(g); g.connect(a.destination); s.start(t, Math.random()); s.stop(t + dur + 0.05); }
  return {
    activar: () => ctx(),
    mudo: (m) => { mudo = m; },
    aplauso(seg = 2.6, fuerza = 1) { for (let i = 0; i < seg * 38; i++) { const t = Math.random() * seg, env = Math.sin(Math.min(1, t / seg) * Math.PI) ** 0.6; ruidoBanda(t, 0.05 + Math.random() * 0.06, 1200 + Math.random() * 2600, 0.8, 0.05 * fuerza * (0.4 + env)); } },
    redoble(seg = 1.6) { const n = Math.round(seg * 16); for (let i = 0; i < n; i++) ruidoBanda(i * (seg / n), 0.1, 180 + (i / n) * 120, 1.2, 0.08 + (i / n) * 0.12); ruidoBanda(seg, 0.4, 300, 0.7, 0.25); },
    fanfarria() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => nota(f, i * 0.14, 0.45, "triangle", 0.06)); },
    abrir() { [392, 523, 659].forEach((f, i) => nota(f, i * 0.09, 0.5, "sine", 0.06)); },
    tap() { nota(660, 0, 0.12, "sine", 0.05); },
    pad() { [262, 330, 392, 523].forEach((f) => nota(f, 0, 5, "sine", 0.03)); [294, 370, 440, 587].forEach((f) => nota(f, 4.5, 5, "sine", 0.03)); }
  };
})();
