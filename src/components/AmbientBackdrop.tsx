import React, { useEffect, useRef } from "react";

export interface BurstHeart {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  scale: number;
  rot: number;
  color: string;
}

interface AmbientBackdropProps {
  heartDensity?: "normal" | "rich" | "soft";
  intensity?: number;
  burstHearts: BurstHeart[];
}

interface StarParticle {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  color: string;
}

interface HeartParticle {
  x: number;
  y: number;
  size: number;
  vy: number;
  driftPhase: number;
  driftAmp: number;
  alpha: number;
  color: string;
  rot: number;
}

const HEART_COLORS = ["#f9a8d4", "#f472b6", "#e879f9", "#fbcfe8", "#fde68a"];
const STAR_COLORS = ["#ffffff", "#fce7f3", "#ede9fe", "#fef3c7"];

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  alpha: number,
  rotation: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(0, topCurveHeight);
  ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
  ctx.bezierCurveTo(
    -size / 2,
    (size + topCurveHeight) / 2,
    0,
    (size + topCurveHeight) / 1.15,
    0,
    size
  );
  ctx.bezierCurveTo(
    0,
    (size + topCurveHeight) / 1.15,
    size / 2,
    (size + topCurveHeight) / 2,
    size / 2,
    topCurveHeight
  );
  ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  alpha: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(0, 0, size, 0);
  ctx.quadraticCurveTo(0, 0, 0, size);
  ctx.quadraticCurveTo(0, 0, -size, 0);
  ctx.quadraticCurveTo(0, 0, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({
  heartDensity = "normal",
  intensity = 1,
  burstHearts,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = Math.min(115, Math.max(48, Math.floor((width * height) / 11500)));
    const baseHeartCount =
      heartDensity === "rich" ? 26 : heartDensity === "soft" ? 13 : 19;
    const heartCount = Math.min(
      34,
      Math.max(10, Math.floor((width < 640 ? 0.72 : 1) * baseHeartCount))
    );

    const stars: StarParticle[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.9 + 0.55,
      phase: Math.random() * Math.PI * 2,
      speed: 0.7 + Math.random() * 1.8,
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
    }));

    const hearts: HeartParticle[] = Array.from({ length: heartCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 10 + Math.random() * 18,
      vy: 0.25 + Math.random() * 0.55,
      driftPhase: Math.random() * Math.PI * 2,
      driftAmp: 12 + Math.random() * 26,
      alpha: 0.14 + Math.random() * 0.34,
      color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
      rot: (Math.random() - 0.5) * 0.45,
    }));

    let rafId = 0;
    let time = 0;

    const render = () => {
      time += prefersReduced ? 0.004 : 0.016;
      ctx.clearRect(0, 0, width, height);

      // Stars & subtle 4-point sparkles
      for (const s of stars) {
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * s.speed + s.phase));
        const alpha = Math.min(1, twinkle * (0.78 * intensity));
        if (s.r > 1.85) {
          drawSparkle(ctx, s.x, s.y, s.r * 2.9, alpha * 0.9, s.color);
        } else {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Floating translucent hearts
      for (const h of hearts) {
        if (!prefersReduced) {
          h.y -= h.vy;
          if (h.y < -36) {
            h.y = height + 24;
            h.x = Math.random() * width;
          }
        }
        const swayX =
          h.x + Math.sin(time * 0.8 + h.driftPhase) * (prefersReduced ? 0 : h.driftAmp);
        const rot = h.rot + Math.sin(time * 0.7 + h.driftPhase) * 0.12;
        drawHeart(
          ctx,
          swayX,
          h.y,
          h.size,
          h.color,
          Math.min(0.6, h.alpha * intensity),
          rot
        );
      }

      rafId = window.requestAnimationFrame(render);
    };

    render();
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [heartDensity, intensity]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Base black-purple cosmic gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 10%, rgba(126, 34, 206, 0.34), transparent 62%), radial-gradient(ellipse 75% 60% at 15% 85%, rgba(219, 39, 119, 0.24), transparent 60%), radial-gradient(ellipse 70% 55% at 88% 72%, rgba(147, 51, 234, 0.24), transparent 58%), linear-gradient(180deg, #07030e 0%, #130622 48%, #1f0930 100%)",
        }}
      />

      {/* Slowly drifting ambient glow orbs */}
      <div
        className="animate-aurora absolute -top-24 left-1/4 h-[26rem] w-[26rem] rounded-full opacity-55 blur-[110px]"
        style={{ background: "rgba(236, 72, 153, 0.28)" }}
      />
      <div
        className="animate-aurora absolute -bottom-28 right-1/6 h-[30rem] w-[30rem] rounded-full opacity-50 blur-[130px]"
        style={{
          background: "rgba(139, 92, 246, 0.28)",
          animationDelay: "-6s",
        }}
      />

      {/* Canvas stars & floating hearts */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Interactive click/tap spawned hearts */}
      {burstHearts.map((bh) => (
        <span
          key={bh.id}
          className="animate-pop-heart fixed select-none"
          style={
            {
              left: `${bh.x}px`,
              top: `${bh.y}px`,
              color: bh.color,
              fontSize: "20px",
              "--tx": `${bh.tx}px`,
              "--ty": `${bh.ty}px`,
              "--sc": `${bh.scale}`,
              "--rot": `${bh.rot}deg`,
              filter: `drop-shadow(0 0 8px ${bh.color})`,
            } as React.CSSProperties
          }
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </span>
      ))}
    </div>
  );
};
