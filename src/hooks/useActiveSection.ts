import { useEffect, useState } from "react";

export const NAV_SECTIONS = [
  "home",
  "about",
  "journey",
  "projects",
  "achievements",
  "writing",
  "contact",
] as const;

export type NavSectionId = (typeof NAV_SECTIONS)[number];

export function useActiveSection(): NavSectionId {
  const [active, setActive] = useState<NavSectionId>("home");

  useEffect(() => {
    const handleScroll = () => {
      const viewportTrigger = window.innerHeight * 0.38;
      let current: NavSectionId = "home";

      for (const id of NAV_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportTrigger) {
          current = id;
        }
      }

      // Ensure bottom of page activates Contact
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = "contact";
      }

      setActive(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return active;
}
