"use client";

import { Check } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

export const INTRO_SESSION_KEY = "talk-to-shri-intro-played";
const STATUS_ITEMS = ["Profile", "Projects", "Assistant"];

type IntroPhase = "enter" | "waking" | "breathing" | "charge" | "expand" | "done";

function markIntroPlayed() {
  try {
    sessionStorage.setItem(INTRO_SESSION_KEY, "true");
  } catch {
    // Session storage can be unavailable in private or restricted browser modes.
  }
}

export function hasIntroPlayedThisSession() {
  try {
    return sessionStorage.getItem(INTRO_SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

export function IntroLoader({ onComplete }: { onComplete: () => void }) {
  const shouldReduceMotion = useReducedMotion();
  const [completedCount, setCompletedCount] = useState(0);
  const [phase, setPhase] = useState<IntroPhase>("enter");

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const schedule = (callback: () => void, delay: number) => {
      timers.push(setTimeout(callback, delay));
    };

    if (shouldReduceMotion) {
      schedule(() => setCompletedCount(1), 120);
      schedule(() => setCompletedCount(2), 240);
      schedule(() => setCompletedCount(3), 360);
      schedule(() => setPhase("charge"), 440);
      schedule(() => {
        setPhase("done");
        markIntroPlayed();
        onComplete();
      }, 620);
    } else {
      schedule(() => setPhase("waking"), 300);
      schedule(() => setPhase("breathing"), 720);
      schedule(() => setCompletedCount(1), 1050);
      schedule(() => setCompletedCount(2), 1370);
      schedule(() => setCompletedCount(3), 1690);
      schedule(() => setPhase("charge"), 1960);
      schedule(() => setPhase("expand"), 2280);
      schedule(() => {
        setPhase("done");
        markIntroPlayed();
        onComplete();
      }, 2920);
    }

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [onComplete, shouldReduceMotion]);

  const orbAnimation = useMemo(() => {
    if (shouldReduceMotion) {
      return phase === "done"
        ? { opacity: 0 }
        : { opacity: 1, scale: phase === "charge" ? 1.02 : 1 };
    }

    if (phase === "expand") {
      return { opacity: 1, scale: 34 };
    }

    if (phase === "charge") {
      return { opacity: 1, scale: [0.96, 1.08, 1] };
    }

    if (phase === "breathing") {
      return { opacity: 1, scale: 0.92 };
    }

    if (phase === "waking") {
      return { opacity: 0.78, scale: 0.74 };
    }

    return { opacity: 0.18, scale: 0.36 };
  }, [phase, shouldReduceMotion]);

  const showTitle = phase !== "enter";
  const showSubtitle =
    phase === "breathing" || phase === "charge" || phase === "expand" || phase === "done";

  return (
    <motion.div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 text-foreground"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0.2 : 0.35, ease: "easeOut" }}
    >
      <div className="intro-loader-ambient" aria-hidden />

      <motion.div
        className="relative z-10 flex w-full max-w-sm flex-col items-center text-center"
        animate={
          phase === "expand" || phase === "done"
            ? { opacity: 0, y: -8, scale: 0.98 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: shouldReduceMotion ? 0.16 : 0.28, ease: "easeOut" }}
      >
        <motion.div
          className="intro-loader-orb-shell"
          data-phase={phase}
          initial={{ opacity: 0, scale: 0.34 }}
          animate={orbAnimation}
          transition={
            phase === "expand"
              ? { duration: 0.56, ease: [0.65, 0, 0.35, 1] }
              : phase === "charge"
                ? { duration: 0.32, ease: [0.16, 1, 0.3, 1] }
                : phase === "waking"
                  ? { duration: 0.42, ease: [0.16, 1, 0.3, 1] }
                  : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
          }
          aria-hidden
        >
          <span className="intro-loader-orb-core" />
          <span className="intro-loader-ring intro-loader-ring-one" />
          <span className="intro-loader-ring intro-loader-ring-two" />
        </motion.div>

        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 8 }}
          animate={showTitle ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: shouldReduceMotion ? 0.18 : 0.42, ease: "easeOut" }}
        >
          <p className="font-display text-2xl font-semibold tracking-normal sm:text-3xl">
            Talk to Shri
          </p>
          <motion.p
            className="mt-2 text-sm text-muted-foreground"
            initial={{ opacity: 0, y: 6 }}
            animate={showSubtitle ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: shouldReduceMotion ? 0.18 : 0.36, ease: "easeOut" }}
          >
            Waking up digital portfolio...
          </motion.p>
        </motion.div>

        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {STATUS_ITEMS.map((item, index) => {
            const isComplete = completedCount > index;

            return (
              <motion.div
                key={item}
                className={`inline-flex h-9 items-center gap-2 rounded-full border px-3 text-xs transition-colors ${
                  isComplete
                    ? "border-primary/45 bg-primary/12 text-foreground shadow-[0_0_24px_rgba(168,85,247,0.2)]"
                    : "border-border bg-card/30 text-muted-foreground"
                }`}
                animate={
                  isComplete ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0.58, y: 0, scale: 0.98 }
                }
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <Check
                  className={`h-3.5 w-3.5 transition-opacity ${
                    isComplete ? "opacity-100" : "opacity-0"
                  }`}
                  aria-hidden
                />
                {item}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
