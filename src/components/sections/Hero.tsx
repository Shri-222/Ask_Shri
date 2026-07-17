import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, Download, Mail, PanelsTopLeft } from "lucide-react";
import { Suspense, lazy, useEffect } from "react";
import { MagneticButton } from "@/components/MagneticButton";
import { profile, suggestedQuestions } from "@/lib/shri";
import type { Screen } from "@/lib/types";

const Orb = lazy(() => import("@/components/Orb"));

type HeroProps = {
  onAsk: (question?: string) => void;
  onNavigate: (screen: Screen) => void;
  introReady?: boolean;
  introReveal?: boolean;
};

export function Hero({ onAsk, onNavigate, introReady = true, introReveal = false }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const revealY = reduceMotion ? 0 : introReveal ? 18 : 10;
  const baseDelay = reduceMotion ? 0 : introReveal ? 0.12 : 0;

  useEffect(() => {
    if (!introReady) return;

    const resizeDelays = introReveal ? [0, 180, 700, 1150] : [0, 450];
    const timers = resizeDelays.map((delay) =>
      window.setTimeout(() => window.dispatchEvent(new Event("resize")), delay),
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [introReady, introReveal]);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative min-h-[calc(100svh-7rem)] overflow-hidden px-5 pb-16 pt-12 sm:pt-16 md:min-h-[calc(100svh-4rem)] md:pb-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-primary/8 blur-[120px]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1.08fr_0.92fr]">
        <div>
          <motion.div
            initial={{ opacity: 1, y: revealY }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: baseDelay }}
            className="flex flex-wrap gap-2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/45 px-3.5 py-1.5 text-xs text-foreground/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
              {profile.availability}
            </span>
            <span className="rounded-full border border-border bg-card/30 px-3.5 py-1.5 text-xs text-muted-foreground">
              8 months - E-Sutra internship
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 1, y: revealY }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: baseDelay + 0.06 }}
            className="mt-7 text-sm font-medium text-primary"
          >
            {profile.name} - Kolhapur, India
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 1, y: reduceMotion ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: baseDelay + 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.25rem]"
          >
            Junior full-stack, React Native{" "}
            <span className="text-gradient">and AI application developer.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 1, y: reduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: baseDelay + 0.28 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground"
          >
            {profile.about} Ask the digital Shri for a grounded answer, or scan the portfolio
            directly without using AI.
          </motion.p>

          <motion.div
            initial={{ opacity: 1, y: reduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: baseDelay + 0.38 }}
            className="mt-7 flex flex-wrap gap-2.5"
          >
            <MagneticButton onClick={() => onAsk()}>
              Ask Shri <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton variant="ghost" onClick={() => onNavigate("recruiter")}>
              <BriefcaseBusiness className="h-4 w-4" /> Recruiter Quick View
            </MagneticButton>
            <MagneticButton variant="ghost" onClick={() => onNavigate("projects")}>
              <PanelsTopLeft className="h-4 w-4" /> View Projects
            </MagneticButton>
            <MagneticButton variant="ghost" href={profile.resumeUrl} download>
              <Download className="h-4 w-4" /> Resume
            </MagneticButton>
            <MagneticButton variant="ghost" href={`mailto:${profile.email}`}>
              <Mail className="h-4 w-4" /> Contact
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: baseDelay + 0.5 }}
            className="mt-8"
          >
            <p className="mb-2.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Suggested questions
            </p>
            <div
              className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap"
              aria-label="Suggested questions"
            >
              {suggestedQuestions.slice(0, 4).map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => onAsk(question)}
                  className="shrink-0 rounded-full border border-border bg-card/30 px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {question}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-sm min-w-0 overflow-visible md:max-w-md">
          <motion.div
            initial={{ opacity: 0, scale: reduceMotion ? 1 : introReveal ? 0.42 : 0.9 }}
            animate={introReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{
              duration: reduceMotion ? 0.01 : introReveal ? 1 : 0.85,
              delay: reduceMotion ? 0 : introReveal ? 0.12 : 0.18,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute inset-0 origin-center transform-gpu"
          >
            {introReady && (
              <Suspense
                fallback={<div className="h-full w-full rounded-full bg-primary/10 blur-2xl" />}
              >
                <Orb state="idle" className="h-full w-full" />
              </Suspense>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
