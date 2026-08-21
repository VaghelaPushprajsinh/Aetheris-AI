import app from './app.js';

const PORT = process.env.PORT || 3001;

// Start Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🌌 AETHERIS AI OS — Server Active on http://localhost:${PORT}`);
  console.log(`🔒 Gemini API Security: Server-side environment isolated`);
  console.log(`🤖 Agent & Tool Dispatcher: READY`);
  console.log(`=======================================================`);
});
