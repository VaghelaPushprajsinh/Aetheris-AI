import express from 'express';
import { AVAILABLE_MODELS, RESPONSE_STYLES } from '../config/models.js';

const router = express.Router();

router.get('/', (req, res) => {
  const isKeyConfigured = Boolean(process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.includes('your_key_here'));
  res.json({
    models: AVAILABLE_MODELS,
    responseStyles: RESPONSE_STYLES,
    geminiStatus: isKeyConfigured ? 'connected' : 'unconfigured',
    defaultModel: 'gemini-2.5-flash'
  });
});

export default router;
