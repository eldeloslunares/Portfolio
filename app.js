/* ==========================================================================
   Juan Espinosa — Portafolio Fotográfico
   Configuración centralizada de capítulos, fotografías y navegación SPA.
   Para agregar o actualizar tus fotografías, edita el objeto PORTFOLIO_DATA.
   ========================================================================== */

const PROFILE_ASSETS = {
  portrait: {
    src: "./assets/img/perfil/perfil-principal.jpg",
    alt: "Retrato de Juan Espinosa",
    caption: "Juan Espinosa — Cartagena / Santiago"
  },
  horizon: {
    src: "./assets/img/perfil/perfil-horizonte.jpg",
    alt: "Juan Espinosa mirando el horizonte",
    caption: "Archivo en constante movimiento"
  }
};

const PORTFOLIO_DATA = {
  arquitectura: {
    slug: "arquitectura",
    title: "Arquitectura",
    shortCode: "Serie 01",
    description:
      "Un ejercicio de observación sobre cómo dialogan las líneas, los volúmenes y las sombras. Me interesa descubrir el ritmo oculto en las edificaciones y cómo la luz del momento transforma la estructura en geometría.",
    cover: "./assets/img/arquitectura/arq-001.webp",
    photos: [
      {
        src: "./assets/img/arquitectura/arq-001.webp",
        title: "Balcones y ritmo",
        location: "Santiago, Chile",
        year: "2026"
      },
      {
        src: "./assets/img/arquitectura/arq-002.webp",
        title: "Óculo de concreto",
        location: "Santiago, Chile",
        year: "2026"
      },
      {
        src: "./assets/img/arquitectura/arq-003.webp",
        title: "Fachada y sombra",
        location: "Santiago, Chile",
        year: "2025"
      },
      {
        src: "./assets/img/arquitectura/arq-004.webp",
        title: "Geometría vertical",
        location: "Santiago, Chile",
        year: "2025"
      }
    ]
  },
  urbano: {
    slug: "urbano",
    title: "Urbano",
    shortCode: "Serie 02",
    description:
      "La ciudad en movimiento y sus pequeñas pausas. Aquí reúno escenas donde el entorno y las personas interactúan de manera espontánea, buscando momentos breves que hablan por sí solos.",
    cover: "./assets/img/urbano/urb-01.jpg",
    photos: [
      {
        src: "./assets/img/urbano/urb-01.jpg",
        title: "Pausa en la plaza",
        location: "Santiago, Chile",
        year: "2026"
      },
      {
        src: "./assets/img/urbano/urb-02.jpg",
        title: "Paso cotidiano",
        location: "Santiago, Chile",
        year: "2026"
      },
      {
        src: "./assets/img/urbano/urb-03.jpg",
        title: "Luz de tarde",
        location: "Santiago, Chile",
        year: "2025"
      },
      {
        src: "./assets/img/urbano/urb-04.jpg",
        title: "Silencio en la calle",
        location: "Santiago, Chile",
        year: "2025"
      }
    ]
  },
  naturaleza: {
    slug: "naturaleza",
    title: "Naturaleza",
    shortCode: "Serie 03",
    description:
      "Una mirada más cercana y pausada hacia lo orgánico. Me enfoco en cómo la luz juega con el ambiente, resaltando texturas, colores y la belleza silenciosa de nuestro entorno.",
    cover: "./assets/img/naturaleza/nat-01.jpg",
    photos: [
      {
        src: "./assets/img/naturaleza/nat-01.jpg",
        title: "Campanas blancas",
        location: "Chile",
        year: "2026"
      },
      {
        src: "./assets/img/naturaleza/nat-02.jpg",
        title: "Textura botánica",
        location: "Chile",
        year: "2025"
      },
      {
        src: "./assets/img/naturaleza/nat-03.jpg",
        title: "Luz entre hojas",
        location: "Chile",
        year: "2025"
      },
      {
        src: "./assets/img/naturaleza/nat-04.jpg",
        title: "Calma orgánica",
        location: "Chile",
        year: "2025"
      }
    ]
  },
  paisaje: {
    slug: "paisaje",
    title: "Paisaje",
    shortCode: "Serie 04",
    description:
      "Amplitud, atmósfera y perspectiva. Fotografías que celebran la escala del planeta y esos instantes en los que la luz natural redefine por completo un horizonte.",
    cover: "./assets/img/paisaje/pai-01.jpg",
    photos: [
      {
        src: "./assets/img/paisaje/pai-01.jpg",
        title: "Horizonte al ocaso",
        location: "Santiago, Chile",
        year: "2026"
      },
      {
        src: "./assets/img/paisaje/pai-02.jpg",
        title: "Costa y niebla",
        location: "Litoral, Chile",
        year: "2025"
      },
      {
        src: "./assets/img/paisaje/pai-03.jpg",
        title: "Cordillera en pausa",
        location: "Chile",
        year: "2025"
      },
      {
        src: "./assets/img/paisaje/pai-04.jpg",
        title: "Última luz",
        location: "Chile",
        year: "2025"
      }
    ]
  }
};

const CHAPTER_KEYS = ["arquitectura", "urbano", "naturaleza", "paisaje"];

// Estado del Lightbox
let lightboxPhotos = [];
let lightboxIndex = 0;

// Elementos del DOM
const appEl = document.getElementById("app");
const dropdown = document.getElementById("portfolioDropdown");
const dropdownTrigger = document.getElementById("dropdownTrigger");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");
const mobileSubmenuToggle = document.getElementById("mobileSubmenuToggle");
const mobileSubmenu = document.getElementById("mobileSubmenu");
const backToTopBtn = document.getElementById("backToTop");

const lightboxEl = document.getElementById("lightbox");
const lightboxStage = document.getElementById("lightboxStage");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxMeta = document.getElementById("lightboxMeta");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

/* ==========================================================================
   Vistas HTML
   ========================================================================== */
function renderContactSheet(chapterKey) {
  const chapter = PORTFOLIO_DATA[chapterKey];
  const previewPhotos = chapter.photos.slice(0, 4);

  return `
    <article class="contact-sheet">
      <div class="sheet-header">
        <span>HOJA DE CONTACTO — ${chapter.shortCode.toUpperCase()}</span>
        <span>${chapter.title.toUpperCase()}</span>
      </div>
      <div class="sheet-grid">
        <img src="./assets/svg/crosshair.svg" alt="" class="sheet-crosshair" aria-hidden="true" />
        ${previewPhotos
          .map(
            (photo, idx) => `
          <button type="button" class="sheet-thumb" data-open-chapter="${chapterKey}" data-photo-index="${idx}" aria-label="Ampliar ${photo.title}">
            <img src="${photo.src}" alt="${photo.title}" loading="lazy" />
            <span class="sheet-frame-num">0${idx + 1}</span>
          </button>
        `
          )
          .join("")}
      </div>
      <div class="sheet-footer">
        <a href="#${chapter.slug}" class="btn-link" data-route="${chapter.slug}">
          Ver galería ${chapter.title}
          <span class="arrow-blue" aria-hidden="true">→</span>
        </a>
        <img src="./assets/svg/arrow-organic.svg" alt="" class="doodle-arrow" aria-hidden="true" />
      </div>
    </article>
  `;
}

function renderInicio() {
  return `
    <section class="section">
      <div class="container hero-grid">
        <div class="hero-sidebar">
          <div>
            <div class="eyebrow-note">
              <span>Me presento</span>
              <img src="./assets/svg/star-doodle.svg" alt="" class="doodle-star" aria-hidden="true" />
            </div>
            <h1 class="display-title">Juan Espinosa</h1>
            <p class="lead-text">
              Soy Juan Espinosa, fotógrafo colombiano radicado en Chile. Este espacio es mi archivo personal: una búsqueda constante de geometría, patrones y momentos cotidianos que hablan por sí solos.
            </p>
            <p class="body-text">
              Mi relación con la fotografía comenzó en pandemia, durante mis años de universidad. Lo que empezó como una curiosidad intuitiva hacia las artes, se transformó de manera autodidacta en mi forma favorita de observar el mundo.
            </p>
            <p class="body-text">
              Nacido en Cartagena de Indias y hoy recorriendo las calles de Chile, disparo buscando ese punto exacto donde la luz del momento y la estructura se encuentran. Si al recorrer esta galería sientes una pausa o un poco de satisfacción visual, el objetivo está cumplido.
            </p>
          </div>

          <div class="archive-index">
            <p class="archive-index-label">CAPÍTULOS DEL ARCHIVO</p>
            <ul class="archive-list">
              ${CHAPTER_KEYS.map((key) => {
                const c = PORTFOLIO_DATA[key];
                return `
                  <li>
                    <a href="#${c.slug}" data-route="${c.slug}">
                      <span>${c.title}</span>
                      <span class="chapter-tag">${c.shortCode}</span>
                    </a>
                  </li>
                `;
              }).join("")}
            </ul>
          </div>

          <div class="hero-meta-row">
            <a href="#portafolio" class="btn-link" data-route="portafolio">
              Explorar archivo completo
              <span class="arrow-blue" aria-hidden="true">→</span>
            </a>
            <span class="hero-location">Cartagena — Santiago // 2026</span>
          </div>
        </div>

        <div class="contact-sheets-pair">
          ${renderContactSheet("arquitectura")}
          ${renderContactSheet("urbano")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container split-grid">
        <figure class="framed-photo">
          <img src="${PROFILE_ASSETS.portrait.src}" alt="${PROFILE_ASSETS.portrait.alt}" loading="lazy" />
          <figcaption class="framed-caption">
            <span>Detrás del lente</span>
            <span>Geometría &amp; Luz</span>
          </figcaption>
        </figure>

        <div>
          <div class="eyebrow-note"><span>Detrás del lente</span></div>
          <h2 class="section-title">Geometría &amp; Luz</h2>
          <p class="editorial-quote">
            “Me obsesiona encontrar patrones y figuras que jueguen entre sí. La arquitectura y la calle siempre están componiendo cuadros; mi trabajo es simplemente detenerme a verlos.”
          </p>
          <div style="margin-top: 1.75rem;">
            <a href="#sobre-mi" class="btn-action" data-route="sobre-mi">Leer más sobre mí</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="eyebrow-note"><span>Portafolio</span></div>
        <h2 class="section-title">Cuatro capítulos</h2>
        <p class="lead-text">
          A veces, toda una historia cabe en una línea, una sombra y un segundo de silencio.
        </p>

        <div class="chapters-grid" style="margin-top: 2rem;">
          ${CHAPTER_KEYS.map((key) => renderChapterCard(PORTFOLIO_DATA[key])).join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <p class="editorial-quote" style="margin-bottom: 2.5rem;">
          “Don't downgrade your dreams to match your reality, upgrade your faith to match your vision.”
        </p>
        ${renderContactBand(
          "¡Conversemos!",
          "Si alguna fotografía resonó contigo, tienes en mente una colaboración creativa o simplemente quieres saludar, mi bandeja siempre está abierta.",
          "Contáctame"
        )}
      </div>
    </section>
  `;
}

function renderSobreMi() {
  return `
    <section class="section">
      <div class="container split-grid">
        <div>
          <div class="eyebrow-note">
            <span>Sobre mí</span>
            <img src="./assets/svg/star-doodle.svg" alt="" class="doodle-star" aria-hidden="true" />
          </div>
          <h1 class="display-title">¿Quién soy?</h1>
          <p class="lead-text">
            Soy colombiano, nacido en Cartagena de Indias, y actualmente vivo en Chile. Mi acercamiento a la fotografía no vino desde una academia, sino desde la curiosidad: en plena pandemia, mientras estudiaba en la universidad, empecé a notar una inclinación muy fuerte hacia lo visual y las artes.
          </p>
          <p class="body-text">
            Comencé fotografiando arquitectura, aprendiendo a mi ritmo y de forma autodidacta, hasta que la cámara dejó de ser un pasatiempo para convertirse en una necesidad creativa.
          </p>
          <p class="body-text">
            Hoy mi mirada se mueve principalmente entre la fotografía arquitectónica y la de calle. Más que buscar una foto perfecta, persigo esa sensación de satisfacción visual al encontrar el balance entre la geometría y la luz: esos patrones inesperados, las figuras que conversan entre sí o las escenas urbanas donde el entorno y las personas crean una historia sin palabras.
          </p>
          <p class="body-text">
            Este espacio es mi carta de presentación y un archivo vivo de cómo observo el mundo. Si al recorrerlo encuentras una pausa o un detalle que te haga detenerte, el objetivo está cumplido.
          </p>
          <div style="margin-top: 1.75rem;">
            <a href="#portafolio" class="btn-action" data-route="portafolio">Ver mi trabajo</a>
          </div>
        </div>

        <figure class="framed-photo">
          <img src="${PROFILE_ASSETS.portrait.src}" alt="${PROFILE_ASSETS.portrait.alt}" />
          <figcaption class="framed-caption">
            <span>Juan Espinosa</span>
            <span>@eldeloslunares_</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${renderContactBand(
          "¡Conversemos!",
          "Si alguna fotografía resonó contigo, tienes en mente una colaboración creativa o simplemente quieres saludar, mi bandeja siempre está abierta.",
          "¡Conectemos!"
        )}
      </div>
    </section>
  `;
}

function renderPortafolio() {
  return `
    <section class="section">
      <div class="container">
        <div class="eyebrow-note">
          <span>Mi trabajo</span>
          <img src="./assets/svg/star-doodle.svg" alt="" class="doodle-star" aria-hidden="true" />
        </div>
        <h1 class="display-title">Portafolio</h1>
        <p class="lead-text">
          La fotografía se ha convertido en mi manera de ordenar el mundo y prestar atención a lo que normalmente pasa desapercibido. En este espacio he dividido mi mirada en cuatro capítulos — arquitectura, urbano, naturaleza y paisaje — que reflejan cómo me relaciono con los lugares que habito y recorro.
        </p>
        <p class="body-text">
          En cada disparo persigo el mismo equilibrio: ese punto preciso donde la geometría, los patrones y la luz del momento conversan entre sí hasta crear una escena que habla por sí sola.
        </p>

        ${renderChapterTabs("portafolio")}

        <div class="chapters-grid">
          ${CHAPTER_KEYS.map((key) => renderChapterCard(PORTFOLIO_DATA[key])).join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${renderContactBand(
          "Sigamos en contacto",
          "Este archivo está en constante movimiento y siempre abierto a nuevas perspectivas. Si te gustaría intercambiar ideas o construir algún proyecto visual juntos, conversemos.",
          "Contáctame"
        )}
      </div>
    </section>
  `;
}

function renderChapter(chapterKey) {
  const chapter = PORTFOLIO_DATA[chapterKey];

  return `
    <section class="section">
      <div class="container">
        <div class="eyebrow-note">
          <span>${chapter.shortCode}</span>
          <img src="./assets/svg/star-doodle.svg" alt="" class="doodle-star" aria-hidden="true" />
        </div>
        <h1 class="display-title">${chapter.title}</h1>
        <p class="lead-text">${chapter.description}</p>

        ${renderChapterTabs(chapterKey)}

        <div class="gallery-grid">
          ${chapter.photos
            .map(
              (photo, idx) => `
            <button type="button" class="gallery-item" data-open-chapter="${chapterKey}" data-photo-index="${idx}">
              <div class="gallery-photo-wrap">
                <img src="${photo.src}" alt="${photo.title}" loading="lazy" />
              </div>
              <div class="gallery-caption">
                <span class="gallery-caption-title">${photo.title}</span>
                <span class="gallery-caption-meta">${photo.location} · ${photo.year}</span>
              </div>
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${renderContactBand(
          "Sigamos en contacto",
          "Este archivo está en constante movimiento y siempre abierto a nuevas perspectivas. Si te gustaría intercambiar ideas o construir algún proyecto visual juntos, conversemos.",
          "Contáctame"
        )}
      </div>
    </section>
  `;
}

function renderContacto() {
  return `
    <section class="section">
      <div class="container split-grid" style="align-items: start;">
        <div>
          <div class="eyebrow-note">
            <span>Contacto</span>
            <img src="./assets/svg/star-doodle.svg" alt="" class="doodle-star" aria-hidden="true" />
          </div>
          <h1 class="display-title">Contáctame aquí</h1>
          <p class="lead-text">
            Si alguna fotografía resonó contigo, tienes en mente una colaboración creativa o simplemente quieres saludar, mi bandeja siempre está abierta.
          </p>

          <figure class="framed-photo landscape" style="margin: 1.75rem 0;">
            <img src="${PROFILE_ASSETS.horizon.src}" alt="${PROFILE_ASSETS.horizon.alt}" />
            <figcaption class="framed-caption">
              <span>@eldeloslunares_</span>
              <span>Santiago, Chile</span>
            </figcaption>
          </figure>
        </div>

        <form class="contact-form" id="contactForm" novalidate>
          <div class="field">
            <label for="contactName">Nombre *</label>
            <input type="text" id="contactName" name="name" required autocomplete="name" placeholder="Tu nombre" />
          </div>

          <div class="field">
            <label for="contactEmail">Correo electrónico *</label>
            <input type="email" id="contactEmail" name="email" required autocomplete="email" placeholder="tu@correo.com" />
          </div>

          <div class="field">
            <label for="contactMessage">Mensaje *</label>
            <textarea id="contactMessage" name="message" required placeholder="Cuéntame tu idea o proyecto..."></textarea>
          </div>

          <button type="submit" class="btn-action" style="justify-content: center;">
            Enviar mensaje
          </button>
          <p class="form-status" id="formStatus" role="status" aria-live="polite"></p>
        </form>
      </div>
    </section>
  `;
}

function renderChapterCard(chapter) {
  return `
    <article class="chapter-card">
      <a href="#${chapter.slug}" class="chapter-card-media" data-route="${chapter.slug}">
        <img src="${chapter.cover}" alt="Capítulo ${chapter.title}" loading="lazy" />
      </a>
      <h3 class="chapter-card-title">${chapter.title}</h3>
      <p class="chapter-card-desc">${chapter.description}</p>
      <div>
        <a href="#${chapter.slug}" class="btn-link" data-route="${chapter.slug}">
          Ver galería
          <span class="arrow-blue" aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  `;
}

function renderChapterTabs(activeKey) {
  return `
    <nav class="chapter-tabs-wrap" aria-label="Capítulos del portafolio">
      <div class="chapter-tabs">
        <a href="#portafolio" class="chapter-tab ${activeKey === "portafolio" ? "is-active" : ""}" data-route="portafolio">
          Todos
        </a>
        ${CHAPTER_KEYS.map((key) => {
          const c = PORTFOLIO_DATA[key];
          return `
            <a href="#${c.slug}" class="chapter-tab ${activeKey === key ? "is-active" : ""}" data-route="${c.slug}">
              ${c.title}
            </a>
          `;
        }).join("")}
      </div>
    </nav>
  `;
}

function renderContactBand(title, text, ctaLabel) {
  return `
    <div class="cta-band">
      <div>
        <h2 class="section-title" style="margin-bottom: 0.65rem;">${title}</h2>
        <p class="body-text" style="margin: 0;">${text}</p>
      </div>
      <div>
        <a href="#contacto" class="btn-action" data-route="contacto">${ctaLabel}</a>
      </div>
    </div>
  `;
}

/* ==========================================================================
   Enrutador
   ========================================================================== */
function getRouteFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, "").trim().toLowerCase();
  if (!raw || raw === "inicio") return "inicio";
  if (raw === "sobre-mi" || raw === "portafolio" || raw === "contacto") return raw;
  if (PORTFOLIO_DATA[raw]) return raw;
  return "inicio";
}

function updateActiveNav(route) {
  const isChapter = Boolean(PORTFOLIO_DATA[route]);
  document.querySelectorAll("[data-route]").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.route === route);
  });
  if (dropdownTrigger) {
    dropdownTrigger.classList.toggle("is-active", route === "portafolio" || isChapter);
  }
}

function renderRoute(route, scrollTop = true) {
  if (route === "inicio") {
    appEl.innerHTML = renderInicio();
  } else if (route === "sobre-mi") {
    appEl.innerHTML = renderSobreMi();
  } else if (route === "portafolio") {
    appEl.innerHTML = renderPortafolio();
  } else if (route === "contacto") {
    appEl.innerHTML = renderContacto();
    bindContactForm();
  } else if (PORTFOLIO_DATA[route]) {
    appEl.innerHTML = renderChapter(route);
  }

  updateActiveNav(route);
  closeDropdown();
  closeMobileDrawer();

  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function bindContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      status.textContent = "Completa todos los campos obligatorios antes de enviar.";
      return;
    }

    status.textContent =
      "Mensaje listo. Para recibir correos reales desde GitHub Pages, conecta este formulario a Formspree o Web3Forms.";
    form.reset();
  });
}

/* ==========================================================================
   Menús (Dropdown escritorio + Drawer móvil)
   ========================================================================== */
function closeDropdown() {
  if (!dropdown || !dropdownTrigger) return;
  dropdown.classList.remove("is-open");
  dropdownTrigger.setAttribute("aria-expanded", "false");
}

function toggleDropdown() {
  const willOpen = !dropdown.classList.contains("is-open");
  dropdown.classList.toggle("is-open", willOpen);
  dropdownTrigger.setAttribute("aria-expanded", String(willOpen));
}

function closeMobileDrawer() {
  if (!mobileDrawer || !mobileMenuBtn) return;
  mobileDrawer.classList.remove("is-open");
  mobileDrawer.setAttribute("aria-hidden", "true");
  mobileMenuBtn.setAttribute("aria-expanded", "false");
  document.body.classList.remove("no-scroll");
}

function toggleMobileDrawer() {
  const willOpen = !mobileDrawer.classList.contains("is-open");
  mobileDrawer.classList.toggle("is-open", willOpen);
  mobileDrawer.setAttribute("aria-hidden", String(!willOpen));
  mobileMenuBtn.setAttribute("aria-expanded", String(willOpen));
  document.body.classList.toggle("no-scroll", willOpen);
}

dropdownTrigger.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleDropdown();
});

document.addEventListener("click", (e) => {
  if (dropdown && !dropdown.contains(e.target)) {
    closeDropdown();
  }
});

mobileMenuBtn.addEventListener("click", toggleMobileDrawer);

mobileSubmenuToggle.addEventListener("click", () => {
  const isCollapsed = mobileSubmenu.classList.toggle("is-collapsed");
  mobileSubmenuToggle.setAttribute("aria-expanded", String(!isCollapsed));
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ==========================================================================
   Lightbox (Teclado + Swipe táctil)
   ========================================================================== */
function openLightbox(chapterKey, index) {
  const chapter = PORTFOLIO_DATA[chapterKey];
  if (!chapter) return;
  lightboxPhotos = chapter.photos;
  lightboxIndex = index;
  updateLightboxView();
  lightboxEl.classList.add("is-open");
  lightboxEl.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  lightboxClose.focus();
}

function closeLightbox() {
  lightboxEl.classList.remove("is-open");
  lightboxEl.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function updateLightboxView() {
  const photo = lightboxPhotos[lightboxIndex];
  if (!photo) return;
  lightboxImg.src = photo.src;
  lightboxImg.alt = photo.title;
  lightboxTitle.textContent = photo.title;
  lightboxMeta.textContent = `${photo.location} · ${photo.year}`;
  const current = String(lightboxIndex + 1).padStart(2, "0");
  const total = String(lightboxPhotos.length).padStart(2, "0");
  lightboxCounter.textContent = `${current} / ${total}`;
}

function stepLightbox(delta) {
  if (!lightboxPhotos.length) return;
  lightboxIndex = (lightboxIndex + delta + lightboxPhotos.length) % lightboxPhotos.length;
  updateLightboxView();
}

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => stepLightbox(-1));
lightboxNext.addEventListener("click", () => stepLightbox(1));

lightboxEl.addEventListener("click", (e) => {
  if (e.target === lightboxEl || e.target === lightboxStage) {
    closeLightbox();
  }
});

// Teclado (Escape, flechas)
document.addEventListener("keydown", (e) => {
  if (!lightboxEl.classList.contains("is-open")) {
    if (e.key === "Escape") {
      closeDropdown();
      closeMobileDrawer();
    }
    return;
  }
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

// Gestos táctiles (swipe) en el Lightbox
let touchStartX = 0;
let touchStartY = 0;

lightboxStage.addEventListener(
  "touchstart",
  (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  },
  { passive: true }
);

lightboxStage.addEventListener(
  "touchend",
  (e) => {
    if (!e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      stepLightbox(dx < 0 ? 1 : -1);
    }
  },
  { passive: true }
);

// Delegación de eventos para abrir fotos desde cualquier vista
appEl.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-open-chapter]");
  if (trigger) {
    const chapterKey = trigger.dataset.openChapter;
    const photoIndex = Number(trigger.dataset.photoIndex || 0);
    openLightbox(chapterKey, photoIndex);
  }
});

// Escucha de cambios en la URL (#ruta)
window.addEventListener("hashchange", () => {
  renderRoute(getRouteFromHash());
});

// Arranque inicial
renderRoute(getRouteFromHash(), false);
