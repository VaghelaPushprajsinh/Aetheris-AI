import express from 'express';
import { generateAIImage } from '../services/tools/imageGenTool.js';

const router = express.Router();

// In-memory gallery history
const generatedImages = [];

router.post('/generate', async (req, res) => {
  const { prompt, style = 'photorealistic', aspectRatio = '1:1' } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required for image generation' });
  }

  try {
    const image = await generateAIImage({
      prompt,
      style,
      aspectRatio,
      apiKey: process.env.GEMINI_API_KEY
    });

    generatedImages.unshift(image);
    if (generatedImages.length > 50) generatedImages.pop();

    res.json({
      success: true,
      image
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

router.get('/history', (req, res) => {
  res.json({
    images: generatedImages
  });
});

export default router;
