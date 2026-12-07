import React from "react";
import { motion } from "motion/react";
import { BookOpen, FileText } from "lucide-react";
import { WORKING_NOTES } from "../data/portfolioData";
import { MaskedReveal } from "../components/MotionPrimitives";

export const WritingSection: React.FC = () => {
  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="relative border-t border-white/10 py-28 md:py-36 bg-[#07080C]"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
              06 // EVOLVING NOTEBOOK & INQUIRIES
            </p>
            <MaskedReveal>
              <h2
                id="writing-heading"
                className="text-4xl font-extrabold tracking-[-0.04em] text-[#F5F5F7] sm:text-6xl lg:text-7xl"
              >
                WRITING & IDEAS.
              </h2>
            </MaskedReveal>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            An evolving index of technical explorations, architectural notes, and
            product-building inquiries currently in progress. Full essays are published
            here as research matures.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {WORKING_NOTES.map((note, idx) => (
            <motion.article
              key={note.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group grid grid-cols-1 gap-4 py-8 transition-colors hover:bg-white/[0.02] px-2 sm:px-4 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-3 flex items-center gap-3">
                <span className="text-xs font-mono-tech text-[#38BDF8]">
                  {note.index}
                </span>
                <span className="rounded-full bg-white/[0.05] px-3 py-1 text-[10px] font-mono-tech uppercase tracking-widest text-[#A1A1AA] border border-white/10">
                  {note.stage}
                </span>
              </div>

              <div className="lg:col-span-6">
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#F5F5F7] sm:text-2xl">
                  {note.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {note.abstract}
                </p>
              </div>

              <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-3 text-xs font-mono-tech text-[#6E6E77]">
                <span>{note.domain}</span>
                <FileText className="h-4 w-4 shrink-0 text-[#38BDF8]/70" />
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-2.5 text-xs font-mono-tech text-[#6E6E77]">
          <BookOpen className="h-4 w-4 text-[#38BDF8]" />
          <span>
            INDEX STATUS: ACTIVE RESEARCH LOG — ZERO UNVERIFIED OR PLACEHOLDER ARTICLES.
          </span>
        </div>
      </div>
    </section>
  );
};
