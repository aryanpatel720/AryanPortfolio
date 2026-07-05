"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";

// ─── Particle System ──────────────────────────────────────────────────────────

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  alphaDir: number; // +1 or -1 for breathing
  isSparkle: boolean;
  sparkleSize: number;
  sparkleAngle: number;
  rotationSpeed: number;
}

function createParticle(w: number, h: number): Particle {
  const isSparkle = Math.random() > 0.82; // ~18% of particles are 4-pointed sparkles
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28,
    radius: Math.random() * 1.3 + 0.3,
    alpha: Math.random() * 0.6 + 0.15,
    alphaDir: Math.random() > 0.5 ? 1 : -1,
    isSparkle,
    sparkleSize: Math.random() * 3.5 + 2.5, // Sparkle arm size (2.5px to 6px)
    sparkleAngle: Math.random() * Math.PI,
    rotationSpeed: (Math.random() - 0.5) * 0.012,
  };
}

export function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const particlesRef = useRef<Particle[]>([]);

  // ── Canvas particle loop ──────────────────────────────────────────────────
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.scale(dpr, dpr);

    const COUNT = Math.min(Math.floor((w * h) / 9500), 125);
    particlesRef.current = Array.from({ length: COUNT }, () => createParticle(w, h));

    const CONNECTION_DIST = 110;
    const CURSOR_DIST = 150;

    // Detect dark mode
    const isDark = () => document.documentElement.classList.contains("dark");

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      const dark = isDark();
      const particles = particlesRef.current;
      const mouse = mouseRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Breathe alpha
        p.alpha += 0.005 * p.alphaDir;
        if (p.alpha >= 0.85 || p.alpha <= 0.15) p.alphaDir *= -1;

        // Wrap edges
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        // Cursor interaction (repulsion)
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CURSOR_DIST && dist > 0) {
          const force = (1 - dist / CURSOR_DIST) * 0.5;
          p.vx += (dx / dist) * force * 0.03;
          p.vy += (dy / dist) * force * 0.03;
          const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
          if (speed > 1.0) {
            p.vx = (p.vx / speed) * 1.0;
            p.vy = (p.vy / speed) * 1.0;
          }
        } else {
          // Slowly restore natural speed
          p.vx *= 0.992;
          p.vy *= 0.992;
        }

        // Draw individual particle
        const alphaVal = p.alpha;

        if (dark) {
          // ── DARK MODE: White/Silver Shiny Sparkles ──
          if (p.isSparkle) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.sparkleAngle);

            // Silver-white shine color with soft shadow blur
            ctx.fillStyle = `rgba(255, 255, 255, ${alphaVal})`;
            ctx.shadowColor = "rgba(255, 255, 255, 0.9)";
            ctx.shadowBlur = 6;

            // Draw premium 4-pointed vector sparkle
            ctx.beginPath();
            ctx.moveTo(0, -p.sparkleSize);
            ctx.quadraticCurveTo(0, 0, p.sparkleSize, 0);
            ctx.quadraticCurveTo(0, 0, 0, p.sparkleSize);
            ctx.quadraticCurveTo(0, 0, -p.sparkleSize, 0);
            ctx.quadraticCurveTo(0, 0, 0, -p.sparkleSize);
            ctx.closePath();
            ctx.fill();
            ctx.restore();

            // Rotate sparkle slowly
            p.sparkleAngle += p.rotationSpeed;
          } else {
            // Shiny circular silver/white stars
            ctx.save();
            ctx.shadowColor = "rgba(255, 255, 255, 0.7)";
            ctx.shadowBlur = 45;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(241, 245, 249, ${alphaVal})`; // slate-100 (silver shine)
            ctx.fill();

            // Outer glint aura
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * 2.3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${alphaVal * 0.16})`;
            ctx.fill();
            ctx.restore();
          }
        } else {
          // ── LIGHT MODE: Soft Teal Dots ──
          const baseColor = "13, 148, 136"; // teal-600
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${baseColor}, ${alphaVal * 0.22})`;
          ctx.fill();
        }

        // Draw connections
        const lineColor = dark ? "255, 255, 255" : "13, 148, 136";
        const maxLineAlpha = dark ? 0.08 : 0.05;

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const cx = p.x - q.x;
          const cy = p.y - q.y;
          const d = Math.sqrt(cx * cx + cy * cy);
          if (d < CONNECTION_DIST) {
            const lineAlpha = (1 - d / CONNECTION_DIST) * maxLineAlpha;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineColor}, ${lineAlpha})`;
            ctx.lineWidth = 0.55;
            ctx.stroke();
          }
        }

        // Connect to cursor
        if (dist < CURSOR_DIST) {
          const lineAlpha = (1 - dist / CURSOR_DIST) * (dark ? 0.25 : 0.12);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${lineColor}, ${lineAlpha})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(draw);
  }, []);

  // ── Cursor spotlight follow (lerp) ────────────────────────────────────────
  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    let animId: number;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const loop = () => {
      cx += (tx - cx) * 0.07;
      cy += (ty - cy) * 0.07;
      glow.style.transform = `translate(${cx - 350}px, ${cy - 350}px)`;
      animId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  // ── Init canvas + resize ──────────────────────────────────────────────────
  useEffect(() => {
    initCanvas();

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initCanvas, 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [initCanvas]);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* ── Canvas starfield ── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 1 }}
      />

      {/* ── Cursor spotlight glow ── */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 w-[700px] h-[700px] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, rgba(13,148,136,0.10) 0%, rgba(13,148,136,0.04) 40%, transparent 70%)",
          filter: "blur(40px)",
          willChange: "transform",
        }}
      />

      {/* ── Ambient orbs ── */}
      <motion.div
        className="absolute -top-60 -left-60 w-[700px] h-[700px] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #0d9488 0%, transparent 65%)",
          filter: "blur(100px)",
          opacity: 0.055,
        }}
        animate={{ x: [0, 70, 20, 90, 0], y: [0, 50, 100, 30, 0] }}
        transition={{ duration: 42, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
      />

      <motion.div
        className="absolute -bottom-48 -right-48 w-[600px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, #14b8a6 0%, transparent 65%)",
          filter: "blur(110px)",
          opacity: 0.05,
        }}
        animate={{ x: [0, -60, -15, -80, 0], y: [0, -50, -90, -20, 0] }}
        transition={{ duration: 50, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
      />

      <motion.div
        className="absolute top-1/2 left-1/3 w-[400px] h-[400px] rounded-full -translate-y-1/2"
        style={{
          background:
            "radial-gradient(circle at center, #5eead4 0%, transparent 65%)",
          filter: "blur(120px)",
          opacity: 0.03,
        }}
        animate={{ x: [0, 40, -20, 60, 0], y: [0, 30, -40, 20, 0] }}
        transition={{ duration: 60, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
      />
    </div>
  );
}
