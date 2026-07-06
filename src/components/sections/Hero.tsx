import { motion } from "framer-motion";
import { Github, ArrowRight, Download } from "lucide-react";
import { Suspense, lazy, useEffect } from "react";
import { MagneticButton } from "@/components/MagneticButton";
import { profile, suggestedQuestions } from "@/lib/shri";

const Orb = lazy(() => import("@/components/Orb"));

const lines = ["Building full-stack apps,", "mobile experiences,", "and AI-powered products."];

type HeroProps = {
  onAsk: (q?: string) => void;
  introReady?: boolean;
  introReveal?: boolean;
};

export function Hero({ onAsk, introReady = true, introReveal = false }: HeroProps) {
  const revealY = introReveal ? 18 : 10;
  const baseDelay = introReveal ? 0.12 : 0;

  useEffect(() => {
    if (!introReady) return;

    const resizeDelays = introReveal ? [0, 180, 700, 1150] : [0, 450];
    const timers = resizeDelays.map((delay) =>
      window.setTimeout(() => {
        window.dispatchEvent(new Event("resize"));
      }, delay),
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [introReady, introReveal]);

  return (
    <section id="top" className="relative overflow-hidden px-5 pt-24 pb-20 sm:pt-28 md:pt-32">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div>
          <motion.p
            initial={{ opacity: 0, y: revealY }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: revealY }}
            transition={{ duration: 0.5, delay: baseDelay }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-3.5 py-1.5 text-xs text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {profile.title} · digital self
          </motion.p>

          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            {lines.map((line, i) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: introReveal ? 28 : 24 }}
                animate={
                  introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: introReveal ? 28 : 24 }
                }
                transition={{
                  duration: 0.7,
                  delay: baseDelay + 0.08 + i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block"
              >
                {i === lines.length - 1 ? <span className="text-gradient">{line}</span> : line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: baseDelay + 0.48 }}
            className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground"
          >
            Talk with my digital self to explore projects, experience, and technical skills.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: baseDelay + 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton onClick={() => onAsk()}>
              Ask Shri <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton variant="ghost" href={profile.resumeUrl}>
              <Download className="h-4 w-4" /> Download Resume
            </MagneticButton>
            <MagneticButton variant="ghost" href={profile.github} ariaLabel="GitHub">
              <Github className="h-4 w-4" /> GitHub
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={introReady ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: baseDelay + 0.78 }}
            className="mt-10"
          >
            <p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Try asking
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => onAsk(q)}
                  className="rounded-full border border-border bg-card/30 px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {q}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md min-w-0 shrink-0 overflow-visible">
          <motion.div
            initial={{ opacity: 0, scale: introReveal ? 0.42 : 0.9 }}
            animate={
              introReady
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: introReveal ? 0.42 : 0.9 }
            }
            transition={{
              duration: introReveal ? 1 : 0.85,
              delay: introReveal ? 0.12 : 0.18,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute inset-0 origin-center transform-gpu will-change-transform"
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
