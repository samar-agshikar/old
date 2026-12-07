import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Calendar, Sparkles } from "lucide-react";
import { JOURNEY_MILESTONES, TimelineMilestone } from "../data/portfolioData";
import { MEDIA_MANIFEST } from "../data/siteConfig";
import { EditorialPhotoFrame, MaskedReveal } from "../components/MotionPrimitives";

export const JourneySection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(
    JOURNEY_MILESTONES[5].id // Default highlight: ADIS school pilot (2026)
  );
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = ["All", "Product", "Education", "Recognition", "Leadership"];

  const filteredMilestones =
    activeFilter === "All"
      ? JOURNEY_MILESTONES
      : JOURNEY_MILESTONES.filter((m) => m.category === activeFilter);

  const selectedMilestone: TimelineMilestone =
    filteredMilestones.find((m) => m.id === selectedId) ?? filteredMilestones[0];

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative border-t border-white/10 py-28 md:py-36 bg-[#07080C]"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        {/* Header & Category Filter */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
              02 // CHRONOLOGY & EVOLUTION
            </p>
            <MaskedReveal>
              <h2
                id="journey-heading"
                className="text-4xl font-extrabold tracking-[-0.04em] text-[#F5F5F7] sm:text-6xl lg:text-7xl"
              >
                MY JOURNEY.
              </h2>
            </MaskedReveal>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter timeline milestones"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(cat);
                    const nextList =
                      cat === "All"
                        ? JOURNEY_MILESTONES
                        : JOURNEY_MILESTONES.filter((m) => m.category === cat);
                    if (nextList[0]) setSelectedId(nextList[0].id);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? "bg-[#F5F5F7] text-[#050507] shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                      : "bg-white/[0.04] text-[#A1A1AA] border border-white/10 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Timeline Presentation */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 7 Columns: Interactive Chronological Track */}
          <div className="lg:col-span-7 relative">
            {/* Vertical Spine */}
            <div
              aria-hidden="true"
              className="absolute left-[19px] top-3 bottom-3 w-[1px] bg-gradient-to-b from-[#38BDF8]/60 via-white/15 to-transparent"
            />

            <div className="space-y-3">
              {filteredMilestones.map((item) => {
                const isSelected = item.id === selectedMilestone?.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    onMouseEnter={() => setSelectedId(item.id)}
                    aria-expanded={isSelected}
                    className={`group relative flex w-full items-start gap-5 rounded-2xl p-4 text-left transition-all duration-300 ${
                      isSelected
                        ? "liquid-glass border-white/25"
                        : "hover:bg-white/[0.03] border border-transparent"
                    }`}
                  >
                    {/* Node Dot */}
                    <div className="relative z-10 mt-1 flex h-5 w-5 shrink-0 items-center justify-center">
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                          isSelected
                            ? "scale-125 bg-[#38BDF8] shadow-[0_0_14px_#38BDF8]"
                            : "bg-white/30 group-hover:bg-white/70"
                        }`}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono-tech uppercase tracking-[0.16em]">
                        <span className={isSelected ? "text-[#38BDF8]" : "text-[#A1A1AA]"}>
                          {item.date}
                        </span>
                        <span className="text-white/20">•</span>
                        <span className="text-[#6E6E77]">{item.category}</span>
                      </div>

                      <h3
                        className={`mt-1 text-base sm:text-lg font-semibold tracking-[-0.015em] transition-colors ${
                          isSelected ? "text-white" : "text-[#F5F5F7]/85"
                        }`}
                      >
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm text-[#A1A1AA] line-clamp-2">
                        {item.summary}
                      </p>
                    </div>

                    <ChevronRight
                      className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isSelected
                          ? "translate-x-1 text-[#38BDF8]"
                          : "text-[#6E6E77] group-hover:text-white"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 Columns: Sticky Apple-Style Inspection Stage */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-12">
              <AnimatePresence mode="wait">
                {selectedMilestone && (
                  <motion.div
                    key={selectedMilestone.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-3xl p-7 sm:p-8 liquid-glass"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.18em] text-[#38BDF8]">
                        <Calendar className="h-3.5 w-3.5" />
                        {selectedMilestone.date}
                      </span>
                      <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[10px] font-mono-tech uppercase tracking-widest text-[#A1A1AA]">
                        {selectedMilestone.category}
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7]">
                      {selectedMilestone.title}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                      {selectedMilestone.detail}
                    </p>

                    {selectedMilestone.mediaKey &&
                      MEDIA_MANIFEST[selectedMilestone.mediaKey] && (
                        <div className="mt-6">
                          <p className="mb-2.5 flex items-center gap-1.5 text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#38BDF8]">
                            <Sparkles className="h-3 w-3" />
                            <span>ATTACHED RECORD</span>
                          </p>
                          <EditorialPhotoFrame
                            asset={MEDIA_MANIFEST[selectedMilestone.mediaKey]}
                          />
                        </div>
                      )}

                    <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] font-mono-tech text-[#6E6E77]">
                      <span>VERIFIED TIMELINE ENTRY</span>
                      <span>YEAR // {selectedMilestone.year}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
