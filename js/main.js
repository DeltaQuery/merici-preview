(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const currentYear = new Date().getFullYear();
  const yearsCount = currentYear - cfg.foundingYear;

  // 1. Hidratar textos dinámicos (años de trayectoria, copyright, teléfonos, horarios)
  document.querySelectorAll("[data-years]").forEach((el) => {
    el.textContent = yearsCount;
  });

  document.querySelectorAll("[data-current-year]").forEach((el) => {
    el.textContent = currentYear;
  });

  // Emblema automático de aniversario (43, 44, 45...)
  const supportedAnniversaryYears = [43, 44, 45];
  const activeAnniversary = supportedAnniversaryYears.includes(yearsCount)
    ? yearsCount
    : supportedAnniversaryYears[supportedAnniversaryYears.length - 1];

  document.querySelectorAll("[data-anniversary-img]").forEach((img) => {
    img.setAttribute("src", `./assets/logos/aniversario-${activeAnniversary}.png`);
    img.setAttribute("alt", `Emblema ${activeAnniversary} Aniversario Colegios Mérici`);
  });

  document.querySelectorAll("[data-schedule]").forEach((el) => {
    el.textContent = cfg.schedule;
  });

  // Enlaces globales de admisión y WhatsApp
  document.querySelectorAll("[data-admissions-link]").forEach((el) => {
    el.setAttribute("href", cfg.admissionsUrl);
  });

  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    el.setAttribute("href", cfg.whatsappUrl);
  });

  // Datos por sede (Villa Mérici y Experimental Mérici)
  ["villa", "experimental"].forEach((key) => {
    const campus = cfg.campuses[key];
    if (!campus) return;

    document.querySelectorAll(`[data-${key}-phone]`).forEach((el) => {
      el.textContent = campus.phoneDisplay;
      if (el.tagName === "A") {
        el.setAttribute("href", campus.phoneHref);
      }
    });

    document.querySelectorAll(`[data-${key}-whatsapp]`).forEach((el) => {
      el.setAttribute("href", campus.whatsappHref);
    });

    document.querySelectorAll(`[data-${key}-address]`).forEach((el) => {
      el.textContent = campus.address;
    });

    document.querySelectorAll(`[data-${key}-ig]`).forEach((el) => {
      el.setAttribute("href", campus.instagramUrl);
      if (el.hasAttribute("data-ig-handle")) {
        el.textContent = campus.instagramHandle;
      }
    });

    document.querySelectorAll(`[data-${key}-reviews]`).forEach((el) => {
      el.setAttribute("href", campus.googleReviewsUrl);
    });

    document.querySelectorAll(`[data-${key}-emails]`).forEach((el) => {
      el.innerHTML = campus.emails
        .map((email) => `<a href="mailto:${email}">${email}</a>`)
        .join(" · ");
    });
  });

  // 2. Render del Hero (Opción A: mosaico editorial | Opción B: foto rotativa)
  const heroMedia = document.getElementById("hero-media");
  if (heroMedia && cfg.hero) {
    if (cfg.hero.mode === "rotating" && cfg.hero.rotatingPhotos.length > 0) {
      const pick =
        cfg.hero.rotatingPhotos[
          Math.floor(Math.random() * cfg.hero.rotatingPhotos.length)
        ];
      heroMedia.className = "hero__visual hero__visual--single";
      heroMedia.innerHTML = `
        <figure class="hero__single-card">
          <img src="${pick.src}" alt="${pick.alt}" loading="eager" decoding="async">
          <figcaption class="hero__photo-tag">${pick.caption}</figcaption>
        </figure>
        <div class="hero__floating-badge" aria-label="Trayectoria institucional">
          <span class="hero__badge-number">${yearsCount}</span>
          <span class="hero__badge-text">años formando<br>en Maracaibo</span>
        </div>
      `;
    } else {
      const [p1, p2, p3] = cfg.hero.mosaicPhotos;
      heroMedia.className = "hero__visual hero__visual--mosaic";
      heroMedia.innerHTML = `
        <figure class="mosaic__item mosaic__item--main">
          <img src="${p1.src}" alt="${p1.alt}" loading="eager" decoding="async">
          <figcaption class="hero__photo-tag">${p1.caption}</figcaption>
        </figure>
        <figure class="mosaic__item mosaic__item--top">
          <img src="${p2.src}" alt="${p2.alt}" loading="eager" decoding="async">
          <figcaption class="hero__photo-tag">${p2.caption}</figcaption>
        </figure>
        <figure class="mosaic__item mosaic__item--bottom">
          <img src="${p3.src}" alt="${p3.alt}" loading="eager" decoding="async">
          <figcaption class="hero__photo-tag">${p3.caption}</figcaption>
        </figure>
        <div class="hero__floating-badge" aria-label="Trayectoria institucional">
          <span class="hero__badge-number">${yearsCount}</span>
          <span class="hero__badge-text">años formando<br>en Maracaibo</span>
        </div>
      `;
    }
  }

  // 3. Render de Testimonios (slider horizontal en 1 fila con flechas + puntos + swipe)
  const testimonialsTrack = document.getElementById("testimonials-track");
  const testimonialsPrev = document.getElementById("testimonials-prev");
  const testimonialsNext = document.getElementById("testimonials-next");
  const testimonialsDots = document.getElementById("testimonials-dots");

  if (testimonialsTrack && Array.isArray(cfg.testimonials)) {
    testimonialsTrack.innerHTML = cfg.testimonials
      .map(
        (t) => `
      <article class="testimonial-card">
        <div class="testimonial-card__quote-mark" aria-hidden="true">“</div>
        <p class="testimonial-card__text">${t.quote}</p>
        <div class="testimonial-card__author">
          <img src="${t.photo}" alt="Foto de ${t.name}" loading="lazy" decoding="async" width="48" height="48">
          <div>
            <strong>${t.name}</strong>
            <span>${t.role}</span>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    const cards = Array.from(testimonialsTrack.querySelectorAll(".testimonial-card"));

    function getStepWidth() {
      if (!cards.length) return 320;
      const style = window.getComputedStyle(testimonialsTrack);
      const gap = parseFloat(style.columnGap || style.gap) || 16;
      return cards[0].getBoundingClientRect().width + gap;
    }

    function buildDots() {
      if (!testimonialsDots || !cards.length) return;
      testimonialsDots.innerHTML = cards
        .map(
          (_, i) =>
            `<button type="button" class="slider-dot${i === 0 ? " is-active" : ""}" aria-label="Ver testimonio ${i + 1}" data-slide-index="${i}"></button>`
        )
        .join("");

      testimonialsDots.querySelectorAll(".slider-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
          const idx = Number(dot.getAttribute("data-slide-index"));
          testimonialsTrack.scrollTo({ left: idx * getStepWidth(), behavior: "smooth" });
        });
      });
    }

    function updateActiveDot() {
      if (!testimonialsDots) return;
      const step = getStepWidth();
      const idx = Math.max(0, Math.min(cards.length - 1, Math.round(testimonialsTrack.scrollLeft / step)));
      testimonialsDots.querySelectorAll(".slider-dot").forEach((dot, i) => {
        dot.classList.toggle("is-active", i === idx);
      });
    }

    buildDots();

    if (testimonialsPrev) {
      testimonialsPrev.addEventListener("click", () => {
        if (testimonialsTrack.scrollLeft <= 10) {
          testimonialsTrack.scrollTo({ left: testimonialsTrack.scrollWidth, behavior: "smooth" });
        } else {
          testimonialsTrack.scrollBy({ left: -getStepWidth(), behavior: "smooth" });
        }
      });
    }

    if (testimonialsNext) {
      testimonialsNext.addEventListener("click", () => {
        const maxScroll = testimonialsTrack.scrollWidth - testimonialsTrack.clientWidth - 10;
        if (testimonialsTrack.scrollLeft >= maxScroll) {
          testimonialsTrack.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          testimonialsTrack.scrollBy({ left: getStepWidth(), behavior: "smooth" });
        }
      });
    }

    let scrollTimer;
    testimonialsTrack.addEventListener("scroll", () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(updateActiveDot, 60);
    });
  }

  // 4. Pestañas interactivas de Oferta Académica (Villa Mérici / Experimental Mérici)
  const tabButtons = document.querySelectorAll("[data-tab-target]");
  const tabPanels = document.querySelectorAll("[data-tab-panel]");

  function activateTab(targetId) {
    tabButtons.forEach((btn) => {
      const isSelected = btn.getAttribute("data-tab-target") === targetId;
      btn.setAttribute("aria-selected", String(isSelected));
      btn.classList.toggle("is-active", isSelected);
    });
    tabPanels.forEach((panel) => {
      const isMatch = panel.getAttribute("data-tab-panel") === targetId;
      panel.hidden = !isMatch;
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activateTab(btn.getAttribute("data-tab-target"));
    });
  });

  // Si el usuario entra con #villa-merici o #experimental-merici, activa la pestaña correcta
  function syncTabFromHash() {
    if (window.location.hash === "#experimental-merici") {
      activateTab("experimental");
    } else if (window.location.hash === "#villa-merici") {
      activateTab("villa");
    }
  }
  syncTabFromHash();
  window.addEventListener("hashchange", syncTabFromHash);

  // 5. Menú móvil accesible
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navMenu.classList.toggle("is-open", !expanded);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
      });
    });
  }
})();
