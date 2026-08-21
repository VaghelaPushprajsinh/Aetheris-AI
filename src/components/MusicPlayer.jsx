import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle, 
  Repeat, 
  Repeat1,
  Volume2, 
  VolumeX, 
  Volume1,
  Heart, 
  FileText, 
  Maximize2, 
  ListMusic, 
  Activity, 
  Disc3,
  Sparkles
} from 'lucide-react';
import { useMusic } from '../context/MusicContext';

export default function MusicPlayer() {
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
    setSelectedLyricsTrack,
    isFullscreenPlayer,
    setIsFullscreenPlayer,
    isVisualizerOpen,
    setIsVisualizerOpen,
    isQueueOpen,
    setIsQueueOpen,
    audioQuality
  } = useMusic();

  const [hoverTime, setHoverTime] = useState(null);
  const [hoverPosition, setHoverPosition] = useState(0);

  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const ratio = Math.max(0, Math.min(1, clickX / width));
    seekTo(ratio * duration);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const ratio = Math.max(0, Math.min(1, clickX / width));
    setHoverPosition(clickX);
    setHoverTime(ratio * duration);
  };

  const handleMouseLeave = () => {
    setHoverTime(null);
  };

  const cycleRepeat = () => {
    if (repeatMode === 'off') setRepeatMode('all');
    else if (repeatMode === 'all') setRepeatMode('one');
    else setRepeatMode('off');
  };

  const isLiked = isFavorite(currentTrack.id);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-obsidian-950/95 backdrop-blur-2xl border-t border-obsidian-border/80 px-3 sm:px-6 py-2.5 sm:py-3 shadow-2xl">
      
      {/* Top Embedded Progress Bar for ultra-sleek scrubbing */}
      <div 
        onClick={handleSeek}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="absolute -top-1.5 left-0 right-0 h-3 group cursor-pointer flex items-center"
      >
        <div className="w-full h-1 bg-obsidian-800 group-hover:h-2 transition-all relative overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-gold-500 via-gold-400 to-amber-300 relative transition-all duration-75"
            style={{ width: `${progressPercent}%` }}
          >
            {/* Scrubber thumb */}
            <span className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-glow-gold opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>

        {/* Hover Time Tooltip */}
        {hoverTime !== null && (
          <div 
            className="absolute bottom-4 -translate-x-1/2 px-2 py-0.5 rounded bg-obsidian-900 border border-gold-400/40 text-[10px] font-mono text-gold-300 shadow-md pointer-events-none"
            style={{ left: `${hoverPosition}px` }}
          >
            {formatTime(hoverTime)}
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-6">
        
        {/* ========================================================================= */}
        {/* LEFT: ALBUM ARTWORK, SONG NAME, ALFAAZ, FAVORITE & LYRICS BUTTONS */}
        {/* ========================================================================= */}
        <div className="flex items-center gap-3 sm:gap-4 min-w-0 max-w-[35%] sm:max-w-[30%]">
          
          {/* Album Artwork with Vinyl Rotation Effect */}
          <div 
            onClick={() => setIsFullscreenPlayer(true)}
            className="relative w-11 h-11 sm:w-14 sm:h-14 rounded-xl overflow-hidden bg-obsidian-900 border border-gold-400/30 flex-shrink-0 cursor-pointer group shadow-glow-gold/20"
          >
            <img 
              src={currentTrack.coverImage || "/images/banner.jpg"} 
              alt={currentTrack.title}
              className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${isPlaying ? 'scale-105' : ''}`}
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <Maximize2 className="w-4 h-4 text-white" />
            </div>
            {isPlaying && (
              <span className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-gold-400 animate-ping" />
            )}
          </div>

          {/* Song Name & Artist */}
          <div className="truncate text-left">
            <div className="flex items-center gap-1.5 truncate">
              <h4 
                onClick={() => setSelectedLyricsTrack(currentTrack)}
                className="text-xs sm:text-sm font-heading font-bold text-white hover:text-gold-300 transition-colors cursor-pointer truncate"
              >
                {currentTrack.title}
              </h4>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-mono text-metallic-muted">
              <span className="text-gold-400 font-semibold tracking-wider">
                ALFAAZ
              </span>
              <span className="hidden md:inline">•</span>
              <span className="hidden md:inline text-metallic-dark truncate">
                {currentTrack.album}
              </span>
            </div>
          </div>

          {/* Favorite Toggle Button */}
          <button
            onClick={() => toggleFavorite(currentTrack.id)}
            className="p-1.5 rounded-lg text-metallic-muted hover:text-rose-400 transition-colors flex-shrink-0"
            title={isLiked ? "Remove from Favorites" : "Add to Favorites"}
            aria-label="Toggle Favorite"
          >
            <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${isLiked ? 'text-rose-500 fill-rose-500 shadow-glow-gold' : ''}`} />
          </button>

          {/* Lyrics Trigger */}
          <button
            onClick={() => setSelectedLyricsTrack(currentTrack)}
            className="hidden xl:flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono text-metallic-muted hover:text-gold-300 hover:bg-obsidian-900 border border-transparent hover:border-obsidian-border transition-colors flex-shrink-0"
            title="View Full Poetry & Lyrics"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Lyrics</span>
          </button>

        </div>

        {/* ========================================================================= */}
        {/* CENTER: PLAYBACK CONTROLS & TIMESTAMPS */}
        {/* ========================================================================= */}
        <div className="flex flex-col items-center gap-1.5 flex-1 max-w-xl">
          
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Shuffle Button */}
            <button
              onClick={() => setIsShuffle(!isShuffle)}
              className={`p-1.5 rounded-lg transition-colors ${
                isShuffle ? 'text-gold-400 bg-gold-400/10' : 'text-metallic-dark hover:text-white'
              }`}
              title={isShuffle ? "Shuffle On" : "Shuffle Off"}
              aria-label="Shuffle"
            >
              <Shuffle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            {/* Previous Track Button */}
            <button
              onClick={prevTrack}
              className="p-1.5 sm:p-2 rounded-full text-metallic-silver hover:text-white hover:bg-obsidian-850 transition-colors"
              title="Previous Track"
              aria-label="Previous Track"
            >
              <SkipBack className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Play / Pause Main Glow Button */}
            <button
              onClick={togglePlay}
              className="p-2.5 sm:p-3 rounded-full bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 text-obsidian-950 shadow-glow-gold hover:scale-105 active:scale-95 transition-all"
              title={isPlaying ? "Pause" : "Play"}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-obsidian-950" />
              ) : (
                <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-obsidian-950 ml-0.5" />
              )}
            </button>

            {/* Next Track Button */}
            <button
              onClick={nextTrack}
              className="p-1.5 sm:p-2 rounded-full text-metallic-silver hover:text-white hover:bg-obsidian-850 transition-colors"
              title="Next Track"
              aria-label="Next Track"
            >
              <SkipForward className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Repeat Mode Button */}
            <button
              onClick={cycleRepeat}
              className={`p-1.5 rounded-lg transition-colors ${
                repeatMode !== 'off' ? 'text-gold-400 bg-gold-400/10' : 'text-metallic-dark hover:text-white'
              }`}
              title={`Repeat: ${repeatMode}`}
              aria-label="Repeat"
            >
              {repeatMode === 'one' ? (
                <Repeat1 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              ) : (
                <Repeat className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              )}
            </button>

          </div>

          {/* Time Counter Bar */}
          <div className="hidden sm:flex items-center justify-between w-full max-w-sm text-[10px] font-mono text-metallic-muted">
            <span>{formatTime(currentTime)}</span>
            <div className="flex items-center gap-1 text-[9px] uppercase tracking-widest text-metallic-dark">
              <Sparkles className="w-2.5 h-2.5 text-gold-400" />
              <span>{currentTrack.category}</span>
            </div>
            <span>{formatTime(duration || currentTrack.durationSeconds)}</span>
          </div>

        </div>

        {/* ========================================================================= */}
        {/* RIGHT: VOLUME, VISUALIZER, QUEUE, FULLSCREEN */}
        {/* ========================================================================= */}
        <div className="flex items-center justify-end gap-2 sm:gap-3 min-w-0 max-w-[30%]">
          
          {/* Audio Quality Tag */}
          <div className="hidden 2xl:flex items-center gap-1.5 px-2 py-0.5 rounded bg-obsidian-900 border border-obsidian-border text-[10px] font-mono text-gold-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>FLAC 24-BIT</span>
          </div>

          {/* Volume Control */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-1 text-metallic-muted hover:text-white transition-colors"
              title={isMuted ? "Unmute" : "Mute"}
              aria-label="Toggle Mute"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-rose-400" />
              ) : volume < 0.5 ? (
                <Volume1 className="w-4 h-4 text-gold-300" />
              ) : (
                <Volume2 className="w-4 h-4 text-gold-400" />
              )}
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
              className="w-14 lg:w-20 h-1 bg-obsidian-800 rounded-lg appearance-none cursor-pointer accent-gold-400"
              title={`Volume: ${Math.round(volume * 100)}%`}
              aria-label="Volume Slider"
            />
          </div>

          {/* Visualizer HUD Trigger */}
          <button
            onClick={() => setIsVisualizerOpen(!isVisualizerOpen)}
            className={`p-1.5 sm:p-2 rounded-xl transition-colors ${
              isVisualizerOpen ? 'text-gold-400 bg-gold-400/15 border border-gold-400/40' : 'text-metallic-dark hover:text-white'
            }`}
            title="Toggle Audio Visualizer"
            aria-label="Toggle Audio Visualizer"
          >
            <Activity className="w-4 h-4" />
          </button>

          {/* Queue Drawer Trigger */}
          <button
            onClick={() => setIsQueueOpen(!isQueueOpen)}
            className={`p-1.5 sm:p-2 rounded-xl transition-colors ${
              isQueueOpen ? 'text-gold-400 bg-gold-400/15 border border-gold-400/40' : 'text-metallic-dark hover:text-white'
            }`}
            title="Playing Queue"
            aria-label="Playing Queue"
          >
            <ListMusic className="w-4 h-4" />
          </button>

          {/* Fullscreen Player Trigger */}
          <button
            onClick={() => setIsFullscreenPlayer(true)}
            className="p-1.5 sm:p-2 rounded-xl text-metallic-dark hover:text-white transition-colors"
            title="Fullscreen Player & Live Synced Lyrics"
            aria-label="Fullscreen Player"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

        </div>

      </div>

    </div>
  );
}
