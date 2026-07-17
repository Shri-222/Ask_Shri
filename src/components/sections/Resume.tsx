import { Download, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/MagneticButton";
import {
  education,
  experience,
  profile,
  projects,
  recruiterSummary,
  skillGroups,
} from "@/lib/shri";
import { SectionHeader } from "./Projects";

export function Resume() {
  const internship = experience[0];

  return (
    <section id="resume" aria-labelledby="resume-title" className="px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            id="resume-title"
            eyebrow="Background"
            title="Resume snapshot"
            description="A concise on-page view backed by the repository's public PDF."
          />
          <MagneticButton href={profile.resumeUrl} download>
            <Download className="h-4 w-4" /> Download PDF
          </MagneticButton>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <ResumeCard title="Professional summary">
            <p className="text-sm leading-relaxed text-muted-foreground">{profile.about}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <SnapshotStat value="Junior" label="Target level" />
              <SnapshotStat value="8 months" label="Internship" />
              <SnapshotStat value={String(projects.length)} label="Verified showcases" />
            </div>
          </ResumeCard>

          <ResumeCard title="Experience">
            <p className="font-display text-base font-semibold">{internship.role}</p>
            <p className="mt-1 text-sm text-primary">{internship.company}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {internship.period} - {internship.duration}
            </p>
            <ul className="mt-4 space-y-2">
              {internship.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2.5 text-sm text-foreground/80">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {highlight}
                </li>
              ))}
            </ul>
          </ResumeCard>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <ResumeCard title="Technical direction">
            <div className="grid gap-5 sm:grid-cols-3">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <p className="mb-3 text-xs uppercase tracking-[0.16em] text-primary/80">
                    {group.label}
                  </p>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="text-xs leading-relaxed text-foreground/80">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ResumeCard>

          <ResumeCard title="Featured projects">
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.slug} className="border-l border-border pl-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-sm font-semibold">{project.name}</h3>
                    <span className="text-xs text-primary">{project.status}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {project.value}
                  </p>
                </div>
              ))}
            </div>
          </ResumeCard>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <ResumeCard title="Education">
            <div className="space-y-5">
              {education.map((item) => (
                <div key={item.degree}>
                  <h3 className="font-display text-sm font-semibold">{item.degree}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.institution}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.period}</p>
                </div>
              ))}
            </div>
          </ResumeCard>

          <ResumeCard title="Role fit and contact">
            <div className="flex flex-wrap gap-2">
              {recruiterSummary.recommendedRoles.slice(0, 7).map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-primary/25 bg-primary/8 px-3 py-1.5 text-xs text-primary"
                >
                  {role}
                </span>
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {profile.availability}. Contact Shri directly for junior development, implementation,
              or solutions-oriented opportunities.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <MagneticButton variant="ghost" href={profile.resumeUrl} download>
                <Download className="h-4 w-4" /> Resume
              </MagneticButton>
              <MagneticButton variant="ghost" href={`mailto:${profile.email}`}>
                <Mail className="h-4 w-4" /> Email Shri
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
    <Reveal className="rounded-3xl border border-border bg-card/25 p-7 sm:p-8">
      <h2 className="mb-4 font-display text-lg font-semibold">{title}</h2>
      {children}
    </Reveal>
  );
}

function SnapshotStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background/35 p-4">
      <div className="font-display text-xl font-bold text-gradient">{value}</div>
      <div className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

export default Resume;
