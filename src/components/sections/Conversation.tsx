import { lazy, Suspense, useState } from "react";
import { PortfolioChat } from "@/components/talk-to-shri/PortfolioChat";
import type { OrbState } from "@/components/Orb";
import type { Screen } from "@/lib/types";

const Orb = lazy(() => import("@/components/Orb"));

export function Conversation({
  initialQuestion = null,
  onConsumeInitial,
  onNavigate,
}: {
  initialQuestion?: string | null;
  onConsumeInitial?: () => void;
  onNavigate: (screen: Screen) => void;
}) {
  const [orbState, setOrbState] = useState<OrbState>("idle");
  const statusText =
    orbState === "thinking"
      ? "Searching Shri's portfolio knowledge..."
      : orbState === "listening"
        ? "Listening..."
        : orbState === "speaking"
          ? "Speaking the latest answer..."
          : "Ask about my resume, projects, skills, internship, GitHub, or contact information.";

  return (
    <section
      id="conversation"
      className="relative flex min-h-[calc(100vh-4rem)] scroll-mt-24 flex-col px-5 py-8 sm:py-10"
    >
      <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col">
        <div className="mb-6 flex flex-col items-center text-center">
          <Suspense fallback={<div className="h-60 w-60 rounded-full bg-primary/10 blur-xl" />}>
            <Orb
              state={orbState}
              className={`transition-[width,height] duration-500 ease-out ${
                orbState === "idle"
                  ? "h-full w-full sm:h-64 sm:w-64 lg:h-80 lg:w-80"
                  : "h-56 w-56 sm:h-72 sm:w-72 lg:h-[22rem] lg:w-[22rem]"
              }`}
            />
          </Suspense>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Ask me anything
          </h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">{statusText}</p>
        </div>

        <PortfolioChat
          initialQuestion={initialQuestion}
          onConsumeInitial={onConsumeInitial}
          onOrbStateChange={setOrbState}
          onNavigate={onNavigate}
        />
      </div>
    </section>
  );
}

export default Conversation;
