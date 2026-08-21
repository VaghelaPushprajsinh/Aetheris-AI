import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Mic, MicOff, Volume2, VolumeX, Sparkles, 
  RotateCw, Radio, Waves, MessageSquare, Send, AlertCircle, PlayCircle
} from 'lucide-react';
import { Speech, ContinuousSpeechRecognizer } from '../../utils/speech';
import { useAI } from '../../context/AIContext';

export default function VoiceModal({ isOpen, onClose }) {
  const { sendMessage, messages, isStreaming, streamingText } = useAI();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [voiceStatus, setVoiceStatus] = useState('idle'); // 'listening' | 'thinking' | 'speaking' | 'idle'
  const [permissionError, setPermissionError] = useState(null);
  
  const recognizerRef = useRef(null);
  const silenceTimerRef = useRef(null);
  const waitingForResponseRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      startListening();
    } else {
      stopAll();
    }
    return () => stopAll();
  }, [isOpen]);

  const stopAll = () => {
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    if (recognizerRef.current) {
      recognizerRef.current.stop();
      recognizerRef.current = null;
    }
    Speech.stopSpeaking();
    setIsListening(false);
    setVoiceStatus('idle');
  };

  const startListening = async () => {
    setPermissionError(null);
    if (!Speech.isSTTSupported()) {
      setPermissionError('Voice recognition is not supported in this browser. Please open Aetheris in Google Chrome or Microsoft Edge.');
      return;
    }

    Speech.stopSpeaking();
    setIsListening(true);
    setVoiceStatus('listening');
    setTranscript('');

    recognizerRef.current = new ContinuousSpeechRecognizer({
      onResult: (res) => {
        setTranscript(res.text);

        // Auto-submit after 1.8s of silence after speaking
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        silenceTimerRef.current = setTimeout(() => {
          if (res.text && res.text.trim().length > 1) {
            handleUserVoiceSubmit(res.text.trim());
          }
        }, 1800);
      },
      onStateChange: ({ isListening: listening }) => {
        setIsListening(listening);
        if (!listening && voiceStatus === 'listening') {
          setVoiceStatus('idle');
        }
      },
      onError: (err) => {
        if (err === 'permission_denied' || err === 'not-allowed') {
          setPermissionError('Microphone permission was denied. Please allow microphone access in your browser site permissions.');
        }
        setIsListening(false);
        setVoiceStatus('idle');
      }
    });

    const started = await recognizerRef.current.start();
    if (!started) {
      setIsListening(false);
      setVoiceStatus('idle');
    }
  };

  const handleUserVoiceSubmit = (text) => {
    if (!text || !text.trim()) return;
    stopAll();
    waitingForResponseRef.current = true;
    setVoiceStatus('thinking');
    sendMessage(text.trim());
  };

  const testAudioOutput = () => {
    Speech.playTone('test');
    setVoiceStatus('speaking');
    Speech.speak("Hello! Aetheris Voice Engine is active and ready. Ask me anything!", {
      onEnd: () => {
        setVoiceStatus('idle');
      }
    });
  };

  // Watch for assistant responses and read aloud, then resume listening
  useEffect(() => {
    if (isOpen && !isStreaming && waitingForResponseRef.current && messages.length > 0) {
      const lastMsg = messages[messages.length - 1];
      if (lastMsg.role === 'assistant' && lastMsg.content) {
        waitingForResponseRef.current = false;
        setVoiceStatus('speaking');
        Speech.speak(lastMsg.content, {
          onEnd: () => {
            setVoiceStatus('idle');
            // Seamlessly resume listening after speaking for continuous conversation
            setTimeout(() => {
              if (isOpen) startListening();
            }, 600);
          }
        });
      }
    }
  }, [isStreaming, messages, isOpen]);

  if (!isOpen) return null;

  const lastAssistantMessage = messages.filter(m => m.role === 'assistant').pop()?.content || '';

  const sampleVoicePrompts = [
    "Explain Quantum Superposition simply",
    "What is the theory of general relativity?",
    "Tell me an interesting fun fact about astronomy",
    "Give me 3 software architecture design patterns"
  ];

  return (
    <div className="fixed inset-0 z-50 bg-dark-950/95 backdrop-blur-2xl flex flex-col items-center justify-between p-4 sm:p-8 md:p-10 pb-safe pt-safe overflow-y-auto animate-in fade-in duration-300">
      
      {/* Top Header */}
      <div className="w-full max-w-4xl flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center space-x-2 sm:space-x-2.5">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-glow-cyan flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-white font-heading tracking-wider truncate max-w-[170px] sm:max-w-none">
              AETHERIS VOICE HUD
            </h3>
            <p className="text-[9px] sm:text-[10px] text-cyan-400 font-mono hidden xs:block">2-WAY NEURAL CONVERSATION</p>
          </div>
        </div>

        <div className="flex items-center space-x-1.5 sm:space-x-2">
          {/* Test Sound Button */}
          <button
            onClick={testAudioOutput}
            className="flex items-center space-x-1 sm:space-x-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-dark-900 border border-dark-border hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 text-[11px] sm:text-xs font-mono transition-colors"
            title="Test Speaker / Audio Speech"
          >
            <PlayCircle className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden xs:inline">Test Sound</span>
          </button>

          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-xl bg-dark-900 border border-dark-border text-slate-400 hover:text-white hover:border-cyan-500/40 transition-colors"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {/* Center Glowing Neural Orb & Visualizer */}
      <div className="flex flex-col items-center justify-center my-auto text-center max-w-xl w-full py-2">
        
        {permissionError && (
          <div className="mb-4 sm:mb-6 p-3 sm:p-3.5 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center space-x-2 shadow-lg">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{permissionError}</span>
          </div>
        )}

        {/* Pulsing Neural Sphere */}
        <div className="relative mb-4 sm:mb-6 cursor-pointer" onClick={isListening ? stopAll : startListening}>
          <div className={`
            w-32 h-32 xs:w-36 xs:h-36 sm:w-48 sm:h-48 rounded-full flex items-center justify-center transition-all duration-700
            ${voiceStatus === 'listening' 
              ? 'bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 shadow-glow-cyan scale-105 animate-pulse-orb' 
              : voiceStatus === 'speaking'
              ? 'bg-gradient-to-tr from-purple-500 via-pink-600 to-indigo-600 shadow-glow-indigo animate-pulse-orb'
              : voiceStatus === 'thinking'
              ? 'bg-gradient-to-tr from-amber-500 via-orange-600 to-rose-600 shadow-glow-gold animate-spin-slow'
              : 'bg-dark-900 border-2 border-slate-700 opacity-80'}
          `}>
            <div className="w-24 h-24 xs:w-28 xs:h-28 sm:w-36 sm:h-36 rounded-full bg-dark-950/90 backdrop-blur-md flex items-center justify-center shadow-inner">
              {voiceStatus === 'listening' ? (
                <Mic className="w-8 h-8 sm:w-12 sm:h-12 text-cyan-300 animate-pulse" />
              ) : voiceStatus === 'speaking' ? (
                <Volume2 className="w-8 h-8 sm:w-12 sm:h-12 text-pink-300 animate-bounce" />
              ) : voiceStatus === 'thinking' ? (
                <Sparkles className="w-8 h-8 sm:w-12 sm:h-12 text-amber-300 animate-spin" />
              ) : (
                <MicOff className="w-7 h-7 sm:w-10 sm:h-10 text-slate-500" />
              )}
            </div>
          </div>
        </div>

        {/* Status Text Indicator */}
        <div className="mb-4">
          <span className="text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-dark-900 border border-dark-border text-cyan-400">
            {voiceStatus === 'listening' && '● Listening to your voice... (Auto-sends on pause)'}
            {voiceStatus === 'thinking' && '● Processing AI Response with Gemini...'}
            {voiceStatus === 'speaking' && '● Aetheris Speaking Aloud...'}
            {voiceStatus === 'idle' && 'Tap Orb or Button to Speak'}
          </span>
        </div>

        {/* Live Speech Transcript / Response Subtitles */}
        <div className="min-h-[70px] max-h-[140px] overflow-y-auto px-4 py-2 bg-dark-900/60 rounded-2xl border border-dark-border/60 w-full flex items-center justify-center mb-6">
          <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
            {transcript ? (
              <span className="text-cyan-300 font-medium">"{transcript}"</span>
            ) : voiceStatus === 'speaking' ? (
              streamingText || lastAssistantMessage.slice(0, 180) + '...'
            ) : isListening ? (
              <span className="text-slate-400 italic">Listening... Speak anything, pausing will auto-send for instant reply!</span>
            ) : (
              <span className="text-slate-500">Tap "Speak Now" or click any suggested prompt below</span>
            )}
          </p>
        </div>

        {/* Quick Voice Prompt Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {sampleVoicePrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleUserVoiceSubmit(p)}
              className="text-[11px] text-slate-300 hover:text-cyan-300 bg-dark-900 hover:bg-dark-850 border border-dark-border px-3 py-1.5 rounded-xl transition-colors text-left"
            >
              💬 {p}
            </button>
          ))}
        </div>

      </div>

      {/* Bottom Controls */}
      <div className="w-full max-w-md flex items-center justify-center space-x-4">
        <button
          onClick={isListening ? stopAll : startListening}
          className={`px-6 py-3 rounded-2xl font-semibold text-sm flex items-center space-x-2 transition-all shadow-xl ${
            isListening 
              ? 'bg-rose-500 text-white animate-pulse' 
              : 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-glow-cyan'
          }`}
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          <span>{isListening ? 'Stop Listening' : 'Speak Now'}</span>
        </button>

        {transcript && isListening && (
          <button
            onClick={() => handleUserVoiceSubmit(transcript)}
            className="px-4 py-3 rounded-2xl bg-cyan-500 text-dark-950 font-bold text-xs flex items-center space-x-1.5 shadow-glow-cyan"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send Now</span>
          </button>
        )}

        <button
          onClick={stopAll}
          className="p-3 rounded-2xl bg-dark-900 border border-dark-border text-slate-400 hover:text-white transition-colors"
          title="Stop speech"
        >
          <VolumeX className="w-5 h-5" />
        </button>
      </div>

    </div>
  );
}
