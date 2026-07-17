import fs from "node:fs";
import path from "node:path";

export type KnowledgeResult = {
  source: string;
  content: string;
  score: number;
};

type KnowledgeChunk = {
  source: string;
  content: string;
  normalized: string;
  normalizedSource: string;
};

export type KnowledgeDebugInfo = {
  fileCount: number;
  chunkCount: number;
  sources: string[];
};

const KNOWLEDGE_DIR = path.join(process.cwd(), "data", "knowledge");
const GENERAL_PROFILE_SOURCE = "profile.md";
const IMPORTANT_TERMS = [
  "civicpulse",
  "civicpulse ai",
  "vibe2ship",
  "rapify",
  "spotify",
  "banking",
  "finance",
  "banking finance suite",
  "glassyfire",
  "assemble-it",
  "assemble",
  "study notion",
  "study-notion",
  "python",
  "kubernetes",
  "docker",
  "aws",
  "react native",
  "next.js",
  "nextjs",
  "react.js",
  "react",
  "node.js",
  "express.js",
  "mongodb",
  "firebase",
  "firestore",
  "gemini",
  "gemini api",
  "ai models",
  "model training",
  "trained ai models",
  "razorpay",
  "leaflet",
  "openstreetmap",
  "power automate",
  "power automate desktop",
  "rpa",
  "production banking automation",
  "recruiter",
  "interview",
  "role fit",
  "limitations",
  "internship",
  "e-sutra",
  "education",
  "github",
  "linkedin",
  "email",
  "contact",
];

let cachedChunks: KnowledgeChunk[] | null = null;
let cachedSources: string[] | null = null;

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(text: string) {
  return normalize(text)
    .split(" ")
    .filter((token) => token.length > 1);
}

function splitMarkdown(content: string) {
  const sections = content
    .split(/\n(?=#{1,3}\s)/g)
    .map((section) => section.trim())
    .filter(Boolean);

  if (sections.length > 1) return sections;

  return content
    .split(/\n{2,}/g)
    .map((section) => section.trim())
    .filter(Boolean);
}

function listMarkdownFiles(dir: string, baseDir = KNOWLEDGE_DIR): string[] {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        return listMarkdownFiles(fullPath, baseDir);
      }

      if (!entry.isFile() || !entry.name.endsWith(".md")) {
        return [];
      }

      return path.relative(baseDir, fullPath).replaceAll(path.sep, "/");
    })
    .sort();
}

function loadKnowledgeChunks(): KnowledgeChunk[] {
  if (cachedChunks) return cachedChunks;

  if (!fs.existsSync(KNOWLEDGE_DIR)) {
    cachedSources = [];
    cachedChunks = [];

    if (process.env.NODE_ENV !== "production") {
      console.warn(`[TalkToShri] Knowledge directory not found: ${KNOWLEDGE_DIR}`);
    }

    return cachedChunks;
  }

  const files = listMarkdownFiles(KNOWLEDGE_DIR);
  cachedSources = files;

  if (files.length === 0 && process.env.NODE_ENV !== "production") {
    console.warn(`[TalkToShri] No markdown files found in ${KNOWLEDGE_DIR}`);
  }

  cachedChunks = files.flatMap((source) => {
    const content = fs.readFileSync(path.join(KNOWLEDGE_DIR, source), "utf8");
    return splitMarkdown(content).map((chunk) => ({
      source,
      content: chunk,
      normalized: normalize(chunk),
      normalizedSource: normalize(source),
    }));
  });

  if (process.env.NODE_ENV !== "production") {
    console.info(`[TalkToShri] files loaded: ${files.length}`);
    console.info(`[TalkToShri] searchable chunks: ${cachedChunks.length}`);
  }

  return cachedChunks;
}

function scoreChunk(question: string, chunk: KnowledgeChunk) {
  const normalizedQuestion = normalize(question);
  const questionTokens = new Set(tokenize(question));
  let score = 0;

  for (const token of questionTokens) {
    if (chunk.normalized.includes(token)) score += token.length > 4 ? 2 : 1;
    if (chunk.normalizedSource.includes(token)) score += token.length > 4 ? 4 : 1;
  }

  for (const term of IMPORTANT_TERMS) {
    const normalizedTerm = normalize(term);
    if (normalizedQuestion.includes(normalizedTerm) && chunk.normalized.includes(normalizedTerm)) {
      score += 8;
    }
    if (
      normalizedQuestion.includes(normalizedTerm) &&
      chunk.normalizedSource.includes(normalizedTerm)
    ) {
      score += 10;
    }
  }

  if (chunk.normalized.includes(normalizedQuestion)) score += 12;

  return score;
}

export function getRelevantKnowledge(question: string): KnowledgeResult[] {
  const chunks = loadKnowledgeChunks();
  const scoredChunks = chunks
    .map((chunk) => ({
      source: chunk.source,
      content: chunk.content,
      score: scoreChunk(question, chunk),
    }))
    .filter((chunk) => chunk.score > 0)
    .sort((a, b) => b.score - a.score);

  const sourceCounts = new Map<string, number>();
  const scored: KnowledgeResult[] = [];

  for (const chunk of scoredChunks) {
    const currentCount = sourceCounts.get(chunk.source) ?? 0;

    if (currentCount >= 2) continue;

    scored.push(chunk);
    sourceCounts.set(chunk.source, currentCount + 1);

    if (scored.length === 5) break;
  }

  if (scored.length > 0) return scored;

  const profileChunk = chunks.find((chunk) => chunk.source === GENERAL_PROFILE_SOURCE) ?? chunks[0];

  return profileChunk
    ? [
        {
          source: profileChunk.source,
          content: profileChunk.content,
          score: 0,
        },
      ]
    : [];
}

export function getKnowledgeDebugInfo(): KnowledgeDebugInfo {
  const chunks = loadKnowledgeChunks();

  return {
    fileCount: cachedSources?.length ?? 0,
    chunkCount: chunks.length,
    sources: cachedSources ?? [],
  };
}
