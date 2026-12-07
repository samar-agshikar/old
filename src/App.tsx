import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "motion/react";
import { useActiveSection, NavSectionId } from "./hooks/useActiveSection";
import { LiquidGlassDock } from "./components/LiquidGlassDock";
import { HeroSection } from "./sections/HeroSection";
import { AboutSection } from "./sections/AboutSection";
import { JourneySection } from "./sections/JourneySection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { AchievementsSection } from "./sections/AchievementsSection";
import { TechnologySection } from "./sections/TechnologySection";
import { WritingSection } from "./sections/WritingSection";
import { ContactFooter } from "./sections/ContactFooter";
import { NotFoundPage } from "./components/NotFoundPage";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const activeSection = useActiveSection();
  const lenisRef = useRef<Lenis | null>(null);
  const [isNotFound, setIsNotFound] = useState<boolean>(() => {
    const path = window.location.pathname;
    return path !== "/" && path !== "";
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const navigateToSection = (id: NavSectionId) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (isNotFound) {
    return (
      <NotFoundPage
        onReturnHome={() => {
          window.history.pushState({}, "", "/");
          setIsNotFound(false);
        }}
      />
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050507] text-[#F5F5F7]">
        {/* Keyboard Skip Link */}
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#F5F5F7] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-[#050507]"
        >
          Skip to main content
        </a>

        <main>
          <HeroSection onNavigate={navigateToSection} />
          <AboutSection />
          <JourneySection />
          <ProjectsSection />
          <AchievementsSection />
          <TechnologySection />
          <WritingSection />
        </main>

        <ContactFooter onBackToTop={scrollToTop} />

        <LiquidGlassDock
          activeSection={activeSection}
          onNavigate={navigateToSection}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
