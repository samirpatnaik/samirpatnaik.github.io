// AI assisted development

(() => {
  const header = document.querySelector("[data-header]");
  const nav = document.querySelector("[data-nav]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const year = document.querySelector("[data-year]");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  const closeNav = () => {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImage = document.querySelector("[data-lightbox-image]");
  const lightboxCaption = document.querySelector("[data-lightbox-caption]");
  let lastFocus = null;

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
  };

  const openLightbox = (src, caption) => {
    if (!lightbox || !lightboxImage) return;
    lastFocus = document.activeElement;
    lightboxImage.src = src;
    lightboxImage.alt = caption || "Project screenshot";
    if (lightboxCaption) {
      lightboxCaption.textContent = caption || "";
    }
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = lightbox.querySelector(".lightbox__close");
    if (closeBtn) closeBtn.focus();
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-lightbox-src]");
    if (trigger) {
      event.preventDefault();
      openLightbox(
        trigger.getAttribute("data-lightbox-src"),
        trigger.getAttribute("data-lightbox-alt") || ""
      );
      return;
    }

    if (event.target.closest("[data-lightbox-close]")) {
      closeLightbox();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  const grid = document.querySelector("[data-project-grid]");
  const filters = document.querySelector("[data-project-filters]");
  const loadMoreBtn = document.querySelector("[data-load-more]");
  const countEl = document.querySelector("[data-project-count]");
  const allProjects = Array.isArray(window.PORTFOLIO_PROJECTS)
    ? window.PORTFOLIO_PROJECTS
    : [];

  const PAGE_SIZE = 12;
  let activeFilter = "all";
  let visibleCount = PAGE_SIZE;

  const escapeHtml = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const escapeAttr = (value) => escapeHtml(value).replaceAll("'", "&#39;");

  const getProjectUrl = (value) => {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      const url = new URL(value.trim());
      return url.protocol === "http:" || url.protocol === "https:"
        ? url.href
        : "";
    } catch {
      return "";
    }
  };

  const filteredProjects = () => {
    if (activeFilter === "all") return allProjects;
    return allProjects.filter((project) => project.category === activeFilter);
  };

  const renderProjects = () => {
    if (!grid) return;
    const items = filteredProjects();
    const slice = items.slice(0, visibleCount);

    grid.innerHTML = slice
      .map((project) => {
        const title = escapeHtml(project.title);
        const label = escapeHtml(project.label);
        const thumb = escapeAttr(project.thumb);
        const full = escapeAttr(project.full);
        const projectUrl = getProjectUrl(project.url);
        const imageFitClass =
          project.imageFit === "contain" ? " project-card--contain-image" : "";
        return `
          <article class="project-card${imageFitClass}">
            <button
              type="button"
              class="project-card__image-trigger"
              data-lightbox-src="${full}"
              data-lightbox-alt="${title}"
              aria-label="View screenshot for ${title}"
            >
              <span class="project-card__media">
                <img src="${thumb}" alt="${title}" width="400" height="300" loading="lazy" decoding="async">
              </span>
            </button>
            <div class="project-card__meta">
              <span class="project-card__label">${label}</span>
              <span class="project-card__title">${title}</span>
              ${projectUrl ? `<a class="project-card__link" href="${escapeAttr(projectUrl)}" target="_blank" rel="noopener noreferrer">View Project <span aria-hidden="true">↗</span></a>` : ""}
            </div>
          </article>
        `;
      })
      .join("");

    if (countEl) {
      countEl.textContent = `Showing ${slice.length} of ${items.length} projects`;
    }

    if (loadMoreBtn) {
      const hasMore = slice.length < items.length;
      loadMoreBtn.hidden = !hasMore;
      loadMoreBtn.disabled = !hasMore;
    }
  };

  if (filters) {
    filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;

      activeFilter = button.getAttribute("data-filter") || "all";
      visibleCount = PAGE_SIZE;

      filters.querySelectorAll("[data-filter]").forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-pressed", selected ? "true" : "false");
      });

      renderProjects();
    });
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      visibleCount += PAGE_SIZE;
      renderProjects();
    });
  }

  renderProjects();
})();
