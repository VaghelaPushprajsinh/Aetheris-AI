import express from 'express';
import { StorageService } from '../services/storageService.js';

const router = express.Router();

router.get('/', (req, res) => {
  const memories = StorageService.getMemories();
  const settings = StorageService.getUserSettings();
  res.json({
    memories,
    memoryEnabled: settings.memoryEnabled
  });
});

router.post('/', (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'Memory text is required' });
  }
  const memory = StorageService.addMemory(text);
  res.status(201).json(memory);
});

router.delete('/:id', (req, res) => {
  const ok = StorageService.deleteMemory(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Memory not found' });
  res.json({ success: true });
});

router.delete('/', (req, res) => {
  StorageService.clearMemories();
  res.json({ success: true, message: 'All memories cleared' });
});

router.patch('/toggle', (req, res) => {
  const { enabled } = req.body;
  const settings = StorageService.updateUserSettings({ memoryEnabled: Boolean(enabled) });
  res.json({ success: true, memoryEnabled: settings.memoryEnabled });
});

export default router;
