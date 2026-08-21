import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'store.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial storage state
const defaultState = {
  conversations: [
    {
      id: 'conv_welcome',
      title: 'Welcome to Aetheris AI OS',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isPinned: true,
      isArchived: false,
      model: 'gemini-2.5-flash',
      mode: 'chat',
      projectId: null,
      messages: [
        {
          id: 'msg_w1',
          role: 'assistant',
          content: `# Welcome to **Aetheris AI OS** 🌌

Your next-generation Autonomous Intelligence Operating System, powered by Google Gemini.

### ✨ What Aetheris can do for you:
- 💬 **Multi-Turn Reasoning & Chat**: Seamless conversation with LaTeX math, rich tables, and GFM formatting.
- ⚡ **Autonomous Agent Mode**: Plan, execute tools, observe feedback, and verify results across a 6-stage cognitive pipeline.
- 🌐 **Deep Research & Web Search**: Real-time web search with source extraction and inline citation footnotes.
- 💻 **Interactive Code Sandbox**: Code assistant supporting 12+ programming languages with live JS/HTML execution.
- 👁️ **Multimodal Vision & Documents**: Upload PDFs, spreadsheets, CSVs, and images for deep extraction and analysis.
- 🎨 **AI Image Generation Studio**: Visual concept creation across multiple styles and aspect ratios.
- 🎙️ **Hands-Free Voice HUD**: Conversational speech-to-text and voice playback.
- 🧠 **Persistent User Memory & Workspaces**: Tailor the AI to your workflows and manage isolated project environments.

*Select an example prompt below or start typing to begin!*`,
          timestamp: new Date().toISOString()
        }
      ]
    }
  ],
  projects: [
    {
      id: 'proj_default',
      name: 'General Intelligence',
      description: 'Default multi-purpose workspace for everyday AI tasks.',
      instructions: 'Provide accurate, well-structured, and helpful insights across various domains.',
      createdAt: new Date().toISOString(),
      files: []
    },
    {
      id: 'proj_coding',
      name: 'Software Engineering & Architecture',
      description: 'System design, code reviews, algorithms, and full-stack development.',
      instructions: 'Act as a Principal Software Engineer. Write clean, production-grade, typed code with clear docstrings and error handling.',
      createdAt: new Date().toISOString(),
      files: []
    }
  ],
  memories: [
    {
      id: 'mem_1',
      text: 'User prefers modern TypeScript, React, and clean architectural separation.',
      createdAt: new Date().toISOString()
    },
    {
      id: 'mem_2',
      text: 'User values concise code with robust error handling and production-readiness.',
      createdAt: new Date().toISOString()
    }
  ],
  prompts: [
    {
      id: 'p_1',
      title: 'Senior Code Architect Review',
      category: 'Coding',
      prompt: 'Review the following code for architectural scalability, security vulnerabilities, edge cases, and performance optimizations. Provide specific refactored snippets.'
    },
    {
      id: 'p_2',
      title: 'Deep Multi-Angle Research',
      category: 'Research',
      prompt: 'Conduct a comprehensive research breakdown on [TOPIC]. Include executive summary, 5 key technical insights, market consensus vs contrarian views, and practical recommendations.'
    },
    {
      id: 'p_3',
      title: 'Explain Complex Topic Simply (Feynman Method)',
      category: 'Study',
      prompt: 'Explain [TOPIC] using intuitive real-world analogies, step-by-step intuition, and zero unnecessary jargon. Conclude with a quick self-test quiz.'
    },
    {
      id: 'p_4',
      title: 'Full-Stack REST API & Database Design',
      category: 'Coding',
      prompt: 'Design a high-throughput REST API and PostgreSQL schema for [USE_CASE]. Include SQL DDL tables, indexes, JWT auth flow, and endpoint specifications.'
    },
    {
      id: 'p_5',
      title: 'Executive Strategic Memo',
      category: 'Business',
      prompt: 'Draft an executive briefing memo outlining strategic options for [SCENARIO]. Structure with: Context, Problem Statement, Strategic Options (Pros/Cons), and Recommended Action Plan.'
    },
    {
      id: 'p_6',
      title: 'Algorithm Optimization & Big-O Analysis',
      category: 'Coding',
      prompt: 'Analyze the time and space complexity of the following algorithm. Optimize it to its theoretical minimum and provide a verified implementation.'
    }
  ],
  userSettings: {
    displayName: 'Aetheris User',
    responseStyle: 'balanced',
    theme: 'dark',
    memoryEnabled: true,
    customInstructions: '',
    defaultModel: 'gemini-2.5-flash',
    temperature: 0.7,
    maxTokens: 4096
  },
  usage: {
    messagesCount: 42,
    filesUploaded: 5,
    agentTasksRun: 8,
    searchesConducted: 14,
    tokensEstimated: 128450
  },
  feedback: []
};

// Load or initialize database
let db = { ...defaultState };

try {
  if (fs.existsSync(DB_FILE)) {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    db = { ...defaultState, ...JSON.parse(raw) };
  } else {
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultState, null, 2));
  }
} catch (err) {
  console.warn('[Storage] Error reading store.json, using default state:', err.message);
}

function saveDb() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  } catch (err) {
    console.error('[Storage] Error saving store.json:', err.message);
  }
}

export const StorageService = {
  // Conversations
  getConversations: (filter = {}) => {
    let list = [...db.conversations];
    if (filter.projectId !== undefined) {
      list = list.filter(c => c.projectId === filter.projectId);
    }
    if (filter.isArchived !== undefined) {
      list = list.filter(c => !!c.isArchived === filter.isArchived);
    }
    return list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  },

  getConversationById: (id) => {
    return db.conversations.find(c => c.id === id);
  },

  createConversation: (data = {}) => {
    const newConv = {
      id: `conv_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      title: data.title || 'New Conversation',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isPinned: false,
      isArchived: false,
      model: data.model || 'gemini-2.5-flash',
      mode: data.mode || 'chat',
      projectId: data.projectId || null,
      messages: data.messages || []
    };
    db.conversations.unshift(newConv);
    saveDb();
    return newConv;
  },

  updateConversation: (id, updates) => {
    const idx = db.conversations.findIndex(c => c.id === id);
    if (idx !== -1) {
      db.conversations[idx] = {
        ...db.conversations[idx],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      saveDb();
      return db.conversations[idx];
    }
    return null;
  },

  deleteConversation: (id) => {
    const idx = db.conversations.findIndex(c => c.id === id);
    if (idx !== -1) {
      db.conversations.splice(idx, 1);
      saveDb();
      return true;
    }
    return false;
  },

  addMessageToConversation: (convId, message) => {
    const conv = db.conversations.find(c => c.id === convId);
    if (conv) {
      const msg = {
        id: message.id || `msg_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
        role: message.role,
        content: message.content,
        timestamp: new Date().toISOString(),
        sources: message.sources || undefined,
        reasoning: message.reasoning || undefined,
        agentSteps: message.agentSteps || undefined,
        files: message.files || undefined,
        model: message.model || undefined
      };
      conv.messages.push(msg);
      conv.updatedAt = new Date().toISOString();
      if (conv.messages.length === 2 && conv.title === 'New Conversation' && message.role === 'user') {
        conv.title = message.content.slice(0, 45).replace(/\n/g, ' ') + (message.content.length > 45 ? '...' : '');
      }
      db.usage.messagesCount += 1;
      saveDb();
      return msg;
    }
    return null;
  },

  // Projects
  getProjects: () => db.projects,
  getProjectById: (id) => db.projects.find(p => p.id === id),
  createProject: (project) => {
    const newProj = {
      id: `proj_${Date.now()}`,
      name: project.name || 'Untitled Project',
      description: project.description || '',
      instructions: project.instructions || '',
      createdAt: new Date().toISOString(),
      files: project.files || []
    };
    db.projects.push(newProj);
    saveDb();
    return newProj;
  },
  updateProject: (id, updates) => {
    const idx = db.projects.findIndex(p => p.id === id);
    if (idx !== -1) {
      db.projects[idx] = { ...db.projects[idx], ...updates };
      saveDb();
      return db.projects[idx];
    }
    return null;
  },
  deleteProject: (id) => {
    const idx = db.projects.findIndex(p => p.id === id);
    if (idx !== -1) {
      db.projects.splice(idx, 1);
      saveDb();
      return true;
    }
    return false;
  },

  // Memories
  getMemories: () => db.memories,
  addMemory: (text) => {
    const mem = {
      id: `mem_${Date.now()}`,
      text: text.trim(),
      createdAt: new Date().toISOString()
    };
    db.memories.push(mem);
    saveDb();
    return mem;
  },
  deleteMemory: (id) => {
    const idx = db.memories.findIndex(m => m.id === id);
    if (idx !== -1) {
      db.memories.splice(idx, 1);
      saveDb();
      return true;
    }
    return false;
  },
  clearMemories: () => {
    db.memories = [];
    saveDb();
    return true;
  },

  // Prompts
  getPrompts: () => db.prompts,
  createPrompt: (prompt) => {
    const newPrompt = {
      id: `p_${Date.now()}`,
      title: prompt.title,
      category: prompt.category || 'General',
      prompt: prompt.prompt
    };
    db.prompts.push(newPrompt);
    saveDb();
    return newPrompt;
  },
  deletePrompt: (id) => {
    const idx = db.prompts.findIndex(p => p.id === id);
    if (idx !== -1) {
      db.prompts.splice(idx, 1);
      saveDb();
      return true;
    }
    return false;
  },

  // Settings
  getUserSettings: () => db.userSettings,
  updateUserSettings: (updates) => {
    db.userSettings = { ...db.userSettings, ...updates };
    saveDb();
    return db.userSettings;
  },

  // Usage & Admin
  getUsage: () => db.usage,
  incrementUsage: (key, amount = 1) => {
    if (db.usage[key] !== undefined) {
      db.usage[key] += amount;
      saveDb();
    }
  },
  addFeedback: (fb) => {
    const entry = {
      id: `fb_${Date.now()}`,
      ...fb,
      createdAt: new Date().toISOString()
    };
    db.feedback.push(entry);
    saveDb();
    return entry;
  },
  getFeedback: () => db.feedback,
  getMetrics: () => {
    return {
      activeUsers: 1,
      totalConversations: db.conversations.length,
      totalMessages: db.usage.messagesCount,
      agentTasksRun: db.usage.agentTasksRun,
      searchesConducted: db.usage.searchesConducted,
      tokensEstimated: db.usage.tokensEstimated,
      apiHealth: 'optimal',
      rateLimitsStatus: 'healthy',
      geminiStatus: 'operational',
      uptime: process.uptime()
    };
  }
};
