import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Github, Linkedin, Mail } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/MagneticButton";
import { engineeringApproach, experience, profile, projects } from "@/lib/shri";

export function HomeStory() {
  const reduceMotion = useReducedMotion();
  const internship = experience[0];
  const flagship = projects[0];

  return (
    <>
      <section id="experience" aria-labelledby="experience-title" className="px-5 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Experience</p>
              <h2
                id="experience-title"
                className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl"
              >
                Eight months of practical product delivery.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                {internship.role} at {internship.company}, {internship.period}. Implementation,
                integration, and debugging under senior guidance - not sole architecture ownership.
              </p>
            </div>

            <div className="relative">
              <div aria-hidden className="absolute bottom-3 left-[0.44rem] top-3 w-px bg-border" />
              <motion.div
                aria-hidden
                initial={reduceMotion ? false : { scaleY: 0 }}
                whileInView={reduceMotion ? undefined : { scaleY: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-3 left-[0.44rem] top-3 w-px origin-top bg-primary/70"
              />
              <ol className="space-y-8">
                {internship.timeline.map((item, index) => (
                  <li key={item.title} className="relative grid grid-cols-[1rem_1fr] gap-4">
                    <span className="mt-1.5 h-3.5 w-3.5 rounded-full border-4 border-background bg-primary" />
                    <div>
                      <p className="text-xs text-primary/80">0{index + 1}</p>
                      <h3 className="mt-1 font-display text-lg font-semibold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="approach"
        aria-labelledby="approach-title"
        className="border-y border-border/70 bg-card/15 px-5 py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-primary/80">
              Engineering approach
            </p>
            <div className="mt-3 grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
              <div>
                <h2
                  id="approach-title"
                  className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
                >
                  Build small, debug deeply, document honestly.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  CivicPulse AI reflects this loop: start with reporting, connect Gemini, maps, and
                  Firestore, then address duplicate detection, verification, deployment, and bundle
                  weight without pretending the MVP is an official civic system.
                </p>
                <div className="mt-6 rounded-2xl border border-border bg-background/50 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                        Verified example
                      </p>
                      <p className="mt-2 font-display font-semibold">{flagship.name}</p>
                    </div>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                      {flagship.status}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{flagship.decision}</p>
                </div>
              </div>

              <ol className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
                {engineeringApproach.map((step, index) => (
                  <li key={step} className="flex gap-3 bg-background p-5">
                    <span className="font-display text-xs text-primary">0{index + 1}</span>
                    <span className="text-sm text-foreground/85">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="px-5 py-20 md:py-28">
        <Reveal className="mx-auto max-w-6xl rounded-3xl border border-border bg-card/30 p-7 sm:p-10">
          <div className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary/80">
                <Check className="h-4 w-4" aria-hidden /> Available
              </div>
              <h2
                id="contact-title"
                className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl"
              >
                Looking for a junior developer who can connect product UI, APIs, and practical AI?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Contact Shri directly or review the public code and professional profile.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <MagneticButton href={`mailto:${profile.email}`}>
                <Mail className="h-4 w-4" /> Email Shri
              </MagneticButton>
              <MagneticButton variant="ghost" href={profile.github}>
                <Github className="h-4 w-4" /> GitHub
              </MagneticButton>
              <MagneticButton variant="ghost" href={profile.linkedin}>
                <Linkedin className="h-4 w-4" /> LinkedIn
              </MagneticButton>
              <a
                href="#top"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
              >
                Back to top <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
