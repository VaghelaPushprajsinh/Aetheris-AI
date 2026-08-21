/**
 * Production-Grade Triple-Redundancy Voice Engine
 * 1. Server-side MP3 Neural Audio Stream (/api/tts)
 * 2. Client-side Web Speech Synthesis (SpeechSynthesisUtterance)
 * 3. Web Audio Tone Feedback (AudioContext)
 * 4. Continuous Multi-Dialect Speech Recognition (en-IN, hi-IN, en-US)
 */

let activeAudioElement = null;
let ttsHeartbeatInterval = null;

const getPreferredSTTLanguage = () => {
  if (typeof navigator !== 'undefined') {
    const navLang = navigator.language || '';
    if (navLang.includes('hi') || navLang.includes('HI')) return 'hi-IN';
    if (navLang.includes('IN') || navLang.includes('in')) return 'en-IN';
    return 'en-IN';
  }
  return 'en-IN';
};

// Web Audio Tone Synthesizer
export function playAudioTone(type = 'success') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'start') {
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (type === 'sent') {
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(1000, now + 0.15);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.15);
    } else {
      // Test audio tone (melodic chord)
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  } catch (e) {}
}

export class ContinuousSpeechRecognizer {
  constructor({ onResult, onStateChange, onError, lang }) {
    this.onResult = onResult;
    this.onStateChange = onStateChange;
    this.onError = onError;
    this.lang = lang || getPreferredSTTLanguage();
    this.isListening = false;
    this.recognition = null;
    this.accumulatedText = '';
    this.interimText = '';
    this.restartTimeout = null;
    this.init();
  }

  init() {
    if (typeof window === 'undefined') return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.lang = this.lang;
    this.recognition.maxAlternatives = 1;

    this.recognition.onstart = () => {
      if (this.onStateChange) this.onStateChange({ isListening: true });
    };

    this.recognition.onresult = (event) => {
      let currentInterim = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const item = event.results[i];
        if (item.isFinal) {
          const phrase = item[0].transcript.trim();
          if (phrase) {
            this.accumulatedText += (this.accumulatedText ? ' ' : '') + phrase;
          }
        } else {
          currentInterim += item[0].transcript;
        }
      }
      this.interimText = currentInterim;
      const combined = (this.accumulatedText + (currentInterim ? (this.accumulatedText ? ' ' : '') + currentInterim : '')).trim();

      if (this.onResult) {
        this.onResult({
          accumulated: this.accumulatedText,
          interim: currentInterim,
          text: combined
        });
      }
    };

    this.recognition.onerror = (event) => {
      console.warn('[SpeechEngine] STT event error:', event.error);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        this.isListening = false;
        if (this.onError) this.onError(event.error);
        if (this.onStateChange) this.onStateChange({ isListening: false });
      }
    };

    this.recognition.onend = () => {
      if (this.isListening) {
        if (this.restartTimeout) clearTimeout(this.restartTimeout);
        this.restartTimeout = setTimeout(() => {
          if (this.isListening && this.recognition) {
            try {
              this.recognition.start();
            } catch (e) {}
          }
        }, 80);
      } else {
        if (this.onStateChange) this.onStateChange({ isListening: false });
      }
    };
  }

  async start() {
    this.isListening = true;
    this.accumulatedText = '';
    this.interimText = '';

    try {
      if (navigator?.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach(t => t.stop());
      }
    } catch (err) {
      this.isListening = false;
      if (this.onError) this.onError('permission_denied');
      return false;
    }

    if (!this.recognition) {
      this.init();
    }

    if (this.recognition) {
      try {
        this.recognition.start();
        playAudioTone('start');
        return true;
      } catch (err) {
        return true;
      }
    }
    return false;
  }

  stop() {
    this.isListening = false;
    if (this.restartTimeout) clearTimeout(this.restartTimeout);
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {}
    }
    if (this.onStateChange) this.onStateChange({ isListening: false });
  }
}

export const Speech = {
  isSTTSupported: () => {
    if (typeof window === 'undefined') return false;
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  },

  isTTSSupported: () => {
    return true; // We now support both Server MP3 Audio and SpeechSynthesis
  },

  requestMicrophonePermission: async () => {
    try {
      if (navigator?.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach(track => track.stop());
        return true;
      }
      return true;
    } catch (err) {
      return false;
    }
  },

  playTone: (type) => {
    playAudioTone(type);
  },

  /**
   * Speak text with automatic Server MP3 Audio Stream -> Web Speech Synthesis Fallback
   */
  speak: (text, { onStart, onEnd, rate = 1.0, pitch = 1.0, lang } = {}) => {
    if (!text || typeof text !== 'string') {
      if (onEnd) onEnd();
      return false;
    }

    Speech.stopSpeaking();

    // Clean text for speech
    const cleanText = text
      .replace(/```[\s\S]*?```/g, 'Code block omitted.')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/[*#_~>]/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanText) {
      if (onEnd) onEnd();
      return false;
    }

    const isHindi = Boolean(cleanText.match(/[\u0900-\u097F]/));
    const targetLang = lang || (isHindi ? 'hi' : 'en');

    // Method 1: Try Server-Side Audio Stream (High Quality MP3)
    try {
      const audioUrl = `/api/tts?text=${encodeURIComponent(cleanText.slice(0, 180))}&lang=${targetLang}`;
      const audio = new Audio(audioUrl);
      activeAudioElement = audio;

      audio.onplay = () => {
        if (onStart) onStart();
      };

      audio.onended = () => {
        activeAudioElement = null;
        if (onEnd) onEnd();
      };

      audio.onerror = () => {
        console.warn('[Speech] Server MP3 stream failed, falling back to Web Speech Synthesis');
        fallbackBrowserSpeech(cleanText, { onStart, onEnd, rate, pitch, targetLang });
      };

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((e) => {
          console.warn('[Speech] Autoplay blocked, falling back to Web Speech Synthesis:', e.message);
          fallbackBrowserSpeech(cleanText, { onStart, onEnd, rate, pitch, targetLang });
        });
      }
      return true;
    } catch (err) {
      return fallbackBrowserSpeech(cleanText, { onStart, onEnd, rate, pitch, targetLang });
    }
  },

  stopSpeaking: () => {
    if (activeAudioElement) {
      try {
        activeAudioElement.pause();
        activeAudioElement.currentTime = 0;
      } catch (e) {}
      activeAudioElement = null;
    }

    if (ttsHeartbeatInterval) {
      clearInterval(ttsHeartbeatInterval);
      ttsHeartbeatInterval = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }
};

function fallbackBrowserSpeech(cleanText, { onStart, onEnd, rate = 1.0, pitch = 1.0, targetLang }) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return false;
  }

  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    const sentences = cleanText.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [cleanText];
    let currentIdx = 0;
    const voices = window.speechSynthesis.getVoices() || [];
    const matchingVoice = voices.find(v => 
      v.lang.startsWith(targetLang) || 
      (targetLang === 'hi' ? v.lang.includes('hi') : v.lang.startsWith('en'))
    ) || (voices.length > 0 ? voices[0] : null);

    if (onStart) onStart();

    const speakNext = () => {
      if (currentIdx >= sentences.length) {
        if (onEnd) onEnd();
        return;
      }
      const chunk = sentences[currentIdx].trim();
      currentIdx++;
      if (!chunk) {
        speakNext();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunk);
      utterance.rate = rate;
      utterance.pitch = pitch;
      if (matchingVoice) utterance.voice = matchingVoice;

      utterance.onend = () => speakNext();
      utterance.onerror = () => speakNext();

      window.speechSynthesis.speak(utterance);
      window.speechSynthesis.resume();
    };

    speakNext();
    return true;
  } catch (e) {
    if (onEnd) onEnd();
    return false;
  }
}
