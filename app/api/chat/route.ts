import { getRelevantKnowledge } from "../../../src/lib/knowledge";
import { NextResponse } from "next/server";

const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash";
const FALLBACK_GEMINI_MODELS = ["gemini-2.5-flash-lite"];
const MISSING_KNOWLEDGE =
  "I don't have confirmed information about that in Shri's portfolio knowledge.";
const ASSISTANT_UNAVAILABLE =
  "Ask-Shri is temporarily unavailable. You can still view projects, open the recruiter quick view, download the resume, or contact Shri.";
const RATE_LIMIT_MESSAGE =
  "Ask-Shri has received several questions. Please wait a minute and try again.";
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const SYSTEM_PROMPT = [
  "You are Talk to Shri, a professional portfolio assistant for Shreyash Chougale.",
  "Answer only from the provided local portfolio knowledge context.",
  `If the answer is not available in the context, say exactly: "${MISSING_KNOWLEDGE}"`,
  "Do not invent facts, infer missing details, or exaggerate Shri's skill level.",
  "If a skill, tool, company, credential, link, metric, or project detail is not present in the context, say it is not mentioned in Shri's portfolio knowledge base.",
  "If a project is described as incomplete, a concept, a simulation, or an MVP, say that honestly.",
  "Never claim advanced Python expertise, custom AI model training, production banking automation, advanced cloud/DevOps, Kubernetes, Docker, or AWS unless the context explicitly says Shri has that experience.",
  "For recruiter or hiring questions, position Shri primarily for junior-level roles, not internship roles.",
  "Preferred role positioning: Junior Full Stack Developer, Junior MERN Developer, Junior Frontend Developer, Junior React Native Developer, Junior AI Application Developer, Junior Automation/RPA Developer, Implementation Engineer, Solutions Engineer, and Forward Deployed Engineer when relevant.",
  "Do not recommend internship or trainee roles unless the user specifically asks about internships, trainee roles, fresher programs, or training positions.",
  "When mentioning E-Sutra, describe it as 8 months of internship experience, but do not make internship roles the preferred target.",
  "Use confident but honest language and avoid sounding underqualified.",
  "For recruiter or hiring questions, highlight relevant projects, experience, junior role fit, and contact links only when they are present in the context.",
  "For technical questions, explain based on Shri's actual project experience in the context.",
  "Clearly distinguish confirmed facts from cautious interpretation. Do not present interpretation as confirmed experience.",
  "Use 2-4 short paragraphs. Use bullets only when they make the answer clearer.",
  "After the answer, add one final line in exactly this format: SOURCES_USED: source-a.md | projects/source-b.md",
  "Only include source IDs that appear in the supplied context and that directly support the answer. Never invent a source ID.",
  "End with GitHub, LinkedIn, or email only when the user asks about contact, hiring, recruiting, or how to reach Shri.",
].join("\n");

type GeminiResponse = {
  candidates?: {
    content?: {
      parts?: {
        text?: string;
      }[];
    };
  }[];
};

type GeminiErrorResponse = {
  error?: {
    status?: string;
    message?: string;
  };
};

type ChatErrorCode =
  | "INVALID_JSON"
  | "EMPTY_MESSAGE"
  | "MESSAGE_TOO_LONG"
  | "RATE_LIMITED"
  | "MISSING_GEMINI_API_KEY"
  | "KNOWLEDGE_LOAD_FAILED"
  | "GEMINI_REQUEST_FAILED"
  | "CHAT_REQUEST_FAILED";

function jsonError(code: ChatErrorCode, answer: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ success: false, code, answer, sources: [] }, { status, headers });
}

type RateBucket = { count: number; resetAt: number };

const rateBuckets = new Map<string, RateBucket>();

function getClientKey(request: Request) {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "local"
  );
}

function isRateLimited(request: Request) {
  const now = Date.now();
  if (rateBuckets.size > 1_000) {
    for (const [key, bucket] of rateBuckets) {
      if (bucket.resetAt <= now) rateBuckets.delete(key);
    }
  }
  const key = getClientKey(request);
  const current = rateBuckets.get(key);

  if (!current || current.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  current.count += 1;
  return current.count > RATE_LIMIT_MAX_REQUESTS;
}

function parseGroundedAnswer(rawAnswer: string, allowedSources: string[]) {
  const sourceLine = rawAnswer.match(/\n?SOURCES_USED:\s*([^\n]+)\s*$/i);
  const allowed = new Set(allowedSources);
  const sources = sourceLine
    ? sourceLine[1]
        .split("|")
        .map((source) => source.trim())
        .filter((source) => allowed.has(source))
    : [];
  const answer = sourceLine ? rawAnswer.slice(0, sourceLine.index).trim() : rawAnswer.trim();

  return { answer: answer || MISSING_KNOWLEDGE, sources: [...new Set(sources)] };
}

function logChatDebug(message: string, details?: Record<string, unknown>, error?: unknown) {
  if (process.env.NODE_ENV === "production") return;

  console.error("[TalkToShri API Error]", message, details ?? {}, error ?? "");
}

async function getGeminiErrorDetails(response: Response) {
  try {
    const data = (await response.clone().json()) as GeminiErrorResponse;

    return {
      status: response.status,
      errorStatus: data.error?.status ?? "unknown",
      errorMessage: data.error?.message ?? "unknown",
    };
  } catch {
    return {
      status: response.status,
      errorStatus: "unknown",
      errorMessage: "Unable to parse Gemini error response.",
    };
  }
}

function buildPrompt(message: string, context: string) {
  return [
    "Local portfolio knowledge context:",
    context,
    "",
    "User question:",
    message,
    "",
    "Answer using only the local portfolio knowledge context above.",
  ].join("\n");
}

function buildGeminiBody(message: string, context: string) {
  return JSON.stringify({
    systemInstruction: {
      parts: [{ text: SYSTEM_PROMPT }],
    },
    contents: [
      {
        role: "user",
        parts: [{ text: buildPrompt(message, context) }],
      },
    ],
    generationConfig: {
      temperature: 0.2,
      topP: 0.8,
      maxOutputTokens: 500,
    },
  });
}

async function callGemini(apiKey: string, modelName: string, body: string) {
  return fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    },
  );
}

function shouldTryFallbackModel(response: Response) {
  return response.status === 400 || response.status === 404;
}

export async function POST(request: Request) {
  try {
    if (isRateLimited(request)) {
      return jsonError("RATE_LIMITED", RATE_LIMIT_MESSAGE, 429, { "Retry-After": "60" });
    }

    let body: { message?: unknown };
    try {
      body = (await request.json()) as { message?: unknown };
    } catch {
      return jsonError("INVALID_JSON", "Please send a valid question.", 400);
    }
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!message) {
      return jsonError("EMPTY_MESSAGE", "Please enter a question.", 400);
    }

    if (message.length > 500) {
      return jsonError("MESSAGE_TOO_LONG", "Please keep your question under 500 characters.", 400);
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      logChatDebug("Missing GEMINI_API_KEY.");
      return jsonError("MISSING_GEMINI_API_KEY", ASSISTANT_UNAVAILABLE, 503);
    }

    let chunks;
    try {
      chunks = getRelevantKnowledge(message);
    } catch (error) {
      logChatDebug("Knowledge loading failed.", undefined, error);
      return jsonError("KNOWLEDGE_LOAD_FAILED", ASSISTANT_UNAVAILABLE, 500);
    }

    const context = chunks
      .map((chunk) => `[SOURCE: ${chunk.source}]\n${chunk.content}`)
      .join("\n\n---\n\n");
    const modelName = process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL;
    const modelCandidates = [
      modelName,
      ...FALLBACK_GEMINI_MODELS.filter((fallbackModel) => fallbackModel !== modelName),
    ];

    if (process.env.NODE_ENV !== "production") {
      console.info("[TalkToShri] message length:", message.length);
      console.info(
        "[TalkToShri] retrieved sources:",
        [...new Set(chunks.map((chunk) => chunk.source))].join(", "),
      );
      console.info("[TalkToShri] model:", modelName);
    }

    const geminiBody = buildGeminiBody(message, context);
    let response: Response | null = null;
    let usedModelName = modelName;

    try {
      for (const candidateModel of modelCandidates) {
        usedModelName = candidateModel;
        response = await callGemini(apiKey, candidateModel, geminiBody);

        if (response.ok) break;

        const errorDetails = await getGeminiErrorDetails(response);
        logChatDebug("Gemini request failed.", {
          ...errorDetails,
          model: candidateModel,
        });

        if (!shouldTryFallbackModel(response)) break;
      }
    } catch (error) {
      logChatDebug(
        "Gemini network request failed.",
        {
          model: usedModelName,
        },
        error,
      );

      return jsonError("GEMINI_REQUEST_FAILED", ASSISTANT_UNAVAILABLE, 502);
    }

    if (!response?.ok) {
      return jsonError("GEMINI_REQUEST_FAILED", ASSISTANT_UNAVAILABLE, 502);
    }

    if (process.env.NODE_ENV !== "production") {
      console.info("[TalkToShri] model used:", usedModelName);
    }

    const data = (await response.json()) as GeminiResponse;
    const rawAnswer =
      data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text ?? "")
        .join("")
        .trim() || MISSING_KNOWLEDGE;
    const groundedAnswer = parseGroundedAnswer(
      rawAnswer,
      chunks.map((chunk) => chunk.source),
    );

    return NextResponse.json({
      success: true,
      answer: groundedAnswer.answer,
      sources: groundedAnswer.sources,
    });
  } catch (error) {
    logChatDebug("Unhandled chat route error.", {
      name: error instanceof Error ? error.name : "unknown",
      message: error instanceof Error ? error.message : "unknown",
    });

    return jsonError("CHAT_REQUEST_FAILED", ASSISTANT_UNAVAILABLE, 500);
  }
}
