"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import {
  ArrowUp,
  BriefcaseBusiness,
  Download,
  ExternalLink,
  Github,
  Loader2,
  Mail,
  Mic,
  PanelsTopLeft,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { OrbState } from "@/components/Orb";
import { profile, projects, suggestedQuestions } from "@/lib/shri";
import type { Screen } from "@/lib/types";

const suggestedPrompts = suggestedQuestions;

type ChatTurn =
  | { id: string; role: "user"; content: string }
  | { id: string; role: "assistant"; answer: string; sources: string[] };

type ChatResponse = {
  success: boolean;
  answer: string;
  sources?: string[];
  code?: string;
};

type SpeechRecognitionResultLike = {
  [index: number]: {
    transcript: string;
  };
  isFinal: boolean;
};

type SpeechRecognitionEventLike = {
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
};

type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

type SpeechWindow = Window &
  typeof globalThis & {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };

const fallbackError =
  "Ask-Shri is temporarily unavailable. You can still use the portfolio links below.";

const sourceLabels: Record<string, string> = {
  "profile.md": "Resume / Profile",
  "professional-summary.md": "Resume / Profile",
  "experience.md": "E-Sutra Experience",
  "skills.md": "Skills",
  "role-fit.md": "Role Fit",
  "education.md": "Education",
  "contact.md": "Contact",
  "limitations.md": "Portfolio Limitations",
  "recruiter-qa.md": "Recruiter Q&A",
  "projects/civicpulse-ai.md": "CivicPulse AI",
  "projects/glassyfire.md": "GlassyFire",
  "projects/assemble-it.md": "Assemble-It",
  "projects/rapify.md": "Rapify",
  "projects/banking-finance-rpa.md": "RPA Project",
  "projects/study-notion.md": "Study Notion",
};

const getSpeechRecognition = () => {
  if (typeof window === "undefined") return undefined;

  const speechWindow = window as SpeechWindow;
  return speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
};

const fallbackFollowUps = [
  "Explain this project technically",
  "Which skills does this project show?",
  "Is Shri suitable for a MERN role?",
];

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}

function toSpeechSummary(answer: string) {
  const plainText = answer
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/[*_#`>-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const sentences = plainText.match(/[^.!?]+[.!?]+/g) ?? [plainText];
  const summary = sentences.slice(0, 3).join(" ").trim();

  return summary.length > 480 ? `${summary.slice(0, 477).trim()}...` : summary;
}

export function PortfolioChat({
  initialQuestion = null,
  onConsumeInitial,
  onThinkingChange,
  onOrbStateChange,
  onNavigate,
}: {
  initialQuestion?: string | null;
  onConsumeInitial?: () => void;
  onThinkingChange?: (thinking: boolean) => void;
  onOrbStateChange?: (state: OrbState) => void;
  onNavigate: (screen: Screen) => void;
}) {
  const reduceMotion = useReducedMotion();
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [canSpeak, setCanSpeak] = useState(false);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceMode, setVoiceMode] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [canListen, setCanListen] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [voiceState, setVoiceState] = useState<
    | "off"
    | "listening"
    | "processing"
    | "speaking"
    | "stopped"
    | "permission-denied"
    | "unsupported"
  >("off");
  const endRef = useRef<HTMLDivElement>(null);
  const consumedQuestionRef = useRef<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const recognitionBaseRef = useRef("");

  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "end",
    });
  }, [turns, loading, reduceMotion]);

  useEffect(() => {
    onThinkingChange?.(loading);
  }, [loading, onThinkingChange]);

  useEffect(() => {
    const state: OrbState = loading
      ? "thinking"
      : listening
        ? "listening"
        : speaking
          ? "speaking"
          : "idle";

    onOrbStateChange?.(state);
    if (loading) setVoiceState("processing");
    else if (listening) setVoiceState("listening");
    else if (speaking) setVoiceState("speaking");
    else if (voiceState === "processing" || voiceState === "listening") setVoiceState("stopped");
  }, [listening, loading, onOrbStateChange, speaking, voiceState]);

  useEffect(() => {
    const speechSupported = typeof window !== "undefined" && "speechSynthesis" in window;
    setCanSpeak(speechSupported);
    setCanListen(Boolean(getSpeechRecognition()));
    if (!speechSupported && !getSpeechRecognition()) setVoiceState("unsupported");

    if (speechSupported) {
      const loadVoices = () => setAvailableVoices(window.speechSynthesis.getVoices());
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    return () => {
      recognitionRef.current?.abort();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  const getPreferredVoice = () => {
    const voices =
      availableVoices.length > 0 ? availableVoices : window.speechSynthesis.getVoices();
    const scoredVoices = voices
      .map((voice) => {
        const name = voice.name.toLowerCase();
        const lang = voice.lang.toLowerCase();
        let score = lang.startsWith("en") ? 10 : -10;

        if (/natural|neural|online|premium/.test(name)) score += 4;
        if (/deep|male|david|george|mark|daniel|alex|fred|thomas|guy/.test(name)) score += 3;
        if (voice.default) score += 1;

        return { voice, score };
      })
      .sort((a, b) => b.score - a.score);

    return scoredVoices[0]?.voice;
  };

  const stopSpeaking = () => {
    if (!canSpeak) return;

    window.speechSynthesis.cancel();
    setSpeaking(false);
    setVoiceState("stopped");
  };

  const speakAnswer = (answer: string) => {
    if (!canSpeak || !answer) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(toSpeechSummary(answer));
    const voice = getPreferredVoice();
    if (voice) utterance.voice = voice;
    utterance.rate = 0.9;
    utterance.pitch = 0.78;
    utterance.volume = 1;
    utterance.onstart = () => {
      setSpeaking(true);
      setVoiceState("speaking");
    };
    utterance.onend = () => {
      setSpeaking(false);
      setVoiceState("stopped");
    };
    utterance.onerror = () => {
      setSpeaking(false);
      setVoiceState("stopped");
    };
    window.speechSynthesis.speak(utterance);
  };

  const toggleVoiceMode = () => {
    if (!canSpeak) {
      setVoiceNotice("Voice output is not supported in this browser.");
      setVoiceState("unsupported");
      return;
    }

    if (voiceMode) {
      setVoiceMode(false);
      stopSpeaking();
      setVoiceState("off");
      return;
    }

    setVoiceMode(true);
    setVoiceState("stopped");
  };

  const toggleListening = () => {
    const SpeechRecognition = getSpeechRecognition();

    if (!SpeechRecognition) {
      setVoiceNotice("Voice input is not supported in this browser.");
      setVoiceState("unsupported");
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      setVoiceState("stopped");
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognitionBaseRef.current = input.trim();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const transcript = Array.from({ length: event.results.length }, (_, index) => {
        const result = event.results[index];
        return result?.[0]?.transcript ?? "";
      })
        .join(" ")
        .trim();

      setInput([recognitionBaseRef.current, transcript].filter(Boolean).join(" "));
    };
    recognition.onend = () => setListening(false);
    recognition.onerror = (event) => {
      setListening(false);
      const denied = event.error === "not-allowed" || event.error === "service-not-allowed";
      setVoiceState(denied ? "permission-denied" : "stopped");
      setVoiceNotice(
        denied
          ? "Microphone permission denied. Text input remains available."
          : "Voice input could not start. Please type your question.",
      );
    };

    try {
      setVoiceNotice(null);
      setListening(true);
      setVoiceState("listening");
      recognition.start();
    } catch {
      setListening(false);
      setVoiceState("stopped");
      setVoiceNotice("Voice input could not start. Please type your question.");
    }
  };

  const submit = async (question: string) => {
    const message = question.trim();
    if (!message || loading) return;

    if (message.length > 500) {
      setError("Please keep your question under 500 characters.");
      return;
    }

    setError(null);
    setInput("");
    setTurns((prev) => [...prev, { id: createId(), role: "user", content: message }]);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = (await response.json()) as ChatResponse;

      if (!response.ok || !data.success) {
        throw new Error(data.answer || fallbackError);
      }

      setTurns((prev) => [
        ...prev,
        {
          id: createId(),
          role: "assistant",
          answer: data.answer,
          sources: data.sources ?? [],
        },
      ]);
      if (voiceMode) speakAnswer(data.answer);
    } catch (err) {
      setError(err instanceof Error ? err.message : fallbackError);
    } finally {
      setLoading(false);
    }
  };

  const voiceStatus =
    voiceNotice ??
    ({
      off: "Voice Off",
      listening: "Listening - transcript appears in the text field.",
      processing: "Processing your question.",
      speaking: "Speaking a short summary of the latest answer.",
      stopped: voiceMode ? "Voice On - ready." : "Stopped",
      "permission-denied": "Permission Denied - use text input instead.",
      unsupported: "Unsupported Browser - text mode is fully available.",
    }[voiceState] as string);

  useEffect(() => {
    if (initialQuestion && consumedQuestionRef.current !== initialQuestion) {
      consumedQuestionRef.current = initialQuestion;
      void submit(initialQuestion);
      onConsumeInitial?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuestion]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-[18rem] flex-1 space-y-5 overflow-y-auto pb-28 pr-1">
        <AnimatePresence initial={false}>
          {turns.map((turn) =>
            turn.role === "user" ? (
              <motion.div
                key={turn.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-end"
              >
                <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                  {turn.content}
                </div>
              </motion.div>
            ) : (
              <AnswerCard
                key={turn.id}
                answer={turn.answer}
                sources={turn.sources}
                onFollowUp={submit}
                onNavigate={onNavigate}
              />
            ),
          )}
        </AnimatePresence>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <Loader2 className="h-4 w-4 animate-spin text-primary" /> Searching Shri's portfolio
            knowledge...
          </motion.div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-4 text-sm text-foreground"
          >
            <p>{error}</p>
            <FallbackActions onNavigate={onNavigate} />
          </div>
        )}

        {turns.length === 0 && !loading && (
          <div className="flex flex-wrap justify-center gap-2">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => submit(prompt)}
                className="rounded-full border border-border bg-card/30 px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="sticky bottom-0 mt-4 border-t border-border/60 bg-background/85 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl">
        <div className="glass flex items-end gap-2 rounded-2xl border border-border p-2 shadow-soft">
          <button
            type="button"
            onClick={toggleListening}
            title={
              canListen
                ? listening
                  ? "Stop listening"
                  : "Start voice input"
                : "Voice input is not supported in this browser"
            }
            aria-label={
              canListen
                ? listening
                  ? "Stop listening"
                  : "Start voice input"
                : "Voice input is not supported in this browser"
            }
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-card/40 transition-colors hover:text-foreground ${
              listening ? "border-primary/60 text-primary" : "text-muted-foreground"
            }`}
          >
            <Mic className="h-4 w-4" />
          </button>
          <textarea
            id="ask-shri-input"
            aria-label="Ask Shri a question"
            value={input}
            maxLength={500}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void submit(input);
              }
            }}
            rows={1}
            placeholder="Ask about Shri's projects, skills, internship, or contact..."
            className="max-h-32 flex-1 resize-none bg-transparent px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={toggleVoiceMode}
            disabled={!canSpeak}
            title={
              canSpeak
                ? voiceMode
                  ? "Turn Deep Assistant voice off"
                  : "Turn Deep Assistant voice on"
                : "Text-to-speech is not available in this browser"
            }
            aria-label={
              voiceMode ? "Turn Deep Assistant voice off" : "Turn Deep Assistant voice on"
            }
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border bg-card/40 transition-colors hover:text-foreground disabled:opacity-40 ${
              voiceMode ? "border-primary/60 text-primary" : "border-border text-muted-foreground"
            }`}
          >
            {voiceMode ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
          {speaking && (
            <button
              type="button"
              onClick={stopSpeaking}
              aria-label="Stop speaking"
              title="Stop speaking"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-primary/50 bg-primary/10 text-primary"
            >
              <Square className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            onClick={() => submit(input)}
            disabled={!input.trim() || loading}
            aria-label="Send"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-primary-foreground shadow-elegant transition-opacity disabled:opacity-40"
            style={{ backgroundImage: "var(--gradient-accent)" }}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ArrowUp className="h-4 w-4" />
            )}
          </button>
        </div>
        <div
          aria-live="polite"
          className="mt-2 flex justify-end gap-3 px-1 text-xs text-muted-foreground"
        >
          <span className="mr-auto">{voiceStatus}</span>
          <span>{input.length}/500</span>
        </div>
      </div>
    </div>
  );
}

function getFollowUps(sources: string[]) {
  const sourceSet = new Set(sources);

  if (sourceSet.has("projects/civicpulse-ai.md")) {
    return [
      "How does duplicate detection work?",
      "How was the map and PDF bundle optimized?",
      "What are the current limitations?",
    ];
  }

  if (sourceSet.has("projects/glassyfire.md")) {
    return [
      "How does the recommendation flow work?",
      "How is payment integrity handled?",
      "What React Native challenges were faced?",
    ];
  }

  if (sourceSet.has("role-fit.md")) {
    return [
      "Which project proves this?",
      "What are Shri's strongest skills for this role?",
      "What should Shri improve for this role?",
    ];
  }

  if (sourceSet.has("experience.md")) {
    return [
      "What did Shri build at E-Sutra?",
      "Which skills did the internship show?",
      "Is Shri suitable for a frontend role?",
    ];
  }

  if (sources.some((source) => source.startsWith("projects/"))) {
    return [
      "Explain the architecture",
      "What challenge did Shri solve?",
      "What are the honest limitations?",
    ];
  }

  return fallbackFollowUps;
}

function getProjectFromSources(sources: string[]) {
  const sourceToSlug: Record<string, string> = {
    "projects/civicpulse-ai.md": "civicpulse-ai",
    "projects/glassyfire.md": "glassyfire",
    "projects/assemble-it.md": "assemble-it",
    "projects/rapify.md": "rapify",
    "projects/banking-finance-rpa.md": "banking-finance-suite",
  };
  const slug = sources.map((source) => sourceToSlug[source]).find(Boolean);

  return projects.find((project) => project.slug === slug);
}

function FallbackActions({ onNavigate }: { onNavigate: (screen: Screen) => void }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onNavigate("recruiter")}
        className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs hover:border-primary/50"
      >
        <BriefcaseBusiness className="h-3.5 w-3.5" /> Recruiter Quick View
      </button>
      <button
        type="button"
        onClick={() => onNavigate("projects")}
        className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs hover:border-primary/50"
      >
        <PanelsTopLeft className="h-3.5 w-3.5" /> View Projects
      </button>
      <a
        href={profile.resumeUrl}
        download
        className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs hover:border-primary/50"
      >
        <Download className="h-3.5 w-3.5" /> Resume
      </a>
      <a
        href={`mailto:${profile.email}`}
        className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs hover:border-primary/50"
      >
        <Mail className="h-3.5 w-3.5" /> Contact Shri
      </a>
    </div>
  );
}

function AnswerCard({
  answer,
  sources,
  onFollowUp,
  onNavigate,
}: {
  answer: string;
  sources: string[];
  onFollowUp: (question: string) => void;
  onNavigate: (screen: Screen) => void;
}) {
  const followUps = getFollowUps(sources);
  const project = getProjectFromSources(sources);
  const hasExperience = sources.includes("experience.md");
  const hasRoleFit = sources.includes("role-fit.md") || sources.includes("recruiter-qa.md");

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="glass rounded-2xl rounded-bl-md border border-border p-5 shadow-soft"
    >
      <div className="prose prose-sm prose-invert max-w-none text-sm leading-relaxed text-foreground/90 [&_a]:text-primary [&_strong]:text-foreground">
        <ReactMarkdown>{answer}</ReactMarkdown>
      </div>

      {sources.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-1.5" aria-label="Answer sources">
          <span className="mr-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Grounded in
          </span>
          {sources.map((source) => (
            <span
              key={source}
              className="rounded-full border border-border bg-background/35 px-2.5 py-1 text-[11px] text-muted-foreground"
            >
              {sourceLabels[source] ?? source.replace(/\.md$/, "")}
            </span>
          ))}
        </div>
      )}

      {(project || hasExperience || hasRoleFit) && (
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Relevant actions">
          {project && (
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/8 px-3 py-1.5 text-xs text-primary"
            >
              <PanelsTopLeft className="h-3.5 w-3.5" /> View Project
            </button>
          )}
          {project?.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
          )}
          {project?.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Live Demo
            </a>
          )}
          {(hasExperience || hasRoleFit) && (
            <button
              type="button"
              onClick={() => onNavigate("recruiter")}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/8 px-3 py-1.5 text-xs text-primary"
            >
              <BriefcaseBusiness className="h-3.5 w-3.5" /> Recruiter Quick View
            </button>
          )}
          {hasExperience && (
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs"
            >
              <Download className="h-3.5 w-3.5" /> Download Resume
            </a>
          )}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2" aria-label="Follow-up questions">
        {followUps.map((question) => (
          <button
            key={question}
            type="button"
            onClick={() => onFollowUp(question)}
            className="rounded-full border border-border bg-card/30 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            {question}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
