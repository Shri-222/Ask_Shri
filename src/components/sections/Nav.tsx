import { motion } from "framer-motion";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/shri";
import type { Screen } from "@/lib/types";

const links: { label: string; screen: Screen }[] = [
  { label: "Ask", screen: "ask" },
  { label: "Projects", screen: "projects" },
  { label: "Resume", screen: "resume" },
  { label: "For recruiters", screen: "recruiter" },
];

export function Nav({ active, onSelect }: { active: Screen; onSelect: (s: Screen) => void }) {
  const iconLinks = [
    {
      label: "Download resume",
      href: profile.resumeUrl,
      icon: <Download className="h-4 w-4" />,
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
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <button onClick={() => onSelect("home")} className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card/60 font-display text-sm font-bold text-foreground">
            S
          </span>
          <span className="font-display text-sm font-semibold tracking-tight">{profile.name}</span>
        </button>
        <nav className="hidden items-center gap-1 rounded-full border border-border bg-card/40 px-2 py-1.5 backdrop-blur md:flex">
          {links.map((l) => (
            <button
              key={l.screen}
              onClick={() => onSelect(l.screen)}
              className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                active === l.screen
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          {iconLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              aria-label={link.label}
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card/40 text-muted-foreground transition-colors hover:bg-card/70 hover:text-foreground"
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>
    </motion.header>
  );
}

export default Nav;
