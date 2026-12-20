// Renderiza la web a partir de CV (js/data.js) en gallego, castellano o inglés. Sin dependencias.
// Todas las páginas comparten este archivo: la portada, proyectos/<slug>/, trayectoria/<slug>/ y presentacion/.
(function () {
  const LANGS = ["gl", "es", "en"];

  // Textos de la interfaz (los del CV están en data.js).
  const UI = {
    gl: {
      title: "Raquel Comesaña Carrera · Desenvolvedora Full Stack",
      projects: "Proxectos", allProjects: "Todos os proxectos",
      about: "Sobre min", experience: "Experiencia", education: "Formación", skills: "Habilidades", contact: "Falamos?", collabTitle: "Colaboracións", otherEducation: "Outra formación",
      seeProjects: "Ver proxectos", downloadCv: "Descargar CV (PDF)", viewProject: "Ver proxecto", visit: "Visitar a web", overview: "Ficha do proxecto", languages: "Idiomas",
      back: "Volver a proxectos", onThisPage: "Nesta páxina", expandAll: "Despregar todo", collapseAll: "Pregar todo", gallery: "Capturas",
      next: "Seguinte proxecto", close: "Pechar", notFound: "Non atopo ese proxecto.",
      ctaTitle: "Encaixa o meu perfil no teu equipo?", ctaText: "Encantarame contarche máis sobre este proxecto. Escríbeme e falámolo.",
      core: "Stack principal", sec: { about: "Que é", role: "O meu papel", features: "Características", steps: "Como funciona", decisions: "Decisións técnicas", stack: "Ficha técnica", milestones: "Fitos", learnings: "Que aprendín", press: "Na prensa" },
      state: { done: "Feito", progress: "En curso", todo: "Pendente" },
      openMenu: "Abrir menú", closeMenu: "Pechar menú", toDark: "Cambiar a tema escuro", toLight: "Cambiar a tema claro", language: "Idioma"
    },
    es: {
      title: "Raquel Comesaña Carrera · Desarrolladora Full Stack",
      projects: "Proyectos", allProjects: "Todos los proyectos",
      about: "Sobre mí", experience: "Experiencia", education: "Formación", skills: "Habilidades", contact: "¿Hablamos?", collabTitle: "Colaboraciones", otherEducation: "Otra formación",
      seeProjects: "Ver proyectos", downloadCv: "Descargar CV (PDF)", viewProject: "Ver proyecto", visit: "Visitar la web", overview: "Ficha del proyecto", languages: "Idiomas",
      back: "Volver a proyectos", onThisPage: "En esta página", expandAll: "Desplegar todo", collapseAll: "Plegar todo", gallery: "Capturas",
      next: "Siguiente proyecto", close: "Cerrar", notFound: "No encuentro ese proyecto.",
      ctaTitle: "¿Encaja mi perfil en tu equipo?", ctaText: "Me encantará contarte más sobre este proyecto. Escríbeme y lo hablamos.",
      core: "Stack principal", sec: { about: "Qué es", role: "Mi papel", features: "Características", steps: "Cómo funciona", decisions: "Decisiones técnicas", stack: "Ficha técnica", milestones: "Hitos", learnings: "Qué he aprendido", press: "En prensa" },
      state: { done: "Hecho", progress: "En curso", todo: "Pendiente" },
      openMenu: "Abrir menú", closeMenu: "Cerrar menú", toDark: "Cambiar a tema oscuro", toLight: "Cambiar a tema claro", language: "Idioma"
    },
    en: {
      title: "Raquel Comesaña Carrera · Full Stack Developer",
      projects: "Projects", allProjects: "All projects",
      about: "About me", experience: "Experience", education: "Education", skills: "Skills", contact: "Let's talk", collabTitle: "Collaborations", otherEducation: "Other training",
      seeProjects: "See projects", downloadCv: "Download CV (PDF)", viewProject: "View project", visit: "Visit website", overview: "Project overview", languages: "Languages",
      back: "Back to projects", onThisPage: "On this page", expandAll: "Expand all", collapseAll: "Collapse all", gallery: "Screenshots",
      next: "Next project", close: "Close", notFound: "I can't find that project.",
      ctaTitle: "Does my profile fit your team?", ctaText: "I'd love to tell you more about this project. Drop me a line and let's talk.",
      core: "Core stack", sec: { about: "What it is", role: "My role", features: "Features", steps: "How it works", decisions: "Technical decisions", stack: "Tech stack", milestones: "Milestones", learnings: "What I learned", press: "In the press" },
      state: { done: "Done", progress: "In progress", todo: "To do" },
      openMenu: "Open menu", closeMenu: "Close menu", toDark: "Switch to dark theme", toLight: "Switch to light theme", language: "Language"
    }
  };


  // Textos de trayectoria, contacto y formulario.
  const UI_MORE = {
    gl: {
      more: "Ver máis", presLink: "Ler a miña presentación completa", presEyebrow: "Presentación", backAbout: "Volver a Sobre min", summaryTitle: "En resumo", ctaTextTrail: "Encantarame coñecerte e contarche máis. Escríbeme e falámolo.", backTrail: "Volver á traxectoria", nextTrail: "Seguinte", writeMe: "Escríbeme",
      draft: "Pendente", draftNote: "Modo borrador: as seccións con borde descontinuo só se ven aquí, ata que as completemos.",
      copyEmail: "Copiar email", copied: "Copiado"
    },
    es: {
      more: "Ver más", presLink: "Leer mi presentación completa", presEyebrow: "Presentación", backAbout: "Volver a Sobre mí", summaryTitle: "En resumen", ctaTextTrail: "Me encantará conocerte y contarte más. Escríbeme y lo hablamos.", backTrail: "Volver a trayectoria", nextTrail: "Siguiente", writeMe: "Escríbeme",
      draft: "Pendiente", draftNote: "Modo borrador: las secciones con borde discontinuo solo se ven aquí, hasta que las completemos.",
      copyEmail: "Copiar email", copied: "Copiado"
    },
    en: {
      more: "Read more", presLink: "Read my full introduction", presEyebrow: "Introduction", backAbout: "Back to About me", summaryTitle: "In short", ctaTextTrail: "I'd love to meet you and tell you more. Drop me a line and let's talk.", backTrail: "Back to background", nextTrail: "Next", writeMe: "Write to me",
      draft: "Pending", draftNote: "Draft mode: sections with a dashed border are only shown here until we fill them in.",
      copyEmail: "Copy email", copied: "Copied"
    }
  };
  LANGS.forEach((l) => Object.assign(UI[l], UI_MORE[l]));

  // Iconos de trazo (Lucide, licencia ISC), usados en características y botones.
  const ICONS = {
    server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/>',
    layout: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    highlighter: '<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    languages: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
    lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    progress: '<path d="M21 12a9 9 0 1 1-6.2-8.6"/>',
    todo: '<circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/>',
    arrow: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    briefcase: '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
    message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-9 5.7a2 2 0 0 1-2 0L2 7"/>',
    send: '<path d="M14.5 21.7a.5.5 0 0 0 .9-.1l6.5-19a.5.5 0 0 0-.6-.6l-19 6.5a.5.5 0 0 0-.1.9l7.9 3.2a2 2 0 0 1 1.1 1.1z"/><path d="m21.9 2.1-10.9 10.9"/>'
  };
  const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.lightbulb}</svg>`;

  // Menú de la cabecera: cada enlace lleva el título de su sección, para que coincidan.
  const NAV = { "sobre-mi": "about", experiencia: "experience", formacion: "education", habilidades: "skills", contacto: "contact" };

  let lang = detectLang();
  const $ = (id) => document.getElementById(id);
  const page = document.body.dataset.page;
  // Devuelve la versión del idioma actual si el valor es { gl, es, en }; si no, el valor tal cual.
  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.es : v);
  const ui = () => UI[lang];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const items = (v) => (Array.isArray(v) ? v.map(t) : t(v));
  const list = (v) => `<ul>${items(v).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
  const button = (href, label, primary, extra = "") => {
    const external = /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "";
    return `<a class="btn${primary ? " btn--primary" : ""}" href="${href}"${external}${extra}>${esc(label)}</a>`;
  };
  const cvButton = () => (CV.links.cv ? button(CV.links.cv, ui().downloadCv, false, " download") : "");
  // ?borrador=1 muestra las secciones pendientes de completar (draft) y se mantiene al navegar.
  const draftMode = new URLSearchParams(location.search).has("borrador");
  // Direcciones legibles. Las páginas interiores llevan <base> a la raíz, así que todas son relativas a ella.
  const query = () => (draftMode ? "?borrador=1" : "");
  const projectUrl = (slug) => `proyectos/${slug}/${query()}`;
  const trailUrl = (slug) => `trayectoria/${slug}/${query()}`;
  const presentationUrl = () => `presentacion/${query()}`;
  const homeUrl = (hash = "") => (page === "home" ? hash : `./${query()}${hash}`);
  const slug = document.body.dataset.slug;
  const accent = (p) => `--c1:${p.colors[0]};--c2:${p.colors[1]}`;

  function detectLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    try {
      const saved = localStorage.getItem("lang");
      if (LANGS.includes(saved)) return saved;
    } catch (e) {}
    for (const l of navigator.languages || [navigator.language]) {
      const code = String(l).slice(0, 2).toLowerCase();
      if (LANGS.includes(code)) return code;
    }
    return "en";
  }

  // ?lang= sirve para compartir la web en un idioma: se guarda y se quita de la dirección, igual que «index.html».
  function cleanAddress() {
    if (!location.protocol.startsWith("http")) return;
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      try { localStorage.setItem("lang", lang); } catch (e) {}
      url.searchParams.delete("lang");
    }
    url.pathname = url.pathname.replace(/index\.html$/, "");
    if (url.href !== location.href) history.replaceState(null, "", url);
  }

  function renderStatic() {
    document.documentElement.lang = lang;
    document.title = ui().title;
    document.querySelectorAll("[data-nav]").forEach((a) => {
      a.textContent = ui()[NAV[a.dataset.nav]];
      a.setAttribute("href", homeUrl(`#${a.dataset.nav}`));
    });
    document.querySelectorAll(".nav__logo").forEach((a) => a.setAttribute("href", homeUrl("#inicio")));
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = ui()[el.dataset.i18n]));
    document.querySelectorAll("[data-nav-all]").forEach((a) => a.setAttribute("href", homeUrl("#proyectos")));
    renderSubmenu();
    $("lang-switch").setAttribute("aria-label", ui().language);
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  }

  // Submenú «Proyectos» de la cabecera: una entrada con miniatura por proyecto.
  function renderSubmenu() {
    const current = page === "project" ? slug : null;
    $("submenu-list").innerHTML = CV.projects.map((p) => `
      <li><a class="submenu__item" href="${projectUrl(p.slug)}" style="${accent(p)}"${p.slug === current ? ' aria-current="page"' : ""}>
        <img src="${p.cover.mini}" alt="">
        <span class="submenu__text"><strong>${esc(p.name)}</strong><span>${esc(t(p.kind))}</span></span>
        <span class="submenu__status">${esc(t(p.status))}</span>
      </a></li>`).join("");
    document.querySelector(".submenu__btn").classList.toggle("current", !!current);
  }

  function setupSubmenu() {
    const box = $("submenu");
    const btn = box.querySelector(".submenu__btn");
    const setOpen = (o) => { box.classList.toggle("open", o); btn.setAttribute("aria-expanded", o); };
    const hover = matchMedia("(hover: hover) and (min-width: 821px)");
    box.addEventListener("mouseenter", () => hover.matches && setOpen(true));
    box.addEventListener("mouseleave", () => hover.matches && setOpen(false));
    // Con ratón, el hover ya lo abrió: el clic no debe cerrarlo. Con teclado (detail 0), alterna.
    btn.addEventListener("click", (e) => setOpen(hover.matches && e.detail > 0 ? true : !box.classList.contains("open")));
    document.addEventListener("click", (e) => { if (!box.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    box.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  }

  // ===== Portada =====

  function renderHero() {
    $("hero-location").textContent = t(CV.location);
    $("hero-status").textContent = t(CV.availability);
    const [first, ...rest] = CV.name.split(" ");
    // El apellido lleva debajo un trazo a mano que se dibuja al cargar.
    $("hero-name").innerHTML = `${esc(first)} <span class="hl">${esc(rest.join(" "))}<svg class="scribble" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 8C40 2 80 11 120 6s80-3 120 1 45-2 58-1"/></svg></span>`;
    // El puesto en texto y sus tecnologías como etiquetas con logo.
    const [title, ...stack] = t(CV.role).split(" · ");
    $("hero-role").innerHTML = `<p>${esc(title)}</p>${techList(stack, "techs--hero")}`;
    $("hero-summary").textContent = t(CV.summary);
    $("hero-actions").innerHTML =
      button("#proyectos", ui().seeProjects, true) +
      cvButton() +
      button(CV.links.linkedin, "LinkedIn") +
      button(CV.links.github, "GitHub");
    $("hero-stats").innerHTML = CV.highlights
      .map((h) => `<div><dt>${esc(t(h.label))}</dt><dd${/^\d+$/.test(h.value) ? ` data-count="${h.value}"` : ""}>${esc(h.value)}</dd></div>`)
      .join("");
    countUp();
  }

  // Las cifras enteras de la portada cuentan desde cero al cargar.
  function countUp() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll("[data-count]").forEach((el) => {
      const end = Number(el.dataset.count), start = performance.now();
      const tick = (now) => {
        const k = Math.min(1, (now - start) / 900);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // Cinta de tecnologías bajo la portada: la lista va dos veces para que el bucle no tenga corte.
  function renderMarquee() {
    const items = [...CV.core, ...CV.skills.flatMap((g) => g.items)].map(techChip).join("");
    $("marquee").innerHTML = `<ul class="marquee__track">${items}${items}</ul>`;
  }

  // Botón de enlace externo con icono delante del texto.
  const iconButton = (href, label, name) =>
    `<a class="btn btn--icon" href="${href}" target="_blank" rel="noopener">${icon(name)} ${esc(label)}</a>`;

  function renderContact() {
    $("contact-text").textContent = t(CV.contact);
    // Cada vía muestra el correo como texto (sin enlace) con un botón para copiarlo.
    $("contact-ways").innerHTML = CV.contactWays.map((w) => `
      <li><div class="way reveal">
        <div>
          <h3>${esc(t(w.title))}</h3>
          <p>${esc(t(w.text))}</p>
        </div>
        <div class="way__email">
          <span class="way__address">${icon("mail")}${esc(CV.links.email)}</span>
          <button type="button" class="btn btn--primary copy-email">${icon("copy")} <span>${esc(ui().copyEmail)}</span></button>
          ${cvButton()}${iconButton(CV.links.linkedin, "LinkedIn", "linkedin")}${iconButton(CV.links.github, "GitHub", "github")}
        </div>
      </div></li>`).join("");
    $("contact-actions").innerHTML = "";
    document.querySelectorAll(".copy-email").forEach((btn) =>
      btn.addEventListener("click", (e) => copyText(CV.links.email, e.currentTarget.querySelector("span"))));
  }

  function renderCollab() {
    const c = CV.collab;
    $("collab").innerHTML = `
      <a class="collab" href="${c.url}" target="_blank" rel="noopener">
        <img class="collab__logo" src="${c.logo}" alt="" width="44" height="44">
        <span class="collab__head"><strong>${esc(c.name)}</strong> <span class="collab__tag">${esc(t(c.tag))}</span>
          <span class="collab__kind">${esc(t(c.kind))}</span></span>
        ${icon("arrow")}
      </a>
      <p class="collab__text">${esc(t(c.text))}</p>`;
  }

  // Copia al portapapeles y confirma en la etiqueta del botón durante un momento.
  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      const before = label.textContent;
      label.textContent = ui().copied;
      setTimeout(() => (label.textContent = before), 1800);
    } catch (e) {}
  }

  function renderAbout() {
    $("letter").innerHTML = t(CV.about)
      .map((p, i) => `<p${i === 0 ? ' class="letter__lead"' : ""}>${esc(p)}</p>`)
      .join("") +
      (CV.presentation ? `<a class="letter__more" href="${presentationUrl()}">${esc(ui().presLink)} ${icon("arrow")}</a>` : "");
  }

  // Página de presentación (presentacion/): el texto completo, con aspecto de carta.
  function renderLetterPage() {
    const pr = CV.presentation;
    document.title = `${ui().presEyebrow} · ${CV.name}`;
    $("letter-page").innerHTML = `
      <header class="phead phead--letter">
        <div class="container container--narrow">
          <a class="phead__back" href="${homeUrl("#sobre-mi")}">${icon("back")} ${esc(ui().backAbout)}</a>
          <div class="letter-head">
            <img class="letter-head__photo" src="assets/RCC.jpg" alt="${esc(CV.name)}">
            <div>
              <p class="eyebrow">${esc(ui().presEyebrow)}</p>
              <h1>${esc(t(pr.title))}</h1>
              <p class="letter-head__who">${esc(CV.name)} · ${esc(t(pr.place))}</p>
            </div>
          </div>
        </div>
      </header>
      <div class="container container--narrow pbody">
        <article class="letter letter--full">
          <p class="letter__lead">${esc(t(pr.lead))}</p>
          <p>${esc(t(pr.intro))}</p>
          <ul class="letter__cards">${pr.points.map((x) => `
            <li>
              <span class="letter__icon">${icon(x.icon)}</span>
              <h3>${esc(t(x.title))}</h3>
              <p>${esc(t(x.text))}</p>
            </li>`).join("")}</ul>
          <section class="letter__social">
            <span class="letter__icon">${icon("users")}</span>
            <div>
              <h3>${esc(t(pr.social.title))}</h3>
              <p>${esc(t(pr.social.text))}</p>
            </div>
          </section>
          <p class="letter__sign">${esc(CV.name)}</p>
        </article>
        <aside class="cta">
          <h2>${esc(ui().ctaTitle)}</h2>
          <p>${esc(ui().ctaTextTrail)}</p>
          <div class="hero__actions">${button(homeUrl("#contacto"), ui().writeMe, true)}${button(CV.links.linkedin, "LinkedIn")}</div>
        </aside>
      </div>`;
  }


  function renderProjects() {
    $("projects").innerHTML = CV.projects.map((p) => `
      <article class="card reveal" style="${accent(p)}">
        <div class="card__media">
          <img src="${p.cover.mini}" alt="${esc(t(p.cover.alt))}" loading="lazy">
          <span class="badge">${esc(t(p.badge))}</span>
        </div>
        <div class="card__body">
          <p class="card__kind">${esc(t(p.kind))}</p>
          <h3><a class="card__link" href="${projectUrl(p.slug)}">${p.icon ? `<img src="${p.icon}" alt="" class="card__icon">` : ""}${esc(p.name)}</a></h3>
          <p class="card__summary">${esc(t(p.summary))}</p>
          ${techList(p.tags)}
          <div class="card__foot">
            <span class="card__role">${esc(t(p.myRole))}</span>
            <span class="card__more">${esc(ui().viewProject)} ${icon("arrow")}</span>
          </div>
        </div>
      </article>`).join("");
  }

  // Iniciales para el distintivo de cada etapa: las siglas entre paréntesis si las hay («UDC») o hasta dos iniciales.
  function initials(org) {
    const acronym = org.match(/\(([A-ZÁÉÍÓÚ]{2,4})\)/);
    if (acronym) return acronym[1];
    return org.split("·")[0].split(/[\s.]+/).filter((w) => /^\p{Lu}/u.test(w)).slice(0, 2).map((w) => w[0]).join("");
  }

  // Trayectoria por etapas: distintivo con iniciales, organización y, debajo, cada puesto o titulación.
  // Las entradas seguidas de la misma organización se agrupan bajo un solo distintivo.
  function renderTimeline(target, entries) {
    const groups = [];
    entries.forEach((e) => {
      const last = groups[groups.length - 1];
      if (last && last.org === t(e.org)) last.items.push(e);
      else groups.push({ org: t(e.org), items: [e] });
    });
    $(target).innerHTML = groups.map((g) => `
      <li class="stage">
        <span class="stage__mark" aria-hidden="true">${esc(initials(g.org))}</span>
        <div class="stage__body">
          <h3>${g.items[0].logo ? `<span class="stage__logo"><img src="${g.items[0].logo}" alt="${esc(g.org)}" loading="lazy"></span>` : esc(g.org)}</h3>
          ${g.items.map((i) => `
          <div class="stage__item${g.items.length > 1 ? " stage__item--dot" : ""}">
            <p class="stage__role">${esc(t(i.title))}</p>
            <p class="stage__date">${t(i.date).split(" · ").map((d) => `<span>${esc(d)}</span>`).join("")}</p>
            ${i.tags ? techList(i.tags, "techs--small") : ""}
            ${i.points ? list(i.points) : ""}
            ${i.slug && i.detail ? `<a class="stage__more" href="${trailUrl(i.slug)}">${esc(ui().more)} ${icon("arrow")}</a>` : ""}
          </div>`).join("")}
        </div>
      </li>`).join("");
  }

  // Formación sin página propia: una línea por entrada, para que no pese más que la experiencia.
  function renderOtherEducation() {
    const rest = CV.education.filter((e) => !e.detail);
    $("education-other").innerHTML = rest.length ? `
      <h3>${esc(ui().otherEducation)}</h3>
      <ul>${rest.map((e) => `<li><strong>${esc(t(e.title))}</strong><span>${esc(t(e.org))} · ${esc(t(e.date))}</span></li>`).join("")}</ul>` : "";
  }

  // Etiqueta de tecnología: con el logo de la marca si está en js/tech-icons.js; si no, solo el nombre.
  // Icono de línea para lo que no tiene logo de marca (LINE_ICONS, por su nombre en castellano).
  function lineIcon(item, cls) {
    const key = typeof item === "string" ? item : item.es;
    const d = typeof LINE_ICONS !== "undefined" && LINE_ICONS[key];
    return d ? `<svg class="${cls} line-icon" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>` : "";
  }

  function techChip(item) {
    const name = t(item);
    const logo = typeof TECH_ICONS !== "undefined" && TECH_ICONS[name];
    const mark = logo
      ? `<svg class="tech__logo${logo.dark ? " tech__logo--dark" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path fill="${logo.c}" d="${logo.d}"/></svg>`
      : lineIcon(item, "tech__logo");
    return `<li class="tech">${mark}${esc(name)}</li>`;
  }
  const techList = (items, extra = "") => `<ul class="techs ${extra}">${items.map(techChip).join("")}</ul>`;

  // Habilidades: fichas del mismo tamaño en cuadrícula. Sin logo, las iniciales ocupan su sitio para que todo alinee.
  function skillTile(item) {
    const name = t(item);
    const logo = typeof TECH_ICONS !== "undefined" && TECH_ICONS[name];
    const mark = logo
      ? `<svg class="tile__logo${logo.dark ? " tech__logo--dark" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path fill="${logo.c}" d="${logo.d}"/></svg>`
      : lineIcon(item, "tile__logo");
    // <wbr> tras la barra: «JPA/Hibernate» o «TensorFlow/Keras» parten por ahí, no a mitad de palabra.
    return `<li class="tile">${mark}<span>${esc(name).replace(/\//g, "/<wbr>")}</span></li>`;
  }
  const skillGroup = (title, items, extra = "") => `
      <div class="skills__group${extra}">
        <h3>${esc(title)}<span>${items.length}</span></h3>
        <ul class="tiles">${items.map(skillTile).join("")}</ul>
      </div>`;

  function renderSkills() {
    $("skills-grid").innerHTML = skillGroup(ui().core, CV.core, " skills__group--core") +
      CV.skills.map((s) => skillGroup(t(s.group), s.items)).join("");
    $("languages").innerHTML = CV.languages.map((l) => `<li><strong>${esc(t(l.name))}</strong> ${esc(t(l.level))}</li>`).join("");
  }

  // ===== Páginas de detalle (proyectos y trayectoria) =====

  const open = new Set(["about", "role", "decisions", "features", "related", "subjects"]); // secciones desplegadas al entrar
  const trail = () => [...CV.experience, ...CV.education].filter((e) => e.slug && e.detail);

  function sectionTitle(s) {
    if (s.title) return t(s.title);
    return page === "trail" && s.id === "about" ? ui().summaryTitle : ui().sec[s.id];
  }

  function sectionBody(s, p) {
    if (s.draft) return `<p class="fold__ask"><strong>${esc(ui().draft)}:</strong> ${esc(t(s.ask))}</p>`;
    if (s.paragraphs) return `<div class="prose">${s.paragraphs.map((x) => `<p>${esc(t(x))}</p>`).join("")}</div>`;
    if (s.list) return `<div class="prose">${list(s.list)}</div>`;
    if (s.features) return `<ul class="features">${s.features.map((f) => `
      <li><span class="features__icon">${icon(f.icon)}</span><h3>${esc(t(f.title))}</h3><p>${esc(t(f.text))}</p></li>`).join("")}</ul>`;
    if (s.steps) return `<ol class="steps">${s.steps.map((x) => `<li><h3>${esc(t(x.title))}</h3><p>${esc(t(x.text))}</p></li>`).join("")}</ol>`;
    if (s.items) return `${s.intro ? `<p class="fold__intro">${esc(t(s.intro))}</p>` : ""}<ul class="weights">${s.items.map((x) => `
      <li><div class="weights__head"><h3>${esc(t(x.name))}</h3><span>${esc(x.value)}</span></div><p>${esc(t(x.text))}</p></li>`).join("")}</ul>`;
    if (s.stack) return `<dl class="stack">${s.stack.map((x) => `<div><dt>${esc(t(x.layer))}</dt><dd>${techList(x.items)}</dd></div>`).join("")}</dl>`;
    if (s.milestones) return `<ol class="milestones">${s.milestones.map((m) => `
      <li class="milestone milestone--${m.state}">
        <span class="milestone__mark">${icon(m.state === "done" ? "check" : m.state)}</span>
        <div><p class="milestone__title">${esc(t(m.name))}<span class="milestone__state">${esc(ui().state[m.state])}</span></p>
        ${m.detail ? `<p class="milestone__detail">${esc(t(m.detail))}</p>` : ""}</div>
      </li>`).join("")}</ol>`;
    if (s.related) return `<ul class="related">${s.related.map((r) => `
      <li><a href="${r.kind === "project" ? projectUrl(r.slug) : trailUrl(r.slug)}"><strong>${esc(r.name)} ${icon("arrow")}</strong><span>${esc(t(r.text))}</span></a></li>`).join("")}</ul>`;
    if (s.press) return `<ul class="press">${p.press.map((n) => `<li><a href="${n.url}" target="_blank" rel="noopener">${esc(t(n.label))} ${icon("arrow")}</a></li>`).join("")}</ul>`;
    return "";
  }

  function sectionCount(s) {
    const n = (s.features || s.steps || s.items || s.milestones || s.list || s.related || []).length;
    return n ? `<span class="fold__count">${n}</span>` : "";
  }

  // Busca qué mostrar: un proyecto (proyectos/<slug>/) o una entrada de trayectoria (trayectoria/<slug>/).
  function currentDetail() {
    if (page === "project") {
      const p = CV.projects.find((x) => x.slug === slug);
      return { item: p, list: CV.projects, url: (x) => projectUrl(x.slug), back: [homeUrl("#proyectos"), ui().back] };
    }
    const e = trail().find((x) => x.slug === slug);
    // Una entrada de trayectoria toma su nombre de title y su detalle de detail.
    const asItem = (x) => x && { name: x.detail.name || x.title, ...x.detail, slug: x.slug, logo: x.logo };
    return { item: asItem(e), list: trail().map(asItem), url: (x) => trailUrl(x.slug), back: [homeUrl("#trayectoria"), ui().backTrail] };
  }

  function renderDetailPage() {
    const { item: p, list: all, url, back } = currentDetail();
    const root = $("project-page");
    if (!p) {
      root.innerHTML = `<div class="container section"><p>${esc(ui().notFound)}</p><p>${button(back[0], back[1], true)}</p></div>`;
      return;
    }
    const name = t(p.name);
    document.title = `${name} · ${CV.name}`;
    const sections = p.sections.filter((s) => !s.draft || draftMode);
    const next = all[(all.findIndex((x) => x.slug === p.slug) + 1) % all.length];
    // La galería no repite la captura que ya sale en la cabecera. Con un número impar de capturas,
    // la primera va grande y el resto cuadra de dos en dos; con un número par, todas iguales.
    const gallery = (p.gallery || []).filter((g) => !p.cover || g.src !== p.cover.src);
    const actions =
      (p.url ? button(p.url, ui().visit, true) : "") +
      (p.overview ? button(p.overview, ui().overview) : "") +
      (p.url ? "" : button(homeUrl("#contacto"), ui().writeMe, true));

    root.style.cssText = accent(p);
    root.innerHTML = `
      <header class="phead">
        <div class="hero__bg" aria-hidden="true"></div>
        <div class="container phead__grid${p.cover ? "" : " phead__grid--solo"}">
          <div>
            <a class="phead__back" href="${back[0]}">${icon("back")} ${esc(back[1])}</a>
            ${p.logo ? `<span class="phead__logo"><img src="${p.logo}" alt="${esc(name)}"></span>` : ""}
            <p class="eyebrow">${esc(t(p.kind))}</p>
            <h1>${p.icon ? `<img src="${p.icon}" alt="" class="phead__icon">` : ""}${esc(name)}</h1>
            <p class="phead__tagline">${esc(t(p.tagline))}</p>
            ${p.badge || p.phase || p.date ? `<p class="phead__meta">${p.badge ? `<span class="badge">${esc(t(p.badge))}</span>` : ""}${p.phase ? `<span>${esc(t(p.phase))}</span>` : ""}</p>` : ""}
            <div class="hero__actions">${actions}</div>
            ${p.partner ? `<p class="phead__partner">${esc(t(p.partner.text))} <a href="${p.partner.url}" target="_blank" rel="noopener">${esc(t(p.partner.link))} ${icon("arrow")}</a></p>` : ""}
          </div>
          ${p.cover ? `<figure class="shot" aria-hidden="true"><img src="${p.cover.src}" alt=""></figure>` : ""}
        </div>
      </header>

      <div class="container pbody">
        ${draftMode ? `<p class="draft-note">${esc(ui().draftNote)}</p>` : ""}
        ${p.figures && p.figures.length ? `<ul class="figures">${p.figures.map((f) => `<li><strong>${esc(f.value)}</strong><span>${esc(t(f.label))}</span></li>`).join("")}</ul>` : ""}

        ${gallery.length ? `
        <section class="gallery" aria-label="${esc(ui().gallery)}">
          ${gallery.map((g, i) => `<button type="button" class="gallery__item" data-full="${g.src}" data-alt="${esc(t(g.alt))}"${i === 0 && gallery.length % 2 ? ' data-wide' : ""}>
            <img src="${g.mini}" alt="${esc(t(g.alt))}" loading="lazy"></button>`).join("")}
        </section>` : ""}

        <nav class="toc" aria-label="${esc(ui().onThisPage)}">
          <div class="toc__links">${sections.map((s) => `<a href="${location.pathname}${location.search}#${s.id}" data-open="${s.id}"${s.draft ? ' class="toc__draft"' : ""}>${esc(sectionTitle(s))}</a>`).join("")}</div>
          <button type="button" class="toc__all" id="toggle-all"></button>
        </nav>

        <div class="folds">
          ${sections.map((s) => `
          <details class="fold${s.draft ? " fold--draft" : ""}" id="${s.id}"${open.has(s.id) || s.draft || sections.length <= 3 ? " open" : ""}>
            <summary><h2>${esc(sectionTitle(s))}</h2>${s.draft ? "" : sectionCount(s)}</summary>
            <div class="fold__body">${sectionBody(s, p)}</div>
          </details>`).join("")}
        </div>

        <aside class="cta">
          <h2>${esc(ui().ctaTitle)}</h2>
          <p>${esc(page === "trail" ? ui().ctaTextTrail : ui().ctaText)}</p>
          <div class="hero__actions">${button(homeUrl("#contacto"), ui().writeMe, true)}${button(CV.links.linkedin, "LinkedIn")}</div>
        </aside>

        ${next && next.slug !== p.slug ? `<a class="next" href="${url(next)}" style="${accent(next)}"><span>${esc(page === "project" ? ui().next : ui().nextTrail)}</span><strong>${esc(t(next.name))} ${icon("arrow")}</strong></a>` : ""}
      </div>`;
    setupProjectInteractions();
  }

  function setupProjectInteractions() {
    const folds = [...document.querySelectorAll(".fold")];
    const all = $("toggle-all");
    const sync = () => {
      all.textContent = folds.every((f) => f.open) ? ui().collapseAll : ui().expandAll;
      folds.forEach((f) => { if (f.open) open.add(f.id); else open.delete(f.id); });
    };
    folds.forEach((f) => f.addEventListener("toggle", sync));
    all.addEventListener("click", () => {
      const target = !folds.every((f) => f.open);
      folds.forEach((f) => (f.open = target));
    });
    document.querySelectorAll("[data-open]").forEach((a) => a.addEventListener("click", () => ($(a.dataset.open).open = true)));
    // El índice solo se difumina por la derecha cuando no cabe y se puede deslizar.
    const links = document.querySelector(".toc__links");
    const fade = () => links && links.classList.toggle("is-overflow", links.scrollWidth > links.clientWidth + 2);
    fade();
    addEventListener("resize", fade);
    sync();

    const box = $("lightbox");
    document.querySelectorAll(".gallery__item").forEach((b) => b.addEventListener("click", () => {
      box.querySelector("img").src = b.dataset.full;
      box.querySelector("img").alt = b.dataset.alt;
      box.querySelector("p").textContent = b.dataset.alt;
      box.showModal();
    }));
  }

  function setupLightbox() {
    const box = $("lightbox");
    if (!box) return;
    box.addEventListener("click", (e) => { if (e.target === box || e.target.closest("button")) box.close(); });
  }

  // ===== Común =====

  function render() {
    renderStatic();
    if (page === "home") {
      renderHero();
      renderMarquee();
      renderAbout();
      renderProjects();
      renderTimeline("experience", CV.experience);
      renderTimeline("education", CV.education.filter((e) => e.detail));
      renderOtherEducation();
      renderSkills();
      renderCollab();
      renderContact();
    } else if (page === "letter") {
      renderLetterPage();
    } else {
      renderDetailPage();
      const close = document.querySelector("#lightbox button");
      if (close) close.setAttribute("aria-label", ui().close);
    }
    updateThemeLabel();
    updateMenu();
    observeReveal();
  }

  function setupLang() {
    $("lang-switch").addEventListener("click", (e) => {
      const b = e.target.closest("[data-lang]");
      if (!b || b.dataset.lang === lang) return;
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      render();
    });
  }

  // El tema inicial se aplica en un script del <head>.
  function updateThemeLabel() {
    $("theme-toggle").setAttribute("aria-label", document.documentElement.dataset.theme === "dark" ? ui().toLight : ui().toDark);
  }

  function setupTheme() {
    const root = document.documentElement;
    $("theme-toggle").addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      updateThemeLabel();
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  let menuOpen = false;
  function updateMenu() {
    const menu = $("nav-menu");
    $("nav-links").classList.toggle("open", menuOpen);
    menu.setAttribute("aria-expanded", menuOpen);
    menu.setAttribute("aria-label", menuOpen ? ui().closeMenu : ui().openMenu);
    menu.textContent = menuOpen ? "✕" : "☰";
  }

  function setupMenu() {
    const setOpen = (o) => { menuOpen = o; updateMenu(); };
    $("nav-menu").addEventListener("click", () => setOpen(!menuOpen));
    $("nav-links").addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  const reveal = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
  }), { threshold: 0.12 });
  function observeReveal() {
    // Las tarjetas hermanas entran escalonadas (--i retrasa cada una).
    document.querySelectorAll(".projects .card").forEach((el, i) => el.style.setProperty("--i", i));
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => reveal.observe(el));
  }

  // Barra de progreso de lectura y sombra del menú al bajar.
  function setupScroll() {
    const bar = $("progress"), nav = document.querySelector(".nav");
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      nav.classList.toggle("scrolled", scrollY > 8);
    };
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  }

  function setupScrollSpy() {
    if (page !== "home") return;
    const links = document.querySelectorAll("[data-nav], [data-spy]");
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", (a.dataset.nav || a.dataset.spy) === e.target.id));
    }), { rootMargin: "-40% 0px -55% 0px" });
    // En escritorio la columna lateral va al lado de la principal: solo cuentan las secciones de la principal.
    const wide = matchMedia("(min-width: 1001px)").matches;
    document.querySelectorAll("main section[id]").forEach((s) => { if (!(wide && s.closest(".profile__side"))) spy.observe(s); });
  }

  $("year").textContent = new Date().getFullYear();
  cleanAddress();
  render();
  setupLang();
  setupTheme();
  setupMenu();
  setupSubmenu();
  setupScrollSpy();
  setupLightbox();
  setupScroll();
})();
