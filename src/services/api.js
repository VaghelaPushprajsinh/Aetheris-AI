/**
 * Frontend API Client
 * Connects to the Express backend (/api) with full Server-Sent Events (SSE) streaming support.
 */

const API_BASE = '/api';

export const ApiService = {
  // Models & System Health
  getModels: async () => {
    const res = await fetch(`${API_BASE}/models`);
    return res.json();
  },

  getHealth: async () => {
    const res = await fetch(`${API_BASE}/health`);
    return res.json();
  },

  // Conversations
  getConversations: async (filter = {}) => {
    const params = new URLSearchParams();
    if (filter.projectId) params.append('projectId', filter.projectId);
    if (filter.isArchived !== undefined) params.append('isArchived', filter.isArchived);
    const res = await fetch(`${API_BASE}/chat/conversations?${params.toString()}`);
    return res.json();
  },

  getConversation: async (id) => {
    const res = await fetch(`${API_BASE}/chat/conversations/${id}`);
    return res.json();
  },

  createConversation: async (data) => {
    const res = await fetch(`${API_BASE}/chat/conversations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  updateConversation: async (id, updates) => {
    const res = await fetch(`${API_BASE}/chat/conversations/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return res.json();
  },

  deleteConversation: async (id) => {
    const res = await fetch(`${API_BASE}/chat/conversations/${id}`, {
      method: 'DELETE'
    });
    return res.json();
  },

  addMessage: async (convId, message) => {
    const res = await fetch(`${API_BASE}/chat/conversations/${convId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message)
    });
    return res.json();
  },

  // SSE Chat Stream
  streamChat: async ({
    conversationId,
    messages,
    model,
    systemInstruction,
    responseStyle,
    files,
    onChunk,
    onThought,
    onDone,
    onError,
    signal
  }) => {
    try {
      const response = await fetch(`${API_BASE}/chat/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId,
          messages,
          model,
          systemInstruction,
          responseStyle,
          files
        }),
        signal
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({ error: 'Streaming request failed' }));
        throw new Error(errJson.error || `HTTP error ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let currentEvent = 'chunk';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('event:')) {
            currentEvent = trimmed.replace(/^event:\s*/, '').trim();
          } else if (trimmed.startsWith('data:')) {
            const dataStr = trimmed.replace(/^data:\s*/, '').trim();
            try {
              const parsed = JSON.parse(dataStr);
              if (currentEvent === 'chunk') {
                if (parsed.text && onChunk) onChunk(parsed.text);
              } else if (currentEvent === 'thought') {
                if (parsed.text && onThought) onThought(parsed.text);
              } else if (currentEvent === 'done') {
                if (onDone) onDone(parsed);
              } else if (currentEvent === 'error') {
                if (onError) onError(new Error(parsed.message));
              }
            } catch (e) {}
          }
        }
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        if (onError) onError(err);
      }
    }
  },

  // SSE Agent Stream
  streamAgent: async ({ objective, model, onStep, onDone, onError, signal }) => {
    try {
      const response = await fetch(`${API_BASE}/chat/agent/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ objective, model }),
        signal
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let currentEvent = 'step';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('event:')) {
            currentEvent = trimmed.replace(/^event:\s*/, '').trim();
          } else if (trimmed.startsWith('data:')) {
            const dataStr = trimmed.replace(/^data:\s*/, '').trim();
            try {
              const parsed = JSON.parse(dataStr);
              if (currentEvent === 'step') {
                if (onStep) onStep(parsed);
              } else if (currentEvent === 'done') {
                if (onDone) onDone(parsed);
              } else if (currentEvent === 'error') {
                if (onError) onError(new Error(parsed.message));
              }
            } catch (e) {}
          }
        }
      }
    } catch (err) {
      if (err.name !== 'AbortError' && onError) onError(err);
    }
  },

  // SSE Deep Research Stream
  streamResearch: async ({ topic, model, onProgress, onDone, onError, signal }) => {
    try {
      const response = await fetch(`${API_BASE}/chat/research/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, model }),
        signal
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let currentEvent = 'progress';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('event:')) {
            currentEvent = trimmed.replace(/^event:\s*/, '').trim();
          } else if (trimmed.startsWith('data:')) {
            const dataStr = trimmed.replace(/^data:\s*/, '').trim();
            try {
              const parsed = JSON.parse(dataStr);
              if (currentEvent === 'progress') {
                if (onProgress) onProgress(parsed);
              } else if (currentEvent === 'done') {
                if (onDone) onDone(parsed);
              } else if (currentEvent === 'error') {
                if (onError) onError(new Error(parsed.message));
              }
            } catch (e) {}
          }
        }
      }
    } catch (err) {
      if (err.name !== 'AbortError' && onError) onError(err);
    }
  },

  // File Upload
  uploadFile: async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch(`${API_BASE}/files/upload`, {
      method: 'POST',
      body: formData
    });
    return res.json();
  },

  // AI Image Generation
  generateImage: async ({ prompt, style, aspectRatio }) => {
    const res = await fetch(`${API_BASE}/images/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, style, aspectRatio })
    });
    return res.json();
  },

  getImageHistory: async () => {
    const res = await fetch(`${API_BASE}/images/history`);
    return res.json();
  },

  // Memories
  getMemories: async () => {
    const res = await fetch(`${API_BASE}/memory`);
    return res.json();
  },

  addMemory: async (text) => {
    const res = await fetch(`${API_BASE}/memory`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    return res.json();
  },

  deleteMemory: async (id) => {
    const res = await fetch(`${API_BASE}/memory/${id}`, { method: 'DELETE' });
    return res.json();
  },

  clearMemories: async () => {
    const res = await fetch(`${API_BASE}/memory`, { method: 'DELETE' });
    return res.json();
  },

  toggleMemory: async (enabled) => {
    const res = await fetch(`${API_BASE}/memory/toggle`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled })
    });
    return res.json();
  },

  // Projects
  getProjects: async () => {
    const res = await fetch(`${API_BASE}/projects`);
    return res.json();
  },

  createProject: async (data) => {
    const res = await fetch(`${API_BASE}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  deleteProject: async (id) => {
    const res = await fetch(`${API_BASE}/projects/${id}`, { method: 'DELETE' });
    return res.json();
  },

  // Prompts & Settings
  getPrompts: async () => {
    const res = await fetch(`${API_BASE}/admin/prompts`);
    return res.json();
  },

  createPrompt: async (data) => {
    const res = await fetch(`${API_BASE}/admin/prompts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  deletePrompt: async (id) => {
    const res = await fetch(`${API_BASE}/admin/prompts/${id}`, { method: 'DELETE' });
    return res.json();
  },

  getSettings: async () => {
    const res = await fetch(`${API_BASE}/admin/settings`);
    return res.json();
  },

  updateSettings: async (settings) => {
    const res = await fetch(`${API_BASE}/admin/settings`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings)
    });
    return res.json();
  },

  // Metrics & Feedback
  getMetrics: async () => {
    const res = await fetch(`${API_BASE}/admin/metrics`);
    return res.json();
  },

  sendFeedback: async (feedback) => {
    const res = await fetch(`${API_BASE}/admin/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(feedback)
    });
    return res.json();
  }
};
