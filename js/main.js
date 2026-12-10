/* ==========================================================================
   Main Page Controller
   Hydrates dynamic sections (Home ticker, Services rows, Portfolio filterable
   gallery, Project detail page, About visual journal, Contact quick-links)
   and manages subtle editorial scroll reveals.
   ========================================================================== */

(function () {
  function initScrollReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    nodes.forEach((el) => observer.observe(el));
  }

  /**
   * Hydrates all [data-wa-link] and [data-ig-link] anchors from SITE_CONFIG.
   */
  function hydrateDirectContactLinks() {
    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      const msg = el.getAttribute("data-wa-message") || undefined;
      el.setAttribute("href", window.getWhatsAppUrl(msg));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    document.querySelectorAll("[data-ig-link]").forEach((el) => {
      el.setAttribute("href", window.SITE_CONFIG.contact.instagramUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    document.querySelectorAll("[data-wa-display]").forEach((el) => {
      el.textContent = window.SITE_CONFIG.contact.whatsappDisplay;
    });

    document.querySelectorAll("[data-ig-handle]").forEach((el) => {
      el.textContent = "@" + window.SITE_CONFIG.contact.instagramHandle;
    });
  }

  /**
   * HOME PAGE: Repeating horizontal featured work strip + Services preview
   */
  function renderHomePage() {
    const tickerTrack = document.getElementById("home-ticker-track");
    if (tickerTrack && window.SITE_DATA) {
      const projects = window.SITE_DATA.projects;
      const buildCards = (isClone) =>
        projects
          .map(
            (proj) => `
          <a href="work.html?slug=${proj.slug}"
             ${isClone ? 'aria-hidden="true" tabindex="-1"' : ""}
             class="group block shrink-0 w-[230px] sm:w-[270px] no-underline text-[#171717]">
            <div class="photo-frame photo-frame-interactive aspect-[3/4] w-full">
              <img src="${proj.cover}"
                   alt="${isClone ? "" : proj.title + " — " + proj.categoryLabel + " photography by Vivek Viswan in " + proj.location}"
                   style="object-position: ${proj.position || "50% 30%"}"
                   loading="eager" />
            </div>
            <div class="mt-3 flex items-baseline justify-between gap-2">
              <span class="font-display text-[19px] leading-tight group-hover:opacity-60 transition-opacity">${proj.title}</span>
              <span class="editorial-meta">${proj.categoryLabel}</span>
            </div>
          </a>
        `
          )
          .join("");

      // Duplicate sequence for seamless continuous loop
      tickerTrack.innerHTML = buildCards(false) + buildCards(true);
    }

    const homeServices = document.getElementById("home-services-list");
    if (homeServices && window.SITE_DATA) {
      homeServices.innerHTML = window.SITE_DATA.services
        .slice(0, 4)
        .map(
          (svc) => `
          <div class="hairline-t py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
            <div class="sm:col-span-4">
              <h3 class="font-display text-[24px] sm:text-[26px] leading-[1.1] m-0 text-[#171717]">
                ${svc.shortTitle}
              </h3>
            </div>
            <div class="sm:col-span-5">
              <p class="editorial-copy m-0 max-w-[360px]">${svc.description}</p>
            </div>
            <div class="sm:col-span-3 sm:text-right">
              <a href="${window.getWhatsAppUrl(svc.enquiryMessage)}"
                 target="_blank"
                 rel="noopener noreferrer"
                 class="editorial-link">
                <span class="link-arrow" aria-hidden="true">&crarr;</span>
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        `
        )
        .join("");
    }
  }

  /**
   * SERVICES PAGE: Horizontal editorial service rows with 1-2 vertical images
   */
  function renderServicesPage() {
    const listEl = document.getElementById("services-editorial-list");
    if (!listEl || !window.SITE_DATA) return;

    listEl.innerHTML = window.SITE_DATA.services
      .map((svc) => {
        const isPair = svc.images.length > 1;
        const imagesHtml = svc.images
          .map(
            (img) => `
            <div class="photo-frame ${
              isPair ? "w-[116px] sm:w-[122px]" : "w-[132px] sm:w-[138px]"
            } aspect-[3/4] shrink-0">
              <img src="${img.src}"
                   alt="${img.alt}"
                   style="object-position: ${img.position || "50% 30%"}"
                   loading="lazy" />
            </div>
          `
          )
          .join("");

        return `
          <article id="${svc.id}" class="hairline-t py-8 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-5 items-start reveal">
            <!-- Column 1: Service Title -->
            <div class="md:col-span-4">
              <h2 class="service-title m-0">
                ${svc.titleLines.join("<br>")}
              </h2>
            </div>

            <!-- Column 2: Description, Scope & Direct WhatsApp CTA -->
            <div class="md:col-span-4 flex flex-col justify-between gap-4">
              <p class="editorial-copy m-0 max-w-[300px]">
                ${svc.description}
              </p>
              <p class="editorial-meta m-0">
                ${svc.scope}
              </p>
              <div class="pt-1 flex flex-wrap items-center gap-5">
                <a href="${window.getWhatsAppUrl(svc.enquiryMessage)}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="editorial-link">
                  <span class="link-arrow" aria-hidden="true">&#8627;</span>
                  <span>Enquire on WhatsApp</span>
                </a>
                <a href="portfolio.html?category=${svc.id}"
                   class="editorial-link text-[#555555]">
                  <span>View Work</span>
                </a>
              </div>
            </div>

            <!-- Column 3: One or two tightly spaced vertical photographs -->
            <div class="md:col-span-4 flex md:justify-end gap-1.5">
              ${imagesHtml}
            </div>
          </article>
        `;
      })
      .join("");
  }

  /**
   * PORTFOLIO PAGE: Filterable editorial gallery + Lightbox trigger
   */
  function renderPortfolioPage() {
    const tabsEl = document.getElementById("portfolio-filter-tabs");
    const gridEl = document.getElementById("portfolio-gallery-grid");
    const countEl = document.getElementById("portfolio-count");
    if (!tabsEl || !gridEl || !window.SITE_DATA) return;

    const urlParams = new URLSearchParams(window.location.search);
    const initialCat = urlParams.get("category") || "all";
    const validIds = window.SITE_DATA.categories.map((c) => c.id);
    let activeCategory = validIds.includes(initialCat) ? initialCat : "all";

    function renderTabs() {
      tabsEl.innerHTML = window.SITE_DATA.categories
        .map(
          (cat) => `
          <button type="button"
                  data-category="${cat.id}"
                  aria-pressed="${cat.id === activeCategory}"
                  class="filter-tab ${cat.id === activeCategory ? "is-active" : ""}">
            ${cat.label}
          </button>
        `
        )
        .join("");

      tabsEl.querySelectorAll("button[data-category]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.getAttribute("data-category");
          renderTabs();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      const filtered =
        activeCategory === "all"
          ? window.SITE_DATA.portfolioItems
          : window.SITE_DATA.portfolioItems.filter(
              (item) => item.category === activeCategory
            );

      if (countEl) {
        countEl.textContent = `${String(filtered.length).padStart(2, "0")} Frames`;
      }

      gridEl.innerHTML = filtered
        .map((item, idx) => {
          const spanClass =
            item.aspect === "landscape" ? "sm:col-span-2" : "sm:col-span-1";
          const ratioClass =
            item.aspect === "landscape" ? "aspect-[16/10]" : "aspect-[3/4]";

          return `
            <figure class="${spanClass} m-0 group">
              <button type="button"
                      data-lightbox-index="${idx}"
                      aria-label="Open ${item.title} in full view"
                      class="block w-full p-0 m-0 border-0 bg-transparent text-left cursor-pointer">
                <div class="photo-frame photo-frame-interactive ${ratioClass} w-full">
                  <img src="${item.src}" alt="${item.alt}" loading="lazy" />
                </div>
              </button>
              <figcaption class="mt-3 flex items-baseline justify-between gap-3">
                <div>
                  <span class="font-display text-[19px] leading-tight text-[#171717] block">${item.title}</span>
                  <span class="editorial-meta">${item.categoryLabel} &middot; ${item.location}</span>
                </div>
                ${
                  item.projectSlug
                    ? `<a href="work.html?slug=${item.projectSlug}" class="editorial-meta uppercase no-underline text-[#555555] hover:text-black shrink-0">Series &rarr;</a>`
                    : ""
                }
              </figcaption>
            </figure>
          `;
        })
        .join("");

      gridEl.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const index = Number(btn.getAttribute("data-lightbox-index"));
          if (window.EditorialLightbox) {
            window.EditorialLightbox.open(filtered, index);
          }
        });
      });
    }

    renderTabs();
    renderGrid();
  }

  /**
   * WORK / PROJECT DETAIL PAGE (work.html?slug=...)
   */
  function renderProjectDetailPage() {
    const container = document.getElementById("project-detail-root");
    if (!container || !window.SITE_DATA) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const projects = window.SITE_DATA.projects;
    const projectIndex = Math.max(
      0,
      projects.findIndex((p) => p.slug === slug)
    );
    const project = projects[projectIndex] || projects[0];
    const nextProject = projects[(projectIndex + 1) % projects.length];

    document.title = `${project.title} — Vivek Viswan | Photographer in Kochi, Kerala`;

    const waMsg = `Hi Vivek, I just saw your "${project.title}" series and would love to discuss a similar shoot.`;

    const galleryHtml = project.gallery
      .map(
        (img, idx) => `
        <button type="button"
                data-project-lb="${idx}"
                aria-label="Inspect photograph ${idx + 1} from ${project.title}"
                class="block w-full p-0 m-0 border-0 bg-transparent cursor-pointer ${
                  img.aspect === "landscape" ? "sm:col-span-2" : "sm:col-span-1"
                }">
          <div class="photo-frame photo-frame-interactive ${
            img.aspect === "landscape" ? "aspect-[16/10]" : "aspect-[3/4]"
          } w-full">
            <img src="${img.src}" alt="${img.alt}" loading="${
          idx === 0 ? "eager" : "lazy"
        }" />
          </div>
        </button>
      `
      )
      .join("");

    container.innerHTML = `
      <div class="pt-14 sm:pt-20">
        <a href="portfolio.html" class="editorial-meta uppercase no-underline text-[#555555] hover:text-black inline-block mb-8">
          &larr; Back to Portfolio
        </a>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div class="md:col-span-7">
            <h1 class="display-title m-0">${project.title}</h1>
            <p class="lead-statement mt-5 mb-0 max-w-[460px]">${project.summary}</p>
          </div>
          <div class="md:col-span-5 grid grid-cols-3 gap-4 hairline-t pt-4">
            <div>
              <span class="editorial-meta uppercase block">Client</span>
              <span class="text-[12px] text-[#171717] mt-1 block">${project.client}</span>
            </div>
            <div>
              <span class="editorial-meta uppercase block">Year</span>
              <span class="text-[12px] text-[#171717] mt-1 block">${project.year}</span>
            </div>
            <div>
              <span class="editorial-meta uppercase block">Location</span>
              <span class="text-[12px] text-[#171717] mt-1 block">${project.location}</span>
            </div>
          </div>
        </div>

        <p class="editorial-copy mt-8 max-w-[540px]">${project.story}</p>

        <div class="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          ${galleryHtml}
        </div>

        <div class="mt-16 hairline-t pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p class="editorial-meta uppercase m-0">Commission a similar story</p>
            <div class="mt-2 flex flex-wrap items-center gap-6">
              <a href="${window.getWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="editorial-link">
                <span class="link-arrow" aria-hidden="true">&#8627;</span>
                <span>Discuss on WhatsApp</span>
              </a>
              <a href="${window.SITE_CONFIG.contact.instagramUrl}" target="_blank" rel="noopener noreferrer" class="editorial-link text-[#555555]">
                <span>Message on Instagram ↗</span>
              </a>
            </div>
          </div>
          <a href="work.html?slug=${nextProject.slug}" class="group no-underline text-[#171717] sm:text-right">
            <span class="editorial-meta uppercase block">Next Series</span>
            <span class="font-display text-[26px] leading-tight group-hover:opacity-60 transition-opacity">${nextProject.title} &rarr;</span>
          </a>
        </div>
      </div>
    `;

    const lbList = project.gallery.map((g, i) => ({
      src: g.src,
      alt: g.alt,
      title: `${project.title} — Frame 0${i + 1}`,
      categoryLabel: project.categoryLabel,
      location: project.location,
      year: project.year
    }));

    container.querySelectorAll("[data-project-lb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-project-lb"));
        if (window.EditorialLightbox) {
          window.EditorialLightbox.open(lbList, idx);
        }
      });
    });
  }

  /**
   * ABOUT PAGE: Asymmetric six-frame visual journal (matching editorial rhythm)
   */
  function renderAboutJournal() {
    const grid = document.getElementById("about-visual-journal");
    if (!grid || !window.SITE_DATA) return;

    const frames = window.SITE_DATA.visualJournal;
    // Asymmetric desktop column placement inspired by the editorial layout
    const placements = [
      "md:col-start-4 md:col-span-3",
      "md:col-start-7 md:col-span-3",
      "md:col-start-10 md:col-span-3",
      "md:col-start-1 md:col-span-3 md:mt-6",
      "md:col-start-6 md:col-span-3 md:mt-10",
      "md:col-start-9 md:col-span-3 md:mt-2"
    ];

    grid.innerHTML = frames
      .map(
        (frame, i) => `
        <div class="col-span-1 ${placements[i] || ""}">
          <div class="photo-frame aspect-[3/4] w-full">
            <img src="${frame.src}"
                 alt="${frame.alt}"
                 style="object-position: ${frame.position}"
                 loading="lazy" />
          </div>
        </div>
      `
      )
      .join("");
  }

  /**
   * CONTACT PAGE: Pre-filled WhatsApp quick enquiry rows (no contact forms)
   */
  function renderContactQuickStarters() {
    const list = document.getElementById("contact-quick-starters");
    if (!list || !window.SITE_DATA) return;

    list.innerHTML = window.SITE_DATA.services
      .map(
        (svc) => `
        <a href="${window.getWhatsAppUrl(svc.enquiryMessage)}"
           target="_blank"
           rel="noopener noreferrer"
           class="group hairline-t py-4 flex items-center justify-between gap-4 no-underline text-[#171717] hover:opacity-65 transition-opacity">
          <div>
            <span class="font-display text-[22px] leading-tight block">${svc.shortTitle}</span>
            <span class="editorial-meta">${svc.scope}</span>
          </div>
          <span class="text-[11px] uppercase tracking-[0.1em] shrink-0">WhatsApp &rarr;</span>
        </a>
      `
      )
      .join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page;
    hydrateDirectContactLinks();

    if (page === "home") renderHomePage();
    if (page === "services") renderServicesPage();
    if (page === "portfolio") renderPortfolioPage();
    if (page === "work") renderProjectDetailPage();
    if (page === "about") renderAboutJournal();
    if (page === "contact") renderContactQuickStarters();

    initScrollReveal();
  });
})();
