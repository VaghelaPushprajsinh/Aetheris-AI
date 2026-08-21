import express from 'express';
import multer from 'multer';
import { StorageService } from '../services/storageService.js';

const router = express.Router();
const upload = multer({
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB limit
  storage: multer.memoryStorage()
});

router.post('/upload', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const { originalname, mimetype, size, buffer } = req.file;
  StorageService.incrementUsage('filesUploaded', 1);

  let textContent = '';
  let preview = '';

  // Extract text based on file type
  if (mimetype.startsWith('text/') || mimetype === 'application/json' || originalname.endsWith('.csv') || originalname.endsWith('.md') || originalname.endsWith('.txt')) {
    textContent = buffer.toString('utf-8');
    preview = textContent.slice(0, 1000);
  } else if (mimetype.startsWith('image/')) {
    preview = `data:${mimetype};base64,${buffer.toString('base64')}`;
  } else {
    // Binary document preview
    preview = `[Binary Document: ${originalname}, Size: ${(size / 1024).toFixed(1)} KB]`;
  }

  const fileObject = {
    id: `file_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    name: originalname,
    type: mimetype,
    size,
    content: textContent,
    preview: preview.slice(0, 200),
    base64: mimetype.startsWith('image/') ? `data:${mimetype};base64,${buffer.toString('base64')}` : undefined,
    uploadedAt: new Date().toISOString()
  };

  res.json({
    success: true,
    file: fileObject
  });
});

export default router;
