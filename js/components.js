/* ==========================================================================
   Reusable UI Components — Header, Footer (with ApertureMark), Lightbox
   Mounted dynamically on every page for clean, maintainable static HTML.
   ========================================================================== */

(function () {
  /**
   * Minimal black circular aperture / shutter SVG mark for the footer CTA.
   */
  function getApertureMarkSvg() {
    return `
      <svg class="w-6 h-6 shrink-0 text-black transition-transform duration-300 group-hover:rotate-45" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="12.5" stroke="currentColor" stroke-width="1.35"/>
        <path d="M14 1.5L18.2 11.2M24.8 7.8L14.5 11.2M24.8 20.2L16.3 14M14 26.5L9.8 16.8M3.2 20.2L13.5 16.8M3.2 7.8L11.7 14" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
      </svg>
    `;
  }

  /**
   * Renders the shared compact editorial SiteHeader.
   */
  function mountHeader() {
    const mount = document.getElementById("site-header");
    if (!mount || !window.SITE_CONFIG) return;

    const currentPage = document.body.dataset.page || "";
    const linksHtml = window.SITE_CONFIG.navLinks
      .map((item) => {
        const isCurrent = currentPage === item.id;
        return `
          <a href="${item.href}"
             ${isCurrent ? 'aria-current="page"' : ""}
             class="editorial-underline text-[11px] uppercase tracking-[0.12em] ${
               isCurrent ? "text-black" : "text-[#555555] hover:text-black"
             } transition-colors">
            ${item.label}
          </a>
        `;
      })
      .join("");

    const mobileLinksHtml = window.SITE_CONFIG.navLinks
      .map((item) => {
        const isCurrent = currentPage === item.id;
        return `
          <a href="${item.href}"
             ${isCurrent ? 'aria-current="page"' : ""}
             class="block py-2.5 text-[12px] uppercase tracking-[0.12em] ${
               isCurrent ? "text-black" : "text-[#555555]"
             }">
            ${item.label}
          </a>
        `;
      })
      .join("");

    mount.innerHTML = `
      <header class="pt-4 pb-3 bg-white">
        <div class="editorial-container flex items-center justify-between min-h-[36px]">
          <a href="index.html"
             class="text-[11px] sm:text-[12px] uppercase tracking-[0.16em] text-[#171717] hover:opacity-65 transition-opacity no-underline">
            ${window.SITE_CONFIG.wordmark}
          </a>

          <nav aria-label="Primary Navigation" class="hidden sm:flex items-center gap-6">
            ${linksHtml}
          </nav>

          <button type="button"
                  id="mobile-menu-toggle"
                  aria-expanded="false"
                  aria-controls="mobile-nav-panel"
                  class="sm:hidden text-[11px] uppercase tracking-[0.12em] text-[#171717] bg-transparent border-0 p-1 cursor-pointer">
            Menu
          </button>
        </div>

        <div id="mobile-nav-panel" class="mobile-nav-panel sm:hidden">
          <nav aria-label="Mobile Navigation" class="editorial-container pt-3 pb-4 border-b border-[#D5D5D5]">
            ${mobileLinksHtml}
            <div class="pt-3 mt-2 border-t border-[#EAEAEA] flex items-center gap-5">
              <a href="${window.getWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="text-[11px] uppercase tracking-[0.1em] text-black no-underline">
                WhatsApp ↗
              </a>
              <a href="${window.SITE_CONFIG.contact.instagramUrl}" target="_blank" rel="noopener noreferrer" class="text-[11px] uppercase tracking-[0.1em] text-[#555555] no-underline">
                Instagram ↗
              </a>
            </div>
          </nav>
        </div>
      </header>
    `;

    const toggle = document.getElementById("mobile-menu-toggle");
    const panel = document.getElementById("mobile-nav-panel");
    if (toggle && panel) {
      toggle.addEventListener("click", () => {
        const isOpen = panel.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.textContent = isOpen ? "Close" : "Menu";
      });
    }
  }

  /**
   * Renders the shared three-column editorial SiteFooter.
   */
  function mountFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount || !window.SITE_CONFIG) return;

    const year = new Date().getFullYear();
    const waUrl = window.getWhatsAppUrl();
    const igUrl = window.SITE_CONFIG.contact.instagramUrl;

    const siteLinksHtml = window.SITE_CONFIG.navLinks
      .map(
        (item) => `
        <li>
          <a href="${item.href}" class="font-display text-[17px] leading-[1.55] text-[#171717] hover:opacity-55 transition-opacity no-underline">
            ${item.label}
          </a>
        </li>
      `
      )
      .join("");

    mount.innerHTML = `
      <footer class="mt-24 sm:mt-28 pb-16 sm:pb-20 bg-white">
        <div class="editorial-container hairline-t pt-12 sm:pt-14">
          <div class="grid grid-cols-2 sm:grid-cols-12 gap-y-10 gap-x-6 items-start">
            <!-- Left group: Site links -->
            <div class="col-span-1 sm:col-span-3">
              <p class="editorial-meta uppercase mb-3">Navigate</p>
              <ul class="list-none p-0 m-0 space-y-1">
                ${siteLinksHtml}
              </ul>
            </div>

            <!-- Middle group: Direct channels -->
            <div class="col-span-1 sm:col-span-4">
              <p class="editorial-meta uppercase mb-3">Connect</p>
              <ul class="list-none p-0 m-0 space-y-1">
                <li>
                  <a href="${waUrl}" target="_blank" rel="noopener noreferrer"
                     class="font-display text-[17px] leading-[1.55] text-[#171717] hover:opacity-55 transition-opacity no-underline">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="${igUrl}" target="_blank" rel="noopener noreferrer"
                     class="font-display text-[17px] leading-[1.55] text-[#171717] hover:opacity-55 transition-opacity no-underline">
                    Instagram
                  </a>
                </li>
                <li class="pt-3">
                  <span class="editorial-meta block">${window.SITE_CONFIG.location.display}</span>
                </li>
              </ul>
            </div>

            <!-- Right group: Closing editorial CTA -->
            <div class="col-span-2 sm:col-span-5 sm:flex sm:justify-end">
              <a href="contact.html" class="group inline-flex items-center gap-4 no-underline text-[#171717]">
                <span class="font-display text-[32px] sm:text-[38px] leading-[1.06] tracking-[-0.015em] group-hover:opacity-65 transition-opacity">
                  Let&rsquo;s Frame<br>Your Story
                </span>
                ${getApertureMarkSvg()}
              </a>
            </div>
          </div>

          <div class="mt-14 pt-6 border-t border-[#EFEFEF] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] text-[#777777]">
            <p class="m-0">&copy; ${year} ${window.SITE_CONFIG.brandName}. Photography &amp; Visual Direction &mdash; Kochi, Kerala.</p>
            <p class="m-0">Available across Kerala, India &amp; worldwide.</p>
          </div>
        </div>
      </footer>
    `;
  }

  /**
   * Reusable distraction-free Lightbox viewer for Portfolio & Project galleries.
   */
  function initLightbox() {
    let items = [];
    let currentIndex = 0;

    const backdrop = document.createElement("div");
    backdrop.id = "editorial-lightbox";
    backdrop.className = "lightbox-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.setAttribute("aria-label", "Image viewer");
    backdrop.innerHTML = `
      <div class="w-full max-w-[1100px] mx-auto flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#555555]">
        <span id="lb-counter">01 / 01</span>
        <button type="button" id="lb-close" class="bg-transparent border-0 text-[11px] uppercase tracking-[0.12em] text-black cursor-pointer py-1 px-2 hover:opacity-60">
          Close [Esc]
        </button>
      </div>
      <div class="flex-1 flex items-center justify-center my-4 relative w-full max-w-[1100px] mx-auto">
        <img id="lb-image" class="lightbox-img" alt="" />
      </div>
      <div class="w-full max-w-[1100px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#E5E5E5] pt-4">
        <div>
          <p id="lb-title" class="font-display text-[22px] leading-tight text-[#171717] m-0"></p>
          <p id="lb-meta" class="editorial-meta m-0 mt-1"></p>
        </div>
        <div class="flex items-center gap-6">
          <button type="button" id="lb-prev" class="bg-transparent border-0 text-[11px] uppercase tracking-[0.12em] text-black cursor-pointer py-1 hover:opacity-60">
            &larr; Previous
          </button>
          <button type="button" id="lb-next" class="bg-transparent border-0 text-[11px] uppercase tracking-[0.12em] text-black cursor-pointer py-1 hover:opacity-60">
            Next &rarr;
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const imgEl = backdrop.querySelector("#lb-image");
    const titleEl = backdrop.querySelector("#lb-title");
    const metaEl = backdrop.querySelector("#lb-meta");
    const counterEl = backdrop.querySelector("#lb-counter");
    const closeBtn = backdrop.querySelector("#lb-close");
    const prevBtn = backdrop.querySelector("#lb-prev");
    const nextBtn = backdrop.querySelector("#lb-next");

    function renderCurrent() {
      const item = items[currentIndex];
      if (!item) return;
      imgEl.src = item.src;
      imgEl.alt = item.alt || item.title || "";
      titleEl.textContent = item.title || "";
      metaEl.textContent = [item.categoryLabel, item.location, item.year]
        .filter(Boolean)
        .join(" · ");
      const pad = (n) => String(n).padStart(2, "0");
      counterEl.textContent = `${pad(currentIndex + 1)} / ${pad(items.length)}`;
    }

    function close() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function open(list, index) {
      items = list;
      currentIndex = index;
      renderCurrent();
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function step(delta) {
      if (!items.length) return;
      currentIndex = (currentIndex + delta + items.length) % items.length;
      renderCurrent();
    }

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", () => step(-1));
    nextBtn.addEventListener("click", () => step(1));

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });

    document.addEventListener("keydown", (e) => {
      if (!backdrop.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });

    window.EditorialLightbox = { open, close };
  }

  document.addEventListener("DOMContentLoaded", () => {
    mountHeader();
    mountFooter();
    initLightbox();
  });
})();
