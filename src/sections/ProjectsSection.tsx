import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Layers,
  Terminal,
  Eye,
  CheckCircle2,
  Compass,
  Sparkles,
} from "lucide-react";
import { PROJECTS_DATA } from "../data/portfolioData";
import { MagneticButton, MaskedReveal } from "../components/MotionPrimitives";

const THE_1_MODULES: Record<
  string,
  { subtitle: string; previewLines: string[]; metricTag: string }
> = {
  "AI Tutor": {
    subtitle: "Context-aware Socratic guidance grounded in your active coursework.",
    previewLines: [
      "Prompt: Derive the relationship between angular momentum and torque.",
      "AI Tutor: Start from L = r × p and differentiate both sides with respect to time...",
    ],
    metricTag: "STEP-BY-STEP REASONING",
  },
  Notes: {
    subtitle: "Structured markdown & concept-linked study notes.",
    previewLines: [
      "# Electromagnetism — Faraday's Law",
      "Induced EMF equals the negative rate of change of magnetic flux (ε = -dΦB/dt).",
    ],
    metricTag: "STRUCTURED KNOWLEDGE",
  },
  Timetable: {
    subtitle: "Unified daily class schedule and deep-work time blocks.",
    previewLines: [
      "08:30 — Mathematics HL · Calculus & Vectors",
      "16:30 — Independent Build Block · Systems & Code",
    ],
    metricTag: "DAILY CADENCE",
  },
  "Study Library": {
    subtitle: "Centralized repository for reference material, syllabus guides, and summaries.",
    previewLines: [
      "Collection: Physics Mechanics · 14 Indexed Modules",
      "Collection: Linear Algebra & Matrices · 9 Indexed Modules",
    ],
    metricTag: "INDEXED ARCHIVE",
  },
  Homework: {
    subtitle: "Deadline-aware assignment tracking linked directly to study resources.",
    previewLines: [
      "[In Progress] Differential Equations Problem Set 04",
      "[Completed] German Literature Comparative Essay",
    ],
    metricTag: "TASK CLARITY",
  },
  Revision: {
    subtitle: "Active recall cycles organized around upcoming assessments.",
    previewLines: [
      "Focus Queue: Thermodynamics & Entropy · High Priority",
      "Next Active Recall Pass: Scheduled Today",
    ],
    metricTag: "ACTIVE RECALL",
  },
  Quizzes: {
    subtitle: "Self-testing question sets generated from personal study notes.",
    previewLines: [
      "Q1. What distinguishes GAAFET nanosheets from FinFET channels?",
      "Check Answer → Full 4-side electrostatic gate encirclement.",
    ],
    metricTag: "SELF-VERIFICATION",
  },
  Presentations: {
    subtitle: "Structured slide outlines generated cleanly from research notes.",
    previewLines: [
      "Slide 01: Problem Architecture & First Principles",
      "Slide 02: System Implementation & Pilot Findings",
    ],
    metricTag: "SYNTHESIS ENGINE",
  },
  "Productivity Tools": {
    subtitle: "Distraction-free focus sessions integrated inside the same workspace.",
    previewLines: [
      "Focus Timer: 50m Deep Work / 10m Recovery",
      "Environment: Single-tab unified academic workspace",
    ],
    metricTag: "ZERO CONTEXT SWITCHING",
  },
};

export const ProjectsSection: React.FC = () => {
  const [selectedThe1Tab, setSelectedThe1Tab] = useState<string>("AI Tutor");
  const [gazeTarget, setGazeTarget] = useState<number>(1);
  const [dwellProgress, setDwellProgress] = useState<number>(0);

  // Interactive dwell-selection simulation for Aarambh Gaze
  useEffect(() => {
    const interval = setInterval(() => {
      setDwellProgress((prev) => {
        if (prev >= 100) {
          setGazeTarget((t) => (t + 1) % 3);
          return 0;
        }
        return prev + 5;
      });
    }, 110);
    return () => clearInterval(interval);
  }, []);

  const the1 = PROJECTS_DATA[0];
  const kerniq = PROJECTS_DATA[1];
  const aarambh = PROJECTS_DATA[2];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-white/10 py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        {/* Section Intro */}
        <div className="mb-20 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
              03 // SELECTED BUILDS & SYSTEMS
            </p>
            <MaskedReveal>
              <h2
                id="projects-heading"
                className="text-4xl font-extrabold tracking-[-0.04em] text-[#F5F5F7] sm:text-6xl lg:text-7xl"
              >
                PROJECTS.
              </h2>
            </MaskedReveal>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Products and engineering explorations built to solve real problems—from
            AI-powered student workspaces in school pilots to assistive eye-tracking
            interfaces.
          </p>
        </div>

        <div className="space-y-24">
          {/* ==============================================================
              PROJECT 01 — THE 1
             ============================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[32px] border border-white/12 bg-gradient-to-b from-[#0E111A] to-[#07080C] p-7 sm:p-10 lg:p-14"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-28 h-96 w-96 rounded-full bg-[#2563EB]/20 blur-[120px]"
            />

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono-tech text-[#38BDF8]">
                  PROJECT // {the1.index}
                </span>
                <span className="text-white/20">|</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#2563EB]/20 px-3.5 py-1 text-[11px] font-mono-tech text-[#38BDF8] border border-[#38BDF8]/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                  {the1.status}
                </span>
              </div>

              {the1.links.map((link) => (
                <MagneticButton
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-5 py-2.5 text-xs font-semibold text-[#050507] transition hover:bg-white"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 space-y-6">
                <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A1A1AA]">
                  {the1.tagline}
                </p>
                <h3 className="text-5xl font-black tracking-[-0.045em] text-white sm:text-6xl">
                  {the1.name}
                </h3>
                <p className="text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                  {the1.summary}
                </p>
                <p className="text-sm leading-relaxed text-[#6E6E77] border-l-2 border-[#2563EB] pl-4">
                  {the1.contextNote}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {the1.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-white/[0.04] px-3 py-1.5 text-[11px] font-mono-tech text-[#A1A1AA] border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive THE 1 Workspace Mockup */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl p-5 sm:p-6 liquid-glass">
                  <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]/70" />
                      <span className="ml-2 text-[11px] font-mono-tech text-[#A1A1AA]">
                        the-1.app // interactive module preview
                      </span>
                    </div>
                    <Layers className="h-4 w-4 text-[#38BDF8]" />
                  </div>

                  {/* Interactive Module Switcher */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {the1.capabilities.map((cap) => {
                      const active = selectedThe1Tab === cap;
                      return (
                        <button
                          key={cap}
                          type="button"
                          onClick={() => setSelectedThe1Tab(cap)}
                          className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                            active
                              ? "bg-[#2563EB] text-white shadow-[0_0_16px_rgba(37,99,235,0.5)]"
                              : "bg-white/[0.04] text-[#A1A1AA] hover:bg-white/[0.09] hover:text-white"
                          }`}
                        >
                          {cap}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Module Surface */}
                  <div className="rounded-xl bg-[#06070B]/90 p-5 border border-white/10">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-sm font-semibold text-white">
                        {selectedThe1Tab}
                      </span>
                      <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#38BDF8]">
                        {THE_1_MODULES[selectedThe1Tab]?.metricTag}
                      </span>
                    </div>
                    <p className="text-xs text-[#A1A1AA] mb-4">
                      {THE_1_MODULES[selectedThe1Tab]?.subtitle}
                    </p>
                    <div className="space-y-2 font-mono-tech text-xs">
                      {THE_1_MODULES[selectedThe1Tab]?.previewLines.map((line, i) => (
                        <div
                          key={i}
                          className="rounded-lg bg-white/[0.03] px-3.5 py-2.5 text-[#F5F5F7]/90 border border-white/[0.06]"
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* ==============================================================
              PROJECT 02 — KERNIQOS
             ============================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[32px] border border-white/12 bg-gradient-to-b from-[#0D0B18] to-[#06070B] p-7 sm:p-10 lg:p-14"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-[#7C3AED]/20 blur-[130px]"
            />

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono-tech text-[#A78BFA]">
                  PROJECT // {kerniq.index}
                </span>
                <span className="text-white/20">|</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#7C3AED]/20 px-3.5 py-1 text-[11px] font-mono-tech text-[#C4B5FD] border border-[#7C3AED]/35">
                  <Sparkles className="h-3 w-3" />
                  {kerniq.status}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {kerniq.links.map((link) => (
                  <MagneticButton
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white liquid-glass-subtle hover:border-white/30"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </MagneticButton>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-6">
                <p className="text-xs font-mono-tech uppercase tracking-[0.24em] text-[#A78BFA]">
                  {kerniq.tagline}
                </p>
                <h3 className="text-5xl font-black tracking-[-0.045em] text-white sm:text-6xl">
                  {kerniq.name}
                </h3>
                <p className="text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                  {kerniq.summary}
                </p>
                <p className="text-sm leading-relaxed text-[#A1A1AA]/80 border-l-2 border-[#7C3AED] pl-4">
                  {kerniq.contextNote}
                </p>
              </div>

              {/* Architecture Matrix: Active Foundations vs. System Vision */}
              <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl p-6 liquid-glass-subtle">
                  <div className="mb-4 flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#38BDF8]">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>ACTIVE BUILD FOCUS</span>
                  </div>
                  <ul className="space-y-3">
                    {kerniq.capabilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#F5F5F7]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl p-6 liquid-glass-subtle">
                  <div className="mb-4 flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#C4B5FD]">
                    <Compass className="h-3.5 w-3.5" />
                    <span>ECOSYSTEM VISION (ROADMAP)</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {kerniq.visionItems?.map((vision) => (
                      <span
                        key={vision}
                        className="rounded-xl bg-white/[0.04] px-3 py-1.5 text-xs text-[#A1A1AA] border border-white/10"
                      >
                        {vision}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* ==============================================================
              PROJECT 03 — AARAMBH GAZE
             ============================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[32px] border border-white/12 bg-gradient-to-b from-[#0A1118] to-[#06070B] p-7 sm:p-10 lg:p-14"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono-tech text-[#38BDF8]">
                  PROJECT // {aarambh.index}
                </span>
                <span className="text-white/20">|</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1 text-[11px] font-mono-tech text-[#38BDF8] border border-white/15">
                  <Eye className="h-3.5 w-3.5" />
                  {aarambh.status}
                </span>
              </div>
              <span className="text-[11px] font-mono-tech uppercase tracking-widest text-[#6E6E77]">
                HUMAN-CENTRED ACCESSIBILITY
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-6">
                <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#38BDF8]">
                  {aarambh.tagline}
                </p>
                <h3 className="text-4xl font-black tracking-[-0.04em] text-white sm:text-6xl">
                  {aarambh.name}
                </h3>
                <p className="text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                  {aarambh.summary}
                </p>
                <p className="text-xs font-mono-tech leading-relaxed text-[#A1A1AA]/80 rounded-xl bg-white/[0.03] p-4 border border-white/10">
                  SCOPE NOTE: {aarambh.contextNote}
                </p>

                <div className="flex flex-wrap gap-2">
                  {aarambh.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="rounded-full bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#F5F5F7]/90 border border-white/10"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Dwell-Selection Concept Visualizer */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl p-6 liquid-glass">
                  <div className="mb-4 flex items-center justify-between text-[11px] font-mono-tech text-[#A1A1AA]">
                    <span>DWELL-TRIGGER INTERACTION CONCEPT</span>
                    <span className="text-[#38BDF8]">WEBCAM INPUT MODEL</span>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {["Scroll Down", "Select Link", "Navigate Back"].map((action, idx) => {
                      const focused = gazeTarget === idx;
                      return (
                        <button
                          key={action}
                          type="button"
                          onClick={() => {
                            setGazeTarget(idx);
                            setDwellProgress(0);
                          }}
                          className={`relative flex flex-col items-center justify-center rounded-2xl p-5 text-center transition-all border ${
                            focused
                              ? "bg-[#2563EB]/20 border-[#38BDF8] text-white"
                              : "bg-white/[0.03] border-white/10 text-[#A1A1AA]"
                          }`}
                        >
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20">
                            <span
                              className={`h-2.5 w-2.5 rounded-full ${
                                focused ? "bg-[#38BDF8] animate-ping" : "bg-white/30"
                              }`}
                            />
                          </div>
                          <span className="text-xs font-medium">{action}</span>
                          {focused && (
                            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                              <div
                                className="h-full bg-[#38BDF8] transition-all duration-100"
                                style={{ width: `${dwellProgress}%` }}
                              />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-4 text-[11px] font-mono-tech text-[#6E6E77]">
                    Interactive simulation illustrating gaze-focus dwell confirmation for
                    hands-free web navigation. Click any target to shift simulated focus.
                  </p>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
