import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Square, Paperclip, Mic, MicOff, Image as ImageIcon, 
  X, FileText, Sparkles, CornerDownLeft, Search, Compass, Bot, Code, Volume2
} from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { Speech, ContinuousSpeechRecognizer } from '../../utils/speech';
import { APP_MODES } from '../../data/modelInfo';

export default function ChatComposer() {
  const {
    sendMessage,
    stopGeneration,
    isStreaming,
    uploadedFiles,
    uploadFile,
    removeUploadedFile,
    fileUploadLoading,
    activeMode,
    setActiveMode,
    setVoiceModalOpen
  } = useAI();

  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [autoSendVoice, setAutoSendVoice] = useState(true);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const recognizerRef = useRef(null);
  const autoSendTimerRef = useRef(null);

  // Auto resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 220)}px`;
    }
  }, [input]);

  // Clean up voice recognizer on unmount
  useEffect(() => {
    return () => {
      if (autoSendTimerRef.current) clearTimeout(autoSendTimerRef.current);
      if (recognizerRef.current) recognizerRef.current.stop();
    };
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = (textToSend) => {
    const text = (textToSend !== undefined ? textToSend : input).trim();
    if (isRecording && recognizerRef.current) {
      recognizerRef.current.stop();
      setIsRecording(false);
    }
    if (autoSendTimerRef.current) clearTimeout(autoSendTimerRef.current);

    if ((text || uploadedFiles.length > 0) && !isStreaming) {
      sendMessage(text);
      setInput('');
      if (textareaRef.current) textareaRef.current.style.height = 'auto';
    }
  };

  // Continuous Voice Recording Toggle
  const toggleRecording = async () => {
    if (isRecording) {
      if (autoSendTimerRef.current) clearTimeout(autoSendTimerRef.current);
      if (recognizerRef.current) {
        recognizerRef.current.stop();
      }
      setIsRecording(false);
      // If autoSend is true and input exists, immediately send on mic stop!
      if (input.trim() && autoSendVoice) {
        handleSend(input.trim());
      }
    } else {
      if (!Speech.isSTTSupported()) {
        alert('Voice Speech Recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.');
        return;
      }

      recognizerRef.current = new ContinuousSpeechRecognizer({
        onResult: (res) => {
          if (res.text) {
            setInput(res.text);

            // If autoSend is enabled, automatically submit after 2s of silence
            if (autoSendVoice) {
              if (autoSendTimerRef.current) clearTimeout(autoSendTimerRef.current);
              autoSendTimerRef.current = setTimeout(() => {
                if (res.text && res.text.trim().length > 1) {
                  if (recognizerRef.current) recognizerRef.current.stop();
                  setIsRecording(false);
                  handleSend(res.text.trim());
                }
              }, 2000);
            }
          }
        },
        onStateChange: ({ isListening: listening }) => {
          setIsRecording(listening);
        },
        onError: (err) => {
          if (err === 'permission_denied' || err === 'not-allowed') {
            alert('Microphone permission was denied. Please allow microphone access in your browser address bar.');
          }
          setIsRecording(false);
        }
      });

      const started = await recognizerRef.current.start();
      if (started) {
        setIsRecording(true);
      }
    }
  };

  // File Upload Handlers
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => uploadFile(file));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files || []);
    files.forEach(file => uploadFile(file));
  };

  const getPlaceholder = () => {
    if (isRecording) {
      return '🎙️ Listening... Speak now (Pausing 2s or clicking Send will submit automatically)...';
    }
    switch (activeMode) {
      case 'search': return 'Search live web facts & verified sources... (Enter to send)';
      case 'research': return 'State deep research objective to investigate...';
      case 'agent': return 'Describe autonomous objective for multi-step agent...';
      case 'code': return 'Ask coding question or describe component to build...';
      case 'images': return 'Describe an image or visual concept to generate...';
      default: return 'Ask Aetheris anything... (Shift+Enter for newline)';
    }
  };

  return (
    <div 
      className="sticky bottom-0 z-20 w-full bg-gradient-to-t from-dark-950 via-dark-950/95 to-transparent pt-2 sm:pt-4 pb-3 sm:pb-4 pb-safe px-2.5 sm:px-6"
      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
    >
      <div className="max-w-4xl mx-auto">
        
        {/* Drag & Drop Visual Overlay */}
        {isDragOver && (
          <div className="mb-3 p-4 sm:p-6 rounded-2xl border-2 border-dashed border-cyan-400 bg-cyan-950/40 text-center animate-pulse">
            <p className="text-xs sm:text-sm font-semibold text-cyan-300">Drop files here to analyze (PDF, CSV, JSON, TXT, Images)</p>
          </div>
        )}

        {/* Uploaded Files Preview Strip */}
        {uploadedFiles.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2 px-1">
            {uploadedFiles.map(file => (
              <div 
                key={file.id}
                className="flex items-center space-x-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-dark-850 border border-dark-borderLight text-xs text-slate-200 shadow-md group"
              >
                {file.base64 && file.type?.startsWith('image/') ? (
                  <img src={file.base64} alt={file.name} className="w-5 h-5 rounded object-cover" />
                ) : (
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                )}
                <span className="truncate max-w-[110px] sm:max-w-[140px] font-medium">{file.name}</span>
                <button
                  onClick={() => removeUploadedFile(file.id)}
                  className="p-0.5 rounded-full hover:bg-dark-700 text-slate-400 hover:text-rose-400 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            {fileUploadLoading && (
              <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-dark-850 text-xs text-cyan-400 animate-pulse font-mono">
                <span>Processing document...</span>
              </div>
            )}
          </div>
        )}

        {/* Main Composer Box */}
        <div className={`
          relative rounded-2xl bg-dark-900 border transition-all duration-200 shadow-2xl
          ${isStreaming 
            ? 'border-cyan-500/40 shadow-glow-cyan/20' 
            : isRecording
            ? 'border-rose-500 shadow-lg shadow-rose-500/30 ring-2 ring-rose-500/50'
            : 'border-dark-border hover:border-dark-borderLight focus-within:border-cyan-500/60 focus-within:shadow-glow-cyan/20'}
        `}>

          {/* Mode Tabs inside Composer */}
          <div className="flex items-center justify-between px-2.5 sm:px-3 pt-2 pb-1 border-b border-dark-border/40 overflow-x-auto text-[11px] no-scrollbar">
            <div className="flex items-center space-x-1">
              {APP_MODES.slice(0, 5).map(m => {
                const isActive = activeMode === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setActiveMode(m.id)}
                    className={`
                      px-2 sm:px-2.5 py-0.5 rounded-lg font-medium transition-colors shrink-0
                      ${isActive 
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-dark-800'}
                    `}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>

            {/* Voice auto-send indicator */}
            {isRecording && (
              <div className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-rose-950/80 border border-rose-500/40 text-rose-300 text-[10px] animate-pulse shrink-0 ml-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span>Auto-Send ON</span>
              </div>
            )}
          </div>

          {/* Input Textarea */}
          <div className="px-3 sm:px-4 py-2 sm:py-2.5">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={getPlaceholder()}
              rows={1}
              className="w-full bg-transparent text-sm sm:text-base text-white placeholder-slate-500 focus:outline-none resize-none max-h-[180px] sm:max-h-[220px] overflow-y-auto leading-relaxed"
            />
          </div>

          {/* Composer Footer Actions */}
          <div className="px-2.5 sm:px-3 pb-2 sm:pb-2.5 flex items-center justify-between">
            
            {/* Left Tools: Attachment + Voice */}
            <div className="flex items-center space-x-1">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                multiple
                className="hidden"
                accept=".pdf,.docx,.txt,.csv,.xlsx,.json,.md,.png,.jpg,.jpeg,.webp"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-2 rounded-xl text-slate-400 hover:text-cyan-300 hover:bg-dark-800 transition-colors"
                title="Attach documents, CSV, or images"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              {/* Speech to Text Mic Button */}
              <button
                type="button"
                onClick={toggleRecording}
                className={`p-2 rounded-xl transition-all flex items-center gap-1.5 ${
                  isRecording 
                    ? 'bg-rose-500 text-white animate-pulse shadow-md shadow-rose-500/50 scale-105' 
                    : 'text-slate-400 hover:text-indigo-300 hover:bg-dark-800'
                }`}
                title={isRecording ? "Listening... Click to stop & send" : "Start voice input (speaks automatically)"}
              >
                {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                {isRecording && <span className="text-[10px] font-mono font-bold pr-1">Listening</span>}
              </button>

              {/* Fullscreen Voice Mode Trigger */}
              <button
                type="button"
                onClick={() => setVoiceModalOpen(true)}
                className="flex items-center space-x-1 px-2 sm:px-2.5 py-1 rounded-xl text-[10px] sm:text-[11px] font-mono text-indigo-300 bg-indigo-950/40 border border-indigo-800/40 hover:bg-indigo-900/50 transition-colors"
                title="Hands-free Voice HUD"
              >
                <Sparkles className="w-3 h-3 text-indigo-400 animate-pulse" />
                <span>Voice HUD</span>
              </button>
            </div>

            {/* Right: Send / Stop Generation Button */}
            <div className="flex items-center space-x-2">
              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopGeneration}
                  className="px-3.5 py-2 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500/30 text-xs font-semibold flex items-center space-x-1.5 shadow-sm transition-colors"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Stop</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSend()}
                  disabled={!input.trim() && uploadedFiles.length === 0}
                  className={`
                    px-3.5 py-2 rounded-xl font-semibold transition-all duration-200 flex items-center space-x-1.5
                    ${(input.trim() || uploadedFiles.length > 0)
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-glow-cyan active:scale-95' 
                      : 'bg-dark-800 text-slate-600 cursor-not-allowed'}
                  `}
                  title="Send message (Enter)"
                >
                  <span className="text-xs">Send</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

          </div>

        </div>

        {/* Footer Note */}
        <p className="text-center text-[11px] text-slate-500 font-mono mt-2 tracking-wide">
          Aetheris AI OS may generate creative outputs. Verify critical data with verified citations.
        </p>

      </div>
    </div>
  );
}
