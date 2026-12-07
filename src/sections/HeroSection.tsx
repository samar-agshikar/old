import React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { MEDIA_MANIFEST, SITE_CONFIG } from "../data/siteConfig";
import { EditorialPhotoFrame, MagneticButton } from "../components/MotionPrimitives";
import { NavSectionId } from "../hooks/useActiveSection";

interface HeroSectionProps {
  onNavigate: (id: NavSectionId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { scrollY } = useScroll();
  const portraitY = useTransform(scrollY, [0, 700], [0, 70]);
  const titleY = useTransform(scrollY, [0, 700], [0, -35]);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-screen w-full overflow-hidden pt-8 pb-28 md:pt-12 md:pb-36"
    >
      {/* Ambient Volumetric Cobalt & Violet Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-[#2563EB]/16 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-32 h-[440px] w-[440px] rounded-full bg-[#7C3AED]/12 blur-[140px]"
      />

      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        {/* Top Editorial Metadata Strip */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A1A1AA]"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
            <span className="text-[#F5F5F7] font-medium">{SITE_CONFIG.location}</span>
          </div>

          <div className="hidden sm:block text-[#6E6E77]">{SITE_CONFIG.coordinates}</div>

          <div className="flex items-center gap-5">
            <span>{SITE_CONFIG.roleLabel}</span>
            <span className="text-white/25">/</span>
            <span className="text-[#F5F5F7]">{SITE_CONFIG.eraLabel}</span>
          </div>
        </motion.header>

        {/* Main Hero Composition */}
        <div className="mt-10 grid grid-cols-1 items-end gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Left 7 Columns: Monumental Editorial Typography */}
          <motion.div style={{ y: titleY }} className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#38BDF8] liquid-glass-subtle">
              <span>PORTFOLIO // EDITION 2027</span>
            </div>

            <h1 className="font-black tracking-[-0.048em] text-[#F5F5F7] uppercase leading-[0.88] text-[clamp(3.6rem,10.5vw,9.2rem)]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  SAMAR
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="block bg-gradient-to-r from-[#F5F5F7] via-[#F5F5F7] to-[#A1A1AA] bg-clip-text text-transparent"
                >
                  AGSHIKAR.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 max-w-xl text-xl font-normal leading-relaxed tracking-[-0.015em] text-[#F5F5F7]/92 sm:text-2xl"
            >
              {SITE_CONFIG.heroStatement}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 max-w-lg text-sm font-mono-tech tracking-wide text-[#A1A1AA]"
            >
              {SITE_CONFIG.heroSubStatement}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => onNavigate("projects")}
                className="group inline-flex items-center gap-3 rounded-full bg-[#F5F5F7] px-7 py-3.5 text-sm font-semibold text-[#050507] transition-all hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                onClick={() => onNavigate("about")}
                className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium text-[#F5F5F7] liquid-glass-subtle transition-colors hover:border-white/25 hover:bg-white/[0.08]"
              >
                <span>Read Story</span>
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Right 5 Columns: Clipped Editorial Portrait Frame */}
          <motion.div style={{ y: portraitY }} className="lg:col-span-5">
            <EditorialPhotoFrame
              asset={MEDIA_MANIFEST.heroPortrait}
              priority
              className="mx-auto max-w-[460px] lg:ml-auto lg:max-w-none shadow-[0_32px_80px_rgba(0,0,0,0.85)]"
            />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-14 flex items-center justify-between border-t border-white/10 pt-5 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#6E6E77]"
        >
          <span>THE 1 · KERNIQOS · AARAMBH GAZE</span>
          <button
            type="button"
            onClick={() => onNavigate("about")}
            className="inline-flex items-center gap-2 text-[#A1A1AA] transition-colors hover:text-white"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#38BDF8]" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
