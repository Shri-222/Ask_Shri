import { motion } from "framer-motion";
import { ExternalLink, Github, MessageCircleQuestion, Play } from "lucide-react";
import type { ReactElement } from "react";
import { projects, type Project } from "@/lib/shri";

export function Projects({ onAskProject }: { onAskProject: (question?: string) => void }) {
  return (
    <section id="projects" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Selected work" title="Featured projects" />
        <div className="mt-12 grid gap-5">
          {projects.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group glass relative overflow-hidden rounded-3xl border border-border p-7 transition-colors hover:border-primary/30 md:p-9"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/5 blur-3xl transition-opacity group-hover:opacity-100 md:opacity-0" />
              <div className="relative grid gap-8 md:grid-cols-[1.1fr_1fr]">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-xs text-muted-foreground">0{i + 1}</span>
                    <h3 className="font-display text-2xl font-bold tracking-tight">{p.name}</h3>
                  </div>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                    <span className="text-foreground/80">Problem.</span> {p.problem}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-border bg-card/40 px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col justify-between gap-6">
                  <ul className="space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm text-foreground/85">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <ProjectActions project={p} onAskProject={onAskProject} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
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
    {
      label: "GitHub",
      href: project.githubUrl,
      icon: <Github className="h-4 w-4" />,
    },
    {
      label: "Live Demo",
      href: project.liveUrl,
      icon: <ExternalLink className="h-4 w-4" />,
    },
    {
      label: "Demo",
      href: project.demoUrl ?? project.linkedInPostUrl,
      icon: <Play className="h-4 w-4" />,
    },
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
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary"
        >
          {link.icon}
          {link.label}
        </a>
      ))}
      <button
        type="button"
        onClick={() => onAskProject(project.askQuestion)}
        className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary"
      >
        <MessageCircleQuestion className="h-4 w-4" />
        Ask Shri
      </button>
    </div>
  );
}

export function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <p className="text-xs uppercase tracking-widest text-primary/80">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    </motion.div>
  );
}

export default Projects;
