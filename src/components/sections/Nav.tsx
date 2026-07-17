import { motion, useReducedMotion } from "framer-motion";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/shri";
import type { Screen } from "@/lib/types";

const links: { label: string; screen: Screen }[] = [
  { label: "Ask", screen: "ask" },
  { label: "Projects", screen: "projects" },
  { label: "Resume", screen: "resume" },
  { label: "Recruiter view", screen: "recruiter" },
];

export function Nav({ active, onSelect }: { active: Screen; onSelect: (screen: Screen) => void }) {
  const reduceMotion = useReducedMotion();
  const iconLinks = [
    {
      label: "Download resume",
      href: profile.resumeUrl,
      icon: <Download className="h-4 w-4" />,
      download: true,
    },
    {
      label: "GitHub",
      href: profile.github,
      icon: <Github className="h-4 w-4" />,
      external: true,
    },
    {
      label: "LinkedIn",
      href: profile.linkedin,
      icon: <Linkedin className="h-4 w-4" />,
      external: true,
    },
    {
      label: "Email",
      href: `mailto:${profile.email}`,
      icon: <Mail className="h-4 w-4" />,
    },
  ];

  return (
    <motion.header
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/82 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect("home")}
            aria-label="Go to home"
            className="flex min-w-0 items-center gap-2.5 rounded-full"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-card/60 font-display text-sm font-bold">
              S
            </span>
            <span className="hidden truncate font-display text-sm font-semibold sm:block">
              {profile.name}
            </span>
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-border bg-card/35 px-2 py-1.5 md:flex"
          >
            {links.map((link) => (
              <button
                key={link.screen}
                type="button"
                onClick={() => onSelect(link.screen)}
                aria-current={active === link.screen ? "page" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  active === link.screen
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            {iconLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                download={link.download || undefined}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                aria-label={link.label}
                className={`grid h-9 w-9 place-items-center rounded-full border border-border bg-card/40 text-muted-foreground transition-colors hover:bg-card/70 hover:text-foreground ${
                  index === 2 ? "hidden min-[430px]:grid" : ""
                }`}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="mt-2 flex gap-1 overflow-x-auto pb-0.5 md:hidden"
        >
          {links.map((link) => (
            <button
              key={link.screen}
              type="button"
              onClick={() => onSelect(link.screen)}
              aria-current={active === link.screen ? "page" : undefined}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs transition-colors ${
                active === link.screen
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}

export default Nav;
