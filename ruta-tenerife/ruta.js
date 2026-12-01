// Audioguía esotérica de Tenerife: mapa, posición, avisos de proximidad y voz.
(() => {
  const RUTAS = window.RUTAS || [];
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const ETQ = { doc: "documentado", trad: "tradición", simb: "lectura simbólica" };
  const RADIO = 35; // metros para considerar que has llegado

  let ruta = RUTAS.find(r => r.id === (location.hash.slice(1) || leer("ruta-id", ""))) || RUTAS[0];
  let correcciones = leer("ruta-correcciones", {});
  let vistas = new Set(leer("ruta-vistas", []));
  let yo = null, vigilancia = null, paseo = false, activa = null, abierta = null, hablando = false, bloqueo = null;
  const sonadas = new Set();

  const pos = p => correcciones[p.id] || [p.lat, p.lon];
  const distancia = (a, b) => {
    const R = 6371000, r = Math.PI / 180;
    const dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  };
  const fmt = m => m < 1000 ? `${Math.round(m / 5) * 5} m` : `${(m / 1000).toFixed(1).replace(".", ",")} km`;

  // ---------- Mapa ----------
  const mapa = L.map("mapa", { zoomControl: true, attributionControl: true });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(mapa);
  let capa = L.layerGroup().addTo(mapa), linea = null, marcaYo = null, circuloYo = null;
  const marcas = {};

  function icono(i, p) {
    const cl = p.id === activa ? " activa" : vistas.has(p.id) ? " vista" : "";
    return L.divIcon({ className: "", html: `<div class="marca-n${cl}">${i + 1}</div>`, iconSize: [30, 30], iconAnchor: [15, 15] });
  }

  function pintarMapa(ajustar) {
    capa.clearLayers();
    ruta.paradas.forEach((p, i) => {
      const m = L.marker(pos(p), { icon: icono(i, p), title: p.nombre }).addTo(capa);
      m.on("click", () => abrir(p.id, true));
      marcas[p.id] = m;
    });
    linea = L.polyline(ruta.paradas.map(pos), { color: "#5b3a7a", weight: 3, opacity: .6, dashArray: "6 8" }).addTo(capa);
    if (ajustar) mapa.fitBounds(linea.getBounds(), { padding: [30, 30], maxZoom: ruta.zoom || 17 });
  }
  const refrescarIconos = () => ruta.paradas.forEach((p, i) => marcas[p.id] && marcas[p.id].setIcon(icono(i, p)));

  // ---------- Lista ----------
  function pintarRutas() {
    $("#rutas").innerHTML = RUTAS.map(r => `<button data-r="${r.id}" aria-current="${r.id === ruta.id}">${esc(r.nombre)}</button>`).join("");
  }
  $("#rutas").addEventListener("click", e => {
    const b = e.target.closest("button[data-r]"); if (!b) return;
    cambiarRuta(b.dataset.r);
  });

  function cambiarRuta(id) {
    ruta = RUTAS.find(r => r.id === id) || RUTAS[0];
    guardar("ruta-id", ruta.id);
    history.replaceState(null, "", "#" + ruta.id);
    parar(); activa = null; abierta = null; sonadas.clear();
    $("#reproductor").hidden = true;
    pintarRutas(); pintarLista(); pintarMapa(true);
  }

  function lecciones(p) {
    if (!p.leccion || !p.leccion.length) return "";
    return p.leccion.map(n => `<a href="../#/leccion/${n}">Lección ${n}</a>`).join(" · ");
  }

  function pintarLista() {
    $("#lema").textContent = ruta.lema || "";
    const of = $("#oficial");
    if (ruta.oficial) { of.hidden = false; of.innerHTML = `Sigue la ruta oficial: <a href="${esc(ruta.oficial.url)}">${esc(ruta.oficial.texto)}</a>`; }
    else of.hidden = true;
    $("#paradas").innerHTML = ruta.paradas.map((p, i) => {
      const d = yo ? distancia(yo, pos(p)) : null;
      const cl = [d !== null && d <= RADIO ? "cerca" : "", p.id === activa ? "activa" : ""].join(" ");
      const ab = p.id === abierta;
      return `<li class="parada ${cl}" id="p-${p.id}">
        <button class="p-cab" data-abrir="${p.id}" aria-expanded="${ab}">
          <span class="num">${i + 1}</span><h2>${esc(p.nombre)}</h2>
          <span class="dist">${d !== null ? fmt(d) : ""}${vistas.has(p.id) ? " ✓" : ""}</span>
        </button>
        ${ab ? `<div class="p-cuerpo">
          <span class="et ${p.etiqueta}">${ETQ[p.etiqueta] || ""}</span>
          ${p.aprox && !correcciones[p.id] ? ' <span class="aviso">ubicación aproximada</span>' : ""}
          <h3>Historia</h3><p>${esc(p.historia)}</p>
          <h3>Qué mirar</h3><p>${esc(p.mirar)}</p>
          <h3>Enlace con el curso</h3><p>${esc(p.curso)}</p>
          ${lecciones(p) ? `<p>${lecciones(p)}</p>` : ""}
          <div class="p-acciones">
            <button class="btn" data-oir="${p.id}">▶ Escuchar</button>
            <a class="btn" href="https://www.google.com/maps/dir/?api=1&destination=${pos(p).join(",")}&travelmode=walking">🧭 Cómo llegar</a>
            <button class="btn" data-fijar="${p.id}">📌 Fijar aquí</button>
            ${correcciones[p.id] ? `<button class="btn" data-quitar="${p.id}">Quitar corrección</button>` : ""}
          </div>
        </div>` : ""}
      </li>`;
    }).join("");
  }

  $("#paradas").addEventListener("click", e => {
    const t = e.target.closest("[data-abrir],[data-oir],[data-fijar],[data-quitar]"); if (!t) return;
    if (t.dataset.abrir) { abrir(abierta === t.dataset.abrir ? null : t.dataset.abrir, false); }
    else if (t.dataset.oir) { escuchar(t.dataset.oir); }
    else if (t.dataset.fijar) { fijar(t.dataset.fijar); }
    else if (t.dataset.quitar) { delete correcciones[t.dataset.quitar]; guardar("ruta-correcciones", correcciones); pintarMapa(false); pintarLista(); }
  });

  function abrir(id, desdeMapa) {
    abierta = id;
    pintarLista();
    if (!id) return;
    const p = ruta.paradas.find(x => x.id === id);
    if (!desdeMapa) mapa.panTo(pos(p));
    const el = document.getElementById("p-" + id);
    if (el && desdeMapa) el.scrollIntoView({ behavior: "smooth", block: "start" });
    mostrarRepro(p);
  }

  function fijar(id) {
    if (!yo) { estado("Primero pulsa «Mi posición» y espera a que aparezca tu punto azul."); return; }
    correcciones[id] = [+yo[0].toFixed(6), +yo[1].toFixed(6)];
    guardar("ruta-correcciones", correcciones);
    estado("Ubicación guardada en este móvil.");
    pintarMapa(false); pintarLista();
  }

  // ---------- Voz ----------
  const hayVoz = "speechSynthesis" in window;
  let voces = [];
  const cargarVoces = () => { try { voces = speechSynthesis.getVoices(); } catch (e) {} };
  if (hayVoz) { cargarVoces(); speechSynthesis.onvoiceschanged = cargarVoces; }
  const vozEs = () => voces.find(v => /^es[-_]ES/i.test(v.lang)) || voces.find(v => /^es/i.test(v.lang));

  function texto(p) {
    const i = ruta.paradas.indexOf(p) + 1;
    return `Parada ${i}. ${p.nombre}. ${p.historia} Qué mirar. ${p.mirar} Enlace con el curso. ${p.curso}`;
  }

  function mostrarRepro(p) {
    activa = p.id;
    $("#reproductor").hidden = false;
    $("#repro-num").textContent = ruta.paradas.indexOf(p) + 1;
    $("#repro-nombre").textContent = p.nombre;
    $("#repro-dist").textContent = yo ? fmt(distancia(yo, pos(p))) : "";
    refrescarIconos();
  }

  function escuchar(id) {
    const p = ruta.paradas.find(x => x.id === id); if (!p) return;
    mostrarRepro(p);
    if (!hayVoz) { estado("Este navegador no puede leer en voz alta."); return; }
    speechSynthesis.cancel();
    // Algunos navegadores cortan los textos largos: se lee frase a frase.
    const frases = texto(p).match(/[^.!?]+[.!?]+/g) || [texto(p)];
    const v = vozEs(), vel = parseFloat($("#vel").value) || 1;
    frases.forEach((f, k) => {
      const u = new SpeechSynthesisUtterance(f.trim());
      u.lang = v ? v.lang : "es-ES"; if (v) u.voice = v; u.rate = vel;
      if (k === frases.length - 1) u.onend = () => { hablando = false; $("#btn-play").textContent = "▶"; };
      speechSynthesis.speak(u);
    });
    hablando = true; $("#btn-play").textContent = "❚❚";
    vistas.add(p.id); guardar("ruta-vistas", [...vistas]); refrescarIconos();
  }
  function parar() { if (hayVoz) speechSynthesis.cancel(); hablando = false; $("#btn-play").textContent = "▶"; }

  $("#btn-play").addEventListener("click", () => {
    if (!hayVoz || !activa) return;
    if (hablando && !speechSynthesis.paused) { speechSynthesis.pause(); $("#btn-play").textContent = "▶"; }
    else if (hablando && speechSynthesis.paused) { speechSynthesis.resume(); $("#btn-play").textContent = "❚❚"; }
    else escuchar(activa);
  });
  $("#btn-stop").addEventListener("click", parar);

  // ---------- Posición ----------
  const estado = t => { $("#estado-gps").textContent = t; };

  function empezarGps(centrar) {
    if (!("geolocation" in navigator)) { estado("Este navegador no da la ubicación."); return; }
    if (vigilancia !== null) { if (yo && centrar) mapa.setView(yo, 17); return; }
    estado("Buscando tu posición…");
    let primera = true;
    vigilancia = navigator.geolocation.watchPosition(g => {
      yo = [g.coords.latitude, g.coords.longitude];
      if (!marcaYo) {
        marcaYo = L.marker(yo, { icon: L.divIcon({ className: "", html: '<div class="yo"></div>', iconSize: [18, 18], iconAnchor: [9, 9] }), zIndexOffset: 1000 }).addTo(mapa);
        circuloYo = L.circle(yo, { radius: g.coords.accuracy, color: "#1a73e8", weight: 1, fillOpacity: .08 }).addTo(mapa);
      } else { marcaYo.setLatLng(yo); circuloYo.setLatLng(yo).setRadius(g.coords.accuracy); }
      if (primera && centrar) { mapa.setView(yo, 17); primera = false; }
      const mas = ruta.paradas.map(p => ({ p, d: distancia(yo, pos(p)) })).sort((a, b) => a.d - b.d)[0];
      estado(`Precisión ±${Math.round(g.coords.accuracy)} m · Parada más cercana: ${mas.p.nombre}, a ${fmt(mas.d)}`);
      if (activa) $("#repro-dist").textContent = fmt(distancia(yo, pos(ruta.paradas.find(x => x.id === activa))));
      if (paseo) comprobarLlegada();
      if (!abierta || paseo) pintarLista();
    }, err => {
      estado(err.code === 1 ? "Sin permiso de ubicación. Actívalo en los ajustes del navegador para esta web." : "No se pudo obtener la posición. Prueba al aire libre.");
      vigilancia = null;
    }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 });
  }

  function comprobarLlegada() {
    const cerca = ruta.paradas.find(p => !sonadas.has(p.id) && distancia(yo, pos(p)) <= RADIO);
    if (!cerca || hablando) return;
    sonadas.add(cerca.id);
    try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {}
    abierta = cerca.id;
    escuchar(cerca.id);
    pintarLista();
  }

  async function mantenerPantalla(si) {
    try {
      if (si && "wakeLock" in navigator) bloqueo = await navigator.wakeLock.request("screen");
      else if (!si && bloqueo) { await bloqueo.release(); bloqueo = null; }
    } catch (e) {}
  }
  document.addEventListener("visibilitychange", () => { if (paseo && document.visibilityState === "visible") mantenerPantalla(true); });

  $("#btn-gps").addEventListener("click", () => empezarGps(true));
  $("#btn-paseo").addEventListener("click", e => {
    paseo = !paseo;
    e.currentTarget.setAttribute("aria-pressed", paseo);
    if (paseo) {
      // Desbloquea la voz en iOS: tiene que empezar con un toque.
      if (hayVoz) { const u = new SpeechSynthesisUtterance("Modo paseo activado."); u.lang = "es-ES"; const v = vozEs(); if (v) u.voice = v; speechSynthesis.speak(u); }
      sonadas.clear();
      empezarGps(true); mantenerPantalla(true);
      estado("Modo paseo: te leeré cada parada al llegar.");
    } else { mantenerPantalla(false); estado("Modo paseo desactivado."); }
  });

  window.addEventListener("hashchange", () => { const id = location.hash.slice(1); if (id && id !== ruta.id && RUTAS.some(r => r.id === id)) cambiarRuta(id); });

  pintarRutas(); pintarLista(); pintarMapa(true);
})();
