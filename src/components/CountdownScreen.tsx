import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Sparkles, Timer } from "lucide-react";
import { gentleAudio } from "../utils/sound";

// Target New Year 2027 (Thailand Time UTC+7)
export const NEW_YEAR_TARGET_MS = new Date(
  "2027-01-01T00:00:00+07:00"
).getTime();

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
}

function getTimeRemaining(): TimeRemaining {
  const now = Date.now();
  const totalMs = Math.max(0, NEW_YEAR_TARGET_MS - now);
  const days = Math.floor(totalMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((totalMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((totalMs / (1000 * 60)) % 60);
  const seconds = Math.floor((totalMs / 1000) % 60);
  return { days, hours, minutes, seconds, totalMs };
}

interface CountdownScreenProps {
  onComplete: () => void;
  onBack: () => void;
}

export const CountdownScreen: React.FC<CountdownScreenProps> = ({
  onComplete,
  onBack,
}) => {
  const [time, setTime] = useState<TimeRemaining>(getTimeRemaining);
  const [burstCount, setBurstCount] = useState<number | null>(null);
  const [flashing, setFlashing] = useState(false);

  const isReached = time.totalMs === 0;

  useEffect(() => {
    const interval = window.setInterval(() => {
      const next = getTimeRemaining();
      setTime((prev) => {
        if (prev.totalMs > 0 && next.totalMs === 0) {
          gentleAudio.playCelebrationFanfare();
          setFlashing(true);
          window.setTimeout(() => onComplete(), 900);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [onComplete]);

  // Animated 3..2..1 countdown launch sequence
  const startPreviewCountdown = () => {
    if (burstCount !== null) return;
    setBurstCount(3);
    gentleAudio.playTick(false);
  };

  useEffect(() => {
    if (burstCount === null) return;
    if (burstCount === 0) {
      gentleAudio.playCelebrationFanfare();
      setFlashing(true);
      const t = window.setTimeout(() => {
        setFlashing(false);
        setBurstCount(null);
        onComplete();
      }, 650);
      return () => window.clearTimeout(t);
    }

    const timer = window.setTimeout(() => {
      const next = burstCount - 1;
      if (next > 0) gentleAudio.playTick(next === 1);
      setBurstCount(next);
    }, 950);

    return () => window.clearTimeout(timer);
  }, [burstCount, onComplete]);

  const pad = (n: number) => String(n).padStart(2, "0");

  const units = [
    { label: "วัน", value: pad(time.days), key: `d-${time.days}` },
    { label: "ชั่วโมง", value: pad(time.hours), key: `h-${time.hours}` },
    { label: "นาที", value: pad(time.minutes), key: `m-${time.minutes}` },
    { label: "วินาที", value: pad(time.seconds), key: `s-${time.seconds}` },
  ];

  // Progress arc for current minute's seconds
  const secProgress = isReached ? 1 : (60 - time.seconds) / 60;
  const ringRadius = 118;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - secProgress);

  return (
    <section
      aria-label="นับถอยหลังสู่ปี 2027"
      className="animate-scene-enter relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 pt-20 pb-12 text-center"
    >
      {/* Golden flash burst on transition */}
      {flashing && (
        <div
          className="pointer-events-none fixed inset-0 z-50 bg-gradient-to-br from-pink-200/80 via-white/90 to-amber-200/80 transition-opacity duration-700"
          aria-hidden="true"
        />
      )}

      {/* Dramatic 3..2..1 overlay sequence */}
      {burstCount !== null && burstCount > 0 && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#090412]/78 backdrop-blur-md"
          aria-live="assertive"
        >
          <span
            key={burstCount}
            className="animate-burst-number font-display neon-text-gold text-[10rem] font-bold leading-none tabular-nums sm:text-[14rem]"
          >
            {burstCount}
          </span>
        </div>
      )}

      <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
        <p className="mb-3 flex items-center gap-2 text-xs tracking-[0.22em] text-pink-200/80 sm:text-sm">
          <Timer className="h-3.5 w-3.5 text-pink-300" aria-hidden="true" />
          <span>Countdown to 2027</span>
        </p>

        <h2 className="mb-8 text-2xl font-medium text-white [text-wrap:balance] sm:mb-10 sm:text-3xl">
          {isReached
            ? "ถึงปี 2027 แล้วนะอีฟ!"
            : "นับถอยหลังสู่ปีใหม่ไปด้วยกันนะ"}
        </h2>

        {/* Radial light halo ring behind countdown grid */}
        <div className="relative mb-9 flex w-full items-center justify-center py-4 sm:py-6">
          <svg
            className="pointer-events-none absolute h-[260px] w-[260px] -rotate-90 opacity-65 sm:h-[310px] sm:w-[310px]"
            viewBox="0 0 260 260"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="countdownGlow"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#f472b6" />
                <stop offset="50%" stopColor="#c084fc" />
                <stop offset="100%" stopColor="#fde68a" />
              </linearGradient>
            </defs>
            <circle
              cx="130"
              cy="130"
              r={ringRadius}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
            />
            <circle
              cx="130"
              cy="130"
              r={ringRadius}
              fill="none"
              stroke="url(#countdownGlow)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              style={{
                transition: "stroke-dashoffset 0.85s cubic-bezier(0.16, 1, 0.3, 1)",
                filter: "drop-shadow(0 0 8px rgba(244,114,182,0.75))",
              }}
            />
          </svg>

          {/* Glow center */}
          <div
            className="pointer-events-none absolute h-48 w-48 rounded-full bg-fuchsia-500/20 blur-[68px]"
            aria-hidden="true"
          />

          {/* 4-unit real-time countdown */}
          <div className="relative z-10 grid w-full max-w-xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="flex flex-col items-center justify-center rounded-2xl border border-pink-200/20 bg-[#1a0b2e]/78 px-3 py-5 shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-md sm:py-6"
              >
                <span
                  key={unit.key}
                  className="animate-digit-pop font-display neon-text-rose text-4xl font-semibold tabular-nums sm:text-5xl"
                >
                  {unit.value}
                </span>
                <span className="mt-2 text-xs text-pink-100/75 sm:text-sm">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="mb-8 text-xs text-pink-200/65 sm:text-sm">
          {isReached
            ? "พร้อมเปิดฉากปีใหม่ 2027 หรือยัง?"
            : "อ้างอิงเวลาประเทศไทย (1 มกราคม 2027 เวลา 00:00 น.)"}
        </p>

        {/* Actions */}
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          {isReached ? (
            <button
              type="button"
              onClick={onComplete}
              className="btn-shimmer group inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-amber-300 px-9 py-3.5 text-base font-medium whitespace-nowrap text-[#1e0a2d] shadow-[0_10px_36px_rgba(244,114,182,0.5)] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
            >
              <Sparkles className="h-4.5 w-4.5" />
              <span>เข้าสู่ปีใหม่ 2027</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={startPreviewCountdown}
                className="btn-shimmer group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-fuchsia-500 px-8 py-3 text-sm font-medium whitespace-nowrap text-white shadow-[0_10px_34px_rgba(236,72,153,0.45)] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] sm:text-base"
              >
                <Sparkles className="h-4 w-4" />
                <span>เริ่มนับ 3 · 2 · 1 เลย</span>
              </button>

              <button
                type="button"
                onClick={onComplete}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-2.5 text-sm whitespace-nowrap text-pink-100 backdrop-blur-md transition-colors hover:border-pink-300/45 hover:bg-white/10"
              >
                <span>ข้ามไปหน้าเฉลิมฉลอง</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onBack}
          className="mt-7 inline-flex min-h-[44px] items-center gap-1.5 px-4 py-2 text-sm text-pink-200/70 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>กลับไปอ่านจดหมาย</span>
        </button>
      </div>
    </section>
  );
};
