/* ==========================================================================
   CUSTOM CURSOR (IDLE-SLEEPING), FLOATING HEADER THEME, FULLSCREEN MENU
   ========================================================================== */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* 1. Custom Cursor with Idle Sleep */
function initCursor() {
  if (!isFinePointer || prefersReducedMotion) return;

  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  const label = document.getElementById("cursorLabel");
  if (!dot || !ring || !label) return;

  document.body.classList.add("has-custom-cursor");

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let ringX = targetX;
  let ringY = targetY;
  let rafId = null;

  const animate = () => {
    const dx = targetX - ringX;
    const dy = targetY - ringY;
    ringX += dx * 0.16;
    ringY += dy * 0.16;

    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

    if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
      rafId = requestAnimationFrame(animate);
    } else {
      ringX = targetX;
      ringY = targetY;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      rafId = null;
    }
  };

  const wake = () => {
    if (!rafId) rafId = requestAnimationFrame(animate);
  };

  window.addEventListener("pointermove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    dot.classList.add("is-visible");
    ring.classList.add("is-visible");
    wake();
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    dot.classList.remove("is-visible");
    ring.classList.remove("is-visible");
  });

  document.addEventListener("pointerover", (e) => {
    const labeled = e.target.closest("[data-cursor-label]");
    const interactive = e.target.closest("a, button, input, [role='tab']");
    if (labeled) {
      label.textContent = labeled.getAttribute("data-cursor-label");
      ring.classList.add("has-label");
      ring.classList.remove("is-hovering");
    } else if (interactive) {
      label.textContent = "";
      ring.classList.remove("has-label");
      ring.classList.add("is-hovering");
    } else {
      label.textContent = "";
      ring.classList.remove("has-label", "is-hovering");
    }
  });

  // Subtle magnetic pull
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.14;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
}

/* 2. Hero Subtle Parallax (Pointer-Fine Only) */
function initHeroParallax() {
  if (!isFinePointer || prefersReducedMotion) return;
  const hero = document.getElementById("index");
  const frame = document.getElementById("heroParallaxFrame");
  if (!hero || !frame) return;

  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    frame.style.transform = `translate3d(${(nx * -10).toFixed(1)}px, ${(ny * -8).toFixed(1)}px, 0)`;
  }, { passive: true });

  hero.addEventListener("pointerleave", () => {
    frame.style.transform = "";
  });
}

/* 3. Scroll Rail, Chapter Theme Adaptation & Reveal Observer */
function initScrollSystems() {
  const railFill = document.getElementById("scrollRailFill");
  const header = document.getElementById("siteHeader");
  const chapterIndicator = document.getElementById("activeChapterIndicator");
  const navLinks = document.querySelectorAll("[data-chapter-link]");
  const chapters = document.querySelectorAll("section[data-chapter]");

  // Throttled scroll progress bar
  let ticking = false;
  const updateRail = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    if (railFill) railFill.style.transform = `scaleX(${ratio})`;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateRail);
      ticking = true;
    }
  }, { passive: true });
  updateRail();

  // Active chapter & header light/dark theme observer
  if (chapters.length) {
    const chapterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const sec = entry.target;
          const label = sec.getAttribute("data-chapter");
          const theme = sec.getAttribute("data-theme") || "dark";
          const id = sec.id;

          if (header) header.setAttribute("data-header-theme", theme);
          if (chapterIndicator && label) chapterIndicator.textContent = label;

          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("data-chapter-link") === id);
          });
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.01 }
    );
    chapters.forEach((sec) => chapterObserver.observe(sec));
  }

  // One-shot reveal animations
  const reveals = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-in"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }
}

/* 4. Accessible Fullscreen Menu with Focus Trap */
function initMenu() {
  const toggleBtn = document.getElementById("menuToggle");
  const closeBtn = document.getElementById("menuClose");
  const menu = document.getElementById("fullscreenMenu");
  const backdrop = document.getElementById("menuBackdrop");
  if (!toggleBtn || !menu) return;

  let lastFocus = null;
  const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

  const openMenu = () => {
    lastFocus = document.activeElement;
    menu.hidden = false;
    menu.setAttribute("aria-hidden", "false");
    toggleBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => menu.classList.add("is-open"));
    if (closeBtn) closeBtn.focus();
  };

  const closeMenu = () => {
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    toggleBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("modal-open");
    setTimeout(() => {
      if (!menu.classList.contains("is-open")) menu.hidden = true;
    }, prefersReducedMotion ? 0 : 320);
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  };

  toggleBtn.addEventListener("click", () => {
    const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
    expanded ? closeMenu() : openMenu();
  });

  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  if (backdrop) backdrop.addEventListener("click", closeMenu);

  menu.querySelectorAll("[data-menu-link]").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (e) => {
    if (menu.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeMenu();
      return;
    }
    if (e.key === "Tab") {
      const focusables = [...menu.querySelectorAll(focusableSelector)];
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

initCursor();
initHeroParallax();
initScrollSystems();
initMenu();
