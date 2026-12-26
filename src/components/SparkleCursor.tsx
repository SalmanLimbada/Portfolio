"use client";

import { useEffect, useRef } from "react";

interface Sparkle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  baseA: number;
  glow: number;
  twinklePhase: number;
}

const INTERACTIVE_SELECTOR = "a, button, [data-interactive]";
const REPEL_RADIUS = 130;

export default function SparkleCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999, active: false };

    // Pointer tracking
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      const el = cursorRef.current;
      if (el && isFinePointer) {
        el.style.left = `${e.clientX}px`;
        el.style.top = `${e.clientY}px`;
        el.style.opacity = "1";
        const target = e.target as HTMLElement | null;
        el.dataset.hovering = target?.closest(INTERACTIVE_SELECTOR) ? "true" : "false";
      }
    };

    const onLeave = () => {
      mouse.active = false;
      if (cursorRef.current) cursorRef.current.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    // Interactive drifting sparkles background
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    let frameId = 0;
    let sparkles: Sparkle[] = [];

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      sparkles = Array.from({ length: 78 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        baseA: Math.random() * 0.38 + 0.18,
        glow: 0,
        twinklePhase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (t = 0) => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of sparkles) {
        if (!reduceMotion) {
          s.x += s.vx;
          s.y += s.vy;
        }

        if (mouse.active && !reduceMotion) {
          const dx = s.x - mouse.x;
          const dy = s.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < REPEL_RADIUS && dist > 0.1) {
            const push = (1 - dist / REPEL_RADIUS) * 2.2;
            s.x += (dx / dist) * push;
            s.y += (dy / dist) * push;
            s.glow = Math.min(1, s.glow + 0.18);
          } else {
            s.glow = Math.max(0, s.glow - 0.04);
          }
        } else {
          s.glow = Math.max(0, s.glow - 0.04);
        }

        if (s.x < -10) s.x = canvas.width + 10;
        if (s.x > canvas.width + 10) s.x = -10;
        if (s.y < -10) s.y = canvas.height + 10;
        if (s.y > canvas.height + 10) s.y = -10;

        const twinkle = reduceMotion
          ? 1
          : 0.8 + 0.2 * Math.sin(t * 0.0022 + s.twinklePhase);
        const alpha = Math.min(1, s.baseA * twinkle + s.glow * 0.65);
        const radius = s.r + s.glow * 1.4;

        ctx.beginPath();
        ctx.arc(s.x, s.y, radius, 0, Math.PI * 2);
        if (s.glow > 0.05) {
          ctx.fillStyle = `rgba(125, 211, 252, ${alpha})`;
          ctx.shadowBlur = 10 * s.glow;
          ctx.shadowColor = "rgba(56, 189, 248, 0.85)";
        } else {
          ctx.fillStyle = `rgba(186, 230, 253, ${alpha})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }

      ctx.shadowBlur = 0;
      frameId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    frameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div className="ambient-glow fixed inset-0 pointer-events-none z-0" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
        aria-hidden="true"
      />
      <div
        ref={cursorRef}
        data-hovering="false"
        className="cursor-root fixed top-0 left-0 z-[9999] pointer-events-none opacity-0 hidden [@media(pointer:fine)]:block"
        aria-hidden="true"
      >
        <div className="cursor-plus" />
        <svg className="cursor-arrow" viewBox="0 0 32 32" fill="none">
          <defs>
            <clipPath id="portfolio-arrow-clip">
              <path d="M5 4L27 17L15.5 18.2L5 28V4Z" />
            </clipPath>
          </defs>
          <path
            d="M5 4L27 17L15.5 18.2L5 28V4Z"
            fill="#0f172a"
            stroke="#e2e8f0"
            strokeWidth="2"
            strokeLinejoin="miter"
          />
          <g clipPath="url(#portfolio-arrow-clip)">
            <path d="M2 12L14 2L18 6L6 16Z" fill="#1e3a8a" />
            <path d="M3 17L18 4.5L21 7.5L6 20Z" fill="#e0f2fe" />
            <path d="M4 21L21 7L26 12L9 26Z" fill="#38bdf8" />
            <path d="M5 25L24 10L26 12.2L7 27.2Z" fill="#e0f2fe" />
            <path d="M6 27.5L25 12.5L29 19L10 31Z" fill="#6366f1" />
          </g>
          <path
            d="M5 4L27 17L15.5 18.2L5 28V4Z"
            stroke="#0b1120"
            strokeWidth="1.2"
            strokeLinejoin="miter"
          />
        </svg>
      </div>
    </>
  );
}
