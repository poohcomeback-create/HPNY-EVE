import React, { useRef } from "react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import {
  NEW_YEAR_GREETING,
  NEW_YEAR_WISH,
  PERSONAL_MESSAGE,
} from "../data/messages";
import { FireworksCanvas, type FireworksHandle } from "./FireworksCanvas";
import { gentleAudio } from "../utils/sound";

interface CelebrationScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export const CelebrationScreen: React.FC<CelebrationScreenProps> = ({
  onNext,
  onBack,
}) => {
  const fireworksRef = useRef<FireworksHandle | null>(null);

  const handleLaunchBarrage = (e: React.MouseEvent) => {
    e.stopPropagation();
    gentleAudio.playCelebrationFanfare();
    fireworksRef.current?.launchBurst(6);
  };

  const handleStageTap = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("button")) return;
    fireworksRef.current?.launchBurst(1, e.clientX, e.clientY);
  };

  return (
    <section
      aria-label="สวัสดีปีใหม่ 2027"
      onClick={handleStageTap}
      className="animate-scene-enter relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 pt-20 pb-12 text-center"
    >
      {/* Dedicated fireworks & confetti canvas */}
      <FireworksCanvas ref={fireworksRef} active={true} />

      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center">
        {/* Neon Happy New Year 2027 display title */}
        <p className="font-display neon-text-rose animate-neon-flicker mb-1 text-2xl font-medium italic tracking-wide sm:text-3xl md:text-4xl">
          Happy New Year
        </p>
        <h1 className="font-display neon-text-gold animate-neon-flicker mb-6 text-6xl font-bold leading-none tracking-tight tabular-nums sm:text-7xl md:text-8xl">
          2027
        </h1>

        {/* Greeting */}
        <h2 className="mb-7 text-xl font-medium text-pink-50 sm:text-2xl">
          {NEW_YEAR_GREETING}
        </h2>

        {/* Clean breathable wish & personal message surfaces */}
        <div className="w-full space-y-4 text-left">
          <div className="rounded-3xl border border-pink-200/20 bg-[#140724]/72 px-6 py-6 shadow-[0_18px_50px_rgba(0,0,0,0.42)] backdrop-blur-md sm:px-8 sm:py-7">
            <p className="text-[15px] leading-[1.88] text-pink-50/95 sm:text-base sm:leading-[1.92]">
              {NEW_YEAR_WISH}
            </p>
          </div>

          <div className="rounded-3xl border border-amber-200/20 bg-[#1a0a29]/72 px-6 py-6 shadow-[0_18px_50px_rgba(0,0,0,0.42)] backdrop-blur-md sm:px-8 sm:py-7">
            <p className="text-[15px] leading-[1.88] text-amber-50/92 sm:text-base sm:leading-[1.92]">
              {PERSONAL_MESSAGE}
            </p>
          </div>
        </div>

        {/* Interactive fireworks & Next buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handleLaunchBarrage}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-amber-200/35 bg-amber-300/12 px-6 py-2.5 text-sm font-medium whitespace-nowrap text-amber-100 backdrop-blur-md transition-all hover:scale-[1.03] hover:bg-amber-300/20 active:scale-[0.97]"
          >
            <Sparkles className="h-4 w-4 text-amber-200" />
            <span>จุดพลุเพิ่ม</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="btn-shimmer group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-fuchsia-500 px-8 py-3 text-sm font-medium whitespace-nowrap text-white shadow-[0_10px_36px_rgba(236,72,153,0.46)] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] sm:text-base"
          >
            <span>ข้อความสุดท้าย</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>

        <p className="mt-5 text-xs text-pink-100/55">
          แตะตรงไหนก็ได้บนหน้าจอเพื่อจุดพลุเองได้นะ
        </p>

        <button
          type="button"
          onClick={onBack}
          className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 px-4 py-2 text-sm text-pink-200/70 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>ย้อนกลับ</span>
        </button>
      </div>
    </section>
  );
};
