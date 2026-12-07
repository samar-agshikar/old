import React from "react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "../data/siteConfig";
import { MagneticButton, MaskedReveal } from "../components/MotionPrimitives";

interface ContactFooterProps {
  onBackToTop: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onBackToTop }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-white/10 pt-28 pb-36 md:pt-36 md:pb-40 overflow-hidden"
    >
      {/* Subtle Cobalt Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#2563EB]/16 blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1380px] px-6 md:px-12">
        <p className="text-[11px] font-mono-tech uppercase tracking-[0.22em] text-[#38BDF8] mb-5">
          07 // INITIATE CONVERSATION
        </p>

        <h2
          id="contact-heading"
          className="font-black uppercase tracking-[-0.045em] text-[#F5F5F7] leading-[0.92] text-[clamp(2.8rem,8.5vw,7.6rem)]"
        >
          <MaskedReveal>
            <span className="block">HAVE AN IDEA?</span>
          </MaskedReveal>
          <MaskedReveal delay={0.1}>
            <span className="block bg-gradient-to-r from-[#F5F5F7] via-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
              LET’S BUILD SOMETHING.
            </span>
          </MaskedReveal>
        </h2>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          Open to thoughtful conversations around AI systems, product engineering,
          computing architecture, and ambitious student-built technology.
        </p>

        {/* Interactive Social & Direct Channels */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton
            href={SITE_CONFIG.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-[#F5F5F7] px-7 py-4 text-sm font-semibold text-[#050507] transition hover:bg-white hover:shadow-[0_0_32px_rgba(255,255,255,0.28)]"
          >
            <span>Connect on LinkedIn</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>

          <MagneticButton
            href={SITE_CONFIG.socials.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-semibold text-[#F5F5F7] liquid-glass-subtle hover:border-white/30 hover:bg-white/[0.08]"
          >
            <span>Explore GitHub</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>

          {SITE_CONFIG.email && (
            <MagneticButton
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2.5 rounded-full px-6 py-4 text-sm font-medium text-[#38BDF8] liquid-glass-subtle hover:border-[#38BDF8]/50"
            >
              <Mail className="h-4 w-4" />
              <span>{SITE_CONFIG.email}</span>
            </MagneticButton>
          )}
        </div>

        {/* Bottom Editorial Footer Bar */}
        <div className="mt-24 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono-tech uppercase tracking-[0.18em] text-[#A1A1AA]">
            <span className="font-semibold text-[#F5F5F7]">Samar Agshikar</span>
            <span className="text-white/20">·</span>
            <span>Ahmedabad, India</span>
            <span className="text-white/20">·</span>
            <span>{currentYear}</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono-tech uppercase tracking-widest text-[#A1A1AA] transition hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono-tech uppercase tracking-widest text-[#A1A1AA] transition hover:text-white"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={onBackToTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-mono-tech uppercase tracking-widest text-[#F5F5F7] transition hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
