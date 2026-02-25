"use client";

import { motion } from "motion/react";

/* ── Data ── */

const courses = [
  {
    title: "AI-инженер",
    description:
      "Проектирование и деплой AI-систем нового поколения. От трансформеров до мультимодальных агентов.",
    skills: ["Neural Networks", "LLM Fine-tuning", "MLOps", "Agent Systems"],
    icon: AIIcon,
  },
  {
    title: "XR-разработчик",
    description:
      "Создание пространственных интерфейсов для AR/VR/MR. Будущее взаимодействия человека с технологиями.",
    skills: ["WebXR", "Three.js", "Spatial UI", "Gesture Design"],
    icon: XRIcon,
  },
  {
    title: "Промпт-дизайнер",
    description:
      "Искусство коммуникации с AI. Проектирование промптов, которые создают продукты.",
    skills: ["Prompt Engineering", "System Design", "Multi-modal", "Evaluation"],
    icon: PromptIcon,
  },
];

export default function CourseCards() {
  return (
    <section id="courses" className="relative bg-background py-24 sm:py-32">
      {/* section divider */}
      <div className="absolute inset-x-0 top-0 mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h2 className="text-2xl font-bold tracking-wider text-foreground sm:text-4xl">
            ТРИ
            <span className="text-accent"> ПРОФЕССИИ</span>
          </h2>
          <p className="mt-4 text-muted">
            Каждая&nbsp;&mdash; на стыке технологий и творчества
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {courses.map((course, i) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
              className="group relative cursor-pointer rounded-2xl border border-border bg-surface p-8 transition-all duration-300 hover:border-accent/30 hover:shadow-[0_0_40px_rgba(255,0,255,0.06)]"
            >
              {/* Icon */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent/20">
                <course.icon />
              </div>

              <h3 className="mb-3 text-xl font-semibold text-foreground">
                {course.title}
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-muted">
                {course.description}
              </p>

              {/* Skill tags */}
              <div className="flex flex-wrap gap-2">
                {course.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted transition-colors duration-200 group-hover:border-accent/20 group-hover:text-accent/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Hover accent line at bottom */}
              <div className="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-accent to-transparent transition-transform duration-300 group-hover:scale-x-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── SVG Icons ── */

function AIIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      <circle cx="12" cy="12" r="3" />
      <circle cx="5" cy="6" r="1.5" />
      <circle cx="19" cy="6" r="1.5" />
      <circle cx="5" cy="18" r="1.5" />
      <circle cx="19" cy="18" r="1.5" />
      <path d="M10 10L6.2 7.2M14 10l3.8-2.8M10 14l-3.8 2.8M14 14l3.8 2.8" />
    </svg>
  );
}

function XRIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );
}

function PromptIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}
