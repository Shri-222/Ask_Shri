"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  INTRO_SESSION_KEY,
  IntroLoader,
  hasIntroPlayedThisSession,
} from "@/components/intro/IntroLoader";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { HomeStory } from "@/components/sections/HomeStory";
import type { Screen } from "@/lib/types";

const Conversation = dynamic(
  () => import("@/components/sections/Conversation").then((module) => module.Conversation),
  { loading: () => <ScreenLoading label="Loading Ask-Shri..." /> },
);
const Projects = dynamic(
  () => import("@/components/sections/Projects").then((module) => module.Projects),
  { loading: () => <ScreenLoading label="Loading projects..." /> },
);
const Resume = dynamic(
  () => import("@/components/sections/Resume").then((module) => module.Resume),
  { loading: () => <ScreenLoading label="Loading resume..." /> },
);
const RecruiterSummary = dynamic(
  () => import("@/components/sections/RecruiterSummary").then((module) => module.RecruiterSummary),
  { loading: () => <ScreenLoading label="Loading recruiter view..." /> },
);

type IntroState = "checking" | "playing" | "skipped" | "completed";

export function PortfolioApp() {
  const reduceMotion = useReducedMotion();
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

  const goScreen = useCallback((nextScreen: Screen) => {
    setScreen(nextScreen);
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
  }, []);

  const goAsk = (question?: string) => {
    setPendingQuestion(question ?? null);
    goScreen("ask");
  };

  const completeIntro = useCallback(() => setIntroState("completed"), []);
  const introReady = introState === "skipped" || introState === "completed";
  const heroIntroReveal = introState === "playing" || introState === "completed";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <AnimatePresence>
        {introState === "playing" && <IntroLoader onComplete={completeIntro} />}
      </AnimatePresence>
      <Nav active={screen} onSelect={goScreen} />
      <main className="flex flex-1 flex-col pt-[7.1rem] md:pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={reduceMotion ? false : { opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-1 flex-col"
          >
            {screen === "home" && (
              <>
                <Hero
                  onAsk={goAsk}
                  onNavigate={goScreen}
                  introReady={introReady}
                  introReveal={heroIntroReveal}
                />
                <HomeStory />
              </>
            )}
            {screen === "ask" && (
              <Conversation
                initialQuestion={pendingQuestion}
                onConsumeInitial={() => setPendingQuestion(null)}
                onNavigate={goScreen}
              />
            )}
            {screen === "projects" && <Projects onAskProject={goAsk} />}
            {screen === "resume" && <Resume />}
            {screen === "recruiter" && (
              <RecruiterSummary
                onAskRoleFit={(question) => goAsk(question)}
                onNavigate={goScreen}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function ScreenLoading({ label }: { label: string }) {
  return (
    <div
      role="status"
      className="grid min-h-[55vh] place-items-center px-5 text-sm text-muted-foreground"
    >
      {label}
    </div>
  );
}
