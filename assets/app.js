// Plantilla "Pack negocio local" — lógica compartida por todas las páginas.
// 1. Pinta al instante con los datos de config.js (window.NEGOCIO).
// 2. Si hay hoja de Google Sheets, la lee y vuelve a pintar con lo que
//    haya cambiado el dueño. Si la hoja falla, usa la última copia buena
//    guardada en el navegador y, si no hay, config.js.
{
  const N = window.NEGOCIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const euro = (n) => { const v = Number(n); return (Number.isInteger(v) ? v : v.toFixed(2).replace(".", ",")) + " €"; };
  const wa = (txt) => `https://wa.me/${N.whatsapp}?text=${encodeURIComponent(txt)}`;
  const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const sinTildes = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();

  const ICON = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.6-.4Z"/></svg>',
    tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9Z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    aviso: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 7v6M12 16.5v.5"/></svg>',
  };

  // --- Lectura de la hoja (CSV publicado de Google Sheets) ---------------
  function parseCSV(text) {
    const rows = []; let row = [], cell = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
      else if (c === '"') q = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
      else cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    const [head, ...body] = rows.filter((r) => r.some((x) => x.trim()));
    if (!head) return [];
    const keys = head.map(sinTildes);
    return body.map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? "").trim()])));
  }

  // Cada pestaña se convierte y se valida; si no sirve, devuelve null.
  const HORA = /^([01]?\d|2[0-3])[:.]([0-5]\d)$/;
  const hora = (s) => { const m = HORA.exec(s); return m ? m[1].padStart(2, "0") + ":" + m[2] : null; };
  const LECTORES = {
    servicios(filas) {
      const lista = filas.map((s) => ({
        categoria: s.categoria, servicio: s.servicio, descripcion: s.descripcion || "",
        minutos: parseInt(s.minutos, 10) || 0,
        precio: Number(String(s.precio).replace(",", ".").replace(/[^\d.]/g, "")),
      })).filter((s) => s.categoria && s.servicio && Number.isFinite(s.precio) && s.precio > 0);
      return lista.length ? lista : null;
    },
    horario(filas) {
      const porDia = new Map();
      for (const f of filas) {
        const d = DIAS.findIndex((x) => sinTildes(x) === sinTildes(f.dia));
        if (d < 0) continue;
        const vacio = !f.abre && !f.cierra;
        const a = hora(f.abre), c = hora(f.cierra);
        if (!vacio && !(a && c && a < c)) return null; // hora mal escrita o media fila
        porDia.set(d, vacio ? null : [a, c]);
      }
      if (porDia.size !== 7) return null; // los 7 días o nada: evita horarios a medias
      // Agrupa días seguidos con el mismo horario (empezando en lunes).
      const orden = [1, 2, 3, 4, 5, 6, 0], grupos = [];
      for (const d of orden) {
        const h = porDia.get(d), ult = grupos[grupos.length - 1];
        if (ult && JSON.stringify(ult.h) === JSON.stringify(h)) ult.d.push(d);
        else grupos.push({ d: [d], h });
      }
      const cap = (s) => s[0].toUpperCase() + s.slice(1);
      return grupos.map((g) => ({
        ...g,
        dias: g.d.length === 1 ? cap(DIAS[g.d[0]]) : g.d.length === 2 ? `${cap(DIAS[g.d[0]])} y ${DIAS[g.d[1]]}` : `${cap(DIAS[g.d[0]])} a ${DIAS[g.d.at(-1)]}`,
      }));
    },
    datos(filas) {
      const CAMPOS = { telefono: "telefono", whatsapp: "whatsapp", direccion: "direccion", instagram: "instagram", lema: "lema", aviso: "aviso" };
      const out = {};
      for (const f of filas) {
        const k = CAMPOS[sinTildes(f.campo)];
        if (!k) continue;
        let v = f.valor ?? "";
        if (k === "whatsapp") v = v.replace(/\D/g, "");
        if (k === "instagram") v = v.replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/$/, "");
        if (v || k === "aviso") out[k] = v; // el aviso vacío sirve para quitarlo
      }
      return Object.keys(out).length ? out : null;
    },
  };

  const guardar = (k, v) => { try { localStorage.setItem("pack:" + k, JSON.stringify(v)); } catch {} };
  const recuperar = (k) => { try { return JSON.parse(localStorage.getItem("pack:" + k)); } catch { return null; } };

  async function leerPestana(k) {
    const url = N.hoja?.[k];
    if (!url) return null;
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 5000);
      const res = await fetch(url, { cache: "no-store", signal: ctl.signal });
      clearTimeout(t);
      if (res.ok) {
        const v = LECTORES[k](parseCSV(await res.text()));
        if (v) { guardar(k, v); return v; }
      }
    } catch { /* sin conexión o hoja rota */ }
    return recuperar(k); // última copia buena, o null → config.js
  }

  async function cargarHoja() {
    const [servicios, horario, datos] = await Promise.all(["servicios", "horario", "datos"].map(leerPestana));
    if (servicios) N.servicios = servicios;
    if (horario) N.horario = horario;
    if (datos) Object.assign(N, datos);
  }

  // --- Pintado --------------------------------------------------------------
  function iconos() {
    const r = document.documentElement.style;
    r.setProperty("--base", N.colores.base);
    r.setProperty("--acento", N.colores.acento);
    r.setProperty("--claro", N.colores.claro);
    $$("[data-icon]").forEach((el) => {
      const k = el.hasAttribute("data-reserva") && N.reservaUrl ? "cal" : el.dataset.icon;
      el.insertAdjacentHTML("afterbegin", ICON[k] || "");
    });
    document.title = document.title.replace("{nombre}", N.nombre);
  }

  // Se puede llamar varias veces: solo cambia textos y enlaces.
  function rellenar() {
    $$("[data-n]").forEach((el) => { el.textContent = N[el.dataset.n] ?? ""; });
    $$("[data-wa]").forEach((el) => { el.href = wa(el.dataset.wa.replace("{nombre}", N.nombre)); });
    $$("[data-href]").forEach((el) => {
      const k = el.dataset.href;
      el.href = k === "tel" ? "tel:" + N.telefono.replace(/\s/g, "") : k === "ig" ? "https://instagram.com/" + N.instagram : N[k];
    });
    // Si el negocio ya tiene reservas online (Booksy, PideCita…), los botones de cita van ahí.
    if (N.reservaUrl) $$("[data-reserva]").forEach((el) => {
      el.href = N.reservaUrl;
      const lbl = el.querySelector(".lbl");
      if (lbl) lbl.textContent = el.dataset.reserva || "Reservar cita online";
    });
    $$("[data-ig]").forEach((el) => { el.hidden = !N.instagram; });
    // La nota "datos ficticios" solo sale en la demo de ejemplo.
    $$(".ejemplo").forEach((el) => { el.hidden = !N.demo; });
  }

  function pintarAviso() {
    const pagina = document.body.dataset.page;
    if (pagina !== "web" && pagina !== "carta") return;
    let el = $(".aviso");
    if (!N.aviso) { el?.remove(); return; }
    if (!el) {
      el = document.createElement("div");
      el.className = "aviso";
      el.setAttribute("role", "status");
      const nav = $("header.nav");
      nav ? nav.after(el) : document.body.prepend(el);
    }
    el.innerHTML = `<div class="wrap">${ICON.aviso}<span>${esc(N.aviso)}</span></div>`;
  }

  const minutos = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  function estadoAhora(ahora = new Date()) {
    const dia = ahora.getDay(), min = ahora.getHours() * 60 + ahora.getMinutes();
    const tramo = (d) => N.horario.find((t) => t.d.includes(d));
    const hoy = tramo(dia);
    if (hoy?.h && min >= minutos(hoy.h[0]) && min < minutos(hoy.h[1])) return { abierto: true, texto: `Abierto ahora · cierra a las ${hoy.h[1]}` };
    if (hoy?.h && min < minutos(hoy.h[0])) return { abierto: false, texto: `Cerrado · abre hoy a las ${hoy.h[0]}` };
    for (let i = 1; i <= 7; i++) {
      const d = (dia + i) % 7, t = tramo(d);
      if (t?.h) return { abierto: false, texto: `Cerrado · abre ${i === 1 ? "mañana" : "el " + DIAS[d]} a las ${t.h[0]}` };
    }
    return { abierto: false, texto: "Cerrado" };
  }
  function pintarEstado() {
    const el = $("[data-estado]");
    if (!el) return;
    const e = estadoAhora();
    el.innerHTML = `<span class="dot${e.abierto ? "" : " off"}"></span>${esc(e.texto)}`;
  }
  function pintarHorario() {
    const el = $("[data-horario]");
    if (!el) return;
    const hoy = new Date().getDay();
    el.innerHTML = N.horario.map((t) =>
      `<tr class="${t.d.includes(hoy) ? "hoy" : ""}"><td>${esc(t.dias)}</td><td>${t.h ? esc(t.h[0] + " – " + t.h[1]) : "Cerrado"}</td></tr>`).join("");
  }

  function agrupar(lista) {
    const m = new Map();
    for (const s of lista) {
      if (!m.has(s.categoria)) m.set(s.categoria, []);
      m.get(s.categoria).push(s);
    }
    return m;
  }
  function pintarServicios() {
    const el = $("[data-servicios]");
    if (!el) return N.servicios;
    const reservable = el.hasAttribute("data-reservable");
    const tag = reservable ? 'button type="button"' : "div", cierre = reservable ? "button" : "div";
    el.innerHTML = [...agrupar(N.servicios)].map(([cat, items]) => `
      <section class="cat"><h3>${esc(cat)}</h3>
        ${items.map((s) => `
          <${tag} class="item" data-serv="${esc(s.servicio)}">
            <span><b>${esc(s.servicio)}</b></span>
            <span class="precio">${s.suplemento ? "+" : ""}${esc(euro(s.precio))}</span>
            <span class="det">${esc(s.descripcion)}${s.minutos ? " · " + esc(s.minutos) + " min" : ""}</span>
          </${cierre}>`).join("")}
      </section>`).join("");
    el.removeAttribute("aria-busy");
    return N.servicios;
  }

  function pintarTodo() { rellenar(); pintarAviso(); pintarEstado(); pintarHorario(); }

  // 1) Al instante, con config.js (o la última copia de la hoja).
  iconos();
  const hayHoja = Object.values(N.hoja || {}).some(Boolean);
  if (hayHoja) {
    for (const k of ["horario", "datos"]) { const v = recuperar(k); if (v) k === "datos" ? Object.assign(N, v) : (N.horario = v); }
  }
  pintarTodo();
  // La carta espera a la hoja para no enseñar precios viejos un segundo.
  if (hayHoja) $("[data-servicios]")?.setAttribute("aria-busy", "true");
  else pintarServicios();

  // 2) Con la hoja del dueño, si la hay. "listo" resuelve con los servicios ya pintados.
  const listo = hayHoja ? cargarHoja().then(() => { pintarTodo(); return pintarServicios(); }) : Promise.resolve(N.servicios);

  window.PACK = { N, $, $$, esc, euro, wa, ICON, estadoAhora, listo };
  setInterval(pintarEstado, 60000);
}
