import express from 'express';

const router = express.Router();

function cleanTextForSpeech(text = '') {
  return text
    .replace(/```[\s\S]*?```/g, 'Code implementation provided.')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[*#_~>]/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Server-Side Human Neural Text-To-Speech Stream
 * Returns direct MP3 audio stream playable on 100% of browsers via HTML5 Audio.
 */
router.get('/', async (req, res) => {
  try {
    const rawText = req.query.text || 'Hello, I am Aetheris AI.';
    const requestedLang = req.query.lang;

    const cleaned = cleanTextForSpeech(rawText);
    if (!cleaned) {
      return res.status(400).send('No text provided');
    }

    // Auto-detect Hindi vs English
    const isHindi = Boolean(cleaned.match(/[\u0900-\u097F]/));
    const targetLang = requestedLang || (isHindi ? 'hi' : 'en');

    // Limit single chunk to 180 chars for Google TTS
    const chunkToSpeak = cleaned.slice(0, 180);

    const googleTtsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(chunkToSpeak)}&tl=${targetLang}&client=tw-ob`;

    const audioRes = await fetch(googleTtsUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://translate.google.com/'
      }
    });

    if (!audioRes.ok) {
      throw new Error(`TTS provider returned status ${audioRes.status}`);
    }

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=3600');

    const arrayBuffer = await audioRes.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    res.send(buffer);
  } catch (err) {
    console.error('[TTSRoutes] Error streaming audio:', err.message);
    res.status(500).json({ error: 'Audio synthesis failed', message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { text = '', lang } = req.body;
    const cleaned = cleanTextForSpeech(text);
    if (!cleaned) return res.status(400).json({ error: 'No text provided' });

    const isHindi = Boolean(cleaned.match(/[\u0900-\u097F]/));
    const targetLang = lang || (isHindi ? 'hi' : 'en');
    const chunkToSpeak = cleaned.slice(0, 180);

    const googleTtsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(chunkToSpeak)}&tl=${targetLang}&client=tw-ob`;

    const audioRes = await fetch(googleTtsUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://translate.google.com/'
      }
    });

    if (!audioRes.ok) throw new Error(`TTS status ${audioRes.status}`);

    res.setHeader('Content-Type', 'audio/mpeg');
    const arrayBuffer = await audioRes.arrayBuffer();
    res.send(Buffer.from(arrayBuffer));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
