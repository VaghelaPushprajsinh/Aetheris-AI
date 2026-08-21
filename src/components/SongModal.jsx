import React, { useState } from 'react';
import { 
  X, 
  Play, 
  Pause, 
  Copy, 
  Check, 
  Sparkles, 
  Mic, 
  FileText, 
  Languages, 
  Share2, 
  Heart,
  Disc3
} from 'lucide-react';
import { useMusic } from '../context/MusicContext';

export default function SongModal({ track, onClose }) {
  const { playTrack, currentTrack, isPlaying, togglePlay, isFavorite, toggleFavorite } = useMusic();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('devanagari'); // 'devanagari' | 'english' | 'story'

  if (!track) return null;

  const isCurrentTrack = currentTrack.id === track.id;
  const isLiked = isFavorite(track.id);

  const handleCopy = () => {
    const textToCopy = activeTab === 'devanagari' ? track.fullLyrics : track.englishTranslation;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePlay = () => {
    if (isCurrentTrack) {
      togglePlay();
    } else {
      playTrack(track);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] bg-obsidian-950 rounded-3xl border border-gold-400/40 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header Background */}
        <div className="p-6 pb-4 bg-gradient-to-b from-obsidian-850 to-obsidian-950 border-b border-obsidian-border/80 relative">
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-obsidian-900 border border-obsidian-border hover:border-gold-400/50 text-metallic-muted hover:text-white transition-colors"
            aria-label="Close Lyrics View"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badges */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-gold-400/15 text-gold-300 border border-gold-400/30 uppercase tracking-widest">
              NAADSHILP MASTER LYRICS
            </span>
            <span className="text-[10px] font-mono text-metallic-muted">
              {track.category}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-heading font-black text-white">
            {track.title}
          </h2>
          <p className="text-xs font-mono text-gold-400 mt-0.5 font-semibold">
            {track.role} • Album: {track.album}
          </p>

          {/* Quick Actions Row */}
          <div className="flex flex-wrap items-center gap-3 mt-4">
            
            {/* Play Button */}
            <button
              onClick={handlePlay}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-heading font-bold bg-gradient-to-r from-gold-400 to-amber-500 text-obsidian-950 hover:brightness-110 shadow-glow-gold transition-all"
            >
              {isCurrentTrack && isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-obsidian-950" />
                  <span>Pause Song</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-obsidian-950" />
                  <span>{isCurrentTrack ? "Resume Song" : "Play This Song"}</span>
                </>
              )}
            </button>

            {/* Favorite */}
            <button
              onClick={() => toggleFavorite(track.id)}
              className={`p-2 rounded-xl border transition-colors ${
                isLiked 
                  ? 'bg-rose-500/15 text-rose-400 border-rose-500/40' 
                  : 'bg-obsidian-900 text-metallic-muted border-obsidian-border hover:text-white'
              }`}
              title="Favorite"
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-400' : ''}`} />
            </button>

            {/* Copy Lyrics */}
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono bg-obsidian-900 hover:bg-obsidian-800 border border-obsidian-border text-metallic-silver transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-gold-400" />}
              <span>{copied ? "Copied to Clipboard!" : "Copy Lyrics"}</span>
            </button>

          </div>

          {/* View Tab Switcher */}
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-obsidian-border/60">
            <button
              onClick={() => setActiveTab('devanagari')}
              className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-colors ${
                activeTab === 'devanagari'
                  ? 'bg-gold-400/20 text-gold-300 border border-gold-400/40 font-bold'
                  : 'text-metallic-muted hover:text-white'
              }`}
            >
              Devanagari / Hindi
            </button>
            <button
              onClick={() => setActiveTab('english')}
              className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-colors ${
                activeTab === 'english'
                  ? 'bg-gold-400/20 text-gold-300 border border-gold-400/40 font-bold'
                  : 'text-metallic-muted hover:text-white'
              }`}
            >
              English Poetic Translation
            </button>
            <button
              onClick={() => setActiveTab('story')}
              className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-colors ${
                activeTab === 'story'
                  ? 'bg-gold-400/20 text-gold-300 border border-gold-400/40 font-bold'
                  : 'text-metallic-muted hover:text-white'
              }`}
            >
              Song Story & Philosophy
            </button>
          </div>

        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          
          {/* Poetic Theme Banner */}
          <div className="p-3.5 rounded-xl bg-obsidian-900 border border-gold-400/20 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs font-mono text-gold-300/90 leading-relaxed">
              <strong>Core Theme:</strong> {track.theme}
            </p>
          </div>

          {/* Tab 1: Devanagari Lyrics */}
          {activeTab === 'devanagari' && (
            <div className="bg-obsidian-900/70 rounded-2xl p-6 border border-obsidian-border/80">
              <pre className="font-heading text-sm sm:text-base text-metallic-silver whitespace-pre-wrap leading-loose font-normal">
                {track.fullLyrics}
              </pre>
            </div>
          )}

          {/* Tab 2: English Translation */}
          {activeTab === 'english' && (
            <div className="bg-obsidian-900/70 rounded-2xl p-6 border border-obsidian-border/80">
              <pre className="font-heading text-sm sm:text-base text-metallic-silver whitespace-pre-wrap leading-loose font-normal italic">
                {track.englishTranslation || track.theme}
              </pre>
            </div>
          )}

          {/* Tab 3: Song Story & Lore */}
          {activeTab === 'story' && (
            <div className="bg-obsidian-900/70 rounded-2xl p-6 border border-obsidian-border/80 space-y-4">
              <div>
                <h4 className="text-sm font-heading font-bold text-white mb-1">
                  The Genesis of "{track.title}"
                </h4>
                <p className="text-xs sm:text-sm text-metallic-muted leading-relaxed">
                  {track.story}
                </p>
              </div>

              <div className="pt-3 border-t border-obsidian-border/60">
                <h5 className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold mb-2">
                  Technical Sonic Specs
                </h5>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2 rounded bg-obsidian-950 text-metallic-muted">
                    <span className="text-white font-semibold">Artist:</span> ALFAAZ
                  </div>
                  <div className="p-2 rounded bg-obsidian-950 text-metallic-muted">
                    <span className="text-white font-semibold">Album:</span> {track.album}
                  </div>
                  <div className="p-2 rounded bg-obsidian-950 text-metallic-muted">
                    <span className="text-white font-semibold">Tuning:</span> 432Hz Harmonic
                  </div>
                  <div className="p-2 rounded bg-obsidian-950 text-metallic-muted">
                    <span className="text-white font-semibold">Year:</span> {track.releaseYear}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {track.tags && track.tags.map((tag, idx) => (
              <span 
                key={idx}
                className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-obsidian-900 text-metallic-dark border border-obsidian-border"
              >
                #{tag}
              </span>
            ))}
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-obsidian-900/80 border-t border-obsidian-border/80 flex items-center justify-between">
          <span className="text-[11px] font-mono text-metallic-dark">
            “Har Ehsaas Ki Awaaz.” — NAADSHILP
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-heading font-bold bg-obsidian-800 hover:bg-obsidian-750 text-white border border-obsidian-border transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
