import dotenv from 'dotenv';
dotenv.config();

const key = process.env.GEMINI_API_KEY;

async function testStreaming() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:streamGenerateContent?alt=sse&key=${key}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: 'Hello! Tell me a fun fact about space in 2 sentences.' }] }]
    })
  });

  console.log('Stream status:', res.status);
  const text = await res.text();
  console.log('Stream output:\n', text.slice(0, 300));
}

testStreaming();
