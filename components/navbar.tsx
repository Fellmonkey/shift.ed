"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on link click
  const handleNav = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-4 left-4 right-4 z-50 mx-auto max-w-5xl rounded-full border px-6 py-3 transition-all duration-300 ${
          scrolled
            ? "border-border/60 bg-background/70 shadow-lg shadow-black/20 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between">
          <a
            href="#"
            className="font-brand text-sm font-bold tracking-widest text-foreground transition-colors duration-200 hover:text-accent cursor-pointer"
          >
            SHIFT<span className="text-accent">.</span>ED
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 sm:flex">
            <a
              href="#courses"
              className="text-sm text-muted transition-colors duration-200 hover:text-foreground cursor-pointer"
            >
              Курсы
            </a>
            <a
              href="#unlock"
              className="text-sm text-muted transition-colors duration-200 hover:text-foreground cursor-pointer"
            >
              Программа
            </a>
            <a
              href="#cta"
              className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-background transition-all duration-200 hover:bg-accent/80 hover:shadow-[0_0_20px_rgba(255,0,255,0.25)] cursor-pointer"
            >
              Начать
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative flex h-8 w-8 cursor-pointer flex-col items-center justify-center gap-1.5 sm:hidden"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
          >
            <motion.span
              className="block h-px w-5 bg-foreground"
              animate={
                menuOpen
                  ? { rotate: 45, y: 3.5 }
                  : { rotate: 0, y: 0 }
              }
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block h-px w-5 bg-foreground"
              animate={
                menuOpen
                  ? { rotate: -45, y: -3.5 }
                  : { rotate: 0, y: 0 }
              }
              transition={{ duration: 0.2 }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-background/95 backdrop-blur-xl sm:hidden"
          >
            <motion.a
              href="#courses"
              onClick={handleNav}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.05 }}
              className="text-2xl font-medium text-foreground transition-colors hover:text-accent cursor-pointer"
            >
              Курсы
            </motion.a>
            <motion.a
              href="#unlock"
              onClick={handleNav}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.1 }}
              className="text-2xl font-medium text-foreground transition-colors hover:text-accent cursor-pointer"
            >
              Программа
            </motion.a>
            <motion.a
              href="#cta"
              onClick={handleNav}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.15 }}
              className="rounded-full bg-accent px-8 py-3 text-lg font-medium text-background transition-all hover:bg-accent/80 cursor-pointer"
            >
              Начать
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
