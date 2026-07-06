import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { SectionHeader } from "./Projects";
import { MagneticButton } from "@/components/MagneticButton";
import {
  education,
  experience,
  profile,
  projects,
  recruiterSummary,
  skillGroups,
} from "@/lib/shri";

export function Resume() {
  return (
    <section id="resume" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader eyebrow="Background" title="Resume Snapshot" />
          <MagneticButton variant="ghost" href={profile.resumeUrl}>
            <Download className="h-4 w-4" /> Download Resume
          </MagneticButton>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_0.9fr]">
          <ResumeCard title="Professional Summary">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Shreyash Chougale is a Full Stack / MERN and React Native Developer focused on
              building web, mobile, AI-assisted, and automation-focused applications.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <SnapshotStat value="5" label="Featured Projects" />
              <SnapshotStat value="10+" label="Built Projects" />
              <SnapshotStat value="8 mo" label="Internship" />
            </div>
          </ResumeCard>

          <ResumeCard title="Download Resume">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Download the stable public resume PDF for recruiting and screening.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <MagneticButton variant="ghost" href={profile.resumeUrl} className="px-4 py-2">
                <Download className="h-4 w-4" />
                Download PDF
              </MagneticButton>
              <MagneticButton
                variant="ghost"
                href={`mailto:${profile.email}`}
                className="px-4 py-2"
              >
                <Mail className="h-4 w-4" />
                Contact
              </MagneticButton>
            </div>
          </ResumeCard>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <ResumeCard title="Core Skills">
            <div className="grid gap-5 sm:grid-cols-3">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <p className="mb-3 text-xs uppercase tracking-widest text-primary/80">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-card/40 px-3 py-1.5 text-xs text-foreground/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ResumeCard>

          <ResumeCard title="Experience">
            <div className="space-y-6">
              {experience.map((item) => (
                <div key={item.role} className="relative border-l border-border pl-5">
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-semibold">{item.role}</h4>
                    <span className="text-xs text-muted-foreground">
                      {item.period} - 8 months internship experience
                    </span>
                  </div>
                  <p className="text-sm text-primary/90">{item.company}</p>
                  <ul className="mt-3 space-y-2">
                    {item.highlights.slice(0, 3).map((highlight) => (
                      <li key={highlight} className="flex gap-2.5 text-sm text-foreground/80">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/60" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ResumeCard>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <ResumeCard title="Featured Projects">
            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <div key={project.slug} className="border-l border-border pl-4">
                  <h4 className="font-display text-sm font-semibold">{project.name}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {project.stack.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </ResumeCard>

          <ResumeCard title="Education">
            <div className="space-y-4">
              {education.map((item) => (
                <div key={item.degree}>
                  <h4 className="font-display text-sm font-semibold">{item.degree}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{item.institution}</p>
                </div>
              ))}
            </div>
          </ResumeCard>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <ResumeCard title="Role Fit">
            <div className="flex flex-wrap gap-2">
              {recruiterSummary.recommendedRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-sm text-primary"
                >
                  {role}
                </span>
              ))}
            </div>
          </ResumeCard>

          <ResumeCard title="Contact CTA">
            <p className="text-sm leading-relaxed text-muted-foreground">
              For internships, junior developer roles, implementation roles, or project discussion,
              email Shri directly.
            </p>
            <div className="mt-5">
              <MagneticButton variant="ghost" href={`mailto:${profile.email}`} className="px-4 py-2">
                <Mail className="h-4 w-4" />
                Email Shri
              </MagneticButton>
            </div>
          </ResumeCard>
        </div>
      </div>
    </section>
  );
}

function ResumeCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass rounded-3xl border border-border p-7 md:p-8"
    >
      <h3 className="mb-4 font-display text-lg font-semibold">{title}</h3>
      {children}
    </motion.div>
  );
}

function SnapshotStat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-bold text-gradient">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}

export default Resume;
