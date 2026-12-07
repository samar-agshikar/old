import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, ArrowUpRight, X, ShieldCheck } from "lucide-react";
import { ACHIEVEMENTS_DATA, AchievementItem } from "../data/portfolioData";
import { MEDIA_MANIFEST } from "../data/siteConfig";
import { EditorialPhotoFrame, MaskedReveal } from "../components/MotionPrimitives";

export const AchievementsSection: React.FC = () => {
  const [inspecting, setInspecting] = useState<AchievementItem | null>(null);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative border-t border-white/10 py-28 md:py-36 bg-[#07080C]"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
              04 // VERIFIED CREDENTIAL ARCHIVE
            </p>
            <MaskedReveal>
              <h2
                id="achievements-heading"
                className="text-4xl font-extrabold tracking-[-0.04em] text-[#F5F5F7] sm:text-6xl lg:text-7xl"
              >
                RECOGNITION.
              </h2>
            </MaskedReveal>
          </div>
          <p className="max-w-md text-sm text-[#A1A1AA]">
            Verified academic distinctions, national diagnostic assessments, and
            student leadership appointments. Select any record to inspect metadata and
            documentation.
          </p>
        </div>

        {/* Archival Credential Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS_DATA.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              onClick={() => setInspecting(item)}
              className="group flex flex-col justify-between rounded-3xl p-7 text-left transition-all duration-300 liquid-glass-subtle hover:border-white/25 hover:bg-white/[0.06]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#2563EB]/15 text-[#38BDF8] border border-[#38BDF8]/25">
                    <Award className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-mono-tech uppercase tracking-widest text-[#6E6E77]">
                    {item.period}
                  </span>
                </div>

                <p className="text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#38BDF8] mb-2">
                  {item.distinction}
                </p>

                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#F5F5F7] group-hover:text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs font-mono-tech text-[#A1A1AA]">
                  {item.issuer}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]/90">
                  {item.notes}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] font-mono-tech uppercase tracking-widest text-[#A1A1AA] group-hover:text-white">
                <span>{item.category}</span>
                <span className="inline-flex items-center gap-1 text-[#38BDF8]">
                  Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Certificate & Credential Inspection Modal */}
      <AnimatePresence>
        {inspecting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspecting(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="credential-modal-title"
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-7 sm:p-9 liquid-glass"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#38BDF8]">
                    <ShieldCheck className="h-4 w-4" />
                    ARCHIVE RECORD // {inspecting.period}
                  </span>
                  <h3
                    id="credential-modal-title"
                    className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                  >
                    {inspecting.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setInspecting(null)}
                  aria-label="Close credential modal"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/[0.04] p-4 border border-white/10">
                    <p className="text-[10px] font-mono-tech uppercase tracking-widest text-[#6E6E77]">
                      ISSUING BODY
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {inspecting.issuer}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] p-4 border border-white/10">
                    <p className="text-[10px] font-mono-tech uppercase tracking-widest text-[#6E6E77]">
                      VERIFIED DISTINCTION
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#38BDF8]">
                      {inspecting.distinction}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  {inspecting.notes}
                </p>

                {inspecting.mediaKey && MEDIA_MANIFEST[inspecting.mediaKey] && (
                  <EditorialPhotoFrame asset={MEDIA_MANIFEST[inspecting.mediaKey]} />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
