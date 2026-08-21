import React, { useState } from 'react';
import { 
  Minimize2, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle, 
  Repeat, 
  Heart, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Mic, 
  FileText, 
  Disc3, 
  Languages
} from 'lucide-react';
import { useMusic } from '../context/MusicContext';

export default function FullscreenPlayer() {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffle,
    repeatMode,
    isFavorite,
    toggleFavorite,
    togglePlay,
    nextTrack,
    prevTrack,
    seekTo,
    setVolume,
    setIsMuted,
    setIsShuffle,
    setRepeatMode,
    isFullscreenPlayer,
    setIsFullscreenPlayer,
    setSelectedLyricsTrack
  } = useMusic();

  const [showTranslation, setShowTranslation] = useState(false);

  if (!isFullscreenPlayer) return null;

  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const isLiked = isFavorite(currentTrack.id);

  return (
    <div className="fixed inset-0 z-50 bg-[#050608]/98 backdrop-blur-3xl flex flex-col justify-between p-6 sm:p-12 overflow-y-auto animate-fadeIn">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold-400/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-sonic-cyan/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Bar: Brand, Song Badge & Close */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gold-400/20 border border-gold-400/40 flex items-center justify-center font-cinzel font-bold text-gold-300">
            N
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
              NAADSHILP CINEMATIC EXPERIENCE
            </div>
            <div className="text-[11px] font-mono text-metallic-muted">
              ALFAAZ Universe • 24-bit Lossless Studio
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsFullscreenPlayer(false)}
          className="p-2.5 rounded-full bg-obsidian-900 border border-obsidian-border hover:border-gold-400/40 text-metallic-muted hover:text-white transition-colors"
          title="Exit Fullscreen"
        >
          <Minimize2 className="w-5 h-5" />
        </button>
      </div>

      {/* Main Center Stage: Artwork & Live Lyrics Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center my-auto py-8 z-10 max-w-7xl mx-auto w-full">
        
        {/* Left Side: Large Album Artwork & Disc Visual */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
          
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-3xl overflow-hidden border-2 border-gold-400/40 shadow-glow-gold-lg p-2 bg-gradient-to-b from-obsidian-850 to-obsidian-950 group">
            <img 
              src={currentTrack.coverImage || "/images/banner.jpg"} 
              alt={currentTrack.title}
              className={`w-full h-full object-cover rounded-2xl transition-transform duration-700 ${isPlaying ? 'scale-105' : 'group-hover:scale-102'}`}
            />
            {/* Ambient Vinyl Groove Overlay */}
            <div className="absolute inset-2 rounded-2xl border border-gold-400/20 pointer-events-none" />
          </div>

          <div className="mt-6 space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-xs font-mono text-gold-300 uppercase tracking-widest">
              <Sparkles className="w-3 h-3 text-gold-400" />
              {currentTrack.category}
            </div>
            <h2 className="text-2xl sm:text-4xl font-heading font-black text-white tracking-tight">
              {currentTrack.title}
            </h2>
            <p className="text-sm sm:text-base font-mono text-gold-400 font-semibold tracking-wider">
              ALFAAZ • {currentTrack.album}
            </p>
          </div>

        </div>

        {/* Right Side: Lyrics & Verse Sanctuary */}
        <div className="lg:col-span-7 flex flex-col justify-between h-full max-h-[500px] bg-obsidian-900/60 rounded-3xl p-6 sm:p-8 border border-obsidian-border/80 relative overflow-hidden backdrop-blur-xl">
          
          {/* Header with Translation Switch */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-obsidian-border/70">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-metallic-muted">
              <Mic className="w-4 h-4 text-gold-400" />
              <span>Poetic Verse & Lyrics</span>
            </div>

            <button
              onClick={() => setShowTranslation(!showTranslation)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-obsidian-800 hover:bg-obsidian-750 text-gold-300 border border-gold-400/30 transition-colors"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{showTranslation ? "Show Original Devanagari" : "English Meaning"}</span>
            </button>
          </div>

          {/* Scrolling Lyrics */}
          <div className="flex-1 overflow-y-auto pr-2 space-y-4 text-left">
            {showTranslation ? (
              <div className="font-heading text-base sm:text-lg text-metallic-silver leading-relaxed whitespace-pre-wrap">
                {currentTrack.englishTranslation || currentTrack.theme}
              </div>
            ) : (
              <div className="font-heading text-lg sm:text-2xl text-white font-medium leading-relaxed whitespace-pre-wrap">
                {currentTrack.fullLyrics}
              </div>
            )}
          </div>

          {/* Theme Quote */}
          <div className="mt-4 pt-3 border-t border-obsidian-border/70 text-xs font-mono italic text-gold-300/80">
            "{currentTrack.theme}"
          </div>

        </div>

      </div>

      {/* Bottom Stage: High-Fidelity Controls */}
      <div className="max-w-4xl mx-auto w-full z-10 space-y-4">
        
        {/* Scrubber Slider */}
        <div className="space-y-1.5">
          <div 
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const ratio = Math.max(0, Math.min(1, clickX / rect.width));
              seekTo(ratio * duration);
            }}
            className="h-2 bg-obsidian-800 rounded-full overflow-hidden cursor-pointer relative"
          >
            <div 
              className="h-full bg-gradient-to-r from-gold-500 via-gold-400 to-amber-300 transition-all duration-75"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-metallic-muted">
            <span>{formatTime(currentTime)}</span>
            <span className="text-[10px] uppercase tracking-widest text-metallic-dark">
              {isPlaying ? "Streaming Lossless Master" : "Paused"}
            </span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Buttons Row */}
        <div className="flex items-center justify-between">
          
          <button
            onClick={() => toggleFavorite(currentTrack.id)}
            className="p-3 rounded-full text-metallic-muted hover:text-rose-400 transition-colors"
          >
            <Heart className={`w-6 h-6 ${isLiked ? 'text-rose-500 fill-rose-500' : ''}`} />
          </button>

          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsShuffle(!isShuffle)}
              className={`p-2 transition-colors ${isShuffle ? 'text-gold-400' : 'text-metallic-dark hover:text-white'}`}
            >
              <Shuffle className="w-5 h-5" />
            </button>

            <button
              onClick={prevTrack}
              className="p-3 text-metallic-silver hover:text-white transition-colors"
            >
              <SkipBack className="w-7 h-7" />
            </button>

            <button
              onClick={togglePlay}
              className="p-4 rounded-full bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 text-obsidian-950 shadow-glow-gold hover:scale-105 active:scale-95 transition-all"
            >
              {isPlaying ? <Pause className="w-7 h-7 fill-obsidian-950" /> : <Play className="w-7 h-7 fill-obsidian-950 ml-0.5" />}
            </button>

            <button
              onClick={nextTrack}
              className="p-3 text-metallic-silver hover:text-white transition-colors"
            >
              <SkipForward className="w-7 h-7" />
            </button>

            <button
              onClick={() => setRepeatMode(repeatMode === 'off' ? 'all' : repeatMode === 'all' ? 'one' : 'off')}
              className={`p-2 transition-colors ${repeatMode !== 'off' ? 'text-gold-400' : 'text-metallic-dark hover:text-white'}`}
            >
              <Repeat className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => setIsMuted(!isMuted)} className="p-2 text-metallic-muted hover:text-white">
              {isMuted ? <VolumeX className="w-5 h-5 text-rose-400" /> : <Volume2 className="w-5 h-5 text-gold-400" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                if (isMuted) setIsMuted(false);
              }}
              className="w-24 h-1 bg-obsidian-800 rounded-lg appearance-none cursor-pointer accent-gold-400"
            />
          </div>

        </div>

      </div>

    </div>
  );
}
