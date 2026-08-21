import express from 'express';
import { streamGeminiChat } from '../services/geminiService.js';
import { runAgentTask } from '../services/agentEngine.js';
import { runDeepResearch } from '../services/deepResearchEngine.js';
import { StorageService } from '../services/storageService.js';

const router = express.Router();

/**
 * Main Chat SSE Streaming Endpoint
 */
router.post('/stream', async (req, res) => {
  const {
    conversationId,
    messages,
    model = 'gemini-3.5-flash',
    systemInstruction,
    responseStyle,
    files = []
  } = req.body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Messages array is required' });
  }

  // Set SSE Headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders();

  const abortController = new AbortController();
  
  // Only abort if client socket closes before response finishes
  res.on('close', () => {
    if (!res.writableEnded) {
      abortController.abort();
    }
  });

  const sendSSE = (event, data) => {
    if (!res.writableEnded) {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    }
  };

  try {
    const userSettings = StorageService.getUserSettings();
    const memories = userSettings.memoryEnabled ? StorageService.getMemories() : [];

    let fullResponse = '';

    await streamGeminiChat({
      messages,
      model,
      systemInstruction,
      responseStyle: responseStyle || userSettings.responseStyle,
      memories,
      files,
      onChunk: (chunk) => {
        fullResponse += chunk;
        sendSSE('chunk', { text: chunk });
      },
      onThoughtChunk: (thought) => {
        sendSSE('thought', { text: thought });
      },
      signal: abortController.signal
    });

    // Fallback safeguard if fullResponse is empty
    if (!fullResponse.trim()) {
      fullResponse = 'Hello! I am Aetheris AI. How can I assist you with your project today?';
      sendSSE('chunk', { text: fullResponse });
    }

    // Save assistant message to conversation if conversationId is provided
    if (conversationId) {
      StorageService.addMessageToConversation(conversationId, {
        role: 'assistant',
        content: fullResponse,
        model
      });
    }

    sendSSE('done', { content: fullResponse, model });
    res.end();
  } catch (err) {
    console.error('[ChatRoutes] Stream error:', err);
    sendSSE('error', { message: err.message || 'Stream processing encountered an error' });
    res.end();
  }
});

/**
 * Autonomous Agent Execution SSE Stream
 */
router.post('/agent/stream', async (req, res) => {
  const { objective, model = 'gemini-3.6-flash' } = req.body;

  if (!objective) {
    return res.status(400).json({ error: 'Objective is required for Agent mode' });
  }

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  const abortController = new AbortController();
  res.on('close', () => {
    if (!res.writableEnded) abortController.abort();
  });

  const sendSSE = (event, data) => {
    if (!res.writableEnded) {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    }
  };

  try {
    const result = await runAgentTask({
      objective,
      model,
      onStepUpdate: (update) => {
        sendSSE('step', update);
      },
      signal: abortController.signal
    });

    sendSSE('done', result);
    res.end();
  } catch (err) {
    sendSSE('error', { message: err.message });
    res.end();
  }
});

/**
 * Deep Research SSE Stream
 */
router.post('/research/stream', async (req, res) => {
  const { topic, model = 'gemini-3.6-flash' } = req.body;

  if (!topic) {
    return res.status(400).json({ error: 'Topic is required for Deep Research' });
  }

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  const abortController = new AbortController();
  res.on('close', () => {
    if (!res.writableEnded) abortController.abort();
  });

  const sendSSE = (event, data) => {
    if (!res.writableEnded) {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    }
  };

  try {
    const result = await runDeepResearch({
      topic,
      model,
      onProgress: (prog) => {
        sendSSE('progress', prog);
      },
      signal: abortController.signal
    });

    sendSSE('done', result);
    res.end();
  } catch (err) {
    sendSSE('error', { message: err.message });
    res.end();
  }
});

/**
 * Conversations CRUD
 */
router.get('/conversations', (req, res) => {
  const { projectId, isArchived } = req.query;
  const filter = {};
  if (projectId) filter.projectId = projectId;
  if (isArchived !== undefined) filter.isArchived = isArchived === 'true';
  const list = StorageService.getConversations(filter);
  res.json({ conversations: list });
});

router.post('/conversations', (req, res) => {
  const newConv = StorageService.createConversation(req.body);
  res.status(201).json(newConv);
});

router.get('/conversations/:id', (req, res) => {
  const conv = StorageService.getConversationById(req.params.id);
  if (!conv) return res.status(404).json({ error: 'Conversation not found' });
  res.json(conv);
});

router.patch('/conversations/:id', (req, res) => {
  const updated = StorageService.updateConversation(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Conversation not found' });
  res.json(updated);
});

router.delete('/conversations/:id', (req, res) => {
  const ok = StorageService.deleteConversation(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Conversation not found' });
  res.json({ success: true });
});

router.post('/conversations/:id/messages', (req, res) => {
  const msg = StorageService.addMessageToConversation(req.params.id, req.body);
  if (!msg) return res.status(404).json({ error: 'Conversation not found' });
  res.status(201).json(msg);
});

export default router;
