"use client";

import { useEffect, useRef } from "react";

interface Spec {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  depth: number;
  baseA: number;
  phase: number;
}

const INTERACTIVE_SELECTOR = "a, button, [data-interactive]";
const PARALLAX_STRENGTH = 28;
const TWO_PI = Math.PI * 2;

export default function SparkleCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const targetOffset = { x: 0, y: 0 };
    const currentOffset = { x: 0, y: 0 };
    let lastHover = false;

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetOffset.x = -nx * PARALLAX_STRENGTH;
      targetOffset.y = -ny * PARALLAX_STRENGTH;

      const el = cursorRef.current;
      if (el && isFinePointer) {
        el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        if (el.style.opacity !== "1") el.style.opacity = "1";
        const hovering = Boolean((e.target as HTMLElement | null)?.closest(INTERACTIVE_SELECTOR));
        if (hovering !== lastHover) {
          lastHover = hovering;
          el.dataset.hovering = hovering ? "true" : "false";
        }
      }
    };

    const onLeave = () => {
      targetOffset.x = 0;
      targetOffset.y = 0;
      if (cursorRef.current) cursorRef.current.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    let frameId = 0;
    let width = 0;
    let height = 0;
    let specs: Spec[] = [];

    const drawFrame = (t: number) => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, width, height);

      if (!reduceMotion) {
        currentOffset.x += (targetOffset.x - currentOffset.x) * 0.075;
        currentOffset.y += (targetOffset.y - currentOffset.y) * 0.075;

        if (glowRef.current) {
          const driftX = Math.sin(t * 0.00025) * 14 + currentOffset.x * 0.55;
          const driftY = Math.cos(t * 0.0002) * 10 + currentOffset.y * 0.55;
          glowRef.current.style.transform = `translate3d(${driftX.toFixed(1)}px, ${driftY.toFixed(1)}px, 0)`;
        }
      }

      ctx.fillStyle = "#bae6fd";
      for (let i = 0; i < specs.length; i++) {
        const s = specs[i];
        if (!reduceMotion) {
          s.x += s.vx;
          s.y += s.vy;
        }

        if (s.x < -36) s.x = width + 36;
        else if (s.x > width + 36) s.x = -36;
        if (s.y < -36) s.y = height + 36;
        else if (s.y > height + 36) s.y = -36;

        const px = s.x + (reduceMotion ? 0 : currentOffset.x * s.depth);
        const py = s.y + (reduceMotion ? 0 : currentOffset.y * s.depth);
        const twinkle = reduceMotion
          ? 1
          : 0.8 + 0.2 * Math.sin(t * 0.0018 + s.phase);

        ctx.globalAlpha = s.baseA * twinkle;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, TWO_PI);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (t = 0) => {
      drawFrame(t);
      frameId = requestAnimationFrame(tick);
    };

    const resize = () => {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Scale spec count gently on smaller viewports
      const count = width < 640 ? 75 : 140;
      specs = Array.from({ length: count }, () => {
        const depth = Math.random() * 0.75 + 0.25;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: (Math.random() * 1.15 + 0.5) * depth + 0.3,
          vx: (Math.random() - 0.5) * 0.22 * depth,
          vy: (Math.random() - 0.5) * 0.22 * depth,
          depth,
          baseA: (Math.random() * 0.4 + 0.2) * depth,
          phase: Math.random() * TWO_PI,
        };
      });

      if (reduceMotion) drawFrame(0);
    };

    const onVisibility = () => {
      if (reduceMotion) return;
      if (document.hidden) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      } else if (!frameId) {
        frameId = requestAnimationFrame(tick);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    if (!reduceMotion) {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        className="ambient-glow fixed -inset-8 pointer-events-none z-0 will-change-transform"
        aria-hidden="true"
      />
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
        <svg className="cursor-arrow" viewBox="0 0 24 24" fill="none">
          <path
            className="cursor-arrow-fill"
            d="M3 2L20 10.5L11.5 12.2L8 20L3 2Z"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
