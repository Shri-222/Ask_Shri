import {
  BriefcaseBusiness,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircleQuestion,
  PanelsTopLeft,
} from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { experience, profile, projects, recruiterSummary } from "@/lib/shri";
import type { Screen } from "@/lib/types";
import { SectionHeader } from "./Projects";

const roleQuestionOverrides: Record<string, string> = {
  "Junior Automation / RPA Developer":
    "Is Shri suitable for a Junior Automation or RPA Developer role?",
  "Implementation Engineer": "Is Shri suitable for an Implementation Engineer role?",
  "Junior Solutions Engineer": "Is Shri suitable for a Junior Solutions Engineer role?",
};

function getRoleQuestion(role: string) {
  return roleQuestionOverrides[role] ?? `Is Shri suitable for a ${role} role?`;
}

export function RecruiterSummary({
  onAskRoleFit,
  onNavigate,
}: {
  onAskRoleFit: (question: string) => void;
  onNavigate: (screen: Screen) => void;
}) {
  const internship = experience[0];
  const topProjects = projects.slice(0, 3);

  return (
    <section id="recruiter" aria-labelledby="recruiter-title" className="px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="recruiter-title"
          eyebrow="Recruiter quick view"
          title="The one-minute candidate scan"
          description="Verified experience, strongest technical direction, project evidence, role fit, and direct contact - without requiring the chatbot."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal className="rounded-3xl border border-border bg-card/25 p-7 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-primary/80">
                  Professional summary
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold">{profile.name}</h2>
                <p className="mt-1 text-sm text-primary">{profile.title}</p>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-300">
                Available
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {recruiterSummary.overview}
            </p>

            <div className="mt-7 rounded-2xl border border-border bg-background/40 p-5">
              <div className="flex items-center gap-2 text-primary">
                <BriefcaseBusiness className="h-4 w-4" />
                <h3 className="font-display text-sm font-semibold">E-Sutra Technologies</h3>
              </div>
              <p className="mt-3 text-sm font-medium text-foreground/90">{internship.role}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {internship.period} / {internship.duration}
              </p>
              <ul className="mt-4 space-y-2">
                {internship.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5 text-sm text-foreground/78">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Strongest direction
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {recruiterSummary.strengths
                  .flatMap((group) => group.items)
                  .slice(0, 10)
                  .map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-card/40 px-3 py-1.5 text-xs text-foreground/80"
                    >
                      {item}
                    </span>
                  ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5">
            <Reveal className="rounded-3xl border border-border bg-card/25 p-7 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-primary/80">
                    Project evidence
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold">Top verified work</h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("projects")}
                  className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80"
                >
                  View all <PanelsTopLeft className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-5 space-y-3">
                {topProjects.map((project) => (
                  <div
                    key={project.slug}
                    className="rounded-2xl border border-border bg-background/35 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-sm font-semibold">{project.name}</h3>
                      <span className="text-xs text-primary">{project.status}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {project.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="rounded-3xl border border-border bg-card/25 p-7 sm:p-8">
              <p className="text-xs uppercase tracking-[0.18em] text-primary/80">
                Role suitability
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {recruiterSummary.recommendedRoles.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => onAskRoleFit(getRoleQuestion(role))}
                    className="rounded-full border border-primary/25 bg-primary/8 px-3 py-1.5 text-xs text-primary transition-colors hover:bg-primary/15"
                  >
                    {role}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-5 rounded-3xl border border-border bg-card/25 p-7 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="font-display text-lg font-semibold">{profile.availability}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Based in {profile.location}. Email is the most direct contact method.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <MagneticButton href={profile.resumeUrl} download>
                <Download className="h-4 w-4" /> Download Resume
              </MagneticButton>
              <MagneticButton variant="ghost" href={profile.github}>
                <Github className="h-4 w-4" /> GitHub
              </MagneticButton>
              <MagneticButton variant="ghost" href={profile.linkedin}>
                <Linkedin className="h-4 w-4" /> LinkedIn
              </MagneticButton>
              <MagneticButton variant="ghost" href={`mailto:${profile.email}`}>
                <Mail className="h-4 w-4" /> Email
              </MagneticButton>
              <MagneticButton
                variant="ghost"
                onClick={() => onAskRoleFit("Why should we interview Shri?")}
              >
                <MessageCircleQuestion className="h-4 w-4" /> Ask role fit
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default RecruiterSummary;
