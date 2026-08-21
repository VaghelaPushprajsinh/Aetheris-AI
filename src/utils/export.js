/**
 * Export and Share Conversation Utilities
 */

export function exportToMarkdown(conversation) {
  if (!conversation) return '';

  let md = `# ${conversation.title || 'Aetheris Conversation'}\n`;
  md += `**Date:** ${new Date(conversation.createdAt).toLocaleString()}\n`;
  md += `**Model:** ${conversation.model || 'Gemini 2.5'}\n\n---\n\n`;

  for (const msg of conversation.messages || []) {
    const roleName = msg.role === 'user' ? '👤 User' : '🌌 Aetheris AI';
    md += `### ${roleName} (${new Date(msg.timestamp).toLocaleTimeString()})\n\n`;
    md += `${msg.content}\n\n`;

    if (msg.sources && msg.sources.length > 0) {
      md += `**Sources:**\n`;
      msg.sources.forEach((s, idx) => {
        md += `- [${s.title}](${s.url}) (${s.domain})\n`;
      });
      md += `\n`;
    }

    md += `---\n\n`;
  }

  return md;
}

export function exportToJson(conversation) {
  return JSON.stringify(conversation, null, 2);
}

export function exportToText(conversation) {
  if (!conversation) return '';

  let text = `${conversation.title || 'Aetheris Conversation'}\n`;
  text += `Date: ${new Date(conversation.createdAt).toLocaleString()}\n\n`;

  for (const msg of conversation.messages || []) {
    const roleName = msg.role === 'user' ? 'USER' : 'AETHERIS AI';
    text += `[${roleName} - ${new Date(msg.timestamp).toLocaleTimeString()}]:\n`;
    text += `${msg.content}\n\n`;
  }

  return text;
}

export function downloadFile(content, fileName, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
