import React from "react";
import { motion } from "motion/react";
import { Globe2, Cpu, Sparkles } from "lucide-react";
import {
  INTEREST_DISCIPLINES,
  LANGUAGES_SPOKEN,
} from "../data/portfolioData";
import { MEDIA_MANIFEST, SITE_CONFIG } from "../data/siteConfig";
import { EditorialPhotoFrame, MaskedReveal } from "../components/MotionPrimitives";

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/10 py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
              01 // IDENTITY & PERSPECTIVE
            </p>
            <MaskedReveal>
              <h2
                id="about-heading"
                className="text-4xl font-extrabold tracking-[-0.04em] text-[#F5F5F7] sm:text-6xl lg:text-7xl"
              >
                WHO I AM.
              </h2>
            </MaskedReveal>
          </div>
          <p className="max-w-sm text-xs font-mono-tech uppercase tracking-[0.16em] text-[#6E6E77]">
            GERMANY (12 YRS) → AHMEDABAD, INDIA (JULY 2025)
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Portrait + Origin Telemetry */}
          <div className="lg:col-span-5 space-y-6">
            <EditorialPhotoFrame asset={MEDIA_MANIFEST.aboutEditorial} />

            {/* Languages Liquid Glass Module */}
            <div className="rounded-2xl p-6 liquid-glass-subtle">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#A1A1AA]">
                  <Globe2 className="h-3.5 w-3.5 text-[#38BDF8]" />
                  Linguistic Fluency
                </span>
                <span className="text-[10px] font-mono-tech text-[#6E6E77]">04 LANGUAGES</span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {LANGUAGES_SPOKEN.map((item) => (
                  <div
                    key={item.language}
                    className="rounded-xl bg-white/[0.03] px-3.5 py-2.5 border border-white/[0.07]"
                  >
                    <p className="text-sm font-semibold text-[#F5F5F7]">{item.language}</p>
                    <p className="text-[11px] font-mono-tech text-[#A1A1AA] mt-0.5">
                      {item.proficiency}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Narrative, Philosophy & Disciplines */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-10">
            <div className="space-y-6 text-lg leading-[1.75] text-[#A1A1AA] sm:text-xl">
              <p className="text-[#F5F5F7] text-2xl sm:text-3xl font-medium leading-[1.35] tracking-[-0.02em]">
                I’m Samar Agshikar — a student, independent builder, and technology
                enthusiast working at the intersection of artificial intelligence,
                engineering, mathematics, entrepreneurship, and education.
              </p>

              <p>
                After spending approximately twelve years growing up and studying in
                Germany, I relocated to Ahmedabad, India, in July 2025. Living and
                learning across two distinct academic and cultural worlds shaped how I
                approach problems: questioning assumptions from first principles while
                focusing relentlessly on execution.
              </p>

              <p>
                I enjoy taking ideas beyond the conceptual stage and turning them into
                working software products—whether designing an AI-powered student
                workspace deployed in a school pilot, architecting an end-to-end
                creation environment, or exploring webcam-driven accessibility tools.
                Above all, I care about understanding how technology works at a
                fundamental level, from silicon gates up to user interfaces.
              </p>
            </div>

            {/* Personal Philosophy Pull-Quote */}
            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden rounded-2xl p-7 sm:p-8 liquid-glass"
            >
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#38BDF8] via-[#2563EB] to-[#7C3AED]"
              />
              <div className="flex items-center gap-2 text-[10px] font-mono-tech uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
                <Sparkles className="h-3.5 w-3.5" />
                <span>CORE PRINCIPLE</span>
              </div>
              <p className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                “{SITE_CONFIG.philosophy}”
              </p>
            </motion.blockquote>

            {/* Disciplines Matrix */}
            <div>
              <div className="mb-4 flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A1A1AA]">
                <Cpu className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>AREAS OF DEEP INQUIRY</span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {INTEREST_DISCIPLINES.map((discipline) => (
                  <span
                    key={discipline}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#F5F5F7]/90 transition-colors hover:border-[#38BDF8]/50 hover:bg-[#2563EB]/15"
                  >
                    {discipline}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
