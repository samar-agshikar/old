/* ==========================================================================
   SAMAR AGSHIKAR — INTERACTION & MOTION ENGINE
   - Organic fluid-mask reveal canvas
   - Spring-interpolated precision cursor (desktop fine pointer only)
   - Header light/dark polarity adaptation
   - Fullscreen navigation drawer with focus management and Escape close
   - Interactive THE 1 module explorer
   - KerniqOS roadmap switcher
   - Direct contact composer (mailto + clipboard)
========================================================================== */

(() => {
  'use strict';

  const CONTACT_EMAIL = 'samar@the-1.app';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /* ------------------------------------------------------------------------
     1. SCROLL PROGRESS & ADAPTIVE HEADER POLARITY
  ------------------------------------------------------------------------ */
  const header = $('#siteHeader');
  const progressBar = $('#scrollProgressBar');
  const themedSections = $$('[data-theme]');

  let scrollTicking = false;

  function updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 36);

      const probeY = Math.min(48, Math.max(0, window.innerHeight * 0.12));
      let currentTheme = 'light';

      for (const section of themedSections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          currentTheme = section.getAttribute('data-theme') || 'light';
          break;
        }
      }

      header.classList.toggle('is-dark', currentTheme === 'dark');
    }

    scrollTicking = false;
  }

  function requestScrollUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     2. FULLSCREEN NAVIGATION DRAWER
  ------------------------------------------------------------------------ */
  const menuToggle = $('#menuToggle');
  const navOverlay = $('#navOverlay');
  const navClose = $('#navClose');
  const navLinks = $$('[data-nav-link]');
  let previousFocus = null;

  const focusableInNav = () => navOverlay
    ? $$('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])', navOverlay)
        .filter((el) => !el.hasAttribute('hidden') && el.getAttribute('aria-hidden') !== 'true')
    : [];

  function openNav() {
    if (!navOverlay || !menuToggle) return;

    previousFocus = document.activeElement;
    navOverlay.classList.add('is-open');
    navOverlay.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-is-open');

    const firstTarget = navClose || focusableInNav()[0];
    firstTarget?.focus();
  }

  function closeNav({ restoreFocus = true } = {}) {
    if (!navOverlay || !menuToggle) return;

    navOverlay.classList.remove('is-open');
    navOverlay.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-is-open');

    if (restoreFocus) {
      const target = previousFocus && typeof previousFocus.focus === 'function'
        ? previousFocus
        : menuToggle;
      target.focus();
    }
  }

  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    expanded ? closeNav() : openNav();
  });

  navClose?.addEventListener('click', () => closeNav());

  navOverlay?.addEventListener('click', (event) => {
    if (event.target === navOverlay && navOverlay.hasAttribute('data-close-on-backdrop')) {
      closeNav();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navOverlay?.classList.contains('is-open')) {
        closeNav({ restoreFocus: false });
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (!navOverlay?.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeNav();
      return;
    }

    if (event.key === 'Tab') {
      const items = focusableInNav();
      if (!items.length) {
        event.preventDefault();
        navOverlay.focus();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     3. SCROLL REVEAL OBSERVER
  ------------------------------------------------------------------------ */
  const revealItems = $$('.reveal-up');

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const delay = Math.max(0, Number(entry.target.getAttribute('data-delay') || 0));
        window.setTimeout(() => entry.target.classList.add('is-visible'), delay);
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.14,
      rootMargin: '0px 0px -40px 0px'
    });

    revealItems.forEach((element) => revealObserver.observe(element));
  } else {
    revealItems.forEach((element) => element.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     4. RESTRAINED SPRING-INTERPOLATED CUSTOM CURSOR
  ------------------------------------------------------------------------ */
  if (isFinePointer && !prefersReducedMotion) {
    const dot = $('.cursor-dot');
    const ring = $('.cursor-ring');
    const labelEl = $('.cursor-label');

    if (dot && ring && labelEl) {
      let targetX = -100;
      let targetY = -100;
      let ringX = -100;
      let ringY = -100;
      let cursorVisible = false;
      let cursorFrame = 0;

      window.addEventListener('pointermove', (event) => {
        targetX = event.clientX;
        targetY = event.clientY;

        if (!cursorVisible) {
          ringX = targetX;
          ringY = targetY;
          cursorVisible = true;
          dot.classList.add('is-visible');
          ring.classList.add('is-visible');
        }

        dot.style.transform = `translate3d(${targetX - 3.5}px, ${targetY - 3.5}px, 0)`;
      }, { passive: true });

      document.addEventListener('pointerleave', () => {
        cursorVisible = false;
        dot.classList.remove('is-visible');
        ring.classList.remove('is-visible');
      });

      $$('[data-cursor]').forEach((element) => {
        element.addEventListener('pointerenter', () => {
          labelEl.textContent = element.getAttribute('data-cursor') || '';
          ring.classList.add('is-labeled');
        });
        element.addEventListener('pointerleave', () => {
          ring.classList.remove('is-labeled');
          labelEl.textContent = '';
        });
      });

      const animateCursor = () => {
        ringX += (targetX - ringX) * 0.16;
        ringY += (targetY - ringY) * 0.16;

        const width = ring.offsetWidth;
        const height = ring.offsetHeight;
        ring.style.transform = `translate3d(${ringX - width / 2}px, ${ringY - height / 2}px, 0)`;

        cursorFrame = window.requestAnimationFrame(animateCursor);
      };

      cursorFrame = window.requestAnimationFrame(animateCursor);
      window.addEventListener('pagehide', () => window.cancelAnimationFrame(cursorFrame), { once: true });
    }
  }

  /* ------------------------------------------------------------------------
     5. HERO INTERACTIVE ORGANIC FLUID-MASK REVEAL CANVAS
     Uses two abstract architectural layers. No portrait is drawn or reused.
  ------------------------------------------------------------------------ */
  const heroStage = $('#heroStage');
  const canvas = $('#heroFluidCanvas');
  const stageHint = $('#stageHint');

  if (heroStage && canvas) {
    const ctx = canvas.getContext('2d');
    const baseLayer = document.createElement('canvas');
    const revealLayer = document.createElement('canvas');
    const maskLayer = document.createElement('canvas');

    const baseCtx = baseLayer.getContext('2d');
    const revealCtx = revealLayer.getContext('2d');
    const maskCtx = maskLayer.getContext('2d');

    if (ctx && baseCtx && revealCtx && maskCtx) {
      let width = 0;
      let height = 0;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      let ambientPhase = 0;
      let animationFrame = 0;
      let isDrawing = false;
      let lastPointer = null;
      let activePointerId = null;

      const trail = [];
      const MAX_TRAIL = 22;
      const isTouch = !isFinePointer;

      if (isTouch && stageHint) stageHint.textContent = 'TAP OR DRAG TO REVEAL';

      function drawArchitecturalLayer(context, w, h, darkMode) {
        context.save();
        context.clearRect(0, 0, w, h);
        context.fillStyle = darkMode ? '#282C20' : '#ECECE3';
        context.fillRect(0, 0, w, h);

        context.strokeStyle = darkMode ? 'rgba(210,255,0,0.12)' : 'rgba(30,35,24,0.10)';
        context.lineWidth = 1;
        const grid = Math.max(28, Math.round(Math.min(w, h) / 12));

        for (let x = 0; x <= w; x += grid) {
          context.beginPath();
          context.moveTo(x, 0);
          context.lineTo(x, h);
          context.stroke();
        }

        for (let y = 0; y <= h; y += grid) {
          context.beginPath();
          context.moveTo(0, y);
          context.lineTo(w, y);
          context.stroke();
        }

        context.strokeStyle = darkMode ? 'rgba(210,255,0,0.55)' : 'rgba(40,44,32,0.50)';
        context.lineWidth = Math.max(1, w * 0.0015);
        context.beginPath();
        context.arc(w * 0.78, h * 0.48, Math.min(w, h) * 0.31, -Math.PI * 0.72, Math.PI * 0.72);
        context.stroke();

        context.strokeStyle = darkMode ? 'rgba(236,238,227,0.32)' : 'rgba(40,44,32,0.24)';
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(w * 0.08, h * 0.78);
        context.lineTo(w * 0.92, h * 0.22);
        context.stroke();

        context.fillStyle = darkMode ? '#D2FF00' : '#282C20';
        context.font = `600 ${Math.max(11, Math.round(w * 0.012))}px Arial, sans-serif`;
        context.fillText(darkMode ? 'BUILD / EXPLORE' : 'SAMAR AGSHIKAR', w * 0.07, h * 0.13);

        context.restore();
      }

      function resizeCanvas() {
        const rect = heroStage.getBoundingClientRect();
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        [canvas, baseLayer, revealLayer, maskLayer].forEach((layer) => {
          layer.width = Math.round(width * dpr);
          layer.height = Math.round(height * dpr);
          layer.style.width = `${width}px`;
          layer.style.height = `${height}px`;
        });

        [ctx, baseCtx, revealCtx, maskCtx].forEach((context) => {
          context.setTransform(dpr, 0, 0, dpr, 0, 0);
        });

        drawArchitecturalLayer(baseCtx, width, height, false);
        drawArchitecturalLayer(revealCtx, width, height, true);
        renderFluidCanvas();
      }

      function addTrailPoint(x, y, velocity = 0) {
        const speed = Math.min(1, Math.max(0, velocity / 36));
        trail.push({
          x,
          y,
          radius: Math.max(34, Math.min(92, Math.min(width, height) * (0.105 + speed * 0.035))),
          life: 1,
          decay: 0.012 + speed * 0.006,
          angle: Math.random() * Math.PI * 2,
          wobble: 0.7 + Math.random() * 0.6
        });

        while (trail.length > MAX_TRAIL) trail.shift();
      }

      function drawOrganicBlob(context, point, phase) {
        const { x, y, radius, life, angle, wobble } = point;
        const r = radius * (0.62 + life * 0.38);
        const points = 11;

        context.beginPath();
        for (let i = 0; i <= points; i++) {
          const a = (i / points) * Math.PI * 2;
          const wave = 1 + Math.sin(a * 3 + phase + angle) * 0.10
                         + Math.cos(a * 2 - phase * 0.7) * 0.07;
          const px = x + Math.cos(a) * r * wave * wobble;
          const py = y + Math.sin(a) * r * wave * 0.82;
          if (i === 0) context.moveTo(px, py);
          else context.lineTo(px, py);
        }
        context.closePath();
        context.fill();
      }

      function renderFluidCanvas() {
        if (!width || !height) return;

        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(baseLayer, 0, 0, width, height);

        if (trail.length) {
          drawArchitecturalLayer(revealCtx, width, height, true);
          maskCtx.clearRect(0, 0, width, height);
          maskCtx.fillStyle = '#fff';
          maskCtx.globalCompositeOperation = 'source-over';

          trail.forEach((point) => {
            const gradient = maskCtx.createRadialGradient(
              point.x, point.y, point.radius * 0.08,
              point.x, point.y, point.radius
            );
            gradient.addColorStop(0, `rgba(255,255,255,${point.life})`);
            gradient.addColorStop(0.72, `rgba(255,255,255,${point.life * 0.92})`);
            gradient.addColorStop(1, 'rgba(255,255,255,0)');
            maskCtx.fillStyle = gradient;
            drawOrganicBlob(maskCtx, point, ambientPhase);
          });

          revealCtx.globalCompositeOperation = 'destination-in';
          revealCtx.drawImage(maskLayer, 0, 0, width, height);
          revealCtx.globalCompositeOperation = 'source-over';

          ctx.drawImage(revealLayer, 0, 0, width, height);
        }

        const latest = trail[trail.length - 1];
        if (latest && latest.life > 0.08) {
          const glowRadius = latest.radius * 1.12;
          const glow = ctx.createRadialGradient(latest.x, latest.y, glowRadius * 0.65, latest.x, latest.y, glowRadius);
          glow.addColorStop(0, 'rgba(210,255,0,0)');
          glow.addColorStop(0.82, 'rgba(210,255,0,0.035)');
          glow.addColorStop(1, 'rgba(210,255,0,0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(latest.x, latest.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      function animateFluid() {
        let alive = false;
        ambientPhase += 0.018;

        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].life -= trail[i].decay;
          if (trail[i].life <= 0) trail.splice(i, 1);
          else alive = true;
        }

        renderFluidCanvas();

        if (alive || isDrawing) {
          animationFrame = window.requestAnimationFrame(animateFluid);
        } else {
          animationFrame = 0;
        }
      }

      function ensureAnimation() {
        if (!animationFrame && !prefersReducedMotion) {
          animationFrame = window.requestAnimationFrame(animateFluid);
        } else if (prefersReducedMotion) {
          renderFluidCanvas();
        }
      }

      function getStagePoint(event) {
        const rect = heroStage.getBoundingClientRect();
        return {
          x: Math.max(0, Math.min(width, event.clientX - rect.left)),
          y: Math.max(0, Math.min(height, event.clientY - rect.top))
        };
      }

      function handlePointerDown(event) {
        if (event.pointerType === 'mouse' && !isFinePointer) return;
        activePointerId = event.pointerId;
        heroStage.setPointerCapture?.(event.pointerId);
        const point = getStagePoint(event);
        lastPointer = point;
        isDrawing = true;
        addTrailPoint(point.x, point.y);
        ensureAnimation();
      }

      function handlePointerMove(event) {
        if (isFinePointer && event.pointerType === 'mouse') return;
        const point = getStagePoint(event);

        if (isDrawing && event.pointerId === activePointerId) {
          const previous = lastPointer || point;
          const distance = Math.hypot(point.x - previous.x, point.y - previous.y);
          const steps = Math.max(1, Math.ceil(distance / 18));

          for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            addTrailPoint(
              previous.x + (point.x - previous.x) * t,
              previous.y + (point.y - previous.y) * t,
              distance / steps
            );
          }

          lastPointer = point;
          ensureAnimation();
        }
      }

      function handlePointerUp(event) {
        if (event.pointerId !== activePointerId) return;
        isDrawing = false;
        activePointerId = null;
        lastPointer = null;
        ensureAnimation();
      }

      heroStage.addEventListener('pointerdown', handlePointerDown);
      heroStage.addEventListener('pointermove', handlePointerMove, { passive: true });
      heroStage.addEventListener('pointerup', handlePointerUp);
      heroStage.addEventListener('pointercancel', handlePointerUp);
      heroStage.addEventListener('lostpointercapture', handlePointerUp);

      if (isFinePointer) {
        heroStage.addEventListener('pointermove', (event) => {
          if (event.pointerType !== 'mouse') return;
          const point = getStagePoint(event);
          const previous = heroStage._lastFluidMousePoint;
          if (!previous || Math.hypot(point.x - previous.x, point.y - previous.y) > 5) {
            addTrailPoint(point.x, point.y, previous
              ? Math.hypot(point.x - previous.x, point.y - previous.y)
              : 0);
            heroStage._lastFluidMousePoint = point;
            ensureAnimation();
          }
        }, { passive: true });
      }

      if ('ResizeObserver' in window) {
        const resizeObserver = new ResizeObserver(resizeCanvas);
        resizeObserver.observe(heroStage);
      } else {
        window.addEventListener('resize', resizeCanvas, { passive: true });
      }

      resizeCanvas();
      canvas.setAttribute('aria-hidden', 'true');
    }
  }

  /* ------------------------------------------------------------------------
     6. THE 1 INTERACTIVE MODULE EXPLORER
  ------------------------------------------------------------------------ */
  const moduleButtons = $$('[data-module-button]');
  const modulePanels = $$('[data-module-panel]');

  function activateModule(button) {
    const key = button.getAttribute('data-module-button');
    if (!key) return;

    moduleButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
      item.setAttribute('tabindex', active ? '0' : '-1');
    });

    modulePanels.forEach((panel) => {
      const active = panel.getAttribute('data-module-panel') === key;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
      panel.setAttribute('aria-hidden', String(!active));
    });
  }

  moduleButtons.forEach((button, index) => {
    button.addEventListener('click', () => activateModule(button));
    button.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();

      let nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % moduleButtons.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + moduleButtons.length) % moduleButtons.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = moduleButtons.length - 1;

      const next = moduleButtons[nextIndex];
      if (next) {
        activateModule(next);
        next.focus();
      }
    });
  });

  if (moduleButtons.length && !moduleButtons.some((button) => button.classList.contains('is-active'))) {
    activateModule(moduleButtons[0]);
  }

  /* ------------------------------------------------------------------------
     7. KERNIQOS ROADMAP SWITCHER
  ------------------------------------------------------------------------ */
  const roadmapTabs = $$('[data-roadmap-tab]');
  const roadmapPanels = $$('[data-roadmap-panel]');

  function activateRoadmap(tab) {
    const key = tab.getAttribute('data-roadmap-tab');
    if (!key) return;

    roadmapTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
      item.setAttribute('tabindex', active ? '0' : '-1');
    });

    roadmapPanels.forEach((panel) => {
      const active = panel.getAttribute('data-roadmap-panel') === key;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
      panel.setAttribute('aria-hidden', String(!active));
    });
  }

  roadmapTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateRoadmap(tab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();

      let nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % roadmapTabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + roadmapTabs.length) % roadmapTabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = roadmapTabs.length - 1;

      const next = roadmapTabs[nextIndex];
      if (next) {
        activateRoadmap(next);
        next.focus();
      }
    });
  });

  if (roadmapTabs.length && !roadmapTabs.some((tab) => tab.classList.contains('is-active'))) {
    activateRoadmap(roadmapTabs[0]);
  }

  /* ------------------------------------------------------------------------
     8. DIRECT CONTACT COMPOSER
  ------------------------------------------------------------------------ */
  const contactForm = $('form[data-contact-form]');
  const contactCopy = $('[data-contact-copy]');
  const contactFeedback = $('[data-contact-feedback]');

  function showContactFeedback(message) {
    if (!contactFeedback) return;
    contactFeedback.textContent = message;
    contactFeedback.setAttribute('role', 'status');
    contactFeedback.setAttribute('aria-live', 'polite');
  }

  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !message) {
      showContactFeedback('Please complete all fields before sending.');
      return;
    }

    const subject = encodeURIComponent(`Website enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    showContactFeedback('Opening your email application…');
    window.location.href = mailto;
  });

  contactCopy?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      showContactFeedback('Email address copied.');
    } catch (error) {
      showContactFeedback(`Email: ${CONTACT_EMAIL}`);
    }
  });

  /* ------------------------------------------------------------------------
     9. GENERAL INTERACTION POLISH
  ------------------------------------------------------------------------ */

  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (navOverlay?.classList.contains('is-open')) {
        closeNav({ restoreFocus: false });
      }
    });
  });

  $$('a[href="#"]').forEach((link) => {
    link.addEventListener('click', (event) => event.preventDefault());
  });

  $$('a[data-external]').forEach((link) => {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });

  $$('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.getAttribute('data-copy');
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        const original = button.getAttribute('aria-label');
        button.setAttribute('aria-label', 'Copied');
        button.classList.add('is-copied');
        window.setTimeout(() => {
          button.classList.remove('is-copied');
          if (original) button.setAttribute('aria-label', original);
          else button.removeAttribute('aria-label');
        }, 1400);
      } catch {
        // Clipboard may be unavailable outside secure contexts.
      }
    });
  });

})();
