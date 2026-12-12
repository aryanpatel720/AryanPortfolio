"use client";

import React, { useEffect, useRef, useCallback } from "react";

interface BokehNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  speed: number;
}

/**
 * High-DPI animated background combining:
 * 1) A crisp Retina-scaled traveling-wave dot matrix with cursor ripple illumination,
 * 2) Weightless softly glowing teal/mint bokeh nodes drifting upward,
 * 3) Lerped cursor spotlight + slow drifting ambient aurora orbs.
 */
export function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const gridSpacing = w < 640 ? 34 : 38;
    const nodeCount = Math.min(24, Math.max(12, Math.floor((w * h) / 62000)));
    const nodes: BokehNode[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(0.14 + Math.random() * 0.28),
      radius: 14 + Math.random() * 28,
      alpha: 0.04 + Math.random() * 0.07,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.012,
    }));

    const draw = (now: number) => {
      if (document.hidden) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      const dark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, w, h);

      const t = now * 0.0012;
      const mouse = mouseRef.current;
      const baseRgb = dark ? "161, 161, 170" : "82, 82, 91";
      const tealRgb = dark ? "94, 234, 212" : "13, 148, 136";
      const cols = Math.ceil(w / gridSpacing) + 1;
      const rows = Math.ceil(h / gridSpacing) + 1;

      // 1) Crisp circular Retina dot matrix with dual-sine ripple + cursor halo
      for (let r = 0; r < rows; r++) {
        const y = r * gridSpacing;
        for (let c = 0; c < cols; c++) {
          const x = c * gridSpacing;

          const wave =
            (Math.sin(c * 0.26 - t * 1.1 + Math.cos(r * 0.22 + t * 0.7)) + 1) * 0.5;
          let dotAlpha = (dark ? 0.07 : 0.06) + wave * (dark ? 0.14 : 0.11);
          let dotRadius = 0.85 + wave * 0.55;
          let rgb = wave > 0.78 ? tealRgb : baseRgb;

          if (mouse.x > -500) {
            const dist = Math.hypot(x - mouse.x, y - mouse.y);
            if (dist < 190) {
              const proximity = 1 - dist / 190;
              const ripple = Math.sin(dist * 0.045 - t * 3.2) * 0.5 + 0.5;
              dotAlpha += proximity * (dark ? 0.42 : 0.30) + proximity * ripple * 0.14;
              dotRadius += proximity * 1.15;
              if (proximity > 0.25) rgb = tealRgb;
            }
          }

          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.85, dotAlpha).toFixed(3)})`;
          ctx.fill();
        }
      }

      // 2) Weightless glowing teal bokeh nodes drifting gently upward
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        n.phase += n.speed;

        if (n.y < -n.radius * 2) {
          n.y = h + n.radius * 2;
          n.x = Math.random() * w;
        }
        if (n.x < -n.radius * 2) n.x = w + n.radius * 2;
        if (n.x > w + n.radius * 2) n.x = -n.radius * 2;

        const pulse = 0.65 + 0.35 * Math.sin(n.phase);
        const a = n.alpha * pulse * (dark ? 1 : 0.75);
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.radius);
        grad.addColorStop(0, `rgba(${tealRgb}, ${a.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${tealRgb}, 0)`);

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animId = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const onLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      glow.style.transform = `translate(${cx - 320}px, ${cy - 320}px)`;
      animId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  useEffect(() => {
    initCanvas();
    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initCanvas, 180);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [initCanvas]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div
        ref={glowRef}
        className="absolute top-0 left-0 w-[640px] h-[640px] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, rgba(13,148,136,0.16) 0%, rgba(13,148,136,0.05) 42%, transparent 72%)",
          filter: "blur(42px)",
          willChange: "transform",
        }}
      />
      <div
        className="orb-drift-1 absolute -top-60 -left-60 w-[720px] h-[720px] rounded-full"
        style={{
          background: "radial-gradient(circle at center, #0d9488 0%, transparent 65%)",
          filter: "blur(110px)",
          opacity: 0.08,
        }}
      />
      <div
        className="orb-drift-2 absolute -bottom-48 -right-48 w-[640px] h-[640px] rounded-full"
        style={{
          background: "radial-gradient(circle at center, #14b8a6 0%, transparent 65%)",
          filter: "blur(110px)",
          opacity: 0.07,
        }}
      />
      <div
        className="orb-drift-3 absolute top-1/2 left-1/3 w-[440px] h-[440px] rounded-full -translate-y-1/2"
        style={{
          background: "radial-gradient(circle at center, #5eead4 0%, transparent 65%)",
          filter: "blur(120px)",
          opacity: 0.045,
        }}
      />
    </div>
  );
}
