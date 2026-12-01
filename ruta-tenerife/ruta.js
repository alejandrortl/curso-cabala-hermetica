// Audioguía esotérica de Tenerife: mapa, posición, avisos de proximidad, voz,
// paradas vistas y orden de la ruta recalculado por cercanía.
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
  let filtro = leer("ruta-filtro", "todo"); // todo | eso | tur
  let desdeYo = false;
  let editar = false; // los puntos se pueden arrastrar en el mapa // true: el orden empieza en tu posición
  let yo = null, vigilancia = null, paseo = false, activa = null, abierta = null, hablando = false, bloqueo = null;
  let ordenActual = [];
  const sonadas = new Set();

  const tipo = p => p.tipo || "eso";
  const pos = p => correcciones[p.id] || [p.lat, p.lon];
  const distancia = (a, b) => {
    const R = 6371000, r = Math.PI / 180;
    const dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  };
  const fmt = m => m < 1000 ? `${Math.round(m / 5) * 5} m` : `${(m / 1000).toFixed(1).replace(".", ",")} km`;

  // ---------- Orden de la ruta ----------
  // Camino corto que visita las paradas pendientes: varias salidas (vecino más
  // cercano y órdenes al azar) mejoradas con 2-opt y movimientos de una parada.
  function caminoCorto(paradas, inicio) {
    const n = paradas.length;
    if (n < 2) return paradas.slice();
    const pts = paradas.map(pos);
    const fijo = inicio ? 0 : 1; // sin posición, la primera parada de la lista no se mueve
    const punto = (c, j) => j < 0 ? inicio : pts[c[j]];
    const largo = c => { let t = 0; for (let j = inicio ? 0 : 1; j < c.length; j++) t += distancia(punto(c, j - 1), pts[c[j]]); return t; };
    function mejorar(c) {
      let mejora = true, vueltas = 0, actual = largo(c);
      while (mejora && vueltas++ < 200) {
        mejora = false;
        for (let x = fijo; x < n - 1; x++) for (let y = x + 1; y < n; y++) {
          const prueba = c.slice(0, x).concat(c.slice(x, y + 1).reverse(), c.slice(y + 1));
          const l = largo(prueba);
          if (l + 0.5 < actual) { c = prueba; actual = l; mejora = true; }
        }
        for (let x = fijo; x < n; x++) for (let y = fijo; y < n; y++) {
          if (x === y) continue;
          const prueba = c.slice(); const [e] = prueba.splice(x, 1); prueba.splice(y, 0, e);
          const l = largo(prueba);
          if (l + 0.5 < actual) { c = prueba; actual = l; mejora = true; }
        }
      }
      return c;
    }
    // Salida 1: vecino más cercano.
    const resto = paradas.map((_, i) => i), nn = [];
    let actual = inicio;
    if (!actual) { nn.push(resto.shift()); actual = pts[0]; }
    while (resto.length) {
      let m = 0;
      for (let k = 1; k < resto.length; k++) if (distancia(actual, pts[resto[k]]) < distancia(actual, pts[resto[m]])) m = k;
      const i = resto.splice(m, 1)[0]; nn.push(i); actual = pts[i];
    }
    let mejor = mejorar(nn), mejorLargo = largo(mejor);
    // Otras salidas al azar (semilla fija: el orden no cambia entre recargas).
    let semilla = 12345;
    const azar = () => (semilla = semilla * 16807 % 2147483647) / 2147483647;
    for (let t = 0; t < 12; t++) {
      const c = paradas.map((_, i) => i);
      for (let i = n - 1; i > fijo; i--) { const j = fijo + Math.floor(azar() * (i - fijo + 1)); [c[i], c[j]] = [c[j], c[i]]; }
      const r = mejorar(c), l = largo(r);
      if (l < mejorLargo) { mejor = r; mejorLargo = l; }
    }
    return mejor.map(i => paradas[i]);
  }

  function calcularOrden() {
    const visibles = ruta.paradas.filter(p => filtro === "todo" || tipo(p) === filtro);
    const pendientes = visibles.filter(p => !vistas.has(p.id));
    const hechas = visibles.filter(p => vistas.has(p.id));
    ordenActual = caminoCorto(pendientes, desdeYo && yo ? yo : null).concat(hechas);
  }
  const numero = p => ordenActual.indexOf(p) + 1;

  // ---------- Mapa ----------
  const mapa = L.map("mapa", { zoomControl: true, attributionControl: true });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(mapa);
  const capa = L.layerGroup().addTo(mapa);
  let linea = null, marcaYo = null, circuloYo = null;
  const marcas = {};

  function icono(p) {
    const visto = vistas.has(p.id);
    const cl = (p.id === activa ? " activa" : visto ? " vista" : "") + (tipo(p) === "tur" ? " tur" : "");
    return L.divIcon({ className: "", html: `<div class="marca-n${cl}">${visto ? "✓" : numero(p)}</div>`, iconSize: [30, 30], iconAnchor: [15, 15] });
  }

  function pintarMapa(ajustar) {
    capa.clearLayers();
    ordenActual.forEach(p => {
      const m = L.marker(pos(p), { icon: icono(p), title: p.nombre, zIndexOffset: vistas.has(p.id) ? -100 : 0, draggable: editar }).addTo(capa);
      m.on("click", () => abrir(p.id, true));
      m.on("dragend", () => {
        const ll = m.getLatLng();
        correcciones[p.id] = [+ll.lat.toFixed(6), +ll.lng.toFixed(6)];
        guardar("ruta-correcciones", correcciones);
        estado(`«${p.nombre}» movida. Se guarda en este móvil.`);
        pintarLista(); pintarCorrecciones();
      });
      marcas[p.id] = m;
    });
    const pend = ordenActual.filter(p => !vistas.has(p.id)).map(pos);
    if (desdeYo && yo && pend.length) pend.unshift(yo);
    linea = pend.length > 1 ? L.polyline(pend, { color: "#5b3a7a", weight: 3, opacity: .6, dashArray: "6 8" }).addTo(capa) : null;
    if (ajustar && ordenActual.length) mapa.fitBounds(L.latLngBounds(ordenActual.map(pos)), { padding: [30, 30], maxZoom: ruta.zoom || 17 });
  }
  const refrescarIconos = () => ordenActual.forEach(p => marcas[p.id] && marcas[p.id].setIcon(icono(p)));

  function reordenar(ajustar) { calcularOrden(); pintarMapa(ajustar); pintarLista(); }

  // ---------- Controles de la lista ----------
  function pintarRutas() {
    $("#rutas").innerHTML = RUTAS.map(r => `<button data-r="${r.id}" aria-current="${r.id === ruta.id}">${esc(r.nombre)}</button>`).join("");
  }
  $("#rutas").addEventListener("click", e => {
    const b = e.target.closest("button[data-r]"); if (b) cambiarRuta(b.dataset.r);
  });

  function pintarHerramientas() {
    document.querySelectorAll("#filtros button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === filtro));
    const n = ruta.paradas.filter(p => vistas.has(p.id)).length;
    $("#cuenta").textContent = `${n} de ${ruta.paradas.length} vistas`;
    $("#btn-reorg").setAttribute("aria-pressed", desdeYo);
    $("#btn-reorg").textContent = desdeYo ? "🔀 Orden desde mi posición" : "🔀 Reorganizar desde aquí";
  }
  $("#filtros").addEventListener("click", e => {
    const b = e.target.closest("button[data-f]"); if (!b) return;
    filtro = b.dataset.f; guardar("ruta-filtro", filtro);
    reordenar(true);
  });
  $("#btn-reorg").addEventListener("click", () => {
    if (desdeYo) { desdeYo = false; reordenar(false); estado("Orden desde la primera parada."); return; }
    if (!yo) { estado("Buscando tu posición para reorganizar…"); desdeYo = true; empezarGps(false); return; }
    desdeYo = true; reordenar(false); estado("Ruta reorganizada desde donde estás.");
  });
  $("#btn-limpiar").addEventListener("click", () => {
    ruta.paradas.forEach(p => vistas.delete(p.id)); guardar("ruta-vistas", [...vistas]);
    sonadas.clear(); reordenar(false);
  });

  function cambiarRuta(id) {
    ruta = RUTAS.find(r => r.id === id) || RUTAS[0];
    guardar("ruta-id", ruta.id);
    history.replaceState(null, "", "#" + ruta.id);
    parar(); activa = null; abierta = null; desdeYo = false; sonadas.clear(); estado("");
    $("#reproductor").hidden = true;
    pintarRutas(); reordenar(true);
  }

  function lecciones(p) {
    if (!p.leccion || !p.leccion.length) return "";
    return p.leccion.map(n => `<a href="../#/leccion/${n}">Lección ${n}</a>`).join(" · ");
  }

  function pintarLista() {
    pintarHerramientas();
    $("#lema").textContent = ruta.lema || "";
    const of = $("#oficial");
    if (ruta.oficial) { of.hidden = false; of.innerHTML = `Ruta oficial: <a href="${esc(ruta.oficial.url)}">${esc(ruta.oficial.texto)}</a>`; }
    else of.hidden = true;
    const primeraVista = ordenActual.findIndex(p => vistas.has(p.id));
    $("#paradas").innerHTML = ordenActual.map((p, i) => {
      const d = yo ? distancia(yo, pos(p)) : null;
      const visto = vistas.has(p.id);
      const cl = [d !== null && d <= RADIO && !visto ? "cerca" : "", p.id === activa ? "activa" : "", visto ? "vista" : ""].join(" ");
      const ab = p.id === abierta;
      return `${i === primeraVista ? '<li class="separador">Ya vistas</li>' : ""}<li class="parada ${cl}" id="p-${p.id}">
        <div class="p-fila">
          <button class="p-cab" data-abrir="${p.id}" aria-expanded="${ab}">
            <span class="num${tipo(p) === "tur" ? " tur" : ""}">${visto ? "✓" : i + 1}</span>
            <h2>${esc(p.nombre)}${p.oficial ? ` <span class="ofi">[${esc(p.oficial)}]</span>` : ""}</h2>
            <span class="dist">${d !== null ? fmt(d) : ""}</span>
          </button>
          <button class="visto" data-visto="${p.id}" aria-pressed="${visto}" aria-label="${visto ? "Desmarcar" : "Marcar como vista"}: ${esc(p.nombre)}">${visto ? "✓" : ""}</button>
        </div>
        ${ab ? `<div class="p-cuerpo">
          <span class="et ${p.etiqueta}">${ETQ[p.etiqueta] || ""}</span> <span class="et tipo">${tipo(p) === "tur" ? "turística" : "esotérica"}</span>
          ${p.aprox && !correcciones[p.id] ? ' <span class="aviso">ubicación aproximada</span>' : ""}
          <h3>Historia</h3><p>${esc(p.historia)}</p>
          <h3>Qué mirar</h3><p>${esc(p.mirar)}</p>
          ${p.curso ? `<h3>Enlace con el curso</h3><p>${esc(p.curso)}</p>` : ""}
          ${lecciones(p) ? `<p>${lecciones(p)}</p>` : ""}
          <div class="p-acciones">
            <button class="btn" data-oir="${p.id}">▶ Escuchar</button>
            <a class="btn" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p.nombre.replace(/ \(.*\)$/, "") + ", " + (ruta.pueblo || "Tenerife"))}&travelmode=walking">🧭 Cómo llegar (Google)</a>
            <button class="btn" data-fijar="${p.id}">📌 Fijar aquí</button>
            ${correcciones[p.id] ? `<button class="btn" data-quitar="${p.id}">Quitar corrección</button>` : ""}
          </div>
        </div>` : ""}
      </li>`;
    }).join("");
  }

  function marcarVista(id, si) {
    if (si) vistas.add(id); else vistas.delete(id);
    guardar("ruta-vistas", [...vistas]);
    reordenar(false);
  }

  $("#paradas").addEventListener("click", e => {
    const t = e.target.closest("[data-abrir],[data-oir],[data-fijar],[data-quitar],[data-visto]"); if (!t) return;
    if (t.dataset.abrir) abrir(abierta === t.dataset.abrir ? null : t.dataset.abrir, false);
    else if (t.dataset.visto) marcarVista(t.dataset.visto, !vistas.has(t.dataset.visto));
    else if (t.dataset.oir) escuchar(t.dataset.oir);
    else if (t.dataset.fijar) fijar(t.dataset.fijar);
    else if (t.dataset.quitar) { delete correcciones[t.dataset.quitar]; guardar("ruta-correcciones", correcciones); reordenar(false); }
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
    reordenar(false);
  }

  // ---------- Voz ----------
  const hayVoz = "speechSynthesis" in window;
  let voces = [];
  const cargarVoces = () => { try { voces = speechSynthesis.getVoices(); } catch (e) {} };
  if (hayVoz) { cargarVoces(); speechSynthesis.onvoiceschanged = cargarVoces; }
  const vozEs = () => voces.find(v => /^es[-_]ES/i.test(v.lang)) || voces.find(v => /^es/i.test(v.lang));

  const texto = p => `${p.nombre}. ${p.historia} Qué mirar. ${p.mirar}${p.curso ? " Enlace con el curso. " + p.curso : ""}`;

  function mostrarRepro(p) {
    activa = p.id;
    $("#reproductor").hidden = false;
    $("#repro-num").textContent = vistas.has(p.id) ? "✓" : numero(p);
    $("#repro-nombre").textContent = p.nombre;
    $("#repro-dist").textContent = yo ? fmt(distancia(yo, pos(p))) : "";
    refrescarIconos();
  }

  function escuchar(id, alAcabar) {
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
      if (k === frases.length - 1) u.onend = () => { hablando = false; $("#btn-play").textContent = "▶"; if (alAcabar) alAcabar(); };
      speechSynthesis.speak(u);
    });
    hablando = true; $("#btn-play").textContent = "❚❚";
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
      const nueva = !yo;
      yo = [g.coords.latitude, g.coords.longitude];
      if (!marcaYo) {
        marcaYo = L.marker(yo, { icon: L.divIcon({ className: "", html: '<div class="yo"></div>', iconSize: [18, 18], iconAnchor: [9, 9] }), zIndexOffset: 1000 }).addTo(mapa);
        circuloYo = L.circle(yo, { radius: g.coords.accuracy, color: "#1a73e8", weight: 1, fillOpacity: .08 }).addTo(mapa);
      } else { marcaYo.setLatLng(yo); circuloYo.setLatLng(yo).setRadius(g.coords.accuracy); }
      if (primera && centrar) { mapa.setView(yo, 17); }
      primera = false;
      const pend = ordenActual.filter(p => !vistas.has(p.id));
      if (pend.length) {
        const mas = pend.map(p => ({ p, d: distancia(yo, pos(p)) })).sort((a, b) => a.d - b.d)[0];
        estado(`Precisión ±${Math.round(g.coords.accuracy)} m · Pendiente más cercana: ${mas.p.nombre}, a ${fmt(mas.d)}`);
      } else estado(`Precisión ±${Math.round(g.coords.accuracy)} m · Has visto todas las paradas.`);
      if (activa) $("#repro-dist").textContent = fmt(distancia(yo, pos(ruta.paradas.find(x => x.id === activa))));
      if (nueva && desdeYo) { reordenar(false); estado("Ruta reorganizada desde donde estás."); }
      if (paseo) comprobarLlegada();
      if (!abierta || paseo) pintarLista();
    }, err => {
      estado(err.code === 1 ? "Sin permiso de ubicación. Actívalo en los ajustes del navegador para esta web." : "No se pudo obtener la posición. Prueba al aire libre.");
      vigilancia = null;
    }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 });
  }

  function comprobarLlegada() {
    if (hablando) return;
    const cerca = ordenActual.find(p => !vistas.has(p.id) && !sonadas.has(p.id) && distancia(yo, pos(p)) <= RADIO);
    if (!cerca) return;
    sonadas.add(cerca.id);
    try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {}
    abierta = cerca.id;
    pintarLista();
    // Al terminar el audio, la parada queda como vista y la ruta se recalcula.
    escuchar(cerca.id, () => { if (paseo) { desdeYo = true; marcarVista(cerca.id, true); } });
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
      estado("Modo paseo: te leeré cada parada al llegar y la marcaré como vista.");
    } else { mantenerPantalla(false); estado("Modo paseo desactivado."); }
  });

  // ---------- Corregir puntos arrastrándolos ----------
  function pintarCorrecciones() {
    const ids = Object.keys(correcciones);
    $("#correcciones").hidden = !editar;
    $("#corr-texto").value = ids.length
      ? ids.map(id => { const p = RUTAS.flatMap(r => r.paradas).find(x => x.id === id); return `${p ? p.nombre : id}: ${correcciones[id].join(", ")}`; }).join("\n")
      : "Todavía no has movido ningún punto.";
  }
  $("#btn-editar").addEventListener("click", e => {
    editar = !editar;
    e.currentTarget.setAttribute("aria-pressed", editar);
    pintarMapa(false); pintarCorrecciones();
    estado(editar ? "Arrastra cada número hasta su sitio real. Pulsa otra vez «Corregir puntos» al terminar." : "Corrección terminada.");
  });
  $("#btn-copiar").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("#corr-texto").value); estado("Copiado. Pégalo en el chat y lo dejo fijo para todos."); }
    catch (e) { $("#corr-texto").select(); estado("Selecciona el texto y cópialo a mano."); }
  });

  window.addEventListener("hashchange", () => { const id = location.hash.slice(1); if (id && id !== ruta.id && RUTAS.some(r => r.id === id)) cambiarRuta(id); });

  pintarRutas(); reordenar(true); pintarCorrecciones();
})();
