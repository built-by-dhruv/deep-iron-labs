"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  gold: boolean;
}

export function AmbientParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let rafId = 0;
    let lastTime = 0;
    let inView = true;
    let pointerX = -9999;
    let pointerY = -9999;

    const createParticles = (w: number, h: number) => {
      const area = w * h;
      const count = Math.min(42, Math.max(16, Math.round(area / 28000)));
      const list: Particle[] = [];
      for (let i = 0; i < count; i++) {
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 8,
          vy: -(4 + Math.random() * 10),
          size: 1 + Math.random() * 1.6,
          alpha: 0.12 + Math.random() * 0.24,
          phase: Math.random() * Math.PI * 2,
          gold: i % 3 !== 0,
        });
      }
      particles = list;
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles(width, height);
      if (reduced) drawStatic();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(201, 162, 78, ${p.alpha})`
          : `rgba(255, 255, 255, ${p.alpha * 0.7})`;
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (reduced || !inView || document.hidden) return;

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += dt * 0.8;
        p.x += (p.vx + Math.sin(p.phase) * 5) * dt;
        p.y += p.vy * dt;

        // Subtle pointer disturbance
        const dx = p.x - pointerX;
        const dy = p.y - pointerY;
        const distSq = dx * dx + dy * dy;
        if (distSq > 1 && distSq < 110 * 110) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / 110) * 26 * dt;
          p.x += (dx / dist) * force;
          p.y += (dy / dist) * force;
        }

        // Recycle smoothly at edges
        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(201, 162, 78, ${p.alpha})`
          : `rgba(255, 255, 255, ${p.alpha * 0.7})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduced || !inView || document.hidden || rafId) return;
      lastTime = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const onMotionChange = () => {
      reduced = motionQuery.matches;
      if (reduced) {
        stopLoop();
        drawStatic();
      } else {
        startLoop();
      }
    };

    const resizeObs = new ResizeObserver(resize);
    resizeObs.observe(container);

    const viewObs = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries.at(-1)?.isIntersecting);
        if (inView) startLoop();
        else stopLoop();
      },
      { rootMargin: "80px 0px" }
    );
    viewObs.observe(container);

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);

    resize();
    if (!reduced) startLoop();

    return () => {
      stopLoop();
      resizeObs.disconnect();
      viewObs.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
