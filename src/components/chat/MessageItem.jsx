import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { 
  Copy, Check, RotateCw, Edit3, Volume2, VolumeX, 
  ThumbsUp, ThumbsDown, Share2, Play, ExternalLink, 
  FileText, Sparkles, User, Bot, AlertCircle, ArrowRight
} from 'lucide-react';
import ReasoningDrawer from './ReasoningDrawer';
import { Speech } from '../../utils/speech';
import { useAI } from '../../context/AIContext';

export default function MessageItem({ message, index, onEdit, onRegenerate, onRunInSandbox }) {
  const { setFeedbackModalOpen, setFeedbackTargetMessage, setActiveMode } = useAI();
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isEditingUser, setIsEditingUser] = useState(false);
  const [editInput, setEditInput] = useState(message.content);
  const [liked, setLiked] = useState(null); // true | false | null

  const isAssistant = message.role === 'assistant';

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = () => {
    if (isSpeaking) {
      Speech.stopSpeaking();
      setIsSpeaking(false);
    } else {
      const ok = Speech.speak(message.content, {
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false)
      });
      if (!ok) setIsSpeaking(false);
    }
  };

  const handleFeedback = (type) => {
    setLiked(type === liked ? null : type);
    setFeedbackTargetMessage({ ...message, feedbackType: type });
    setFeedbackModalOpen(true);
  };

  const handleSaveEdit = () => {
    if (editInput.trim() && editInput !== message.content) {
      onEdit(index, editInput.trim());
    }
    setIsEditingUser(false);
  };

  return (
    <div className={`py-5 px-4 sm:px-6 transition-colors ${isAssistant ? 'bg-dark-900/40 border-y border-dark-border/40' : ''}`}>
      <div className="max-w-4xl mx-auto flex items-start space-x-3 sm:space-x-4">
        
        {/* Avatar */}
        <div className="shrink-0 mt-0.5">
          {isAssistant ? (
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-glow-cyan flex items-center justify-center">
              <div className="w-full h-full bg-dark-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </div>
            </div>
          ) : (
            <div className="w-8 h-8 rounded-xl bg-dark-800 border border-dark-border flex items-center justify-center text-slate-300">
              <User className="w-4 h-4" />
            </div>
          )}
        </div>

        {/* Message Content Body */}
        <div className="flex-1 min-w-0">
          
          {/* Header Role & Timestamp */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-white tracking-wide">
                {isAssistant ? 'Aetheris Intelligence' : 'You'}
              </span>
              {isAssistant && message.model && (
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-dark-800 text-cyan-400 border border-dark-borderLight">
                  {message.model}
                </span>
              )}
            </div>
            <span className="text-[10px] text-slate-500 font-mono">
              {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          {/* Reasoning / Thinking drawer for assistant */}
          {isAssistant && message.reasoning && (
            <ReasoningDrawer reasoning={message.reasoning} />
          )}

          {/* Uploaded Files Preview (if attached) */}
          {message.files && message.files.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {message.files.map((file, idx) => (
                <div 
                  key={idx}
                  className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-dark-850 border border-dark-border text-xs text-slate-300"
                >
                  {file.base64 && file.type?.startsWith('image/') ? (
                    <img src={file.base64} alt={file.name} className="w-6 h-6 rounded object-cover" />
                  ) : (
                    <FileText className="w-4 h-4 text-cyan-400" />
                  )}
                  <span className="truncate max-w-[150px] font-medium">{file.name}</span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {(file.size / 1024).toFixed(0)}KB
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Message Text Rendering */}
          {isEditingUser ? (
            <div className="space-y-2 mt-1">
              <textarea
                value={editInput}
                onChange={(e) => setEditInput(e.target.value)}
                className="w-full p-3 bg-dark-850 border border-cyan-500/50 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 resize-y min-h-[90px]"
              />
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleSaveEdit}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500 text-dark-950 font-semibold text-xs hover:bg-cyan-400 transition-colors"
                >
                  Save & Submit
                </button>
                <button
                  onClick={() => setIsEditingUser(false)}
                  className="px-3 py-1.5 rounded-lg bg-dark-800 text-slate-300 text-xs hover:bg-dark-750 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : isAssistant ? (
            <div className="markdown-body text-slate-200">
              <ReactMarkdown
                remarkPlugins={[remarkGfm, remarkMath]}
                rehypePlugins={[rehypeKatex]}
                components={{
                  code({ node, inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || '');
                    const codeString = String(children).replace(/\n$/, '');
                    const lang = match ? match[1] : '';

                    if (!inline && match) {
                      return (
                        <div className="my-4 rounded-xl overflow-hidden border border-dark-border bg-dark-950/90 shadow-xl group">
                          {/* Code Header Bar */}
                          <div className="flex items-center justify-between px-4 py-2 bg-dark-900 border-b border-dark-border text-xs text-slate-400 font-mono">
                            <span className="uppercase font-semibold text-cyan-400 text-[11px]">{lang}</span>
                            <div className="flex items-center space-x-2">
                              {/* Run in Sandbox Button for HTML / JS / Code mode */}
                              {(lang === 'html' || lang === 'javascript' || lang === 'js' || lang === 'jsx') && (
                                <button
                                  onClick={() => {
                                    if (onRunInSandbox) onRunInSandbox(codeString, lang);
                                    else setActiveMode('code');
                                  }}
                                  className="flex items-center space-x-1 px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30 transition-colors text-[11px]"
                                  title="Run live in Code Sandbox"
                                >
                                  <Play className="w-3 h-3" />
                                  <span>Sandbox Preview</span>
                                </button>
                              )}
                              <button
                                onClick={() => handleCopy(codeString)}
                                className="flex items-center space-x-1 px-2 py-0.5 rounded hover:bg-dark-800 text-slate-300 hover:text-white transition-colors"
                                title="Copy code"
                              >
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </button>
                            </div>
                          </div>
                          {/* Code Body */}
                          <div className="p-4 overflow-x-auto text-xs font-mono text-slate-200 leading-relaxed">
                            <pre className="!bg-transparent !p-0 !m-0">
                              <code>{children}</code>
                            </pre>
                          </div>
                        </div>
                      );
                    }
                    return (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  }
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          ) : (
            <div className="text-sm text-slate-100 whitespace-pre-wrap leading-relaxed">
              {message.content}
            </div>
          )}

          {/* Sources Footnote / Citations Drawer */}
          {isAssistant && message.sources && message.sources.length > 0 && (
            <div className="mt-4 pt-3 border-t border-dark-border/60">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Verified Sources:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {message.sources.map((src, sIdx) => (
                  <a
                    key={sIdx}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-dark-850 hover:bg-dark-800 border border-dark-border hover:border-cyan-500/30 transition-all flex items-start space-x-2.5 group"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-200 group-hover:text-cyan-300 truncate">
                        {src.title}
                      </p>
                      <p className="text-[10px] text-slate-500 font-mono truncate">{src.domain}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Action Bar */}
          <div className="flex items-center space-x-1 sm:space-x-2 mt-3 pt-2 text-slate-400">
            {/* Copy Button */}
            <button
              onClick={() => handleCopy(message.content)}
              className="p-1.5 rounded-lg hover:bg-dark-800 hover:text-white transition-colors"
              title="Copy message text"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>

            {/* Read Aloud (TTS) */}
            {isAssistant && (
              <button
                onClick={handleSpeak}
                className={`p-1.5 rounded-lg hover:bg-dark-800 transition-colors ${
                  isSpeaking ? 'text-cyan-400 bg-cyan-500/10' : 'hover:text-white'
                }`}
                title={isSpeaking ? "Stop reading" : "Read aloud"}
              >
                {isSpeaking ? <VolumeX className="w-3.5 h-3.5 animate-pulse" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            )}

            {/* Regenerate (for assistant messages) */}
            {isAssistant && onRegenerate && (
              <button
                onClick={() => onRegenerate(index)}
                className="p-1.5 rounded-lg hover:bg-dark-800 hover:text-white transition-colors"
                title="Regenerate response"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Edit (for user messages) */}
            {!isAssistant && (
              <button
                onClick={() => setIsEditingUser(true)}
                className="p-1.5 rounded-lg hover:bg-dark-800 hover:text-white transition-colors"
                title="Edit message"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Like / Dislike (for assistant) */}
            {isAssistant && (
              <>
                <button
                  onClick={() => handleFeedback('like')}
                  className={`p-1.5 rounded-lg hover:bg-dark-800 transition-colors ${
                    liked === 'like' ? 'text-emerald-400 bg-emerald-500/10' : 'hover:text-white'
                  }`}
                  title="Helpful response"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleFeedback('dislike')}
                  className={`p-1.5 rounded-lg hover:bg-dark-800 transition-colors ${
                    liked === 'dislike' ? 'text-rose-400 bg-rose-500/10' : 'hover:text-white'
                  }`}
                  title="Unhelpful response"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                </button>
              </>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
