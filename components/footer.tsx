"use client";

import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer id="cta" className="relative bg-background py-24 sm:py-32">
      {/* section divider */}
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-border to-transparent" />

      <motion.div
        className="mx-auto max-w-3xl px-6 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <h2 className="text-3xl font-bold tracking-wider text-foreground sm:text-5xl">
          ГОТОВ К
          <span className="text-accent"> СДВИГУ</span>?
        </h2>

        <p className="mt-6 text-lg text-muted">
          Первый поток стартует в марте 2026.
          <br className="hidden sm:inline" /> Количество мест ограничено.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#"
            className="inline-flex cursor-pointer items-center rounded-full bg-accent px-8 py-4 text-base font-semibold text-background transition-all duration-200 hover:bg-accent/80 hover:shadow-[0_0_30px_rgba(255,0,255,0.3)]"
          >
            Записаться на курс
          </a>
          <a
            href="#"
            className="inline-flex cursor-pointer items-center rounded-full border border-border px-8 py-4 text-base text-foreground transition-all duration-200 hover:border-accent/30 hover:text-accent"
          >
            Узнать больше
          </a>
        </div>

        {/* Bottom bar */}
        <div className="mt-24 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <span className="font-brand text-sm tracking-widest text-muted/60">
              SHIFT<span className="text-accent/40">.</span>ED
            </span>

            <div className="flex items-center gap-6">
              <a
                href="#"
                className="cursor-pointer text-xs text-muted/50 transition-colors hover:text-muted"
              >
                Telegram
              </a>
              <a
                href="#"
                className="cursor-pointer text-xs text-muted/50 transition-colors hover:text-muted"
              >
                GitHub
              </a>
              <a
                href="#"
                className="cursor-pointer text-xs text-muted/50 transition-colors hover:text-muted"
              >
                Twitter
              </a>
            </div>

            <span className="text-xs text-muted/30">
              &copy; 2026 Все права защищены
            </span>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
