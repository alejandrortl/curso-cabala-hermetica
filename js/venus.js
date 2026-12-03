// El reloj de Venus (lección 3, §9): el camino de Venus visto desde la Tierra y desde el Sol
// durante un ciclo de 8 años. Órbitas circulares e idealizadas (8 vueltas de la Tierra = 13 de Venus).
// El ciclo empieza en el encuentro real del 3 de junio de 2020, a 13° de Géminis.
// Uso: <figure class="reloj-venus"><svg class="rv">…</svg></figure>; app.js llama a VENUS.monta(app).
(function () {
  const RV = 0.723;            // radio de la órbita de Venus (la de la Tierra = 1)
  const RAZON = 13 / 8;        // vueltas de Venus por cada vuelta de la Tierra
  const SOL0 = 73.3;           // longitud del Sol (vista desde la Tierra) en el primer encuentro
  const C = 200, ZOD = 176;    // centro del dibujo y radio del círculo del zodiaco
  const K_GEO = 87;            // píxeles por unidad en la vista desde la Tierra (1,723 → 150)
  const K_SOL = 150;           // píxeles por unidad en la vista desde el Sol
  const SIGNOS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
  const NOMBRES = ["Aries", "Tauro", "Géminis", "Cáncer", "Leo", "Virgo", "Libra", "Escorpio", "Sagitario", "Capricornio", "Acuario", "Piscis"];
  // Los cinco encuentros reales de este ciclo (efemérides) y el sexto, que cierra la estrella.
  const ENCUENTROS = [
    { t: 0, fecha: "3 de junio de 2020", lugar: "13° de Géminis" },
    { t: 1.6, fecha: "9 de enero de 2022", lugar: "18° de Capricornio" },
    { t: 3.2, fecha: "13 de agosto de 2023", lugar: "20° de Leo" },
    { t: 4.8, fecha: "23 de marzo de 2025", lugar: "2° de Aries" },
    { t: 6.4, fecha: "24 de octubre de 2026", lugar: "0° de Escorpio" },
    { t: 8, fecha: "1 de junio de 2028", lugar: "11° de Géminis" }
  ];
  const PASO = 0.005;          // años entre dos puntos del camino
  const HILO = 5 / 365.25;     // años entre dos líneas Tierra-Venus (vista desde el Sol)
  const RAD = Math.PI / 180;

  // Posiciones en un instante t (años desde el primer encuentro).
  function posiciones(t) {
    const le = (SOL0 + 180 + 360 * t) * RAD;          // Tierra vista desde el Sol
    const lv = (SOL0 + 180 + 360 * RAZON * t) * RAD;  // Venus vista desde el Sol
    const tierra = [Math.cos(le), Math.sin(le)], venus = [RV * Math.cos(lv), RV * Math.sin(lv)];
    return { tierra, venus, geo: [venus[0] - tierra[0], venus[1] - tierra[1]], sol: [-tierra[0], -tierra[1]] };
  }
  // El zodiaco: 0° de Aries a la izquierda y los signos en sentido antihorario, como en una carta astral.
  const pant = (v, k) => [C - v[0] * k, C + v[1] * k];
  const polar = (lon, r) => [C - Math.cos(lon * RAD) * r, C + Math.sin(lon * RAD) * r];
  const f1 = n => Math.round(n * 10) / 10;
  const pt = p => `${f1(p[0])} ${f1(p[1])}`;
  const lonDe = v => (Math.atan2(v[1], v[0]) / RAD + 360) % 360;

  function fijo(vista) {
    let s = "";
    if (vista === "tierra") {
      s += `<circle cx="${C}" cy="${C}" r="${ZOD}" class="rv-zod"/><circle cx="${C}" cy="${C}" r="${ZOD + 24}" class="rv-zod fino"/>`;
      for (let i = 0; i < 12; i++) {
        const a = polar(i * 30, ZOD), b = polar(i * 30, ZOD + 24), g = polar(i * 30 + 15, ZOD + 12);
        s += `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" class="rv-zod fino"/>`;
        s += `<text x="${f1(g[0])}" y="${f1(g[1] + 5)}" class="rv-signo"><title>${NOMBRES[i]}</title>${SIGNOS[i]}&#xFE0E;</text>`;
      }
      s += `<circle cx="${C}" cy="${C}" r="${K_GEO}" class="rv-orbita"/>`;
    } else {
      s += `<circle cx="${C}" cy="${C}" r="${K_SOL}" class="rv-orbita"/><circle cx="${C}" cy="${C}" r="${f1(K_SOL * RV)}" class="rv-orbita"/>`;
    }
    return s;
  }

  function movil(t, vista) {
    const n = Math.round(t / PASO);
    const hechos = ENCUENTROS.filter(e => e.t <= t + 1e-6);
    const k = vista === "tierra" ? K_GEO : K_SOL;
    const radioEstrella = vista === "tierra" ? ZOD : K_SOL;
    const p = posiciones(t);
    let s = "";
    if (vista === "tierra") {
      const pts = [];
      for (let i = 0; i <= n; i++) pts.push(pt(pant(posiciones(i * PASO).geo, k)));
      pts.push(pt(pant(p.geo, k)));
      s += `<polyline points="${pts.join(" ")}" class="rv-camino"/>`;
    } else {
      // Una línea de la Tierra a Venus cada 5 días: juntas tejen la flor de cinco pétalos.
      for (let i = 0; i * HILO <= t; i++) {
        const q = posiciones(i * HILO);
        const a = pant(q.tierra, k), b = pant(q.venus, k);
        s += `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" class="rv-hilo"/>`;
      }
    }
    // La estrella: cada encuentro, unido al anterior en el orden en que ocurren.
    const puntos = hechos.map(e => polar(lonDe(posiciones(e.t).sol) + (vista === "sol" ? 180 : 0), radioEstrella));
    if (puntos.length > 1) s += `<polyline points="${puntos.map(pt).join(" ")}" class="rv-estrella"/>`;
    puntos.forEach((q, i) => {
      if (i === 5) return;
      const et = polar(lonDe(posiciones(ENCUENTROS[i].t).sol) + (vista === "sol" ? 180 : 0), radioEstrella - 17);
      s += `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="6" class="rv-encuentro"/><text x="${f1(et[0])}" y="${f1(et[1] + 5)}" class="rv-num">${i + 1}</text>`;
    });
    // Los astros.
    if (vista === "tierra") {
      const sol = pant(p.sol, k), ven = pant(p.geo, k);
      s += `<line x1="${C}" y1="${C}" x2="${f1(sol[0])}" y2="${f1(sol[1])}" class="rv-rayo"/>`;
      s += `<circle cx="${f1(sol[0])}" cy="${f1(sol[1])}" r="11" class="rv-sol"/><circle cx="${C}" cy="${C}" r="7" class="rv-tierra"/>`;
      s += `<circle cx="${f1(ven[0])}" cy="${f1(ven[1])}" r="6" class="rv-venus"/>`;
    } else {
      const ti = pant(p.tierra, k), ven = pant(p.venus, k);
      s += `<line x1="${f1(ti[0])}" y1="${f1(ti[1])}" x2="${f1(ven[0])}" y2="${f1(ven[1])}" class="rv-rayo"/>`;
      s += `<circle cx="${C}" cy="${C}" r="13" class="rv-sol"/><circle cx="${f1(ti[0])}" cy="${f1(ti[1])}" r="7" class="rv-tierra"/>`;
      s += `<circle cx="${f1(ven[0])}" cy="${f1(ven[1])}" r="6" class="rv-venus"/>`;
    }
    return s;
  }

  // Dibujo completo (para la copia estática que se ve sin JavaScript).
  function svg(t, vista) { return `<g class="rv-fijo">${fijo(vista)}</g><g class="rv-mov">${movil(t, vista)}</g>`; }

  const coma = n => n.toFixed(1).replace(".", ",");
  function fecha(t) {
    const d = new Date(Date.UTC(2020, 5, 3) + t * 365.2422 * 864e5);
    return d.toLocaleDateString("es-ES", { month: "long", year: "numeric", timeZone: "UTC" });
  }
  function explica(t, vista) {
    const i = ENCUENTROS.findIndex(e => Math.abs(e.t - t) < 0.02);
    if (t >= 7.98) return "<strong>Ocho años.</strong> La Tierra ha dado 8 vueltas al Sol y Venus 13, y se han encontrado 5 veces. El sexto encuentro cae casi donde el primero (solo 2° antes): la estrella se cierra y el reloj vuelve a empezar. 5, 8 y 13 son números seguidos de Fibonacci.";
    if (i >= 0) return `<strong>Encuentro ${i + 1}: ${ENCUENTROS[i].fecha}, a ${ENCUENTROS[i].lugar}.</strong> Venus pasa entre la Tierra y el Sol (conjunción inferior). ` +
      (i === 0 ? "Marcamos en el zodiaco el lugar donde ocurre." : "El punto nuevo no queda al lado del anterior: salta dos puntas de la estrella.");
    const a = posiciones(t - 0.004).geo, b = posiciones(t + 0.004).geo;
    const retro = Math.sin((lonDe(b) - lonDe(a)) * RAD) < 0;
    if (vista === "sol") return "Venus va por la calle de dentro y más deprisa: da una vuelta al Sol en 225 días, la Tierra en 365. Cada 584 días la alcanza y la adelanta.";
    if (retro) return "<strong>Venus parece ir marcha atrás.</strong> Está adelantando a la Tierra, como un coche que pasamos en la autopista parece retroceder. Es la retrogradación: dura unos 40 días y dibuja el bucle.";
    return "Desde la Tierra, el Sol da una vuelta al año y Venus nunca se aleja de él más de 47°: va y viene a su alrededor, por delante y por detrás.";
  }

  function monta(raiz) {
    raiz.querySelectorAll("figure.reloj-venus").forEach(fig => {
      const lienzo = fig.querySelector("svg.rv");
      const mandos = document.createElement("div");
      mandos.className = "rv-mandos";
      mandos.innerHTML = `<div class="rv-vistas" role="group" aria-label="Punto de vista">
          <button type="button" class="boton secundario" data-v="tierra" aria-pressed="true">Desde la Tierra</button>
          <button type="button" class="boton secundario" data-v="sol" aria-pressed="false">Desde el Sol</button></div>
        <div class="rv-tiempo"><button type="button" class="boton rv-play">▶ Empezar</button>
          <input type="range" min="0" max="8" step="0.01" value="0" aria-label="Años transcurridos"></div>
        <p class="rv-cuenta" aria-live="off"></p>
        <p class="rv-paso" aria-live="polite"></p>
        <ol class="rv-lista">${ENCUENTROS.slice(0, 5).map((e, i) => `<li data-i="${i}"><strong>${e.fecha}</strong> · ${e.lugar}</li>`).join("")}</ol>`;
      lienzo.after(mandos);
      const boton = mandos.querySelector(".rv-play"), barra = mandos.querySelector("input"),
        cuenta = mandos.querySelector(".rv-cuenta"), paso = mandos.querySelector(".rv-paso");
      let t = 0, vista = "tierra", andando = false, ultimo = 0, espera = 0, textoPaso = "";
      const quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

      function pinta() {
        lienzo.querySelector(".rv-mov").innerHTML = movil(t, vista);
        barra.value = t;
        const n = ENCUENTROS.filter(e => e.t <= t + 1e-6).length;
        cuenta.innerHTML = `<span>Año <strong>${coma(t)}</strong> · ${fecha(t)}</span><span>Tierra: ${coma(t)} vueltas · Venus: ${coma(t * RAZON)} vueltas · Encuentros: ${Math.min(n, 5)}${n > 5 ? " (y vuelta al 1)" : ""}</span>`;
        const nuevo = explica(t, vista);
        if (nuevo !== textoPaso) { paso.innerHTML = nuevo; textoPaso = nuevo; }
        mandos.querySelectorAll(".rv-lista li").forEach(li => li.classList.toggle("hecho", ENCUENTROS[+li.dataset.i].t <= t + 1e-6));
      }
      function ponVista(v) {
        vista = v;
        lienzo.innerHTML = svg(t, vista);
        mandos.querySelectorAll("[data-v]").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v ? "true" : "false"));
        textoPaso = ""; pinta();
      }
      function marca(v) { andando = v; boton.textContent = v ? "⏸ Pausa" : (t >= 8 ? "⟲ Otra vez" : "▶ Seguir"); }
      function bucle(ahora) {
        if (!lienzo.isConnected) return;
        if (!andando) return;
        const dt = Math.min((ahora - ultimo) / 1000, 0.1); ultimo = ahora;
        if (espera > 0) espera -= dt;
        else {
          const antes = t;
          t = Math.min(8, t + dt * 0.2);  // 8 años en 40 segundos
          const cruzado = ENCUENTROS.find(e => e.t > antes && e.t <= t);
          if (cruzado) { t = cruzado.t; espera = 2.2; }  // se detiene un momento en cada encuentro
          pinta();
          if (t >= 8) { marca(false); return; }
        }
        requestAnimationFrame(bucle);
      }
      function arranca() {
        if (t >= 8) t = 0;
        marca(true); ultimo = performance.now(); espera = t === 0 ? 1.5 : 0;
        pinta(); requestAnimationFrame(bucle);
      }
      boton.addEventListener("click", () => andando ? marca(false) : arranca());
      barra.addEventListener("input", () => { marca(false); t = +barra.value; pinta(); });
      mandos.querySelectorAll("[data-v]").forEach(b => b.addEventListener("click", () => ponVista(b.dataset.v)));

      t = quieto ? 8 : 0;
      ponVista("tierra"); marca(false);
      boton.textContent = quieto ? "⟲ Ver cómo se forma" : "▶ Empezar";
      if (!quieto && "IntersectionObserver" in window) {
        const obs = new IntersectionObserver(es => {
          if (es.some(e => e.isIntersecting)) { obs.disconnect(); if (!andando && t === 0) arranca(); }
        }, { threshold: 0.6 });
        obs.observe(lienzo);
      }
    });
  }

  if (typeof module !== "undefined") module.exports = { svg };
  else window.VENUS = { monta };
})();
