import React, { useCallback, useEffect, useRef, useState } from "react";
import { AmbientBackdrop, type BurstHeart } from "./components/AmbientBackdrop";
import { StepHeader, type ScreenKey } from "./components/StepHeader";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { LoveLetterScreen } from "./components/LoveLetterScreen";
import {
  CountdownScreen,
  NEW_YEAR_TARGET_MS,
} from "./components/CountdownScreen";
import { CelebrationScreen } from "./components/CelebrationScreen";
import { FinalScreen } from "./components/FinalScreen";
import { gentleAudio } from "./utils/sound";

const BURST_COLORS = ["#f9a8d4", "#f472b6", "#fbcfe8", "#fde68a", "#e879f9"];

export default function App() {
  const [screen, setScreen] = useState<ScreenKey>("welcome");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [burstHearts, setBurstHearts] = useState<BurstHeart[]>([]);
  const [replaySeed, setReplaySeed] = useState(0);
  const [isNewYearReached, setIsNewYearReached] = useState(
    () => Date.now() >= NEW_YEAR_TARGET_MS
  );
  const heartIdRef = useRef(0);

  // Check New Year arrival periodically
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (Date.now() >= NEW_YEAR_TARGET_MS) {
        setIsNewYearReached(true);
      }
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll smoothly to top on screen transition
  const goTo = useCallback((next: ScreenKey) => {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const spawnHearts = useCallback((x: number, y: number, count = 5) => {
    const created: BurstHeart[] = Array.from({ length: count }, (_, idx) => {
      heartIdRef.current += 1;
      const spreadAngle =
        (-Math.PI / 2) + (idx - (count - 1) / 2) * 0.48 + (Math.random() - 0.5) * 0.25;
      const dist = 56 + Math.random() * 88;
      return {
        id: heartIdRef.current,
        x,
        y,
        tx: Math.cos(spreadAngle) * dist,
        ty: Math.sin(spreadAngle) * dist - 18,
        scale: 0.72 + Math.random() * 0.65,
        rot: (Math.random() - 0.5) * 38,
        color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
      };
    });

    setBurstHearts((prev) => [...prev.slice(-24), ...created]);
    window.setTimeout(() => {
      const removeIds = new Set(created.map((c) => c.id));
      setBurstHearts((prev) => prev.filter((item) => !removeIds.has(item.id)));
    }, 1250);
  }, []);

  const handleGlobalTap = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("a") || target.closest("article")) {
      return;
    }
    if (screen !== "celebration") {
      spawnHearts(e.clientX, e.clientY, 4);
      gentleAudio.playChime(587.33 + Math.random() * 260, 0.035, 0.42);
    }
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      gentleAudio.setEnabled(next);
      return next;
    });
  };

  const handleStart = () => {
    gentleAudio.playStartChord();
    goTo("letter");
  };

  const handleReplay = () => {
    gentleAudio.playStartChord();
    setReplaySeed((s) => s + 1);
    goTo("welcome");
  };

  const handleCelebrationEnter = useCallback(() => {
    gentleAudio.playCelebrationFanfare();
    goTo("celebration");
  }, [goTo]);

  const heartDensity =
    screen === "celebration" ? "rich" : screen === "letter" ? "soft" : "normal";

  return (
    <main
      onClick={handleGlobalTap}
      className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#090412] text-[#fdf6f9]"
    >
      <AmbientBackdrop
        heartDensity={heartDensity}
        intensity={screen === "celebration" ? 1.15 : 1}
        burstHearts={burstHearts}
      />

      <StepHeader
        current={screen}
        onSelect={goTo}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {screen === "welcome" && (
        <WelcomeScreen
          key={`welcome-${replaySeed}`}
          isNewYearReached={isNewYearReached}
          onStart={handleStart}
          onSkipToCelebration={handleCelebrationEnter}
        />
      )}

      {screen === "letter" && (
        <LoveLetterScreen
          key={`letter-${replaySeed}`}
          onNext={() => goTo("countdown")}
          onBack={() => goTo("welcome")}
        />
      )}

      {screen === "countdown" && (
        <CountdownScreen
          key={`countdown-${replaySeed}`}
          onComplete={handleCelebrationEnter}
          onBack={() => goTo("letter")}
        />
      )}

      {screen === "celebration" && (
        <CelebrationScreen
          key={`celebration-${replaySeed}`}
          onNext={() => goTo("final")}
          onBack={() => goTo("countdown")}
        />
      )}

      {screen === "final" && (
        <FinalScreen
          key={`final-${replaySeed}`}
          onReplay={handleReplay}
          onSendHearts={(x, y) => {
            spawnHearts(x, y, 10);
            gentleAudio.playStartChord();
          }}
        />
      )}
    </main>
  );
}
