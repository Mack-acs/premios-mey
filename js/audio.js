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
    palmada(f) { ruidoBanda(0, 0.05, f || 1800 + Math.random() * 1500, 1.4, 0.35); ruidoBanda(0.012, 0.07, 900 + Math.random() * 700, 0.9, 0.2); },
    // Aplauso de público: muchísimas palmadas cortas, con subida y bajada de intensidad.
    aplauso(seg = 2.6, fuerza = 1) {
      const n = Math.round(seg * 70);
      for (let i = 0; i < n; i++) {
        const u = Math.random(), t = u * seg, env = Math.sin(u * Math.PI) ** 0.5, c = 1100 + Math.random() * 3200;
        ruidoBanda(t, 0.03 + Math.random() * 0.035, c, 1.6, 0.14 * fuerza * (0.25 + env * Math.random()));
        if (Math.random() < 0.35) ruidoBanda(t + 0.01, 0.09, 600 + Math.random() * 600, 0.7, 0.05 * fuerza * env);
      }
    },
    redoble(seg = 1.6) { const n = Math.round(seg * 18); for (let i = 0; i < n; i++) ruidoBanda(i * (seg / n), 0.09, 190 + (i / n) * 90, 1.2, 0.09 + (i / n) * 0.14); ruidoBanda(seg, 0.5, 260, 0.6, 0.3); ruidoBanda(seg, 0.25, 2500, 1, 0.12); },
    fanfarria() { this.aplauso(1.6, 0.7); },
    abrir() { ruidoBanda(0, 0.08, 3000, 1.5, 0.12); },
    tap() { ruidoBanda(0, 0.04, 1600, 1.5, 0.1); },
    tic(p) { nota(500 + p * 700, 0, 0.1, "sine", 0.05); },
    pad() {}
  };
})();
