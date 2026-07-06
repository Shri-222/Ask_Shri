"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  INTRO_SESSION_KEY,
  IntroLoader,
  hasIntroPlayedThisSession,
} from "@/components/intro/IntroLoader";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Conversation } from "@/components/sections/Conversation";
import { Projects } from "@/components/sections/Projects";
import { Resume } from "@/components/sections/Resume";
import { RecruiterSummary } from "@/components/sections/RecruiterSummary";
import type { Screen } from "@/lib/types";

type IntroState = "checking" | "playing" | "skipped" | "completed";

export function PortfolioApp() {
  const [screen, setScreen] = useState<Screen>("home");
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);
  const [introState, setIntroState] = useState<IntroState>("checking");

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        `[TalkToShri] Reset intro loader with sessionStorage.removeItem("${INTRO_SESSION_KEY}")`,
      );
    }

    setIntroState(hasIntroPlayedThisSession() ? "skipped" : "playing");
  }, []);

  const goAsk = (q?: string) => {
    setPendingQuestion(q ?? null);
    setScreen("ask");
  };

  const completeIntro = useCallback(() => {
    setIntroState("completed");
  }, []);

  const introReady = introState === "skipped" || introState === "completed";
  const heroIntroReveal = introState === "playing" || introState === "completed";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <AnimatePresence>
        {introState === "playing" && <IntroLoader onComplete={completeIntro} />}
      </AnimatePresence>
      <Nav active={screen} onSelect={setScreen} />
      <main
        className={`flex flex-1 flex-col pt-16 transition-opacity duration-200 ${
          introState === "checking" ? "opacity-0" : "opacity-100"
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-1 flex-col"
          >
            {screen === "home" && (
              <Hero onAsk={goAsk} introReady={introReady} introReveal={heroIntroReveal} />
            )}
            {screen === "ask" && (
              <Conversation
                initialQuestion={pendingQuestion}
                onConsumeInitial={() => setPendingQuestion(null)}
              />
            )}
            {screen === "projects" && <Projects onAskProject={goAsk} />}
            {screen === "resume" && <Resume />}
            {screen === "recruiter" && (
              <RecruiterSummary onAskRoleFit={(question) => goAsk(question)} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
