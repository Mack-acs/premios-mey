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
  cort.classList.remove("abierta"); document.body.classList.remove("show", "tenue"); rep.innerHTML = ""; ganados = 0;
  pantalla('<p class="kick">Una ceremonia única</p><h1>Los Premios <span>Mey</span></h1><p class="sub">Edición de Navidad</p><div class="estrellas-t"><i></i><i></i><i></i></div>' + btn("Abrir el telón", "estrella"));
  await esperarBtn(); SND.activar(); SND.abrir(); cort.classList.add("abierta"); document.body.classList.add("show"); esc.innerHTML = ""; await esp(1800); SND.aplauso(2.4, 0.8); FX.confeti(60); await esp(1200); await presentacion();
}
async function presentacion() {
  const p = pantalla('<div class="presentador"><div class="mic">' + ICO.micro + '</div><span>El presentador</span></div><p class="habla" id="hb"></p><div class="pie">' + btn("Continuar") + "</div>");
  for (let i = 0; i < INTRO.length; i++) {
    await escribir($("#hb"), INTRO[i], 18); const b = $(".btn", p); b.textContent = i === INTRO.length - 1 ? "Comenzar la ceremonia" : "Continuar"; b.classList.add("on"); await esperarBtn(); b.classList.remove("on");
  }
  await premio(0);
}
async function premio(i) {
  const P = PREMIOS[i];
  const p = pantalla('<p class="kick">Premio ' + (i + 1) + " de " + (PREMIOS.length + 1) + " · " + P.cat + '</p><h2>' + P.titulo + '</h2><p class="nom">Nominada: <b>' + NOMBRE + '</b>. Nominada también: <b>' + NOMBRE + '</b>. Y, sorpresa, <b>' + NOMBRE + '</b>.</p><p class="sub">¿Por qué crees que va a ganar?</p><div class="ops">' + P.ops.map((o, k) => '<button class="op" data-k="' + k + '">' + o + "</button>").join("") + "</div>");
  const k = await new Promise((r) => p.querySelectorAll(".op").forEach((b) => b.addEventListener("click", () => { SND.tap(); r(+b.dataset.k); })));
  p.querySelectorAll(".op").forEach((b, n) => { b.disabled = true; b.classList.toggle("elegida", n === k); });
  await esp(500);
  p.innerHTML = '<p class="kick">' + P.cat + '</p><div class="sobre"><div class="solapa"></div><div class="carta">' + ICO.estrella + '</div></div><p class="sub" id="sus">El sobre, por favor...</p>';
  SND.redoble(1.7); await esp(2000); $(".sobre", p).classList.add("abierto"); SND.abrir(); await esp(900);
  $("#sus", p).textContent = "Y el premio es para..."; await esp(1100);
  p.innerHTML = '<p class="kick">' + P.cat + '</p><h2 class="gana">' + NOMBRE + '</h2><div class="trofeo-g">' + ICO.trofeo + '</div><p class="broma">' + P.broma + '</p><p class="texto">' + P.texto + '</p><div class="pie">' + btn(i < PREMIOS.length - 1 ? "Siguiente premio" : "El último premio") + "</div>";
  SND.fanfarria(); SND.aplauso(2.6); FX.confeti(150); ganar(P.cat);
  await esperarBtn(); i < PREMIOS.length - 1 ? await premio(i + 1) : await final();
}
function ganar(cat) { ganados++; const t = document.createElement("span"); t.className = "mini"; t.title = cat; t.innerHTML = ICO.trofeo; rep.appendChild(t); }
async function final() {
  document.body.classList.add("tenue"); SND.pad();
  const p = pantalla('<p class="kick">Premio de Honor</p><h2 class="honor">' + FINAL.titulo + '</h2><div class="parr" id="pr"></div><div class="pie" id="pie"></div>', "honor-e");
  for (let i = 0; i < FINAL.texto.length; i++) { const q = document.createElement("p"); q.className = "rev" + (i === FINAL.texto.length - 1 ? " ultimo" : ""); q.textContent = FINAL.texto[i]; $("#pr").appendChild(q); q.scrollIntoView({ behavior: "smooth", block: "center" }); await esp(3600); }
  $("#pie").innerHTML = btn("Subir al podio", "micro"); await esperarBtn("#pie .btn"); await podio();
}
async function podio() {
  const p = pantalla('<p class="kick">Tu discurso</p><h2>Sube al podio</h2><p class="sub">' + FINAL.discurso + '</p><textarea id="dis" rows="5" maxlength="400" placeholder="Gracias a mi mamá, a mis amigas, a mis gatos..."></textarea><div class="pie">' + btn("Dar mi discurso", "micro") + "</div>");
  await esperarBtn(); discurso = $("#dis", p).value.trim(); document.body.classList.remove("tenue"); document.body.classList.add("show");
  SND.fanfarria(); SND.aplauso(6, 1.4); FX.confeti(220); FX.lluvia(110); setTimeout(() => FX.confeti(160), 1500);
  pantalla('<p class="kick">Ovación</p><h2 class="gana">¡' + NOMBRE + '!</h2><div class="trofeo-g grande">' + ICO.trofeo + '</div><p class="broma">' + FINAL.ovacion + "</p>");
  await esp(4200); await cierre();
}
async function cierre() {
  const p = pantalla('<p class="kick">Tu trofeo</p><h2>Premio de Honor</h2><p class="texto">' + FINAL.cierre + '</p><div class="pie">' + btn("Guardar mi trofeo", "bajar") + btn("Cerrar el telón", "estrella", "sec") + btn("Ver la ceremonia otra vez", "", "sec") + "</div>");
  const [a, b, c] = p.querySelectorAll(".btn");
  a.addEventListener("click", () => trofeoImg()); c.addEventListener("click", () => inicio());
  b.addEventListener("click", async () => { cort.classList.remove("abierta"); SND.aplauso(2, 0.7); await esp(2200); pantalla('<h1 class="fin">Feliz Navidad,<br><span>' + NOMBRE + "</span></h1>"); FX.lluvia(60); });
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
