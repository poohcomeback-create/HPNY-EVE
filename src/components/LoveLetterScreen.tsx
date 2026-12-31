import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Heart, RotateCcw } from "lucide-react";
import {
  LETTER_CLOSING,
  LETTER_CONTENT_1,
  LETTER_CONTENT_2,
  LETTER_CONTENT_3,
  LETTER_GREETING,
} from "../data/messages";
import { gentleAudio } from "../utils/sound";

interface LoveLetterScreenProps {
  onNext: () => void;
  onBack: () => void;
}

type EnvelopeStage = "closed" | "opening" | "opened";

export const LoveLetterScreen: React.FC<LoveLetterScreenProps> = ({
  onNext,
  onBack,
}) => {
  const [stage, setStage] = useState<EnvelopeStage>("closed");

  const handleOpen = () => {
    if (stage !== "closed") return;
    gentleAudio.playEnvelopeOpen();
    setStage("opening");
    window.setTimeout(() => {
      setStage("opened");
    }, 950);
  };

  const handleClose = () => {
    gentleAudio.playChime(440, 0.04, 0.3);
    setStage("closed");
  };

  return (
    <section
      aria-label="จดหมายถึงอีฟ"
      className="animate-scene-enter relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 pt-20 pb-10 sm:px-6"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
        {/* Stage 1 & 2: 3D Pink Envelope */}
        {stage !== "opened" ? (
          <div className="flex w-full flex-col items-center">
            <p className="mb-3 text-xs tracking-[0.22em] text-pink-200/75 sm:text-sm">
              A Letter For You
            </p>
            <h2 className="mb-10 text-center text-2xl font-medium text-white [text-wrap:balance] sm:text-3xl">
              {stage === "closed"
                ? "มีจดหมายเล็ก ๆ ส่งถึงอีฟนะ"
                : "กำลังเปิดซองจดหมาย..."}
            </h2>

            {/* Interactive 3D Envelope container */}
            <div className="envelope-perspective flex w-full items-center justify-center py-4">
              <button
                type="button"
                onClick={handleOpen}
                aria-label="แตะเพื่อเปิดซองจดหมายสีชมพู"
                className={`group envelope-3d relative h-[224px] w-[min(90vw,360px)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-pink-300 sm:h-[248px] sm:w-[400px] ${
                  stage === "closed" ? "animate-gentle-float" : ""
                }`}
              >
                {/* Soft pink shadow glow under envelope */}
                <div
                  className="pointer-events-none absolute -inset-x-4 -bottom-5 h-10 rounded-full bg-pink-500/35 blur-2xl transition-opacity duration-500 group-hover:opacity-90"
                  aria-hidden="true"
                />

                {/* Envelope back base */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#d9628b] to-[#c44f79] shadow-[0_24px_60px_rgba(0,0,0,0.52)]" />

                {/* Inner cream letter card peeking & sliding up */}
                <div
                  className={`envelope-letter-sheet paper-texture absolute inset-x-4 bottom-3 z-10 flex h-[86%] flex-col items-center justify-start rounded-xl border border-rose-200/80 px-5 pt-5 shadow-md ${
                    stage === "opening"
                      ? "-translate-y-[54%] opacity-100"
                      : "translate-y-0 opacity-95"
                  }`}
                >
                  <p className="font-display mb-2 text-xs tracking-widest text-rose-400">
                    For Eve
                  </p>
                  <p className="text-center text-sm font-medium text-[#4a213b]">
                    {LETTER_GREETING}
                  </p>
                  <div className="mt-4 flex w-full flex-col gap-2 opacity-40">
                    <span className="h-1.5 w-full rounded-full bg-rose-300/70" />
                    <span className="h-1.5 w-11/12 rounded-full bg-rose-300/60" />
                    <span className="h-1.5 w-4/5 rounded-full bg-rose-300/50" />
                  </div>
                </div>

                {/* Envelope front pocket (left, right, bottom triangles) */}
                <div
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl"
                  aria-hidden="true"
                >
                  {/* Left fold */}
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-[#f9b5cd] via-[#f495b7] to-[#e979a1]"
                    style={{ clipPath: "polygon(0 0, 52% 54%, 0 100%)" }}
                  />
                  {/* Right fold */}
                  <div
                    className="absolute inset-0 bg-gradient-to-bl from-[#f7a8c4] via-[#f08cb0] to-[#e06d95]"
                    style={{ clipPath: "polygon(100% 0, 48% 54%, 100% 100%)" }}
                  />
                  {/* Bottom fold */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#f291b4] via-[#f9b7cf] to-[#fcd5e3]"
                    style={{ clipPath: "polygon(0 100%, 50% 48%, 100% 100%)" }}
                  />
                  {/* Hairline highlight seams */}
                  <svg
                    viewBox="0 0 400 248"
                    className="absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 248 L200 120 L400 248"
                      fill="none"
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>

                {/* Top 3D rotating flap */}
                <div
                  className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 h-[56%] ${
                    stage === "opening"
                      ? "envelope-flap-open z-[5]"
                      : "z-30"
                  }`}
                >
                  {/* Outer blush flap */}
                  <div
                    className="absolute inset-0 rounded-t-2xl bg-gradient-to-b from-[#fcd1e1] via-[#f7a9c6] to-[#ec7ea6] shadow-[0_6px_16px_rgba(92,16,48,0.18)]"
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    }}
                  />
                  {/* Subtle inner lining shimmer */}
                  <svg
                    viewBox="0 0 400 140"
                    className="absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 0 L200 138 L400 0"
                      fill="none"
                      stroke="rgba(255,255,255,0.5)"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>

                {/* Wax heart seal on flap tip */}
                <div
                  className={`pointer-events-none absolute top-[54%] left-1/2 z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#e11d74] via-[#be185d] to-[#881337] shadow-[0_6px_18px_rgba(136,19,55,0.55),inset_0_2px_4px_rgba(255,255,255,0.35)] ring-2 ring-rose-200/60 transition-all duration-500 ${
                    stage === "opening"
                      ? "scale-75 opacity-0"
                      : "scale-100 opacity-100 group-hover:scale-110"
                  }`}
                  aria-hidden="true"
                >
                  <Heart className="h-6 w-6 fill-rose-100 text-rose-100" />
                </div>
              </button>
            </div>

            <p className="mt-8 text-sm text-pink-100/80">
              {stage === "closed"
                ? "แตะที่ซองจดหมายเพื่อเปิดอ่าน"
                : "ค่อย ๆ อ่านนะ ตั้งใจเขียนให้เลย"}
            </p>

            {/* Back link */}
            <button
              type="button"
              onClick={onBack}
              className="mt-8 inline-flex min-h-[44px] items-center gap-1.5 px-4 py-2 text-sm text-pink-200/70 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>ย้อนกลับ</span>
            </button>
          </div>
        ) : (
          /* Stage 3: Expanded readable stationery letter sheet */
          <div className="animate-scene-enter w-full">
            <article className="paper-texture relative mx-auto w-full rounded-3xl border border-rose-200/80 px-6 py-8 text-[#3b1c30] shadow-[0_28px_80px_rgba(0,0,0,0.58),0_0_50px_rgba(244,114,182,0.18)] sm:px-10 sm:py-10">
              {/* Top subtle flourish */}
              <div className="mb-6 flex items-center justify-between border-b border-rose-200/70 pb-4">
                <span className="font-display text-sm tracking-[0.18em] text-rose-500">
                  For Eve
                </span>
                <Heart
                  className="h-4 w-4 fill-rose-400/80 text-rose-400"
                  aria-hidden="true"
                />
              </div>

              {/* Scroll-safe comfortable reading body */}
              <div className="letter-scroll max-h-[58dvh] space-y-5 overflow-y-auto pr-1 text-[15px] leading-[1.88] font-normal text-[#3c1e32] sm:max-h-none sm:overflow-visible sm:pr-0 sm:text-base sm:leading-[1.92]">
                <h2 className="text-lg font-semibold text-[#7e1f4d] sm:text-xl">
                  {LETTER_GREETING}
                </h2>
                <p>{LETTER_CONTENT_1}</p>
                <p>{LETTER_CONTENT_2}</p>
                <p>{LETTER_CONTENT_3}</p>
                <p className="pt-2 font-medium text-[#5e1f3e]">
                  {LETTER_CLOSING}
                </p>
              </div>
            </article>

            {/* Navigation actions below the letter */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm whitespace-nowrap text-pink-100 backdrop-blur-md transition-colors hover:border-pink-300/45 hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
                <span>พับเก็บใส่ซอง</span>
              </button>

              <button
                type="button"
                onClick={onNext}
                className="btn-shimmer group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-fuchsia-500 px-8 py-3 text-sm font-medium whitespace-nowrap text-white shadow-[0_10px_30px_rgba(236,72,153,0.42)] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] sm:text-base"
              >
                <span>ไปดู Countdown กัน</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
