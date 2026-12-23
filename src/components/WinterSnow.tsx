"use client";

import { useEffect, useRef } from "react";

type Layer = 0 | 1 | 2; // 0 = far mist, 1 = mid soft flake, 2 = foreground ornate crystal

interface Flake {
  x: number;
  y: number;
  layer: Layer;
  size: number;
  vy: number;
  vx: number;
  flutterAmp: number;
  flutterSpeed: number;
  phase: number;
  alpha: number;
  rot: number;
  vrot: number;
  twinkleSpeed: number;
}

export function WinterSnow() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let targetWind = 0;
    let currentWind = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      const norm = (e.clientX / Math.max(1, width) - 0.5) * 2; // -1..1
      targetWind = norm * 0.45;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const count = Math.min(78, Math.max(42, Math.floor(width / 20)));
    const flakes: Flake[] = Array.from({ length: count }, (_, i) => {
      const layer: Layer = i % 6 === 0 ? 2 : i % 3 === 0 ? 1 : 0;
      const size =
        layer === 2
          ? 6.5 + Math.random() * 4.5
          : layer === 1
          ? 2.8 + Math.random() * 2.2
          : 1.4 + Math.random() * 1.4;
      const vy =
        layer === 2
          ? 0.85 + Math.random() * 0.65
          : layer === 1
          ? 0.55 + Math.random() * 0.45
          : 0.3 + Math.random() * 0.3;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        layer,
        size,
        vy,
        vx: (Math.random() - 0.5) * 0.25,
        flutterAmp: 0.3 + Math.random() * (layer === 2 ? 0.75 : 0.45),
        flutterSpeed: 0.012 + Math.random() * 0.016,
        phase: Math.random() * Math.PI * 2,
        alpha:
          layer === 2
            ? 0.65 + Math.random() * 0.3
            : layer === 1
            ? 0.5 + Math.random() * 0.3
            : 0.32 + Math.random() * 0.25,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.014,
        twinkleSpeed: 0.02 + Math.random() * 0.025,
      };
    });

    const drawDendriticCrystal = (f: Flake, alpha: number) => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);

      // Soft contrast halo so crystal shines on both white & burgundy
      ctx.shadowColor = "rgba(107, 24, 49, 0.28)";
      ctx.shadowBlur = 6;
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.lineWidth = 1.25;
      ctx.lineCap = "round";

      const r = f.size;
      // Center hex core
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3;
        const px = Math.cos(a) * (r * 0.24);
        const py = Math.sin(a) * (r * 0.24);
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();

      // 6 dendritic arms with twin chevrons
      for (let arm = 0; arm < 6; arm++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.24);
        ctx.lineTo(0, -r);
        // Inner chevron
        ctx.moveTo(0, -r * 0.52);
        ctx.lineTo(r * 0.22, -r * 0.68);
        ctx.moveTo(0, -r * 0.52);
        ctx.lineTo(-r * 0.22, -r * 0.68);
        // Outer chevron
        ctx.moveTo(0, -r * 0.76);
        ctx.lineTo(r * 0.16, -r * 0.9);
        ctx.moveTo(0, -r * 0.76);
        ctx.lineTo(-r * 0.16, -r * 0.9);
        ctx.stroke();
      }

      // Subtle icy-blue inner tint pass
      ctx.shadowBlur = 0;
      ctx.strokeStyle = `rgba(165, 206, 246, ${alpha * 0.55})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.12, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    };

    const drawSoftFlake = (f: Flake, alpha: number) => {
      ctx.save();
      const grad = ctx.createRadialGradient(
        f.x,
        f.y,
        0,
        f.x,
        f.y,
        f.size * 1.6
      );
      grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
      grad.addColorStop(0.55, `rgba(195, 223, 250, ${alpha * 0.75})`);
      grad.addColorStop(1, "rgba(155, 195, 235, 0)");

      ctx.shadowColor = "rgba(107, 24, 49, 0.2)";
      ctx.shadowBlur = 4;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size * 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    let t = 0;
    const render = () => {
      t++;
      // Gentle natural breathing wind + smooth mouse breeze
      const ambientBreeze = Math.sin(t * 0.004) * 0.35;
      currentWind += (targetWind + ambientBreeze - currentWind) * 0.03;

      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        const parallax = f.layer === 2 ? 1.25 : f.layer === 1 ? 0.85 : 0.5;
        const flutter = Math.sin(t * f.flutterSpeed + f.phase) * f.flutterAmp;

        f.y += f.vy;
        f.x += f.vx + flutter + currentWind * parallax;
        f.rot += f.vrot + flutter * 0.006;

        if (f.y > height + 20) {
          f.y = -20;
          f.x = Math.random() * width;
        }
        if (f.x > width + 20) f.x = -20;
        if (f.x < -20) f.x = width + 20;

        const twinkle =
          0.85 + 0.15 * Math.sin(t * f.twinkleSpeed + f.phase);
        const alpha = Math.min(1, f.alpha * twinkle);

        if (f.layer === 2) {
          drawDendriticCrystal(f, alpha);
        } else {
          drawSoftFlake(f, alpha);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
