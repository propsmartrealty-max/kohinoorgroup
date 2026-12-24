"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
  useMotionTemplate,
  useInView,
} from "framer-motion";

export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Top hairline scroll progress indicator in Kohinoor Crimson
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C8232C] via-[#E03E46] to-[#18181B] origin-left z-[120] pointer-events-none"
    />
  );
}

/**
 * Masked word-by-word architectural headline reveal
 */
export function EditorialHeadlineReveal({
  text,
  accentWord,
  className = "",
}: {
  text: string;
  accentWord?: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <h1 className={className}>
      {words.map((word, idx) => {
        const isAccent =
          accentWord &&
          word.toLowerCase().replace(/[^a-z]/g, "") ===
            accentWord.toLowerCase().replace(/[^a-z]/g, "");
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
          >
            <motion.span
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.62,
                delay: idx * 0.045,
                ease: ARCHITECTURAL_EASE,
              }}
              className={`inline-block ${
                isAccent ? "italic text-[#C8232C]" : ""
              }`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </h1>
  );
}

/**
 * Smooth editorial reveal on scroll into viewport
 */
export function RevealSection({
  children,
  className = "",
  delay = 0,
  yOffset = 28,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 3D Perspective Tilt Card with real-time cursor-tracking radial sheen
 */
export function MagneticTiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const pxX = useMotionValue(150);
  const pxY = useMotionValue(100);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [4.5, -4.5]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-4.5, 4.5]), {
    stiffness: 260,
    damping: 26,
  });

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${pxX}px ${pxY}px, rgba(200, 35, 44, 0.10), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pxX.set(x);
    pxY.set(y);
    mouseX.set(x / rect.width);
    mouseY.set(y / rect.height);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
      className={`relative ${className}`}
    >
      {children}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: spotlightBg,
        }}
      />
    </motion.div>
  );
}

/**
 * Infinite smooth architectural marquee strip
 */
export function ArchitecturalMarquee({ items }: { items: string[] }) {
  const repeated = [...items, ...items];
  return (
    <div className="w-full overflow-hidden border-y border-black/8 bg-white/70 backdrop-blur-sm py-3.5 select-none">
      <motion.div
        className="flex items-center gap-8 whitespace-nowrap w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 34,
        }}
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#18181B]/75">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8232C]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Animated numeric counter (e.g. "1983", "54+", "13M+", "20,000+")
 */
export function AnimatedStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const match = value.match(/^([\d,]+)(.*)$/);
  const hasNumericMatch = Boolean(match);
  const targetNum = match ? parseInt(match[1].replace(/,/g, ""), 10) : 0;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || !hasNumericMatch) return;
    let frame = 0;
    const totalFrames = 36;
    const start = targetNum > 1900 ? 1940 : 0;
    const timer = setInterval(() => {
      frame++;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      const current = Math.round(start + (targetNum - start) * progress);
      setDisplay(`${current.toLocaleString("en-IN")}${suffix}`);
      if (frame >= totalFrames) {
        clearInterval(timer);
        setDisplay(value);
      }
    }, 24);
    return () => clearInterval(timer);
  }, [inView, value, hasNumericMatch, targetNum, suffix]);

  return <span ref={ref}>{display}</span>;
}
