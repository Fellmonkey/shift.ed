"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "motion/react";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "45% start"],
  });

  // Title transforms driven by scroll
  const titleScaleX = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const titleScaleY = useTransform(scrollYProgress, [0, 1], [1, 0.4]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const titleLetterSpacing = useTransform(
    scrollYProgress,
    [0, 1],
    ["0em", "1.5em"]
  );
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  // Subtitle fades in
  const subOpacity = useTransform(scrollYProgress, [0.15, 0.5], [0, 1]);
  const subY = useTransform(scrollYProgress, [0.15, 0.5], [24, 0]);

  // Scroll indicator fades out fast
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  useMotionValueEvent(indicatorOpacity, "change", (v) => {
    if (indicatorRef.current) indicatorRef.current.style.opacity = String(v);
  });

  return (
    <section ref={sectionRef} className="relative min-h-[200vh] bg-background">
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-grid">
        {/* Accent glow behind title */}
        <motion.div
          className="pointer-events-none absolute h-[400px] w-[600px] rounded-full bg-accent/[0.06] blur-[120px]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.06, 0.1, 0.06] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Main title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            scaleX: titleScaleX,
            scaleY: titleScaleY,
            opacity: titleOpacity,
            letterSpacing: titleLetterSpacing,
            y: titleY,
          }}
          className="will-change-transform"
        >
          <h1 className="select-none text-center font-brand text-[clamp(3rem,14vw,13rem)] font-bold leading-[0.85] tracking-wider text-foreground">
            SHIFT
            <span className="text-accent">.</span>
            ED
          </h1>
        </motion.div>

        {/* Subtitle – revealed on scroll */}
        <motion.div
          className="mt-10 text-center"
          style={{ opacity: subOpacity, y: subY }}
        >
          <p className="text-base tracking-[0.35em] text-muted sm:text-lg">
            ПРОФЕССИИ БУДУЩЕГО
          </p>
          <p className="mt-3 text-sm text-muted/50">
            AI-инженер &middot; XR-разработчик &middot; Промпт-дизайнер
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <div
          ref={indicatorRef}
          className="absolute bottom-10 flex flex-col items-center gap-2"
        >
          <motion.span
            className="text-[10px] font-medium tracking-[0.4em] text-muted/40"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            SCROLL
          </motion.span>
          <motion.div
            className="h-10 w-px bg-gradient-to-b from-muted/30 to-transparent"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </section>
  );
}
