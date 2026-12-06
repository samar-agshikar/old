/* ==========================================================================
   INTERACTIVE SHOWCASES — PROJECT TABS, THE 1, KERNIQOS, AARAMBH GAZE, LAB
   ========================================================================== */
import { THE1_MODULES, KERNIQ_STAGES } from "./data.js";

/* 1. Selected Work Accessible Tab Switcher */
function initProjectTabs() {
  const tablist = document.getElementById("projectTablist");
  if (!tablist) return;
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];

  const activateTab = (tab, moveFocus = false) => {
    tabs.forEach((t) => {
      const isSelected = t === tab;
      t.classList.toggle("is-active", isSelected);
      t.setAttribute("aria-selected", String(isSelected));
      t.tabIndex = isSelected ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) {
        panel.hidden = !isSelected;
        panel.classList.toggle("is-active", isSelected);
      }
    });
    if (moveFocus) tab.focus();
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        activateTab(tabs[(idx + 1) % tabs.length], true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        activateTab(tabs[(idx - 1 + tabs.length) % tabs.length], true);
      } else if (e.key === "Home") {
        e.preventDefault();
        activateTab(tabs[0], true);
      } else if (e.key === "End") {
        e.preventDefault();
        activateTab(tabs[tabs.length - 1], true);
      }
    });
  });
}

/* 2. THE 1 — Interactive 9-Module Workspace */
function initThe1Showcase() {
  const nav = document.getElementById("the1ModuleNav");
  const viewport = document.getElementById("the1Viewport");
  const slugEl = document.getElementById("the1CurrentSlug");
  if (!nav || !viewport) return;

  let activeId = THE1_MODULES[0].id;
  const checkState = new Map();
  THE1_MODULES.forEach((m) => {
    if (m.items) m.items.forEach((it) => checkState.set(it.id, it.done));
  });

  let activeDay = "Monday";
  let cardIndex = 0;
  let cardFlipped = false;
  let tutorIndex = 0;

  const renderModule = () => {
    const mod = THE1_MODULES.find((m) => m.id === activeId) || THE1_MODULES[0];
    if (slugEl) slugEl.textContent = mod.id;

    nav.querySelectorAll(".the1-mod-btn").forEach((btn) => {
      const selected = btn.dataset.modId === mod.id;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", String(selected));
    });

    let bodyHtml = "";

    if (mod.type === "checklist") {
      bodyHtml = `<div class="mod-list">${mod.items
        .map((item) => {
          const done = checkState.get(item.id);
          return `
            <div class="mod-item ${done ? "is-done" : ""}">
              <button type="button" class="mod-task-btn" data-toggle-task="${item.id}" aria-pressed="${done}">
                <span class="task-check" aria-hidden="true">${done ? "✓" : ""}</span>
                <span class="task-label">${item.text}</span>
              </button>
              <span class="mono" style="font-size:0.72rem;color:var(--accent-ice);white-space:nowrap;">${item.meta}</span>
            </div>`;
        })
        .join("")}</div>`;
    } else if (mod.type === "notes") {
      bodyHtml = `
        <div class="flashcard-box">
          <span class="mono" style="font-size:0.7rem;color:var(--accent-ice);">LOCAL MARKDOWN NOTE</span>
          <h4 style="font-size:1.12rem;">${mod.noteTitle}</h4>
          ${mod.noteBody.map((p) => `<p style="color:var(--ink-light-muted);font-size:0.94rem;">${p}</p>`).join("")}
        </div>`;
    } else if (mod.type === "timetable") {
      const days = Object.keys(mod.days);
      const rows = mod.days[activeDay] || [];
      bodyHtml = `
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${days
            .map(
              (d) =>
                `<button type="button" class="filter-btn ${d === activeDay ? "is-active" : ""}" data-tt-day="${d}">${d}</button>`
            )
            .join("")}
        </div>
        <div class="mod-list">
          ${rows
            .map(
              (r) => `
              <div class="mod-item">
                <div>
                  <strong>${r.subject}</strong>
                  <div style="font-size:0.82rem;color:var(--ink-light-muted);">${r.room}</div>
                </div>
                <span class="mono" style="font-size:0.78rem;color:var(--accent-ice);">${r.time}</span>
              </div>`
            )
            .join("")}
        </div>`;
    } else if (mod.type === "flashcard") {
      const card = mod.cards[cardIndex];
      bodyHtml = `
        <div class="flashcard-box">
          <span class="mono" style="font-size:0.7rem;color:var(--accent-ice);">CARD ${cardIndex + 1} OF ${mod.cards.length} · ${cardFlipped ? "ANSWER" : "PROMPT"}</span>
          <p style="font-size:1.06rem;font-weight:500;">${cardFlipped ? card.back : card.front}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;">
            <button type="button" class="btn-pill btn-accent" data-flip-card="true">${cardFlipped ? "Show Prompt" : "Reveal Answer"}</button>
            <button type="button" class="btn-pill btn-glass glass-chip" data-next-card="true">Next Card →</button>
          </div>
        </div>`;
    } else if (mod.type === "quiz") {
      bodyHtml = `
        <div class="flashcard-box">
          <span class="mono" style="font-size:0.7rem;color:var(--accent-ice);">RETRIEVAL CHECK</span>
          <p style="font-size:1.04rem;font-weight:500;">${mod.question}</p>
          <div class="quiz-options">
            ${mod.options
              .map(
                (opt, i) =>
                  `<button type="button" class="quiz-opt" data-quiz-idx="${i}" data-correct="${opt.correct}">${opt.label}</button>`
              )
              .join("")}
          </div>
          <p class="mono" id="quizFeedback" style="font-size:0.78rem;color:var(--accent-ice);">Select an option to check understanding.</p>
        </div>`;
    } else if (mod.type === "tutor") {
      const current = mod.prompts[tutorIndex];
      bodyHtml = `
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${mod.prompts
            .map(
              (p, i) =>
                `<button type="button" class="filter-btn ${i === tutorIndex ? "is-active" : ""}" data-tutor-idx="${i}">Prompt 0${i + 1}</button>`
            )
            .join("")}
        </div>
        <div class="flashcard-box">
          <span class="mono" style="font-size:0.7rem;color:var(--ink-light-dim);">STUDENT QUESTION</span>
          <p style="font-weight:500;">“${current.prompt}”</p>
          <span class="mono" style="font-size:0.7rem;color:var(--accent-ice);margin-top:6px;">AI TUTOR GUIDANCE</span>
          <p style="color:var(--ink-light-muted);">${current.response}</p>
        </div>`;
    } else {
      bodyHtml = `<div class="mod-list">${mod.entries
        .map(
          (e) => `
          <div class="mod-item">
            <strong>${e.title}</strong>
            <span class="mono" style="font-size:0.72rem;color:var(--accent-ice);">${e.meta}</span>
          </div>`
        )
        .join("")}</div>`;
    }

    viewport.innerHTML = `
      <div class="mod-header">
        <div>
          <h4 class="mod-title">${mod.label}</h4>
          <p class="mod-sub">${mod.subtitle}</p>
        </div>
        <span class="tab-pill pill-active mono">${mod.badge}</span>
      </div>
      ${bodyHtml}
    `;
  };

  nav.innerHTML = THE1_MODULES.map(
    (m) => `
      <button type="button" class="the1-mod-btn" role="tab" data-mod-id="${m.id}" aria-selected="${m.id === activeId}">
        <span>${m.label}</span>
        <span class="mono" style="font-size:0.66rem;opacity:0.6;">→</span>
      </button>`
  ).join("");

  nav.addEventListener("click", (e) => {
    const btn = e.target.closest(".the1-mod-btn");
    if (!btn) return;
    activeId = btn.dataset.modId;
    renderModule();
  });

  viewport.addEventListener("click", (e) => {
    const taskBtn = e.target.closest("[data-toggle-task]");
    if (taskBtn) {
      const id = taskBtn.dataset.toggleTask;
      checkState.set(id, !checkState.get(id));
      renderModule();
      return;
    }

    const dayBtn = e.target.closest("[data-tt-day]");
    if (dayBtn) {
      activeDay = dayBtn.dataset.ttDay;
      renderModule();
      return;
    }

    if (e.target.closest("[data-flip-card]")) {
      cardFlipped = !cardFlipped;
      renderModule();
      return;
    }

    if (e.target.closest("[data-next-card]")) {
      const rev = THE1_MODULES.find((m) => m.id === "revision");
      cardIndex = (cardIndex + 1) % rev.cards.length;
      cardFlipped = false;
      renderModule();
      return;
    }

    const tutorBtn = e.target.closest("[data-tutor-idx]");
    if (tutorBtn) {
      tutorIndex = Number(tutorBtn.dataset.tutorIdx);
      renderModule();
      return;
    }

    const quizOpt = e.target.closest("[data-quiz-idx]");
    if (quizOpt) {
      viewport.querySelectorAll(".quiz-opt").forEach((o) => o.classList.remove("is-correct", "is-wrong"));
      const isRight = quizOpt.dataset.correct === "true";
      quizOpt.classList.add(isRight ? "is-correct" : "is-wrong");
      const fb = document.getElementById("quizFeedback");
      if (fb) {
        fb.textContent = isRight
          ? "Correct — preemptive time-slicing keeps interactive systems responsive."
          : "Not quite — think about what allows the OS to pause a long task cleanly.";
      }
    }
  });

  renderModule();
}

/* 3. KerniqOS Interactive Ecosystem Pipeline */
function initKerniqShowcase() {
  const pipeline = document.getElementById("kerniqPipeline");
  const detail = document.getElementById("kerniqDetail");
  if (!pipeline || !detail) return;

  let activeStageId = KERNIQ_STAGES[0].id;

  const render = () => {
    const stage = KERNIQ_STAGES.find((s) => s.id === activeStageId) || KERNIQ_STAGES[0];
    pipeline.querySelectorAll(".kerniq-node").forEach((btn) => {
      const selected = btn.dataset.stageId === stage.id;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", String(selected));
    });

    const pillClass = stage.status === "vision" ? "pill-archived" : "pill-active";
    detail.innerHTML = `
      <div class="kerniq-detail-card">
        <span class="tab-pill ${pillClass} mono">${stage.statusLabel}</span>
        <h4>${stage.num} — ${stage.headline}</h4>
        <p>${stage.summary}</p>
      </div>
      <div class="kerniq-detail-card">
        <span class="mono meta-label">KEY CAPABILITIES &amp; DIRECTION</span>
        <ul>
          ${stage.points.map((pt) => `<li>${pt}</li>`).join("")}
        </ul>
      </div>
    `;
  };

  pipeline.innerHTML = KERNIQ_STAGES.map(
    (s) => `
      <button type="button" class="kerniq-node" role="tab" data-stage-id="${s.id}" aria-selected="${s.id === activeStageId}">
        <span class="mono" style="font-size:0.68rem;color:${s.status === "vision" ? "#fcd34d" : "var(--accent-ice)"};">${s.num}</span>
        <strong style="font-size:0.96rem;">${s.name}</strong>
        <span class="mono" style="font-size:0.64rem;color:var(--ink-light-dim);">${s.status === "vision" ? "VISION" : "CORE"}</span>
      </button>`
  ).join("");

  pipeline.addEventListener("click", (e) => {
    const node = e.target.closest(".kerniq-node");
    if (!node) return;
    activeStageId = node.dataset.stageId;
    render();
  });

  render();
}

/* 4. Aarambh Gaze Conceptual Dwell Simulator */
function initGazeDemo() {
  const grid = document.getElementById("gazeGrid");
  const status = document.getElementById("gazeStatus");
  const output = document.getElementById("gazeOutput");
  if (!grid || !status || !output) return;

  const DWELL_MS = 700;
  let timer = null;
  let start = 0;

  const clearDwell = (tile) => {
    if (timer) {
      cancelAnimationFrame(timer);
      timer = null;
    }
    const bar = tile?.querySelector(".tile-progress");
    if (bar) bar.style.width = "0%";
  };

  const triggerTile = (tile) => {
    const phrase = tile.getAttribute("data-gaze-phrase");
    output.textContent = phrase;
    status.textContent = "SELECTED: " + tile.querySelector(".tile-text").textContent.toUpperCase();
  };

  grid.querySelectorAll(".gaze-tile").forEach((tile) => {
    const startDwell = () => {
      clearDwell(tile);
      start = performance.now();
      status.textContent = "DWELLING: " + tile.querySelector(".tile-text").textContent.toUpperCase();
      const bar = tile.querySelector(".tile-progress");

      const step = (now) => {
        const pct = Math.min(100, ((now - start) / DWELL_MS) * 100);
        if (bar) bar.style.width = `${pct}%`;
        if (pct >= 100) {
          clearDwell(tile);
          triggerTile(tile);
        } else {
          timer = requestAnimationFrame(step);
        }
      };
      timer = requestAnimationFrame(step);
    };

    tile.addEventListener("pointerenter", startDwell);
    tile.addEventListener("pointerleave", () => {
      clearDwell(tile);
      status.textContent = "GAZE TARGET: IDLE";
    });
    tile.addEventListener("click", () => {
      clearDwell(tile);
      triggerTile(tile);
    });
  });
}

/* 5. Engineering Lab — Spaced Repetition Curve & HCI Dwell Sandbox */
function initEngineeringLab() {
  const canvas = document.getElementById("srsCanvas");
  const stabilityInput = document.getElementById("srsStability");
  const reviewsInput = document.getElementById("srsReviews");
  const stabilityVal = document.getElementById("srsStabilityVal");
  const reviewsVal = document.getElementById("srsReviewsVal");
  const readout = document.getElementById("srsReadout");

  if (canvas && stabilityInput && reviewsInput) {
    const ctx = canvas.getContext("2d");

    const drawCurve = () => {
      const baseS = parseFloat(stabilityInput.value);
      const reviews = parseInt(reviewsInput.value, 10);
      if (stabilityVal) stabilityVal.textContent = baseS.toFixed(1);
      if (reviewsVal) reviewsVal.textContent = String(reviews);

      const w = canvas.width;
      const h = canvas.height;
      const pad = 28;
      ctx.clearRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = "rgba(245, 244, 240, 0.08)";
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const y = pad + ((h - pad * 2) * i) / 4;
        ctx.beginPath();
        ctx.moveTo(pad, y);
        ctx.lineTo(w - pad, y);
        ctx.stroke();
      }

      // Compute review days
      const reviewDays = [];
      for (let r = 1; r <= reviews; r++) {
        reviewDays.push((30 / (reviews + 1)) * r);
      }

      let currentS = baseS;
      let lastReset = 0;
      let nextRevIdx = 0;
      let day30Recall = 0;

      ctx.beginPath();
      ctx.strokeStyle = "#5c92ff";
      ctx.lineWidth = 2.5;

      const steps = 150;
      for (let i = 0; i <= steps; i++) {
        const day = (30 * i) / steps;
        if (nextRevIdx < reviewDays.length && day >= reviewDays[nextRevIdx]) {
          lastReset = day;
          currentS *= 1.65;
          nextRevIdx++;
        }
        const recall = Math.exp(-(day - lastReset) / currentS);
        day30Recall = recall;
        const x = pad + ((w - pad * 2) * day) / 30;
        const y = h - pad - (h - pad * 2) * recall;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Axis labels
      ctx.fillStyle = "rgba(245, 244, 240, 0.55)";
      ctx.font = "11px JetBrains Mono, monospace";
      ctx.fillText("100%", 4, pad + 4);
      ctx.fillText("0%", 10, h - pad + 4);
      ctx.fillText("Day 0", pad, h - 8);
      ctx.fillText("Day 30", w - pad - 40, h - 8);

      if (readout) {
        readout.textContent = `Day 30 estimated recall: ${Math.round(day30Recall * 100)}% (final stability S = ${currentS.toFixed(1)}d)`;
      }
    };

    stabilityInput.addEventListener("input", drawCurve);
    reviewsInput.addEventListener("input", drawCurve);
    drawCurve();
  }

  // HCI Dwell Target Sandbox
  const target = document.getElementById("hciTarget");
  const ringFg = document.getElementById("hciRingFg");
  const stateEl = document.getElementById("hciTargetState");
  const dwellInput = document.getElementById("hciDwell");
  const sizeInput = document.getElementById("hciSize");
  const dwellVal = document.getElementById("hciDwellVal");
  const sizeVal = document.getElementById("hciSizeVal");
  const hciReadout = document.getElementById("hciReadout");

  if (target && ringFg && dwellInput && sizeInput) {
    const CIRC = 2 * Math.PI * 52;
    let raf = null;
    let start = 0;
    let count = 0;

    const resetRing = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
      ringFg.style.strokeDashoffset = String(CIRC);
      if (stateEl) stateEl.textContent = "READY";
    };

    const startHold = () => {
      resetRing();
      const duration = parseInt(dwellInput.value, 10);
      start = performance.now();
      if (stateEl) stateEl.textContent = "HOLDING";

      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        ringFg.style.strokeDashoffset = String(CIRC * (1 - progress));
        if (progress >= 1) {
          count++;
          if (stateEl) stateEl.textContent = "TRIGGERED";
          if (hciReadout) hciReadout.textContent = `Selections completed: ${count} (${duration}ms dwell)`;
          raf = null;
        } else {
          raf = requestAnimationFrame(tick);
        }
      };
      raf = requestAnimationFrame(tick);
    };

    target.addEventListener("pointerenter", startHold);
    target.addEventListener("pointerleave", resetRing);
    target.addEventListener("click", () => {
      count++;
      if (stateEl) stateEl.textContent = "CLICKED";
      if (hciReadout) hciReadout.textContent = `Selections completed: ${count}`;
    });

    dwellInput.addEventListener("input", () => {
      if (dwellVal) dwellVal.textContent = dwellInput.value;
    });

    sizeInput.addEventListener("input", () => {
      const sz = `${sizeInput.value}px`;
      target.style.width = sz;
      target.style.height = sz;
      if (sizeVal) sizeVal.textContent = sizeInput.value;
    });
  }
}

initProjectTabs();
initThe1Showcase();
initKerniqShowcase();
initGazeDemo();
initEngineeringLab();
