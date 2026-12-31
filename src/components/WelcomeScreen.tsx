import React from "react";
import { ArrowRight, Heart } from "lucide-react";
import { WELCOME_MESSAGE } from "../data/messages";

interface WelcomeScreenProps {
  isNewYearReached: boolean;
  onStart: () => void;
  onSkipToCelebration: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  isNewYearReached,
  onStart,
  onSkipToCelebration,
}) => {
  return (
    <section
      aria-label="หน้าต้อนรับ"
      className="animate-scene-enter relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 pt-20 pb-12 text-center"
    >
      <div className="mx-auto flex w-full max-w-xl flex-col items-center">
        {/* Quiet unboxed editorial kicker */}
        <p className="mb-5 text-xs tracking-[0.26em] text-pink-200/75 sm:text-sm">
          A Little Surprise · 2027
        </p>

        {/* Central glowing heart crest emblem */}
        <div className="relative mb-7 flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
          <div
            className="animate-halo-pulse absolute inset-0 rounded-full bg-pink-400/25 blur-xl"
            aria-hidden="true"
          />
          <div
            className="animate-halo-pulse absolute inset-2 rounded-full border border-pink-300/35"
            style={{ animationDelay: "-1.2s" }}
            aria-hidden="true"
          />
          <div className="animate-gentle-float relative flex h-20 w-20 items-center justify-center rounded-full border border-pink-200/30 bg-gradient-to-br from-pink-400/25 via-fuchsia-500/15 to-violet-700/25 shadow-[0_0_40px_rgba(244,114,182,0.32)] backdrop-blur-md sm:h-22 sm:w-22">
            <Heart
              className="h-9 w-9 fill-pink-300/90 text-pink-100 drop-shadow-[0_0_12px_rgba(244,114,182,0.85)] sm:h-10 sm:w-10"
              strokeWidth={1.5}
            />
          </div>
        </div>

        {/* Display headline */}
        <h1 className="font-display mb-5 text-4xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-5xl md:text-6xl">
          <span className="bg-gradient-to-r from-pink-100 via-rose-200 to-amber-100 bg-clip-text text-transparent">
            For Eve
          </span>
        </h1>

        {/* Creator welcome message verbatim */}
        <p className="mx-auto mb-10 max-w-md text-base leading-relaxed font-normal text-pink-50/92 sm:text-lg md:max-w-lg md:text-xl">
          {WELCOME_MESSAGE}
        </p>

        {/* Primary Start button */}
        <div className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={onStart}
            className="btn-shimmer group inline-flex min-h-[54px] min-w-[200px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-fuchsia-500 px-9 py-3.5 text-base font-medium whitespace-nowrap text-white shadow-[0_10px_36px_rgba(236,72,153,0.45)] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_14px_44px_rgba(236,72,153,0.6)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-300"
          >
            <span>Start</span>
            <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          {isNewYearReached && (
            <button
              type="button"
              onClick={onSkipToCelebration}
              className="min-h-[44px] whitespace-nowrap px-4 py-2 text-sm text-amber-200/90 underline decoration-amber-200/40 underline-offset-4 transition-colors hover:text-amber-100"
            >
              เข้าสู่ปี 2027 แล้ว · ข้ามไปหน้าเฉลิมฉลอง
            </button>
          )}
        </div>

        <p className="mt-10 text-xs text-pink-200/50">
          ลองแตะเบา ๆ บนพื้นหลังได้นะ
        </p>
      </div>
    </section>
  );
};
