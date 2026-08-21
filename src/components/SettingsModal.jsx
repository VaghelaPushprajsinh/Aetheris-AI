import React, { useState } from 'react';
import { 
  X, 
  Sliders, 
  Sparkles, 
  Radio, 
  Activity, 
  Volume2, 
  Trash2, 
  Check, 
  Keyboard, 
  Disc3,
  ShieldCheck
} from 'lucide-react';
import { useMusic } from '../context/MusicContext';

export default function SettingsModal() {
  const { 
    isSettingsOpen, 
    setIsSettingsOpen, 
    audioQuality, 
    setAudioQuality,
    play432HzResonance,
    is432HzActive
  } = useMusic();

  const [eqPreset, setEqPreset] = useState('warm');
  const [clearedToast, setClearedToast] = useState(false);

  if (!isSettingsOpen) return null;

  const handleClearData = () => {
    localStorage.removeItem('naadshilp_history');
    setClearedToast(true);
    setTimeout(() => setClearedToast(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-fadeIn">
      <div 
        className="relative w-full max-w-xl max-h-[90vh] bg-obsidian-950 rounded-3xl border border-gold-400/40 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header */}
        <div className="p-6 pb-4 bg-gradient-to-b from-obsidian-850 to-obsidian-950 border-b border-obsidian-border/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gold-400/15 text-gold-300 border border-gold-400/30">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">
                Audio Engine & Studio Preferences
              </h3>
              <p className="text-xs font-mono text-metallic-muted">
                NAADSHILP Precision Acoustics
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsSettingsOpen(false)}
            className="p-2 rounded-xl bg-obsidian-900 border border-obsidian-border hover:border-gold-400/40 text-metallic-muted hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Section 1: Audio Quality */}
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-gold-400 mb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              Stream Resolution & Master Quality
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div 
                onClick={() => setAudioQuality('lossless')}
                className={`cursor-pointer p-4 rounded-2xl border transition-all ${
                  audioQuality === 'lossless'
                    ? 'bg-gold-400/15 border-gold-400 shadow-glow-gold/20'
                    : 'bg-obsidian-900/60 border-obsidian-border hover:border-metallic-dark'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono font-bold text-white">
                    Master FLAC
                  </span>
                  {audioQuality === 'lossless' && <Check className="w-4 h-4 text-gold-400" />}
                </div>
                <div className="text-[11px] font-mono text-gold-300 font-semibold">
                  24-bit / 96kHz Lossless
                </div>
                <div className="text-[10px] text-metallic-muted mt-1">
                  Bit-perfect studio dynamic range directly from ALFAAZ's master recordings.
                </div>
              </div>

              <div 
                onClick={() => setAudioQuality('high')}
                className={`cursor-pointer p-4 rounded-2xl border transition-all ${
                  audioQuality === 'high'
                    ? 'bg-gold-400/15 border-gold-400 shadow-glow-gold/20'
                    : 'bg-obsidian-900/60 border-obsidian-border hover:border-metallic-dark'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono font-bold text-white">
                    High Quality MP3
                  </span>
                  {audioQuality === 'high' && <Check className="w-4 h-4 text-gold-400" />}
                </div>
                <div className="text-[11px] font-mono text-sonic-cyan font-semibold">
                  320 kbps Constant Bitrate
                </div>
                <div className="text-[10px] text-metallic-muted mt-1">
                  Optimized for fast bandwidth streaming with high acoustic fidelity.
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: 432Hz Sacred Natural Frequency Resonator */}
          <div className="p-4 rounded-2xl bg-gradient-to-b from-obsidian-900 to-obsidian-850 border border-gold-400/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-gold-400 animate-pulse" />
                <span className="text-xs font-heading font-bold text-white">
                  432Hz Natural Harmonic Engine
                </span>
              </div>
              <button
                onClick={play432HzResonance}
                disabled={is432HzActive}
                className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-gold-400/20 text-gold-300 border border-gold-400/40 hover:bg-gold-400 hover:text-obsidian-950 transition-all"
              >
                {is432HzActive ? "Resonating..." : "Test 432Hz Chime"}
              </button>
            </div>
            <p className="text-xs text-metallic-muted leading-relaxed">
              Standard commercial music is tuned to 440Hz. NAADSHILP offers tracks mastered in <strong>432Hz natural Pythagorean harmonics</strong>, aligned with organic vibrations and meditative clarity.
            </p>
          </div>

          {/* Section 3: Keyboard Shortcuts Guide */}
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-metallic-muted mb-3 flex items-center gap-2">
              <Keyboard className="w-4 h-4 text-gold-400" />
              Keyboard Controls
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-obsidian-900/80 border border-obsidian-border/70 flex items-center justify-between">
                <span className="text-metallic-muted">Play / Pause:</span>
                <kbd className="px-2 py-0.5 rounded bg-obsidian-800 text-gold-300 border border-obsidian-border">Space</kbd>
              </div>
              <div className="p-2.5 rounded-xl bg-obsidian-900/80 border border-obsidian-border/70 flex items-center justify-between">
                <span className="text-metallic-muted">Toggle Mute:</span>
                <kbd className="px-2 py-0.5 rounded bg-obsidian-800 text-gold-300 border border-obsidian-border">M</kbd>
              </div>
              <div className="p-2.5 rounded-xl bg-obsidian-900/80 border border-obsidian-border/70 flex items-center justify-between">
                <span className="text-metallic-muted">Next Track:</span>
                <kbd className="px-2 py-0.5 rounded bg-obsidian-800 text-gold-300 border border-obsidian-border">Shift + →</kbd>
              </div>
              <div className="p-2.5 rounded-xl bg-obsidian-900/80 border border-obsidian-border/70 flex items-center justify-between">
                <span className="text-metallic-muted">Open Lyrics:</span>
                <kbd className="px-2 py-0.5 rounded bg-obsidian-800 text-gold-300 border border-obsidian-border">L</kbd>
              </div>
            </div>
          </div>

          {/* Section 4: Data & Local History */}
          <div className="pt-3 border-t border-obsidian-border/60 flex items-center justify-between">
            <div>
              <div className="text-xs font-heading font-semibold text-white">
                Listening History
              </div>
              <div className="text-[11px] font-mono text-metallic-muted">
                Clear locally cached recent tracks.
              </div>
            </div>

            <button
              onClick={handleClearData}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{clearedToast ? "Cleared!" : "Clear History"}</span>
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-obsidian-900/80 border-t border-obsidian-border/80 flex items-center justify-between">
          <span className="text-[11px] font-mono text-metallic-dark">
            NAADSHILP Pro Audio Engine v2.4
          </span>
          <button
            onClick={() => setIsSettingsOpen(false)}
            className="px-6 py-2 rounded-xl text-xs font-heading font-bold bg-gold-400 text-obsidian-950 hover:bg-gold-300 transition-colors shadow-glow-gold"
          >
            Save & Done
          </button>
        </div>

      </div>
    </div>
  );
}
