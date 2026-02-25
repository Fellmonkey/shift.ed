"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "motion/react";

/* ── Data ── */

interface CodeBlock {
  id: number;
  code: string;
}

const CORRECT_ORDER: CodeBlock[] = [
  { id: 1, code: 'import neural_engine as ne' },
  { id: 2, code: 'model = ne.create("transformer-v5")' },
  { id: 3, code: 'model.train(dataset="future_skills")' },
  { id: 4, code: 'predictions = model.predict(year=2030)' },
  { id: 5, code: 'top_skills = predictions.filter(demand="high")' },
  { id: 6, code: 'print(top_skills.export())' },
];

function shuffle<T extends { id: number }>(array: T[]): T[] {
  const arr = [...array];
  do {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } while (arr.every((item, i) => item.id === i + 1));
  return arr;
}

/* ── Component ── */

export default function CodeGame() {
  const [blocks, setBlocks] = useState<CodeBlock[]>(CORRECT_ORDER);
  const [mounted, setMounted] = useState(false);
  const [draggingIdx, setDraggingIdx] = useState<number | null>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  // Shuffle on mount to avoid SSR hydration mismatch
  if (!mounted) {
    // will run once after hydration via the effect below
  }

  useEffect(() => {
    // Shuffle on next frame to avoid synchronous setState in effect
    const id = requestAnimationFrame(() => {
      setBlocks(shuffle(CORRECT_ORDER));
      setMounted(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const checkWin = useCallback((b: CodeBlock[]) => {
    if (b.every((block, i) => block.id === i + 1)) setCompleted(true);
  }, []);

  /* ── Desktop drag ── */

  const onDragStart = (i: number) => {
    setDraggingIdx(i);
    setSelectedIdx(null);
  };

  const onDragEnd = () => {
    setDraggingIdx(null);
    setHoverIdx(null);
  };

  const onDragOver = (e: React.DragEvent, i: number) => {
    e.preventDefault();
    if (draggingIdx !== null && draggingIdx !== i) setHoverIdx(i);
  };

  const onDrop = (targetIdx: number) => {
    if (draggingIdx === null || draggingIdx === targetIdx) return;
    const next = [...blocks];
    const [moved] = next.splice(draggingIdx, 1);
    next.splice(targetIdx, 0, moved);
    setBlocks(next);
    setDraggingIdx(null);
    setHoverIdx(null);
    checkWin(next);
  };

  /* ── Mobile tap-to-swap ── */

  const onTap = (i: number) => {
    if (draggingIdx !== null) return; // ignore during drag
    if (selectedIdx === null) {
      setSelectedIdx(i);
    } else if (selectedIdx === i) {
      setSelectedIdx(null);
    } else {
      const next = [...blocks];
      [next[selectedIdx], next[i]] = [next[i], next[selectedIdx]];
      setBlocks(next);
      setSelectedIdx(null);
      checkWin(next);
    }
  };

  const handleReset = () => {
    setBlocks(shuffle(CORRECT_ORDER));
    setCompleted(false);
    setSelectedIdx(null);
    setDraggingIdx(null);
  };

  /* ── Render ── */

  return (
    <section id="unlock" className="relative bg-background py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-3xl px-6">
        {/* Header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h2 className="text-2xl font-bold tracking-wider text-foreground sm:text-4xl">
            РАЗБЛОКИРУЙ
            <span className="text-accent"> ПРОГРАММУ</span>
          </h2>
          <p className="mt-4 text-muted">
            Расположи блоки кода в правильном порядке
          </p>
          <p className="mt-1 hidden text-xs text-muted/40 sm:block">
            Перетащи блоки или нажми чтобы поменять местами
          </p>
          <p className="mt-1 text-xs text-muted/40 sm:hidden">
            Нажми на два блока чтобы поменять местами
          </p>
        </motion.div>

        {!completed ? (
          <div>
            {/* Code editor chrome */}
            <div className="rounded-2xl border border-border bg-surface">
              {/* Title bar */}
              <div className="flex items-center gap-2 border-b border-border px-5 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
                <span className="ml-3 font-mono text-xs text-muted/60">
                  main.py
                </span>
              </div>

              {/* Blocks */}
              <div className="space-y-1.5 p-4 sm:p-5">
                {blocks.map((block, i) => {
                  const isDragging = draggingIdx === i;
                  const isHover = hoverIdx === i;
                  const isSelected = selectedIdx === i;

                  return (
                    <div
                      key={block.id}
                      draggable
                      onDragStart={() => onDragStart(i)}
                      onDragEnd={onDragEnd}
                      onDragOver={(e) => onDragOver(e, i)}
                      onDrop={() => onDrop(i)}
                      onClick={() => onTap(i)}
                      className={`flex cursor-grab select-none items-center gap-3 rounded-lg border px-4 py-3 font-mono text-xs transition-all duration-150 active:cursor-grabbing sm:text-sm ${
                        isDragging
                          ? "border-accent/30 bg-accent/5 opacity-40"
                          : isHover
                            ? "border-accent/40 bg-accent/10"
                            : isSelected
                              ? "border-accent bg-accent/10 ring-1 ring-accent/30"
                              : "border-border bg-background text-foreground/80 hover:border-muted/40"
                      }`}
                    >
                      <GripIcon className="h-4 w-4 shrink-0 text-muted/25" />
                      <span className="w-4 text-right tabular-nums text-muted/30">
                        {i + 1}
                      </span>
                      <code className="flex-1">{block.code}</code>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Progress + Reset */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex gap-1">
                {CORRECT_ORDER.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 w-6 rounded-full transition-colors duration-300 ${
                      blocks[i]?.id === i + 1 ? "bg-accent" : "bg-border"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={handleReset}
                className="cursor-pointer text-xs text-muted/40 transition-colors hover:text-muted"
              >
                Перемешать
              </button>
            </div>
          </div>
        ) : (
          <CurriculumReveal onReset={handleReset} />
        )}
      </div>
    </section>
  );
}

/* ── Curriculum (revealed on win) ── */

const modules = [
  {
    title: "Основы AI-систем",
    weeks: "Недели 1–4",
    topics: [
      "Нейронные сети и трансформеры",
      "Prompt Engineering",
      "Fine-tuning моделей",
      "Работа с API",
    ],
  },
  {
    title: "Пространственные интерфейсы",
    weeks: "Недели 5–8",
    topics: [
      "WebXR & Three.js",
      "Spatial Computing",
      "Распознавание жестов",
      "3D UI-паттерны",
    ],
  },
  {
    title: "Промпт-дизайн",
    weeks: "Недели 9–12",
    topics: [
      "System Prompts",
      "Chain-of-Thought",
      "Мультимодальные промпты",
      "Метрики и оценка",
    ],
  },
  {
    title: "Финальный проект",
    weeks: "Недели 13–16",
    topics: [
      "Командная разработка",
      "AI-powered продукт",
      "Презентация инвесторам",
      "Персональное менторство",
    ],
  },
];

function CurriculumReveal({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Success banner */}
      <motion.div
        className="mb-8 rounded-2xl border border-accent/20 bg-accent/5 p-6 text-center"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="mb-2 flex justify-center text-accent">
          <CheckIcon />
        </div>
        <p className="font-mono text-accent">Код скомпилирован успешно</p>
        <p className="mt-1 text-sm text-muted">
          Программа курса разблокирована
        </p>
      </motion.div>

      {/* Curriculum grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {modules.map((mod, i) => (
          <motion.div
            key={mod.title}
            className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 + 0.2, ease: "easeOut" }}
          >
            <div className="mb-1 text-xs font-medium text-accent/70">
              {mod.weeks}
            </div>
            <h3 className="mb-3 font-semibold text-foreground">{mod.title}</h3>
            <ul className="space-y-1.5">
              {mod.topics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-2 text-sm text-muted"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/40" />
                  {topic}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={onReset}
          className="cursor-pointer text-sm text-muted/50 transition-colors hover:text-muted"
        >
          Сыграть ещё раз
        </button>
      </div>
    </motion.div>
  );
}

/* ── Icons ── */

function GripIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <circle cx="9" cy="5" r="1.5" />
      <circle cx="15" cy="5" r="1.5" />
      <circle cx="9" cy="12" r="1.5" />
      <circle cx="15" cy="12" r="1.5" />
      <circle cx="9" cy="19" r="1.5" />
      <circle cx="15" cy="19" r="1.5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}
