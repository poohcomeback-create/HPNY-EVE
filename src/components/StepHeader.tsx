import React from "react";
import { Volume2, VolumeX } from "lucide-react";

export type ScreenKey =
  | "welcome"
  | "letter"
  | "countdown"
  | "celebration"
  | "final";

export const SCREEN_ORDER: { key: ScreenKey; label: string }[] = [
  { key: "welcome", label: "หน้าต้อนรับ" },
  { key: "letter", label: "จดหมาย" },
  { key: "countdown", label: "นับถอยหลัง" },
  { key: "celebration", label: "สวัสดีปีใหม่ 2027" },
  { key: "final", label: "ข้อความปิดท้าย" },
];

interface StepHeaderProps {
  current: ScreenKey;
  onSelect: (screen: ScreenKey) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const StepHeader: React.FC<StepHeaderProps> = ({
  current,
  onSelect,
  soundEnabled,
  onToggleSound,
}) => {
  const currentIdx = SCREEN_ORDER.findIndex((s) => s.key === current);

  return (
    <header className="pt-safe fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 pb-2 sm:px-6">
      {/* Zone 1: Single clean wordmark */}
      <button
        type="button"
        onClick={() => onSelect("welcome")}
        className="font-display min-h-[44px] shrink-0 whitespace-nowrap text-base font-medium tracking-wide text-pink-100/90 transition-opacity hover:opacity-100 sm:text-lg"
      >
        For Eve
      </button>

      {/* Zone 2: Minimal 5-step progress selector */}
      <nav
        aria-label="ขั้นตอนของเซอร์ไพรส์"
        className="flex items-center gap-1 sm:gap-2"
      >
        {SCREEN_ORDER.map((step, idx) => {
          const isActive = step.key === current;
          const isPast = idx < currentIdx;
          return (
            <button
              key={step.key}
              type="button"
              onClick={() => onSelect(step.key)}
              aria-label={`ไปยังหน้าที่ ${idx + 1}: ${step.label}`}
              aria-current={isActive ? "step" : undefined}
              className="group flex min-h-[44px] min-w-[28px] items-center justify-center sm:min-w-[32px]"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-7 bg-gradient-to-r from-pink-300 via-rose-300 to-amber-200 shadow-[0_0_10px_rgba(244,114,182,0.8)]"
                    : isPast
                      ? "w-2 bg-pink-300/65 group-hover:bg-pink-200"
                      : "w-1.5 bg-white/25 group-hover:bg-white/55"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Sound toggle */}
      <button
        type="button"
        onClick={onToggleSound}
        aria-label={soundEnabled ? "ปิดเสียงเอฟเฟกต์" : "เปิดเสียงเอฟเฟกต์"}
        className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-pink-100/90 backdrop-blur-md transition-colors hover:border-pink-300/40 hover:bg-white/10"
      >
        {soundEnabled ? (
          <Volume2 className="h-4 w-4 text-pink-200" />
        ) : (
          <VolumeX className="h-4 w-4 text-white/60" />
        )}
      </button>
    </header>
  );
};
