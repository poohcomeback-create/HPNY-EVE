import React from "react";
import { Heart, RotateCcw } from "lucide-react";
import { FINAL_MESSAGE } from "../data/messages";

interface FinalScreenProps {
  onReplay: () => void;
  onSendHearts: (x: number, y: number) => void;
}

export const FinalScreen: React.FC<FinalScreenProps> = ({
  onReplay,
  onSendHearts,
}) => {
  const handleHeartPress = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    onSendHearts(rect.left + rect.width / 2, rect.top);
  };

  return (
    <section
      aria-label="ข้อความปิดท้าย"
      className="animate-scene-enter relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 pt-20 pb-12 text-center"
    >
      <div className="mx-auto flex w-full max-w-xl flex-col items-center">
        {/* Soft glowing heart constellation emblem */}
        <div className="relative mb-8 flex h-24 w-24 items-center justify-center">
          <div
            className="animate-halo-pulse absolute inset-0 rounded-full bg-rose-400/25 blur-xl"
            aria-hidden="true"
          />
          <div className="animate-gentle-float relative flex h-20 w-20 items-center justify-center rounded-full border border-pink-200/30 bg-gradient-to-br from-rose-400/25 via-pink-500/15 to-violet-700/25 shadow-[0_0_44px_rgba(244,114,182,0.34)] backdrop-blur-md">
            <Heart
              className="h-9 w-9 fill-pink-200 text-white drop-shadow-[0_0_14px_rgba(251,207,232,0.85)]"
              strokeWidth={1.5}
            />
          </div>
        </div>

        {/* Final heartfelt message verbatim */}
        <div className="w-full rounded-3xl border border-pink-200/20 bg-[#160827]/76 px-6 py-8 shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-md sm:px-9 sm:py-10">
          <p className="whitespace-pre-line text-base leading-[1.95] text-pink-50/95 sm:text-lg sm:leading-[2]">
            {FINAL_MESSAGE}
          </p>
        </div>

        {/* Replay & send hearts actions */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handleHeartPress}
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-pink-200/30 bg-pink-400/15 px-6 py-3 text-sm font-medium whitespace-nowrap text-pink-100 backdrop-blur-md transition-all hover:scale-[1.03] hover:bg-pink-400/25 active:scale-[0.96]"
          >
            <Heart className="h-4 w-4 fill-pink-300 text-pink-200" />
            <span>ส่งหัวใจกลับ</span>
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="btn-shimmer group inline-flex min-h-[50px] min-w-[168px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-fuchsia-500 px-8 py-3 text-sm font-medium whitespace-nowrap text-white shadow-[0_10px_36px_rgba(236,72,153,0.45)] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] sm:text-base"
          >
            <RotateCcw className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-180" />
            <span>Replay</span>
          </button>
        </div>
      </div>
    </section>
  );
};
