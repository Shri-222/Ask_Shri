import {
  ArrowRight,
  Bot,
  Boxes,
  ExternalLink,
  Github,
  MapPin,
  MessageCircleQuestion,
  Music2,
  Play,
  ScanFace,
  Workflow,
} from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { projects, type Project } from "@/lib/shri";

export function Projects({ onAskProject }: { onAskProject: (question?: string) => void }) {
  const [flagship, ...otherProjects] = projects;

  return (
    <section id="projects" aria-labelledby="projects-title" className="px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="projects-title"
          eyebrow="Selected work"
          title="Engineering stories, not stack lists"
          description="Every status, contribution, challenge, and limitation below comes from the approved portfolio knowledge."
        />

        <Reveal className="mt-12 overflow-hidden rounded-[2rem] border border-primary/20 bg-card/25">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
            <div className="p-7 sm:p-9 lg:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-primary">
                  Flagship verified project
                </span>
                <Status status={flagship.status} />
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {flagship.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/85">{flagship.value}</p>
              <StoryBlock label="Problem" text={flagship.problem} />
              <StoryBlock label="What Shri built" text={flagship.built} />
              <StoryBlock label="Actual contribution" text={flagship.contribution} />
              <div className="mt-6 flex flex-wrap gap-1.5">
                {flagship.stack.map((item) => (
                  <Tech key={item}>{item}</Tech>
                ))}
              </div>
              <div className="mt-7">
                <ProjectActions project={flagship} onAskProject={onAskProject} />
              </div>
            </div>

            <div className="border-t border-border bg-background/35 p-6 sm:p-8 lg:border-l lg:border-t-0">
              <ProjectVisual project={flagship} large />
              <div className="mt-7">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Project journey
                </p>
                <ol className="mt-4 grid gap-2 sm:grid-cols-2">
                  {[
                    "Image + exact location",
                    "Structured Gemini analysis",
                    "Firestore issue record",
                    "Map + nearby duplicate check",
                    "Community + repair verification",
                    "Lazy-loaded map and PDF modules",
                  ].map((step, index) => (
                    <li
                      key={step}
                      className="flex items-center gap-3 rounded-xl border border-border bg-card/25 p-3 text-xs text-foreground/80"
                    >
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/12 font-display text-[10px] text-primary">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
              <EngineeringNotes project={flagship} />
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6">
          {otherProjects.map((project, index) => (
            <Reveal key={project.slug} delay={Math.min(index * 0.04, 0.12)}>
              <article
                id={project.slug}
                className={`grid overflow-hidden rounded-3xl border border-border bg-card/20 ${
                  index % 2 === 0 ? "lg:grid-cols-[0.82fr_1.18fr]" : "lg:grid-cols-[1.18fr_0.82fr]"
                }`}
              >
                <div
                  className={`border-border bg-background/35 p-6 sm:p-8 ${
                    index % 2 === 0 ? "lg:border-r" : "lg:order-2 lg:border-l"
                  }`}
                >
                  <ProjectVisual project={project} />
                </div>
                <div className="p-7 sm:p-9">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-xs text-muted-foreground">0{index + 2}</span>
                    <Status status={project.status} />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold tracking-tight">
                    {project.name}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/85">
                    {project.value}
                  </p>

                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <StoryBlock label="Problem" text={project.problem} compact />
                    <StoryBlock label="What Shri built" text={project.built} compact />
                    <StoryBlock label="Actual contribution" text={project.contribution} compact />
                    <StoryBlock label="Architecture" text={project.architecture} compact />
                  </div>

                  <EngineeringNotes project={project} />

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <Tech key={item}>{item}</Tech>
                    ))}
                  </div>
                  <div className="mt-6">
                    <ProjectActions project={project} onAskProject={onAskProject} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryBlock({ label, text, compact }: { label: string; text: string; compact?: boolean }) {
  return (
    <div className={compact ? "" : "mt-6"}>
      <h3 className="text-xs uppercase tracking-[0.16em] text-primary/80">{label}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}

function EngineeringNotes({ project }: { project: Project }) {
  return (
    <div className="mt-6 grid gap-3">
      <Note label="Engineering decision" text={project.decision} />
      <Note label="Challenge and response" text={`${project.challenge} ${project.response}`} />
      <Note label="Honest limitation" text={project.limitations} muted />
    </div>
  );
}

function Note({ label, text, muted }: { label: string; text: string; muted?: boolean }) {
  return (
    <div className="rounded-xl border border-border bg-card/25 p-4">
      <p className="text-[11px] uppercase tracking-[0.16em] text-primary/75">{label}</p>
      <p
        className={`mt-2 text-xs leading-relaxed ${muted ? "text-muted-foreground" : "text-foreground/80"}`}
      >
        {text}
      </p>
    </div>
  );
}

function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  const frame = `relative overflow-hidden rounded-2xl border border-border bg-[linear-gradient(145deg,rgba(17,24,39,0.92),rgba(9,9,11,0.96))] ${
    large ? "min-h-72 p-5" : "min-h-64 p-5"
  }`;

  if (project.visual === "mobile") {
    return (
      <div className={frame} aria-label="GlassyFire mobile recommendation workflow illustration">
        <div className="mx-auto w-40 rounded-[2rem] border border-primary/25 bg-background p-2 shadow-elegant">
          <div className="rounded-[1.55rem] border border-border bg-card/40 p-3">
            <div className="mx-auto h-1 w-10 rounded-full bg-muted" />
            <div className="mt-5 grid aspect-square place-items-center rounded-2xl border border-dashed border-primary/35 bg-primary/8">
              <ScanFace className="h-12 w-12 text-primary/80" />
            </div>
            <div className="mt-3 h-2 rounded-full bg-primary/25" />
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((item) => (
                <div key={item} className="aspect-square rounded-lg border border-border bg-card" />
              ))}
            </div>
          </div>
        </div>
        <span className="absolute right-4 top-4 rounded-full border border-border bg-card/60 px-2.5 py-1 text-[10px] text-muted-foreground">
          scan -&gt; recommend -&gt; catalog
        </span>
      </div>
    );
  }

  if (project.visual === "workflow") {
    return (
      <div className={frame} aria-label="Assemble-It image-to-blueprint workflow illustration">
        <div className="grid h-full min-h-52 content-center gap-4">
          {[
            { icon: <ScanFace className="h-5 w-5" />, label: "Image input" },
            { icon: <Bot className="h-5 w-5" />, label: "Vision analysis" },
            { icon: <Boxes className="h-5 w-5" />, label: "Structured inventory" },
          ].map((item, index) => (
            <div key={item.label} className="relative flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                {item.icon}
              </span>
              <span className="flex-1 rounded-xl border border-border bg-card/30 p-3 text-sm text-foreground/80">
                {item.label}
              </span>
              {index < 2 && (
                <ArrowRight className="absolute -bottom-3.5 left-4 h-3.5 w-3.5 rotate-90 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.visual === "music") {
    return (
      <div className={frame} aria-label="Rapify music analytics dashboard illustration">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-primary/15 text-primary">
            <Music2 className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display text-sm font-semibold">Listening insights</p>
            <p className="text-xs text-muted-foreground">Top artists / tracks / recent</p>
          </div>
        </div>
        <div className="mt-6 flex h-20 items-end gap-2">
          {[42, 68, 52, 88, 61, 76, 48, 92, 58].map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-t bg-gradient-to-t from-primary/35 to-sky-300/70"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className="mt-5 space-y-2">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-lg border border-border bg-card/25 p-2"
            >
              <span className="h-8 w-8 rounded-md bg-primary/10" />
              <span className="h-2 flex-1 rounded bg-muted" />
              <span className="h-2 w-8 rounded bg-muted/60" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.visual === "automation") {
    return (
      <div className={frame} aria-label="RPA automation flow illustration">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Workflow className="h-4 w-4 text-primary" /> Simulation run log
        </div>
        <div className="mt-5 space-y-3">
          {["Open demo portal", "Extract document fields", "Update Excel log", "Handle result"].map(
            (step, index) => (
              <div key={step} className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full border border-primary/25 bg-primary/10 text-[10px] text-primary">
                  {index + 1}
                </span>
                <div className="flex-1 rounded-lg border border-border bg-card/25 px-3 py-2 text-xs text-foreground/75">
                  {step}
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={frame} aria-label="CivicPulse AI issue dashboard illustration">
      <div className="grid gap-3 sm:grid-cols-[1.15fr_0.85fr]">
        <div className="relative min-h-52 overflow-hidden rounded-xl border border-border bg-card/25">
          <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:28px_28px]" />
          {[
            ["23%", "30%"],
            ["62%", "44%"],
            ["45%", "72%"],
          ].map(([left, top]) => (
            <MapPin key={left} className="absolute h-6 w-6 text-primary" style={{ left, top }} />
          ))}
        </div>
        <div className="space-y-3">
          <div className="rounded-xl border border-border bg-card/25 p-3">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Severity</p>
            <p className="mt-2 text-sm font-semibold text-amber-300">High - review</p>
          </div>
          <div className="rounded-xl border border-border bg-card/25 p-3">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Department</p>
            <p className="mt-2 text-sm font-semibold">Road maintenance</p>
          </div>
          <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/8 p-3">
            <p className="text-[10px] uppercase tracking-wider text-emerald-300">Verification</p>
            <p className="mt-2 text-sm font-semibold">Community flow</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Status({ status }: { status: Project["status"] }) {
  const live = status === "Live";

  return (
    <span
      className={`rounded-full border px-3 py-1 text-xs ${
        live
          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
          : "border-amber-300/25 bg-amber-300/8 text-amber-200"
      }`}
    >
      {status}
    </span>
  );
}

function Tech({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-card/35 px-2.5 py-1 text-xs text-muted-foreground">
      {children}
    </span>
  );
}

function ProjectActions({
  project,
  onAskProject,
}: {
  project: Project;
  onAskProject: (question?: string) => void;
}) {
  const links = [
    { label: "GitHub", href: project.githubUrl, icon: <Github className="h-4 w-4" /> },
    { label: "Live", href: project.liveUrl, icon: <ExternalLink className="h-4 w-4" /> },
    { label: "Demo", href: project.demoUrl, icon: <Play className="h-4 w-4" /> },
  ].filter((link): link is { label: string; href: string; icon: ReactElement } =>
    Boolean(link.href),
  );

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary"
        >
          {link.icon}
          {link.label}
        </a>
      ))}
      <button
        type="button"
        onClick={() => onAskProject(project.askQuestion)}
        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary"
      >
        <MessageCircleQuestion className="h-4 w-4" />
        Ask about this
      </button>
    </div>
  );
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal>
      <p className="text-xs uppercase tracking-[0.2em] text-primary/80">{eyebrow}</p>
      <h1 id={id} className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h1>
      {description && (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </Reveal>
  );
}

export default Projects;
