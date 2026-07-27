    /* ============================================================
   SCRIPT.JS — Lógica del sitio (carrusel, tarjetas, ficha modal)
   No deberías necesitar tocar este archivo para editar textos:
   eso se hace en data.js. Este archivo solo "dibuja" los datos.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  renderCarousel();
  renderMainCast();
  renderSecondaryCast();
  setupModal();
});

/* ---------- Utilidad: crea el HTML de una tarjeta "pase de backstage" ---------- */
function passCardHTML(p) {
  return `
    <article class="pass-card" data-color="${p.color}" data-id="${p.id}" tabindex="0" role="button" aria-label="Ver ficha de ${p.nombre}">
      <div class="pass-card__perf"></div>
      <div class="pass-card__photo">
        <img src="${p.imagen}" alt="Retrato de ${p.nombre}" loading="lazy">
      </div>
      <div class="pass-card__body">
        <div class="pass-card__role">${p.rol}</div>
        <div class="pass-card__name">${p.alias}</div>
        <div class="pass-card__barcode"></div>
        <div class="pass-card__id">ID // KUROSHIO-${p.id.toUpperCase()}</div>
      </div>
    </article>
  `;
}

/* ---------- Utilidad: crea el HTML de una tarjeta secundaria (hover swap) ---------- */
function hoverCardHTML(p) {
  return `
    <article class="hover-card" data-id="${p.id}" tabindex="0" role="button" aria-label="Ver ficha de ${p.nombre}">
      <img class="img-base" src="${p.imagen}" alt="Retrato de ${p.nombre}" loading="lazy">
      <img class="img-alt" src="${p.imagenHover}" alt="Retrato alternativo de ${p.nombre}" loading="lazy">
      <div class="hover-card__label">
        <div class="role">${p.rol}</div>
        <div class="name">${p.alias}</div>
      </div>
    </article>
  `;
}

/* ---------- 1. Carrusel de personajes principales (solo index.html) ---------- */
function renderCarousel() {
  const track = document.querySelector("[data-carousel-track]");
  if (!track) return; // esta página no tiene carrusel

  track.innerHTML = PERSONAJES_PRINCIPALES.map(passCardHTML).join("");

  const dotsWrap = document.querySelector("[data-carousel-dots]");
  const prevBtn = document.querySelector("[data-carousel-prev]");
  const nextBtn = document.querySelector("[data-carousel-next]");
  const cards = track.querySelectorAll(".pass-card");

  dotsWrap.innerHTML = PERSONAJES_PRINCIPALES
    .map((_, i) => `<button class="carousel__dot${i === 0 ? " is-active" : ""}" data-dot="${i}" aria-label="Ir a personaje ${i + 1}"></button>`)
    .join("");

  let index = 0;

  function update() {
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap || 0);
    track.style.transform = `translateX(${-(cardWidth + gap) * index}px)`;
    dotsWrap.querySelectorAll(".carousel__dot").forEach((d, i) => d.classList.toggle("is-active", i === index));
  }

  function go(delta) {
    const max = cards.length - 1;
    index = Math.max(0, Math.min(max, index + delta));
    update();
  }

  prevBtn.addEventListener("click", () => go(-1));
  nextBtn.addEventListener("click", () => go(1));
  dotsWrap.querySelectorAll(".carousel__dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      index = Number(dot.dataset.dot);
      update();
    });
  });
  window.addEventListener("resize", update);

  // Abrir ficha al hacer click en una tarjeta del carrusel
  cards.forEach((card) => {
    card.addEventListener("click", () => openCharacterModal(card.dataset.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCharacterModal(card.dataset.id); }
    });
  });
}

/* ---------- 2. Grid de 4 personajes principales (solo personajes.html) ---------- */
function renderMainCast() {
  const grid = document.querySelector("[data-cast-main]");
  if (!grid) return;

  grid.innerHTML = PERSONAJES_PRINCIPALES.map(passCardHTML).join("");
  grid.querySelectorAll(".pass-card").forEach((card) => {
    card.addEventListener("click", () => openCharacterModal(card.dataset.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCharacterModal(card.dataset.id); }
    });
  });
}

/* ---------- 3. Grid de 4 personajes secundarios con hover swap (solo personajes.html) ---------- */
function renderSecondaryCast() {
  const grid = document.querySelector("[data-cast-secondary]");
  if (!grid) return;

  grid.innerHTML = PERSONAJES_SECUNDARIOS.map(hoverCardHTML).join("");
  grid.querySelectorAll(".hover-card").forEach((card) => {
    card.addEventListener("click", () => openCharacterModal(card.dataset.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCharacterModal(card.dataset.id); }
    });
  });
}

/* ---------- 4. Modal / ficha de personaje ---------- */
function setupModal() {
  const overlay = document.querySelector("[data-modal-overlay]");
  if (!overlay) return;

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeCharacterModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCharacterModal();
  });
  overlay.querySelector("[data-modal-close]").addEventListener("click", closeCharacterModal);
}

function openCharacterModal(id) {
  const overlay = document.querySelector("[data-modal-overlay]");
  if (!overlay) return;
  const p = TODOS_LOS_PERSONAJES.find((c) => c.id === id);
  if (!p) return;

  overlay.querySelector("[data-modal-photo]").src = p.imagen;
  overlay.querySelector("[data-modal-photo]").alt = `Retrato de ${p.nombre}`;
  overlay.querySelector("[data-modal-role]").textContent = p.rol;
  overlay.querySelector("[data-modal-name]").textContent = `${p.nombre} 「${p.alias}」`;
  overlay.querySelector("[data-modal-quote]").textContent = `“${p.frase}”`;
  overlay.querySelector("[data-modal-desc]").textContent = p.descripcion;
  overlay.querySelector("[data-modal-edad]").textContent = p.edad;
  overlay.querySelector("[data-modal-habilidad]").textContent = p.habilidad;

  overlay.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closeCharacterModal() {
  const overlay = document.querySelector("[data-modal-overlay]");
  if (!overlay) return;
  overlay.classList.remove("is-open");
  document.body.style.overflow = "";
}