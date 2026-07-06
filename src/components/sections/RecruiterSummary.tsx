import { motion } from "framer-motion";
import { Check, Download, Mail, MessageCircleQuestion, TrendingUp } from "lucide-react";
import { SectionHeader } from "./Projects";
import { MagneticButton } from "@/components/MagneticButton";
import { profile, recruiterSummary } from "@/lib/shri";

const roleQuestionOverrides: Record<string, string> = {
  "Junior Automation/RPA Developer": "Is Shri suitable for a Junior Automation/RPA Developer role?",
  "Implementation Engineer": "Is Shri suitable for an Implementation Engineer role?",
  "Solutions Engineer": "Is Shri suitable for a Solutions Engineer role?",
};

function getRoleQuestion(role: string) {
  return roleQuestionOverrides[role] ?? `Is Shri suitable for a ${role} role?`;
}

export function RecruiterSummary({
  onAskRoleFit,
}: {
  onAskRoleFit: (question: string) => void;
}) {
  return (
    <section id="recruiter" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="For recruiters" title="The 3-minute summary" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 glass rounded-3xl border border-border p-7 md:p-9"
        >
          <div className="grid gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <h3 className="font-display text-lg font-semibold">Candidate overview</h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {recruiterSummary.overview}
              </p>
            </div>
            <div className="flex flex-wrap gap-6">
              <Stat value={`${recruiterSummary.featuredProjectCount}`} label="Featured" />
              <Stat value={recruiterSummary.builtProjectCount} label="Projects" />
              <Stat value="8 mo" label="Internship" />
            </div>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <StrengthGroups
              icon={<Check className="h-4 w-4 text-primary" />}
              title="Strengths"
              groups={recruiterSummary.strengths}
            />
            <Panel
              icon={<TrendingUp className="h-4 w-4 text-primary" />}
              title="Currently improving"
              items={recruiterSummary.growth}
              muted
            />
          </div>

          <div className="mt-8">
            <p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
              Recommended roles
            </p>
            <div className="flex flex-wrap gap-2">
              {recruiterSummary.recommendedRoles.map((r) => (
                <MagneticButton
                  variant="ghost"
                  key={r}
                  type="button"
                  onClick={() => onAskRoleFit(getRoleQuestion(r))}
                  className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-sm text-primary cursor-pointer"
                >
                  {r}
                </MagneticButton>
              ))}
            </div>
          </div>

          <div className="mt-9 border-t border-border pt-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <MessageCircleQuestion className="h-4 w-4 text-primary" />
                <p className="text-sm text-foreground/85">
                  Want to dig deeper? Review the resume or ask Shri about role fit.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <MagneticButton variant="ghost" href={profile.resumeUrl} className="px-4 py-2">
                  <Download className="h-4 w-4" />
                  Download Resume
                </MagneticButton>
                <MagneticButton
                  variant="ghost"
                  onClick={() => onAskRoleFit("Is Shri suitable for a MERN Developer role?")}
                  className="px-4 py-2"
                >
                  <MessageCircleQuestion className="h-4 w-4" />
                  Ask role fit
                </MagneticButton>
                <MagneticButton
                  variant="ghost"
                  href={`mailto:${profile.email}`}
                  className="px-4 py-2"
                >
                  <Mail className="h-4 w-4" />
                  Email Shri
                </MagneticButton>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-3xl font-bold text-gradient">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}

function StrengthGroups({
  icon,
  title,
  groups,
}: {
  icon: React.ReactNode;
  title: string;
  groups: { label: string; items: string[] }[];
}) {
  return (
    <div className="rounded-2xl border border-border bg-card/30 p-5">
      <div className="mb-4 flex items-center gap-2">
        {icon}
        <h4 className="font-display text-sm font-semibold">{title}</h4>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {groups.map((group) => (
          <div key={group.label}>
            <p className="mb-2 text-xs uppercase tracking-widest text-primary/80">
              {group.label}
            </p>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-foreground/85">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Panel({
  icon,
  title,
  items,
  muted,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
  muted?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card/30 p-5">
      <div className="mb-3 flex items-center gap-2">
        {icon}
        <h4 className="font-display text-sm font-semibold">{title}</h4>
      </div>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className={`flex gap-2.5 text-sm ${muted ? "text-muted-foreground" : "text-foreground/85"}`}
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecruiterSummary;
