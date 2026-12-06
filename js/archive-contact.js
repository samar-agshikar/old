/* ==========================================================================
   ACHIEVEMENT ARCHIVE (18 ITEMS), KEYBOARD LIGHTBOX, EMAIL COPY & TOASTS
   ========================================================================== */
import { ACHIEVEMENTS } from "./data.js";

/* Toast Notification Helper */
export function showToast(message) {
  const region = document.getElementById("toastRegion");
  if (!region) return;
  const item = document.createElement("div");
  item.className = "toast-item";
  item.textContent = message;
  region.appendChild(item);
  setTimeout(() => item.remove(), 3200);
}

/* Achievement Archive & Lightbox */
function initArchive() {
  const grid = document.getElementById("archiveGrid");
  const filtersEl = document.getElementById("archiveFilters");
  const searchInput = document.getElementById("archiveSearch");
  const countEl = document.getElementById("archiveCount");

  const lightbox = document.getElementById("archiveLightbox");
  const backdrop = document.getElementById("lightboxBackdrop");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  const lbImg = document.getElementById("lightboxImage");
  const lbMissing = document.getElementById("lightboxMissing");
  const lbMissingPath = document.getElementById("lightboxMissingPath");
  const lbCounter = document.getElementById("lightboxCounter");
  const lbCategory = document.getElementById("lightboxCategory");
  const lbTitle = document.getElementById("lightboxTitle");
  const lbDesc = document.getElementById("lightboxDesc");
  const lbStatus = document.getElementById("lightboxStatus");

  if (!grid || !lightbox) return;

  let activeCategory = "all";
  let query = "";
  let filtered = [...ACHIEVEMENTS];
  let currentIndex = 0;
  let lastTrigger = null;

  const assetPath = (file) => `assets/achievements/${encodeURIComponent(file)}`;

  const renderGrid = () => {
    const q = query.trim().toLowerCase();
    filtered = ACHIEVEMENTS.filter((item) => {
      const catMatch = activeCategory === "all" || item.category === activeCategory;
      const textMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.file.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "item" : "items"}`;
    }

    if (!filtered.length) {
      grid.innerHTML = `<p style="grid-column:1/-1;color:var(--ink-light-muted);padding:24px 0;">No achievements match “${query}”.</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (item, idx) => `
        <button type="button" class="archive-card" data-open-lightbox="${idx}" data-cursor-label="VIEW">
          <div class="archive-thumb">
            <img
              src="${assetPath(item.file)}"
              alt="${item.alt}"
              loading="lazy"
              decoding="async"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            />
            <div class="archive-thumb-fallback mono" aria-hidden="true">
              <span>IMAGE SLOT</span>
              <span>assets/achievements/${item.file}</span>
            </div>
          </div>
          <div class="archive-card-body">
            <div class="archive-card-top">
              <span class="mono archive-cat">${item.category}</span>
              ${item.needsVerification ? '<span class="mono verify-chip">VERIFY CAPTION</span>' : ""}
            </div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
        </button>`
      )
      .join("");
  };

  const updateLightbox = () => {
    const item = filtered[currentIndex];
    if (!item) return;

    lbCounter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(filtered.length).padStart(2, "0")}`;
    lbCategory.textContent = item.category;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.description;
    lbStatus.textContent = item.needsVerification ? "Caption pending visual confirmation" : "Verified record";

    lbMissing.hidden = true;
    lbImg.style.display = "block";
    lbImg.alt = item.alt;
    lbImg.onerror = () => {
      lbImg.style.display = "none";
      lbMissing.hidden = false;
      lbMissingPath.textContent = `Place original file at: assets/achievements/${item.file}`;
    };
    lbImg.src = assetPath(item.file);
  };

  const openLightbox = (index, trigger) => {
    lastTrigger = trigger;
    currentIndex = index;
    updateLightbox();
    lightbox.hidden = false;
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  };

  const stepLightbox = (delta) => {
    if (!filtered.length) return;
    currentIndex = (currentIndex + delta + filtered.length) % filtered.length;
    updateLightbox();
  };

  grid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-open-lightbox]");
    if (!card) return;
    openLightbox(Number(card.dataset.openLightbox), card);
  });

  if (filtersEl) {
    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeCategory = btn.dataset.filter;
      filtersEl.querySelectorAll(".filter-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderGrid();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      query = searchInput.value;
      renderGrid();
    });
  }

  closeBtn.addEventListener("click", closeLightbox);
  backdrop.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => stepLightbox(-1));
  nextBtn.addEventListener("click", () => stepLightbox(1));

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeLightbox();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepLightbox(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepLightbox(1);
    }
  });

  renderGrid();
}

/* Email Copy & Footer Year */
function initContact() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  if (!copyBtn) return;
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-email") || "info@the-1.app";
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const temp = document.createElement("textarea");
        temp.value = email;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      showToast(`Copied ${email} to clipboard`);
    } catch {
      showToast(`Email: ${email}`);
    }
  });
}

initArchive();
initContact();
