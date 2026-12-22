// Confeti y destellos sobre un lienzo que no estorba los toques.
const FX = (() => {
  const cv = document.getElementById("fx"), g = cv.getContext("2d"); let ps = [], on = false;
  const ajustar = () => { cv.width = innerWidth; cv.height = innerHeight; }; ajustar(); addEventListener("resize", ajustar);
  const COL = ["#ffd56b", "#ff8fb1", "#fff4d6", "#e94560", "#ffb347", "#c9a0ff"];
  function ciclo() {
    g.clearRect(0, 0, cv.width, cv.height);
    ps.forEach((p) => { p.vy += 0.12; p.x += p.vx; p.y += p.vy; p.vx *= 0.995; p.r += p.vr; p.t--; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.min(1, p.t / 30); g.fillStyle = p.c; if (p.s) { g.beginPath(); for (let i = 0; i < 5; i++) { g.lineTo(Math.cos(i * 1.2566 - 1.57) * p.w, Math.sin(i * 1.2566 - 1.57) * p.w); g.lineTo(Math.cos(i * 1.2566 - 1.57 + 0.628) * p.w * 0.4, Math.sin(i * 1.2566 - 1.57 + 0.628) * p.w * 0.4); } g.fill(); } else g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore(); });
    ps = ps.filter((p) => p.t > 0 && p.y < cv.height + 30); if (ps.length) requestAnimationFrame(ciclo); else on = false;
  }
  return {
    confeti(n = 120, x = cv.width / 2, y = cv.height * 0.35) {
      for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = 3 + Math.random() * 8; ps.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, w: 6 + Math.random() * 8, h: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: COL[Math.floor(Math.random() * COL.length)], s: Math.random() < 0.25, t: 120 + Math.random() * 80 }); }
      if (!on) { on = true; requestAnimationFrame(ciclo); }
    },
    lluvia(n = 80) { for (let i = 0; i < n; i++) setTimeout(() => this.confeti(4, Math.random() * cv.width, -10), i * 35); }
  };
})();
