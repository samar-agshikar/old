import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  MotionValue,
} from "motion/react";
import {
  Home,
  User,
  Compass,
  Layers,
  Award,
  BookOpen,
  Send,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import { NavSectionId } from "../hooks/useActiveSection";
import { SITE_CONFIG } from "../data/siteConfig";

interface DockItemConfig {
  id: NavSectionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  separated?: boolean;
}

const DOCK_ITEMS: DockItemConfig[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "journey", label: "Journey", icon: Compass },
  { id: "projects", label: "Projects", icon: Layers },
  { id: "achievements", label: "Achievements", icon: Award },
  { id: "writing", label: "Writing", icon: BookOpen },
  { id: "contact", label: "Contact", icon: Send, separated: true },
];

interface DockIconProps {
  item: DockItemConfig;
  mouseX: MotionValue<number>;
  isActive: boolean;
  onSelect: (id: NavSectionId) => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
}

const DockIconItem: React.FC<DockIconProps> = ({
  item,
  mouseX,
  isActive,
  onSelect,
  buttonRef,
  onKeyDown,
}) => {
  const itemRef = useRef<HTMLButtonElement | null>(null);
  const [hovered, setHovered] = useState(false);

  // Compute horizontal distance from pointer to icon center
  const distance = useTransform(mouseX, (val) => {
    const bounds = itemRef.current?.getBoundingClientRect() ?? { x: 0, width: 44 };
    return val - bounds.x - bounds.width / 2;
  });

  // Smooth bell-curve magnification (44px rest -> 62px peak)
  const widthSync = useTransform(distance, [-140, 0, 140], [44, 62, 44]);
  const liftSync = useTransform(distance, [-140, 0, 140], [0, -8, 0]);
  const iconScaleSync = useTransform(distance, [-140, 0, 140], [1, 1.24, 1]);

  const width = useSpring(widthSync, { mass: 0.12, stiffness: 280, damping: 20 });
  const y = useSpring(liftSync, { mass: 0.12, stiffness: 280, damping: 20 });
  const iconScale = useSpring(iconScaleSync, { mass: 0.12, stiffness: 280, damping: 20 });

  const Icon = item.icon;

  return (
    <div className="relative flex items-center">
      {item.separated && (
        <div
          aria-hidden="true"
          className="mx-1.5 h-6 w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent"
        />
      )}

      <div className="relative flex flex-col items-center">
        {/* Translucent Glass Tooltip */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.94 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              role="tooltip"
              className="pointer-events-none absolute -top-11 whitespace-nowrap rounded-xl px-3 py-1.5 text-[11px] font-medium tracking-wide text-[#F5F5F7] liquid-glass shadow-xl"
            >
              {item.label}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          ref={(el) => {
            itemRef.current = el;
            buttonRef(el);
          }}
          type="button"
          style={{ width, height: width, y }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          onClick={() => onSelect(item.id)}
          onKeyDown={onKeyDown}
          aria-label={`Navigate to ${item.label}`}
          aria-current={isActive ? "page" : undefined}
          className={`group relative flex items-center justify-center rounded-2xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
            isActive
              ? "bg-gradient-to-b from-white/20 to-white/[0.07] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_0_20px_rgba(37,99,235,0.45)]"
              : "bg-white/[0.03] text-[#A1A1AA] hover:bg-white/[0.11] hover:text-white"
          }`}
        >
          {/* Inner specular edge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl border border-white/15 group-hover:border-white/30"
          />

          <motion.span style={{ scale: iconScale }} className="flex items-center justify-center">
            <Icon className="h-[18px] w-[18px] stroke-[1.8]" />
          </motion.span>
        </motion.button>

        {/* Active Section Illuminated Indicator */}
        {isActive && (
          <motion.span
            layoutId="liquid-dock-active-indicator"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="absolute -bottom-2 h-1 w-3.5 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]"
          />
        )}
      </div>
    </div>
  );
};

interface LiquidGlassDockProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

export const LiquidGlassDock: React.FC<LiquidGlassDockProps> = ({
  activeSection,
  onNavigate,
}) => {
  const mouseX = useMotionValue(Infinity);
  const dockRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 0, active: false });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleDockMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    mouseX.set(e.pageX);
    if (!dockRef.current) return;
    const rect = dockRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 100;
    const relY = ((e.clientY - rect.top) / rect.height) * 100;
    setGlarePos({ x: relX, y: relY, active: true });
  };

  const handleDockMouseLeave = () => {
    mouseX.set(Infinity);
    setGlarePos((prev) => ({ ...prev, active: false }));
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = DOCK_ITEMS.length;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      buttonRefs.current[(index + 1) % count]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      buttonRefs.current[(index - 1 + count) % count]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      buttonRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      buttonRefs.current[count - 1]?.focus();
    }
  };

  const activeItem =
    DOCK_ITEMS.find((item) => item.id === activeSection) ?? DOCK_ITEMS[0];
  const ActiveMobileIcon = activeItem.icon;

  return (
    <>
      {/* DESKTOP / TABLET FLOATING LIQUID GLASS CAPSULE */}
      <nav
        aria-label="Primary Section Navigation"
        className="fixed bottom-6 left-1/2 z-50 hidden -translate-x-1/2 md:block"
      >
        <motion.div
          ref={dockRef}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleDockMouseMove}
          onMouseLeave={handleDockMouseLeave}
          className="relative flex items-end gap-2 rounded-[26px] px-3.5 py-2.5 liquid-glass"
        >
          {/* Dynamic Specular Refraction Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[26px] transition-opacity duration-300"
            style={{
              opacity: glarePos.active ? 1 : 0,
              background: `radial-gradient(220px circle at ${glarePos.x}% ${glarePos.y}%, rgba(56, 189, 248, 0.18), rgba(255, 255, 255, 0.06) 45%, transparent 75%)`,
            }}
          />

          {/* Top Glass Edge Specular Filament */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/45 to-transparent"
          />

          {DOCK_ITEMS.map((item, idx) => (
            <DockIconItem
              key={item.id}
              item={item}
              mouseX={mouseX}
              isActive={activeSection === item.id}
              onSelect={onNavigate}
              buttonRef={(el) => {
                buttonRefs.current[idx] = el;
              }}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            />
          ))}
        </motion.div>
      </nav>

      {/* MOBILE ADAPTIVE LIQUID GLASS BAR & EXPANDABLE GLASS SHEET */}
      <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3 rounded-3xl p-4 liquid-glass"
            >
              <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5 px-1">
                <span className="text-[10px] font-mono-tech uppercase tracking-[0.2em] text-[#A1A1AA]">
                  NAVIGATION // {SITE_CONFIG.name}
                </span>
                <span className="text-[10px] font-mono-tech text-[#38BDF8]">
                  0{DOCK_ITEMS.findIndex((i) => i.id === activeSection) + 1} / 07
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {DOCK_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isCurrent = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onNavigate(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center gap-2.5 rounded-2xl px-3.5 py-3 text-left text-xs font-medium transition-all ${
                        isCurrent
                          ? "bg-[#2563EB]/25 text-white border border-[#38BDF8]/40"
                          : "bg-white/[0.03] text-[#A1A1AA] border border-white/5 active:bg-white/10"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 px-1 text-[11px] text-[#A1A1AA]">
                <a
                  href={SITE_CONFIG.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  GitHub <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between rounded-full px-4 py-2.5 liquid-glass">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-extrabold tracking-tighter text-white">
              SA.
            </span>
            <div>
              <p className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#6E6E77]">
                ACTIVE SECTION
              </p>
              <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <ActiveMobileIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
                {activeItem.label}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white border border-white/15 active:scale-95 transition-transform"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </>
  );
};
