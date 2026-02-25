"use client";

import { useEffect, useRef } from "react";

interface Point {
  x: number;
  y: number;
  life: number;
}

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const points: Point[] = [];
    let raf: number;
    let lastX = 0;
    let lastY = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (dx * dx + dy * dy > 16) {
        points.push({ x: e.clientX, y: e.clientY, life: 1 });
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = points.length - 1; i >= 0; i--) {
        const p = points[i];
        p.life -= 0.022;
        if (p.life <= 0) {
          points.splice(i, 1);
          continue;
        }
        const alpha = p.life * 0.35;
        const radius = p.life * 5 + 1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 0, 255, ${alpha})`;
        ctx.fill();
      }

      // Soft glow at current mouse position
      if (lastX && lastY) {
        const grad = ctx.createRadialGradient(
          lastX, lastY, 0,
          lastX, lastY, 35
        );
        grad.addColorStop(0, "rgba(255, 0, 255, 0.08)");
        grad.addColorStop(1, "rgba(255, 0, 255, 0)");
        ctx.beginPath();
        ctx.arc(lastX, lastY, 35, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999]"
      aria-hidden="true"
    />
  );
}
