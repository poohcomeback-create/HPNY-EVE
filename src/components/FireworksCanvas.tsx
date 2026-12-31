import React, { useEffect, useImperativeHandle, useRef, forwardRef } from "react";
import { gentleAudio } from "../utils/sound";

export interface FireworksHandle {
  launchBurst: (count?: number, customX?: number, customY?: number) => void;
}

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: { x: number; y: number }[];
  heartShape: boolean;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  gravity: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  w: number;
  h: number;
  vy: number;
  vx: number;
  rot: number;
  vRot: number;
  color: string;
  wobble: number;
}

const PALETTES = [
  ["#f9a8d4", "#f472b6", "#fdf2f8"],
  ["#fde68a", "#fbbf24", "#fffbeb"],
  ["#d8b4fe", "#c084fc", "#f5f3ff"],
  ["#fda4af", "#fb7185", "#ffe4e6"],
  ["#a5f3fc", "#f9a8d4", "#fef08a"],
];

const CONFETTI_COLORS = [
  "#f472b6",
  "#fde68a",
  "#c084fc",
  "#fb7185",
  "#fbcfe8",
  "#fef3c7",
  "#e879f9",
];

export const FireworksCanvas = forwardRef<FireworksHandle, { active: boolean }>(
  ({ active }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const rocketsRef = useRef<FireworkRocket[]>([]);
    const sparksRef = useRef<SparkParticle[]>([]);
    const sizeRef = useRef<{ w: number; h: number }>({ w: 1200, h: 800 });

    const spawnExplosion = (x: number, y: number, heartShape: boolean) => {
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const count = heartShape ? 58 : 66;
      gentleAudio.playFireworkPop();

      for (let i = 0; i < count; i++) {
        let vx = 0;
        let vy = 0;
        if (heartShape) {
          const t = (Math.PI * 2 * i) / count;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
          );
          const scale = 0.24 + Math.random() * 0.04;
          vx = hx * scale;
          vy = hy * scale;
        } else {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
          const speed = 1.6 + Math.random() * 4.4;
          vx = Math.cos(angle) * speed;
          vy = Math.sin(angle) * speed;
        }

        sparksRef.current.push({
          x,
          y,
          vx,
          vy,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          color: palette[Math.floor(Math.random() * palette.length)],
          size: 1.8 + Math.random() * 2.1,
          gravity: heartShape ? 0.032 : 0.055,
        });
      }
    };

    const launchRocket = (customX?: number, customY?: number) => {
      const { w, h } = sizeRef.current;
      const startX = customX ?? w * (0.14 + Math.random() * 0.72);
      const targetY = customY ?? h * (0.14 + Math.random() * 0.36);
      const color =
        PALETTES[Math.floor(Math.random() * PALETTES.length)][0];
      const heartShape = Math.random() < 0.38;

      if (customX !== undefined && customY !== undefined) {
        spawnExplosion(customX, customY, heartShape);
        return;
      }

      const distance = Math.max(120, h - targetY);
      const speed = 8.2 + Math.sqrt(distance) * 0.16;
      rocketsRef.current.push({
        x: startX,
        y: h + 10,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -speed,
        targetY,
        color,
        trail: [],
        heartShape,
      });
    };

    useImperativeHandle(ref, () => ({
      launchBurst: (count = 4, customX?: number, customY?: number) => {
        if (customX !== undefined && customY !== undefined) {
          spawnExplosion(customX, customY, Math.random() < 0.45);
          return;
        }
        for (let i = 0; i < count; i++) {
          window.setTimeout(() => launchRocket(), i * 240);
        }
      },
    }));

    useEffect(() => {
      if (!active) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const resize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        sizeRef.current = { w, h };
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();

      const confettiCount = window.innerWidth < 640 ? 48 : 78;
      const confetti: ConfettiPiece[] = Array.from(
        { length: confettiCount },
        () => ({
          x: Math.random() * sizeRef.current.w,
          y: Math.random() * sizeRef.current.h - sizeRef.current.h * 0.25,
          w: 5 + Math.random() * 5,
          h: 9 + Math.random() * 6,
          vy: 1.0 + Math.random() * 1.9,
          vx: (Math.random() - 0.5) * 0.9,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.08,
          color:
            CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          wobble: Math.random() * Math.PI * 2,
        })
      );

      // Opening grand barrage
      if (!prefersReduced) {
        [0, 260, 520, 820].forEach((delay) =>
          window.setTimeout(() => launchRocket(), delay)
        );
      }

      const intervalId = prefersReduced
        ? 0
        : window.setInterval(() => {
            if (rocketsRef.current.length < 4) {
              launchRocket();
            }
          }, 1250);

      let rafId = 0;

      const animate = () => {
        const { w, h } = sizeRef.current;
        ctx.clearRect(0, 0, w, h);

        // Draw rising firework rockets
        for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
          const r = rocketsRef.current[i];
          r.trail.push({ x: r.x, y: r.y });
          if (r.trail.length > 9) r.trail.shift();

          r.x += r.vx;
          r.y += r.vy;
          r.vy *= 0.988;

          for (let t = 0; t < r.trail.length; t++) {
            const p = r.trail[t];
            ctx.save();
            ctx.globalAlpha = (t / r.trail.length) * 0.7;
            ctx.fillStyle = r.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.8 * (t / r.trail.length), 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          ctx.save();
          ctx.fillStyle = "#fff";
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (r.y <= r.targetY || r.vy >= -0.8) {
            spawnExplosion(r.x, r.y, r.heartShape);
            rocketsRef.current.splice(i, 1);
          }
        }

        // Draw firework sparks
        for (let i = sparksRef.current.length - 1; i >= 0; i--) {
          const sp = sparksRef.current[i];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vx *= 0.968;
          sp.vy = sp.vy * 0.968 + sp.gravity;
          sp.alpha -= sp.decay;

          if (sp.alpha <= 0) {
            sparksRef.current.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = sp.alpha;
          ctx.fillStyle = sp.color;
          ctx.shadowColor = sp.color;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Draw fluttering confetti
        for (const c of confetti) {
          if (!prefersReduced) {
            c.wobble += 0.05;
            c.x += c.vx + Math.sin(c.wobble) * 0.7;
            c.y += c.vy;
            c.rot += c.vRot;
            if (c.y > h + 20) {
              c.y = -18;
              c.x = Math.random() * w;
            }
          }
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rot);
          ctx.scale(Math.cos(c.wobble), 1);
          ctx.globalAlpha = 0.78;
          ctx.fillStyle = c.color;
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
          ctx.restore();
        }

        rafId = window.requestAnimationFrame(animate);
      };

      animate();
      window.addEventListener("resize", resize);

      return () => {
        if (intervalId) window.clearInterval(intervalId);
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        rocketsRef.current = [];
        sparksRef.current = [];
      };
    }, [active]);

    return (
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-10 h-full w-full"
        aria-hidden="true"
      />
    );
  }
);

FireworksCanvas.displayName = "FireworksCanvas";
