import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { MediaAsset } from "../data/siteConfig";
import { Image as ImageIcon } from "lucide-react";

interface RevealTextProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const MaskedReveal: React.FC<RevealTextProps> = ({
  children,
  delay = 0,
  className = "",
}) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "105%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{
          duration: 0.85,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface EditorialPhotoFrameProps {
  asset: MediaAsset;
  className?: string;
  priority?: boolean;
}

/**
 * Renders verified personal photography or certificate scans with a cinematic
 * clip-path reveal. If the file has not yet been placed in `public/media/`,
 * renders an intentional architectural frame displaying the exact path slot—
 * never a fabricated placeholder person or fake certificate.
 */
export const EditorialPhotoFrame: React.FC<EditorialPhotoFrameProps> = ({
  asset,
  className = "",
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <motion.figure
      initial={
        priority
          ? { clipPath: "inset(8% 0% 8% 0% round 20px)", opacity: 0, scale: 1.03 }
          : { clipPath: "inset(14% 0% 14% 0% round 20px)", opacity: 0, scale: 1.04 }
      }
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 20px)", opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden rounded-[20px] bg-[#0C0D12] border border-white/10 ${asset.aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={asset.src}
          alt={asset.alt}
          loading={priority ? "eager" : "lazy"}
          onError={() => setHasError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between p-6 editorial-noise bg-gradient-to-br from-[#0F1118] via-[#090A0F] to-[#050507]">
          <div className="flex items-center justify-between text-[11px] font-mono-tech tracking-widest text-[#6E6E77] uppercase">
            <span>VERIFIED MEDIA SLOT</span>
            <ImageIcon className="h-4 w-4 text-[#38BDF8]/70" />
          </div>
          <div className="my-auto py-6">
            <p className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#38BDF8] mb-2">
              Awaiting Supplied Asset
            </p>
            <p className="text-sm font-medium text-[#F5F5F7] mb-1">{asset.alt}</p>
            <code className="inline-block rounded bg-white/[0.05] px-2.5 py-1 text-[11px] font-mono-tech text-[#A1A1AA] border border-white/10">
              {asset.slotInstruction}
            </code>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[10px] font-mono-tech tracking-widest text-[#6E6E77]">
            <span>ORIGINAL PROPORTIONS PRESERVED</span>
            <span>RAW ARCHIVE</span>
          </div>
        </div>
      )}

      {/* Subtle specular rim overlay */}
      <div className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/15" />

      {asset.caption && !hasError && (
        <figcaption className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl px-3.5 py-2 text-[10px] font-mono-tech tracking-[0.18em] text-[#F5F5F7]/90 liquid-glass-subtle">
          <span>{asset.caption}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
        </figcaption>
      )}
    </motion.figure>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  className = "",
  target,
  rel,
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.24);
    y.set((e.clientY - centerY) * 0.24);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const content = (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className={className}
        >
          {children}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          className={className}
        >
          {children}
        </button>
      )}
    </motion.div>
  );

  return content;
};
