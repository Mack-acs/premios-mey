// Flujo de la ceremonia: telón, presentación, nueve premios, premio de honor, discurso y cierre.
const $ = (s, r = document) => r.querySelector(s);
const ICO = {
  trofeo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H4v2a3 3 0 0 0 4 3M16 5h4v2a3 3 0 0 1-4 3M12 13v4M8 20h8M9.5 17h5"/></svg>',
  estrella: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  sonido: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  mudo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="m17 9 4 6M21 9l-4 6"/></svg>',
  bajar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>',
  micro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"/></svg>'
};
const esc = $("#escena"), rep = $("#repisa"), cort = $("#cortinas"), mu = $("#mute");
let mudo = false, ganados = 0, discurso = "";
mu.innerHTML = ICO.sonido;
mu.addEventListener("click", () => { mudo = !mudo; SND.mudo(mudo); mu.innerHTML = mudo ? ICO.mudo : ICO.sonido; });
const esp = (ms) => new Promise((r) => setTimeout(r, ms));
const btn = (txt, ic, cls) => '<button class="btn ' + (cls || "") + '">' + (ic ? ICO[ic] : "") + txt + "</button>";
function pantalla(html, cls) { esc.className = cls || ""; esc.innerHTML = '<section class="pant">' + html + "</section>"; esc.scrollTop = 0; return esc.firstChild; }
function esperarBtn(sel) { return new Promise((r) => { const b = $(sel || ".btn", esc); b.addEventListener("click", () => { SND.tap(); r(); }, { once: true }); }); }
async function escribir(el, txt, vel = 22) { el.textContent = ""; for (const ch of txt) { el.textContent += ch; await esp(vel); } }

async function inicio() {
  SND.musica(null);
  cort.classList.remove("abierta"); document.body.classList.remove("show", "tenue"); rep.innerHTML = ""; ganados = 0;
  pantalla('<p class="kick">Una ceremonia única</p><h1>Los Premios <span>Mey</span></h1><p class="sub">Edición de Navidad</p><div class="estrellas-t"><i></i><i></i><i></i></div>' + btn("Abrir el telón", "estrella"));
  await esperarBtn(); SND.activar(); SND.abrir(); SND.musica("gala"); cort.classList.add("abierta"); document.body.classList.add("show"); esc.innerHTML = ""; await esp(1800); SND.aplauso(2.4, 0.8); FX.confeti(60); await esp(1200); await presentacion();
}
async function presentacion() {
  const p = pantalla('<div class="presentador"><div class="mic">' + ICO.micro + '</div><span>El presentador</span></div><p class="habla" id="hb"></p><div class="pie">' + btn("Continuar") + "</div>");
  for (let i = 0; i < INTRO.length; i++) {
    await escribir($("#hb"), INTRO[i], 18); const b = $(".btn", p); b.textContent = i === INTRO.length - 1 ? "Comenzar la ceremonia" : "Continuar"; b.classList.add("on"); await esperarBtn(); b.classList.remove("on");
  }
  await premio(0);
}
const MODOS = ["opciones", "aplaudir", "mantener", "raspar", "deslizar", "aplaudir", "raspar", "mantener", "deslizar"];
// Cada premio se desbloquea con una interacción distinta de ella.
function interaccion(p, modo, P) {
  return new Promise((ok) => {
    const cont = $(".inter", p);
    if (modo === "opciones") {
      cont.innerHTML = '<p class="sub">¿Por qué crees que va a ganar?</p><div class="ops">' + P.ops.map((o, k) => '<button class="op" data-k="' + k + '">' + o + "</button>").join("") + "</div>";
      cont.querySelectorAll(".op").forEach((b, n) => b.addEventListener("click", () => { SND.tap(); cont.querySelectorAll(".op").forEach((x, j) => { x.disabled = true; x.classList.toggle("elegida", j === n); }); setTimeout(() => ok({}), 600); }));
    } else if (modo === "aplaudir") {
      cont.innerHTML = '<p class="sub">El público no se anima solo. Ayúdalo: toca el botón lo más rápido que puedas.</p><div class="medidor"><i id="med"></i></div><button class="grande" id="gr">' + ICO.estrella + '</button><p class="peque" id="ms">Silencio incómodo...</p>';
      let n = 0; const META = 16, frases = ["Silencio incómodo...", "Alguien aplaude, tímido.", "Ya se están animando.", "¡Esto empieza a prender!", "¡Todos de pie!"];
      $("#gr").addEventListener("pointerdown", (e) => { n++; SND.palmada(); SND.palmada(); const r = e.target.getBoundingClientRect(); FX.confeti(4, r.left + r.width / 2, r.top); $("#med").style.width = Math.min(100, n / META * 100) + "%"; $("#ms").textContent = frases[Math.min(4, Math.floor(n / META * 5))]; if (n >= META) { $("#gr").disabled = true; SND.aplauso(2, 1.1); setTimeout(() => ok({}), 1400); } });
    } else if (modo === "mantener") {
      cont.innerHTML = '<p class="sub">Mantén presionado el sello dorado hasta que se rompa.</p><div class="sello-w"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="none" stroke="#ffffff22" stroke-width="8"/><circle id="ar" cx="60" cy="60" r="54" fill="none" stroke="#ffd56b" stroke-width="8" stroke-linecap="round" stroke-dasharray="339.3" stroke-dashoffset="339.3" transform="rotate(-90 60 60)"/></svg><button class="sello-b" id="sl">' + ICO.estrella + "</button></div>";
      let prog = 0, tim = null, hecho = false; const ar = $("#ar"), sl = $("#sl");
      const paso = () => { prog += 0.02; ar.style.strokeDashoffset = 339.3 * (1 - Math.min(1, prog)); sl.style.transform = "scale(" + (1 + prog * 0.15) + ") rotate(" + (Math.random() - 0.5) * prog * 10 + "deg)"; SND.tic(prog); if (prog >= 1 && !hecho) { hecho = true; clearInterval(tim); SND.abrir(); FX.confeti(40, innerWidth / 2, innerHeight * 0.4); setTimeout(() => ok({}), 600); } };
      const ini = () => { if (!hecho) { clearInterval(tim); tim = setInterval(paso, 40); } }, fin = () => { if (!hecho) { clearInterval(tim); prog = 0; ar.style.strokeDashoffset = 339.3; sl.style.transform = ""; } };
      sl.addEventListener("pointerdown", ini); ["pointerup", "pointerleave", "pointercancel"].forEach((e) => sl.addEventListener(e, fin));
    } else if (modo === "raspar") {
      cont.innerHTML = '<p class="sub">Raspa la tarjeta dorada con el dedo para descubrir quién gana.</p><div class="rasp"><div class="bajo"><span>' + NOMBRE + '</span></div><canvas id="rc" width="300" height="130"></canvas></div>';
      const cv = $("#rc"), x = cv.getContext("2d"); const g = x.createLinearGradient(0, 0, 300, 130); g.addColorStop(0, "#ffe9a3"); g.addColorStop(0.5, "#d9a53a"); g.addColorStop(1, "#ffe9a3"); x.fillStyle = g; x.fillRect(0, 0, 300, 130);
      x.fillStyle = "#8a5a10"; x.font = "800 22px Nunito, sans-serif"; x.textAlign = "center"; x.fillText("RASPA AQUÍ", 150, 72); x.globalCompositeOperation = "destination-out";
      let abajo = false, hecho = false, ult = 0;
      const raspa = (e) => { if (!abajo || hecho) return; const r = cv.getBoundingClientRect(), px = (e.clientX - r.left) * 300 / r.width, py = (e.clientY - r.top) * 130 / r.height; x.beginPath(); x.arc(px, py, 20, 0, 7); x.fill(); if (Date.now() - ult > 90) { SND.tap(); ult = Date.now(); }
        if (Date.now() % 4 === 0) { const d = x.getImageData(0, 0, 300, 130).data; let c = 0; for (let k = 3; k < d.length; k += 160) if (d[k] < 40) c++; if (c / (d.length / 160) > 0.5) { hecho = true; cv.style.opacity = 0; SND.aplauso(2.4, 1.2); FX.confeti(120); setTimeout(() => ok({ saltar: true }), 1300); } } };
      cv.addEventListener("pointerdown", (e) => { abajo = true; cv.setPointerCapture(e.pointerId); raspa(e); }); cv.addEventListener("pointermove", raspa); cv.addEventListener("pointerup", () => (abajo = false));
    } else {
      cont.innerHTML = '<p class="sub">Desliza hasta el final para abrir el sobre.</p><input type="range" class="desliza" id="ds" min="0" max="100" value="0"><p class="peque">Despacito, que se está poniendo bueno.</p>';
      const ds = $("#ds"); let hecho = false, ult = 0;
      ds.addEventListener("input", () => { const v = +ds.value; if (v - ult > 8) { SND.tic(v / 100); ult = v; } if (v >= 99 && !hecho) { hecho = true; ds.disabled = true; SND.abrir(); setTimeout(() => ok({}), 500); } });
      ds.addEventListener("change", () => { if (!hecho) { ds.value = 0; ult = 0; } });
    }
  });
}
async function premio(i) {
  const P = PREMIOS[i], modo = MODOS[i];
  const p = pantalla('<p class="kick">Premio ' + (i + 1) + " de " + (PREMIOS.length + 1) + " · " + P.cat + '</p><h2>' + P.titulo + '</h2><p class="nom">Nominada: <b>' + NOMBRE + '</b>. Nominada también: <b>' + NOMBRE + '</b>. Y, sorpresa, <b>' + NOMBRE + '</b>.</p><div class="inter"></div>');
  const res = await interaccion(p, modo, P);
  if (!res.saltar) {
    p.innerHTML = '<p class="kick">' + P.cat + '</p><div class="sobre"><div class="solapa"></div><div class="carta">' + ICO.estrella + '</div></div><p class="sub" id="sus">El sobre, por favor...</p>';
    SND.redoble(2); await esp(2300); $(".sobre", p).classList.add("abierto"); SND.abrir(); await esp(900);
    $("#sus", p).textContent = "Y el premio es para..."; await esp(1100);
  }
  p.innerHTML = '<p class="kick">' + P.cat + '</p><h2 class="gana">' + NOMBRE + '</h2><div class="trofeo-g">' + ICO.trofeo + '</div><p class="broma">' + P.broma + '</p><p class="texto">' + P.texto + '</p><div class="pie">' + btn(i < PREMIOS.length - 1 ? "Siguiente premio" : "El último premio") + "</div>";
  SND.aplauso(3, 1.2); FX.confeti(160); setTimeout(() => FX.confeti(80), 700); ganar(P.cat);
  await esperarBtn(); i < PREMIOS.length - 1 ? await premio(i + 1) : await final();
}
function ganar(cat) { ganados++; const t = document.createElement("span"); t.className = "mini"; t.title = cat; t.innerHTML = ICO.trofeo; rep.appendChild(t); }
async function final() {
  document.body.classList.add("tenue"); SND.musica("suave");
  const p = pantalla('<p class="kick">Premio de Honor</p><h2 class="honor">' + FINAL.titulo + '</h2><p class="sub" id="sus">Las luces bajan. El público guarda silencio.</p>', "honor-e");
  await esp(2600); $("#sus", p).textContent = "El sobre, por favor..."; SND.redoble(5); await esp(2800); $("#sus", p).textContent = "Y el Premio de Honor es para..."; await esp(2600);
  SND.aplauso(2.5, 1); FX.confeti(80); p.innerHTML = '<p class="kick">Premio de Honor</p><h2 class="gana">' + NOMBRE + '</h2><h2 class="honor">' + FINAL.titulo + '</h2><div class="parr" id="pr"></div><div class="pie" id="pie"></div>';
  await esp(2200);
  for (let i = 0; i < FINAL.texto.length; i++) { const q = document.createElement("p"); q.className = "rev" + (i === FINAL.texto.length - 1 ? " ultimo" : ""); q.textContent = FINAL.texto[i]; $("#pr").appendChild(q); q.scrollIntoView({ behavior: "smooth", block: "center" }); await esp(2200 + FINAL.texto[i].length * 42); }
  $("#pie").innerHTML = btn("Subir al podio", "micro"); await esperarBtn("#pie .btn"); await podio();
}
async function podio() {
  const p = pantalla('<p class="kick">Tu discurso</p><h2>Sube al podio</h2><p class="sub">' + FINAL.discurso + '</p><textarea id="dis" rows="5" maxlength="400" placeholder="Gracias a mi mamá, a mis amigas, a mis gatos..."></textarea><div class="pie">' + btn("Dar mi discurso", "micro") + "</div>");
  await esperarBtn(); discurso = $("#dis", p).value.trim(); document.body.classList.remove("tenue"); document.body.classList.add("show"); SND.musica("gala");
  SND.fanfarria(); SND.aplauso(6, 1.4); FX.confeti(220); FX.lluvia(110); setTimeout(() => FX.confeti(160), 1500);
  pantalla('<p class="kick">Ovación</p><h2 class="gana">¡' + NOMBRE + '!</h2><div class="trofeo-g grande">' + ICO.trofeo + '</div><p class="broma">' + FINAL.ovacion + "</p>");
  await esp(4200); await cierre();
}
async function cierre() {
  const p = pantalla('<p class="kick">Tu trofeo</p><h2>Premio de Honor</h2><p class="texto">' + FINAL.cierre + '</p><div class="pie">' + btn("Guardar mi trofeo", "bajar") + btn("Cerrar el telón", "estrella", "sec") + btn("Ver la ceremonia otra vez", "", "sec") + "</div>");
  const [a, b, c] = p.querySelectorAll(".btn");
  a.addEventListener("click", () => trofeoImg()); c.addEventListener("click", () => inicio());
  b.addEventListener("click", async () => { cort.classList.remove("abierta"); SND.musica(null); SND.aplauso(2, 0.7); await esp(2200); pantalla('<h1 class="fin">Feliz Navidad,<br><span>' + NOMBRE + "</span></h1>"); FX.lluvia(60); });
}
function trofeoImg() {
  const W = 900, H = 1200, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2a0a14"); g.addColorStop(1, "#5a1626"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = "#ffd56b"; x.lineWidth = 6; x.strokeRect(40, 40, W - 80, H - 80); x.lineWidth = 2; x.strokeRect(60, 60, W - 120, H - 120);
  x.textAlign = "center"; x.fillStyle = "#ffd56b"; x.font = "700 34px Nunito, sans-serif"; x.fillText("LOS PREMIOS MEY · 2026", W / 2, 150);
  // Trofeo dorado
  const o = x.createLinearGradient(300, 0, 600, 0); o.addColorStop(0, "#b8892a"); o.addColorStop(0.5, "#ffe9a3"); o.addColorStop(1, "#b8892a"); x.fillStyle = o;
  x.beginPath(); x.moveTo(310, 260); x.lineTo(590, 260); x.quadraticCurveTo(590, 520, 450, 560); x.quadraticCurveTo(310, 520, 310, 260); x.fill();
  x.lineWidth = 22; x.strokeStyle = "#e0b04a"; x.beginPath(); x.arc(300, 330, 60, 1.5, 4.7); x.stroke(); x.beginPath(); x.arc(600, 330, 60, 4.7, 7.8); x.stroke();
  x.fillRect(430, 560, 40, 100); x.beginPath(); x.moveTo(340, 740); x.lineTo(560, 740); x.lineTo(540, 670); x.lineTo(360, 670); x.fill(); x.fillRect(320, 740, 260, 40);
  x.fillStyle = "#fff6d6"; x.font = "600 70px Playfair Display, Georgia, serif"; x.fillText(NOMBRE, W / 2, 440);
  x.fillStyle = "#fff"; x.font = "800 80px Playfair Display, Georgia, serif"; x.fillText("Premio de Honor", W / 2, 900);
  x.fillStyle = "#ffd5e0"; x.font = "700 40px Nunito, sans-serif"; x.fillText("La persona más importante de mi año", W / 2, 970);
  if (discurso) { x.fillStyle = "#fff6d6"; x.font = "italic 600 34px Nunito, sans-serif"; const ws = discurso.split(" "); let l = "", y = 1040, n = 0; for (const w of ws) { if (x.measureText(l + w).width > 640) { x.fillText(l, W / 2, y); y += 42; l = ""; if (++n > 2) { l = "..."; break; } } l += w + " "; } x.fillText(l.trim(), W / 2, y); }
  x.fillStyle = "#ff8fb1"; x.font = "800 40px Playfair Display, Georgia, serif"; x.fillText("Feliz Navidad", W / 2, 1140);
  const m = document.createElement("div"); m.className = "modal";
  m.innerHTML = '<div class="modal-c"><p class="sub">Mantén presionada la imagen para guardarla, o usa el botón.</p><img alt="Tu trofeo" src="' + cv.toDataURL("image/png") + '"><div class="pie"><a class="btn" download="premio-mey.png" href="' + cv.toDataURL("image/png") + '">' + ICO.bajar + 'Descargar</a><button class="btn sec">Cerrar</button></div></div>';
  m.querySelector("button").addEventListener("click", () => m.remove()); document.body.appendChild(m);
}
inicio();

// Decoración: marquesinas con bombillas y chispas flotantes.
(() => { const mq = (c) => { const d = document.createElement("div"); d.className = "marq " + c; d.innerHTML = "<i></i>".repeat(22); document.body.appendChild(d); }; mq("arr"); mq("aba");
  const ch = document.createElement("div"); ch.id = "chispas"; for (let i = 0; i < 18; i++) { const e = document.createElement("i"); e.style.cssText = "left:" + Math.random() * 100 + "%;animation-delay:" + (-Math.random() * 14) + "s;animation-duration:" + (10 + Math.random() * 10) + "s;--s:" + (0.5 + Math.random()) + ";--c:" + ["#ffd56b", "#ff8fb1", "#6ee7d8", "#c9a0ff"][i % 4]; ch.appendChild(e); } document.body.appendChild(ch); })();
