# 🌌 AETHERIS AI OS — Autonomous Intelligence Operating System

> Production-ready, futuristic AI Agent web application and neural workspace powered by Google Gemini 3.5 & 3.6 Flash models, Express backend, React 19, Tailwind CSS, and Server-side Neural Voice Streaming.

---

## ✨ Features Overview

### 1. 🤖 Main AI Chat & Multi-Turn Reasoning
- **Full-Stack Streaming**: Word-by-word Server-Sent Events (SSE) token streaming via Google Gemini 3.5/3.6 Flash.
- **Rich AI Output**: LaTeX Mathematical formulas ($E=mc^2$), GFM Tables, Tasklists, and callout blocks.
- **Syntax Highlighting**: Syntax-highlighted code blocks across 10+ programming languages with Copy, Download, and Run in Sandbox.
- **Collapsible Reasoning**: Chain-of-Thought thinking drawers ("Thought for 2.4s...").
- **Conversation Management**: New Chat, Rename, Pin, Archive, Delete, Search, and Multi-turn history.

### 2. 🎙️ High-Definition Neural Voice Engine
- **Server-Side MP3 Audio Streaming (`/api/tts`)**: Direct, clear, natural human-like voice synthesis that works on 100% of browsers and devices.
- **Continuous Multi-Dialect STT**: Speech recognition supporting Indian English, Hindi, and US English.
- **Hands-Free 2-Way Voice HUD**: Auto-submits on speech pauses, streams AI reasoning, reads answers aloud, and seamlessly resumes listening.
- **Instant Audio Tone Feedback**: Web Audio API melodic chimes on mic start and test.

### 3. ⚡ Autonomous AI Agent Mode
- **6-Stage Visual Execution Pipeline**: `Planning` → `Searching` → `Analyzing` → `Creating` → `Verifying` → `Completed`.
- **Live Tool Log Telemetry**: Real-time inspection of tool inputs, results, and progress indicators.

### 4. 🌐 Deep Web Research & Real Search
- **Live Web Engine**: Real-time queries to search providers and verified web sources.
- **Citation Badges & Footnotes**: Clickable source links, domain verification, and snippet previews.
- **Deep Research Whitepaper Generator**: Multi-query search iterator that synthesizes structured research reports.

### 5. 💻 Interactive Code Assistant & Sandbox
- **Dedicated IDE View**: Split-pane code editor with language switching (JS, TS, Python, HTML/CSS, SQL).
- **Client-Side Live Sandbox**: Isolated execution runner with live console log capture.

### 6. 🎨 AI Visual Concept Studio
- **Prompt Enhancer**: Automatically expands prompts with photographic, cyberpunk, anime, or 3D render styles.
- **Configurable Aspect Ratios**: 1:1 Square, 16:9 Landscape, 9:16 Portrait, 4:3 Standard.
- **Gallery & Remix History**: Instant downloading and prompt remixing.

### 7. 🧠 Persistent User Memory & Workspaces
- **Memory Management**: View, add, delete, clear, and toggle saved memory facts.
- **Project Workspaces**: Create isolated workspaces with custom system instructions and file scopes.
- **Prompt Library**: 24+ curated starter prompts across 8 domains.

---

## 🔒 Security Architecture

> [!IMPORTANT]
> - The Google Gemini API key is stored **server-side only** in `.env` (`GEMINI_API_KEY`) and is **never** bundled or transmitted to client browser JavaScript.
> - All AI requests route through the backend proxy (`/api/chat/stream`, `/api/chat/agent/stream`, `/api/tts`).
> - No secrets or API keys are stored in `localStorage`.

---

## 🚀 Quick Start & Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and provide your Gemini API key:
```bash
cp .env.example .env
```

Make sure `.env` contains:
```env
PORT=3001
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Start Development Servers (Backend + Frontend)
```bash
npm run dev
```
- **Backend API**: `http://localhost:3001`
- **Frontend App**: `http://localhost:3000`

---

## 🌐 Deploying to Vercel

1. Push your repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and import your repo.
3. In **Environment Variables**, add:
   - `GEMINI_API_KEY`: `your_gemini_api_key`
4. Click **Deploy**! The included `vercel.json` and `api/index.js` automatically configure the frontend and serverless API endpoints.
