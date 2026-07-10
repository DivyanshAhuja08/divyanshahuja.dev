"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
  symbol: string;
}

const SYMBOLS = ["{}", "[]", "=>", "//", "&&", "++", "**", "fn", ">>", "</>", ";;", "::", "[]", "0x"];

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create particles
    const spawnParticle = (): Particle => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -Math.random() * 0.35 - 0.08,
      alpha: Math.random() * 0.25 + 0.04,
      size: Math.random() * 10 + 9,
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    });

    // Detect theme
    const isDark = () => !document.documentElement.classList.contains("light");

    for (let i = 0; i < 38; i++) particles.push(spawnParticle());

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const color = isDark() ? "255,255,255" : "60,50,40";

      particles.forEach((p, i) => {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = `rgba(${color},1)`;
        ctx.font = `${p.size}px "Courier New", monospace`;
        ctx.fillText(p.symbol, p.x, p.y);
        ctx.restore();

        p.x += p.vx;
        p.y += p.vy;

        // Fade out as they drift up
        p.alpha -= 0.0003;

        if (p.alpha <= 0 || p.y < -30 || p.x < -50 || p.x > window.innerWidth + 50) {
          particles[i] = spawnParticle();
        }
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
      style={{ opacity: 0.6 }}
    />
  );
}
