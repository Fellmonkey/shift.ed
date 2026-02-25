"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

export default function FlashlightReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isTouch] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(hover: none)").matches
  );
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;

    const touch = isTouch;

    if (touch) {
      // On mobile: show dimmed text, tap to reveal with growing circle
      content.style.maskImage =
        "radial-gradient(circle 9999px at 50% 50%, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.15) 100%)";
      content.style.webkitMaskImage =
        "radial-gradient(circle 9999px at 50% 50%, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.15) 100%)";

      const onTap = (e: TouchEvent | MouseEvent) => {
        const rect = container.getBoundingClientRect();
        let x: number, y: number;
        if ("touches" in e && e.touches.length > 0) {
          x = e.touches[0].clientX - rect.left;
          y = e.touches[0].clientY - rect.top;
        } else if ("clientX" in e) {
          x = e.clientX - rect.left;
          y = e.clientY - rect.top;
        } else {
          return;
        }

        setRevealed(true);
        // Animate mask from tap point
        const steps = [80, 200, 500, 9999];
        steps.forEach((r, i) => {
          setTimeout(() => {
            const mask = `radial-gradient(circle ${r}px at ${x}px ${y}px, black 0%, rgba(0,0,0,${r < 9999 ? 0.1 : 0}) 100%)`;
            content.style.maskImage = mask;
            content.style.webkitMaskImage = mask;
          }, i * 60);
        });
        // After animation, show fully
        setTimeout(() => {
          content.style.maskImage = "none";
          content.style.webkitMaskImage = "none";
        }, steps.length * 60 + 50);
      };

      container.addEventListener("touchstart", onTap, { passive: true });
      container.addEventListener("click", onTap);

      return () => {
        container.removeEventListener("touchstart", onTap);
        container.removeEventListener("click", onTap);
      };
    }

    // Desktop: flashlight cursor
    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const mask = `radial-gradient(circle 220px at ${x}px ${y}px, black 0%, transparent 100%)`;
      content.style.maskImage = mask;
      content.style.webkitMaskImage = mask;
    };

    const onLeave = () => {
      const mask =
        "radial-gradient(circle 220px at 50% 50%, rgba(0,0,0,0.08) 0%, transparent 100%)";
      content.style.maskImage = mask;
      content.style.webkitMaskImage = mask;
    };

    container.addEventListener("mousemove", onMove);
    container.addEventListener("mouseleave", onLeave);

    return () => {
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseleave", onLeave);
    };
  }, [isTouch]);

  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32">
      {/* section divider line */}
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div
        ref={containerRef}
        className="relative mx-auto flex min-h-[50vh] max-w-5xl cursor-pointer items-center justify-center px-6"
      >
        {/* Hint — adaptive */}
        {!revealed && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 select-none text-center text-xs tracking-[0.3em] text-muted/50 uppercase sm:text-[10px] sm:tracking-[0.4em]"
          >
            {isTouch ? "Тапни, чтобы подсветить текст" : "Наведи курсор, чтобы прочитать"}
          </motion.p>
        )}

        {/* Content revealed by flashlight / tap */}
        <div
          ref={contentRef}
          className="w-full select-none"
          style={{
            maskImage:
              "radial-gradient(circle 220px at 50% 50%, rgba(0,0,0,0.08) 0%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(circle 220px at 50% 50%, rgba(0,0,0,0.08) 0%, transparent 100%)",
          }}
        >
          <div className="space-y-6 text-center">
            <h2 className="text-3xl font-bold tracking-wider text-foreground sm:text-5xl">
              БУДУЩЕЕ
              <span className="text-accent"> УЖЕ </span>
              ЗДЕСЬ
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-foreground/80">
              Мы не учим профессиям прошлого. Через 5&nbsp;лет 40% рабочих мест
              будут требовать навыков, которых сегодня не существует. Мы готовим
              специалистов, которые будут <em>создавать</em> эти профессии.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-accent/60">
              <span>AI-инженерия</span>
              <span className="h-1 w-1 rounded-full bg-accent/40" />
              <span>Пространственные интерфейсы</span>
              <span className="h-1 w-1 rounded-full bg-accent/40" />
              <span>Промпт-дизайн</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
