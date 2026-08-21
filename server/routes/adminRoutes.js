import express from 'express';
import { StorageService } from '../services/storageService.js';

const router = express.Router();

// Admin metrics & system health
router.get('/metrics', (req, res) => {
  const metrics = StorageService.getMetrics();
  res.json({
    metrics,
    system: {
      nodeVersion: process.version,
      platform: process.platform,
      memoryUsageMb: (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2),
      uptimeSeconds: Math.floor(process.uptime())
    }
  });
});

// Prompt Library
router.get('/prompts', (req, res) => {
  const prompts = StorageService.getPrompts();
  res.json({ prompts });
});

router.post('/prompts', (req, res) => {
  const { title, category, prompt } = req.body;
  if (!title || !prompt) {
    return res.status(400).json({ error: 'Title and prompt text are required' });
  }
  const created = StorageService.createPrompt({ title, category, prompt });
  res.status(201).json(created);
});

router.delete('/prompts/:id', (req, res) => {
  const ok = StorageService.deletePrompt(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Prompt not found' });
  res.json({ success: true });
});

// User settings
router.get('/settings', (req, res) => {
  const settings = StorageService.getUserSettings();
  res.json({ settings });
});

router.patch('/settings', (req, res) => {
  const settings = StorageService.updateUserSettings(req.body);
  res.json({ settings });
});

// Feedback
router.post('/feedback', (req, res) => {
  const { messageId, type, comment } = req.body;
  const entry = StorageService.addFeedback({ messageId, type, comment });
  res.status(201).json(entry);
});

export default router;
