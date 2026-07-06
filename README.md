# Talk to Shri - AI Portfolio Assistant

## Overview

Talk to Shri is a personal developer portfolio for **Shreyash Chougale** with an AI assistant that answers questions about his resume, skills, projects, internship experience, GitHub, contact information, and role fit.

The assistant uses local markdown knowledge files and the Gemini API through a server-side Next.js API route. It does **not** train a custom model. It is a simple retrieval / RAG-style assistant that selects relevant local portfolio context and asks Gemini to answer from that context.

## Live Demo

Add the deployed portfolio link here:

```text
https://ask-shri.vercel.app/
```

## Features

- Premium dark portfolio UI
- Animated intro loading screen
- Orb-based AI visual identity
- Hero section with project positioning
- Featured projects section
- Resume snapshot section
- Recruiter-focused summary
- Recommended role-fit buttons
- Ask Shri AI assistant
- Local markdown knowledge base
- Gemini-powered answers
- Follow-up question chips
- Voice mode using browser `speechSynthesis`
- Optional browser speech-to-text using the Web Speech API when supported
- Resume download link and static resume PDF support
- GitHub, LinkedIn, and email links
- Mobile-responsive layout

## Tech Stack

### Frontend

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Three.js / React Three Fiber for visual effects

### AI

- Gemini API
- Local markdown knowledge base
- Simple retrieval / RAG-style context selection
- Server-side API route for Gemini requests

### Other

- Static resume PDF support
- Browser `speechSynthesis`
- Web Speech API speech recognition when available in the browser

### Deployment

This project can be deployed on Netlify, Vercel, Render, or other platforms that support Next.js.

## How the AI Assistant Works

The AI assistant does not train a custom model.

Flow:

1. A user asks a question in the Ask Shri chat interface.
2. The app searches local markdown files in `data/knowledge/`.
3. Relevant context is sent from the server-side `/api/chat` route to Gemini.
4. Gemini generates an answer using the provided portfolio context.
5. The frontend displays the answer, returned sources, and follow-up question chips.

The Gemini API key is used only on the server. Store it in `.env.local` as `GEMINI_API_KEY`. Do not use `NEXT_PUBLIC_GEMINI_API_KEY`, because public environment variables are exposed to the browser.

The assistant prompt is designed to avoid hallucination, avoid exaggeration, and answer only from the local portfolio knowledge base. If information is missing, it should say that the detail is not available in Shri's portfolio knowledge base.

## Project Structure

```text
app/
  api/
    chat/                  Server-side Gemini chat route
    ask/                   Additional API route
    interview-questions/   Interview question route
    speak/                 Speech-related route
    transcribe/            Transcription-related route
  globals.css              Global styles
  layout.tsx               App layout
  page.tsx                 Main page entry

src/
  components/
    intro/                 Intro loading screen
    portfolio/             Portfolio app shell
    sections/              Hero, projects, resume, recruiter summary, conversation
    talk-to-shri/          Chat UI and voice controls
    ui/                    Reusable UI components
  hooks/                   Shared React hooks
  integrations/            External integration helpers
  lib/
    knowledge.ts           Markdown knowledge retrieval
    shri.ts                Portfolio data used by UI
    types.ts               Shared TypeScript types
    utils.ts               Utility helpers

data/
  knowledge/               Local markdown knowledge base
    projects/              Project-specific markdown files

public/
  resume/                  Static resume PDF files
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Shri-222/Ask_Shri.git
cd Ask_Shri
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env.local`

```bash
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

### 4. Run the development server

```bash
npm run dev
```

Open the app at:

```text
http://localhost:3000
```

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run format
```

Notes:

- `npm run dev` starts the Next.js development server.
- `npm run build` creates a production build.
- `npm run start` runs the production server after a successful build.
- `npm run lint` runs ESLint.
- `npm run format` formats the project with Prettier.

## Environment Variables

Create `.env.local` in the project root:

```bash
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

Important:

- `.env.local` should not be committed.
- `GEMINI_API_KEY` must remain server-side only.
- Do not create or use `NEXT_PUBLIC_GEMINI_API_KEY`.
- This repository currently does not include a `.env.example` file.

The chat route uses `gemini-2.5-flash` by default if `GEMINI_MODEL` is not set.

## Knowledge Base

The assistant's local knowledge files live in:

```text
data/knowledge/
```

Current knowledge areas include:

- Profile
- Experience
- Skills
- Projects
- Education
- Recruiter Q&A
- Interview answers
- Role fit
- Contact
- Limitations

Project-specific knowledge lives in:

```text
data/knowledge/projects/
```

To update the assistant's knowledge, edit the markdown files in `data/knowledge/`, then rebuild and redeploy the app. The assistant can only answer reliably from the information available in these files.

## Known Limitations

- The assistant depends on Gemini API availability.
- Answers are only as good as the local knowledge files.
- Voice output uses browser `speechSynthesis`, so voice quality depends on the browser and device.
- Browser speech-to-text support depends on the browser.
- No custom voice cloning is included.
- No database or user authentication is included.
- No dynamic resume generation is included.
- The portfolio uses a static or configured resume PDF link.

## Future Improvements

- Better project case study pages
- GitHub repo auto-summary
- Embeddings / vector search
- Admin-only resume tailoring tool
- Better licensed or custom TTS voice
- Analytics for recruiter interactions
- Contact form backend
- More detailed project screenshots

## Author

**Shreyash Chougale**

- GitHub: [Shri-222](https://github.com/Shri-222)
- LinkedIn: [Shreyash-Chougale](https://www.linkedin.com/in/shreyash-chougale-22b276318/)
- Email: [shreyashchougale1308@gmail.com](mailto:shreyashchougale1308@gmail.com)
