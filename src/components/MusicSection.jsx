import React, { useState, useRef, useEffect } from 'react';
import { 
  Music, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  FileText, 
  ExternalLink, 
  Sparkles, 
  Mic2, 
  Radio, 
  Headphones,
  Disc3
} from 'lucide-react';
import { YoutubeIcon, InstagramIcon, SpotifyIcon } from './SocialIcons';
import { creativeTracks, socialLinks } from '../data/musicData';
import SongModal from './SongModal';

export default function MusicSection() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedLyricsTrack, setSelectedLyricsTrack] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);

  const audioRef = useRef(null);
  const activeTrack = creativeTracks[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      if (audioRef.current.duration) {
        setDuration(audioRef.current.duration);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.error("Audio playback error:", err);
      });
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const selectTrack = (idx) => {
    setCurrentTrackIndex(idx);
    setCurrentTime(0);
    const audio = audioRef.current;
    if (audio) {
      audio.src = creativeTracks[idx].audioSrc;
      audio.load();
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.error("Track switch play error:", err);
      });
    }
  };

  const nextTrack = () => {
    const nextIdx = (currentTrackIndex + 1) % creativeTracks.length;
    selectTrack(nextIdx);
  };

  const prevTrack = () => {
    const prevIdx = (currentTrackIndex - 1 + creativeTracks.length) % creativeTracks.length;
    selectTrack(prevIdx);
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const clickRatio = Math.max(0, Math.min(1, clickX / width));
    if (audioRef.current && duration) {
      audioRef.current.currentTime = clickRatio * duration;
      setCurrentTime(clickRatio * duration);
    }
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds === 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section id="music" className="py-24 relative overflow-hidden">
      {/* Hidden HTML5 Audio Element for Direct Real Audio Playback */}
      <audio
        ref={audioRef}
        src={activeTrack.audioSrc}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        preload="auto"
      />

      {/* Background Ambience */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-card border border-gold-accent/30 text-xs font-mono font-semibold text-gold-accent uppercase tracking-widest mb-3 shadow-glow-gold">
            <Mic2 className="w-3.5 h-3.5" />
            Original Audio Vault
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-3">
            BEYOND <span className="text-gold-accent text-glow-gold">CODE</span>
          </h2>
          <p className="text-base sm:text-xl font-heading font-semibold text-electric-blue max-w-2xl mx-auto">
            I don't just build systems. I build emotions through words and music.
          </p>
          
          {/* Highlight Badge */}
          <div className="flex items-center justify-center gap-2 mt-4 text-xs font-mono tracking-wider text-soft-gray uppercase">
            <span className="text-white font-medium">Songwriter</span>
            <span className="text-gold-accent">•</span>
            <span className="text-white font-medium">Lyricist</span>
            <span className="text-gold-accent">•</span>
            <span className="text-white font-medium">Singer</span>
          </div>
        </div>

        {/* Music Player & Tracklist Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Left Column: Interactive Audio Player Card */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 border border-navy-border flex flex-col justify-between relative overflow-hidden">
            
            {/* Top Player Status */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${isPlaying ? 'bg-emerald-400 animate-ping' : 'bg-gold-accent'}`} />
                <span className="text-xs font-mono uppercase tracking-widest text-soft-muted">
                  {isPlaying ? 'Now Playing Original Audio' : 'Ready to Play'}
                </span>
              </div>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-navy-deep text-gold-accent border border-navy-border">
                {activeTrack.category}
              </span>
            </div>

            {/* Track Info */}
            <div className="my-2">
              <div className="flex items-center gap-2">
                <Disc3 className={`w-5 h-5 text-gold-accent ${isPlaying ? 'animate-spin' : ''}`} />
                <span className="text-xs font-mono text-electric-blue uppercase tracking-wider">
                  {activeTrack.role}
                </span>
              </div>
              <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-white mt-1">
                {activeTrack.title}
              </h3>
              <p className="text-sm text-soft-gray mt-2 italic">
                "{activeTrack.excerpt}"
              </p>
            </div>

            {/* Equalizer Waveform Animation */}
            <div className="my-6 p-4 rounded-xl bg-navy-deep/90 border border-navy-border/70">
              <div className="flex items-end justify-between gap-1 h-16 px-2">
                {[30, 65, 45, 80, 95, 40, 70, 85, 30, 60, 100, 75, 50, 90, 65, 35, 75, 95, 55, 80, 45, 60, 90, 70, 40, 85, 50, 30].map((val, idx) => (
                  <span
                    key={idx}
                    className={`w-1 sm:w-1.5 rounded-full transition-all duration-150 ${
                      isPlaying
                        ? 'bg-gradient-to-t from-electric-blue via-cyan-400 to-gold-accent'
                        : 'bg-navy-border/80'
                    }`}
                    style={{
                      height: isPlaying 
                        ? `${Math.max(8, Math.sin((idx + currentTime * 3) * 0.5) * 26 + 28)}px`
                        : `${(val / 100) * 40}px`
                    }}
                  />
                ))}
              </div>

              {/* Interactive Scrub / Seek Slider */}
              <div 
                onClick={handleSeek}
                className="mt-4 pt-2 cursor-pointer group flex flex-col gap-1.5"
                title="Click to seek"
              >
                <div className="h-2 bg-navy-card rounded-full overflow-hidden relative">
                  <div 
                    className="h-full bg-gradient-to-r from-electric-blue via-cyan-400 to-gold-accent transition-all duration-100"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-soft-muted">
                  <span>{formatTime(currentTime)}</span>
                  <span className="text-[10px] text-soft-gray uppercase font-mono tracking-wider">
                    {isPlaying ? 'Streaming Audio' : 'Click bar to seek'}
                  </span>
                  <span>{duration > 0 ? formatTime(duration) : activeTrack.duration}</span>
                </div>
              </div>
            </div>

            {/* Audio Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-navy-border/60">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedLyricsTrack(activeTrack)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono text-soft-gray hover:text-white bg-navy-deep border border-navy-border hover:border-gold-accent transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-gold-accent" />
                  <span>Read Full Lyrics</span>
                </button>
              </div>

              {/* Playback Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={prevTrack}
                  className="p-2 rounded-full hover:bg-navy-card text-soft-gray hover:text-white transition-colors"
                  aria-label="Previous Song"
                >
                  <SkipBack className="w-5 h-5" />
                </button>

                <button
                  onClick={togglePlay}
                  className="p-3.5 rounded-full bg-gradient-to-r from-gold-accent to-gold-hover text-navy-deep shadow-glow-gold hover:scale-105 active:scale-95 transition-all"
                  aria-label={isPlaying ? "Pause Song" : "Play Song"}
                >
                  {isPlaying ? <Pause className="w-6 h-6 fill-navy-deep" /> : <Play className="w-6 h-6 fill-navy-deep ml-0.5" />}
                </button>

                <button
                  onClick={nextTrack}
                  className="p-2 rounded-full hover:bg-navy-card text-soft-gray hover:text-white transition-colors"
                  aria-label="Next Song"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>

              {/* Volume & Mute */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 rounded-lg text-soft-muted hover:text-soft-light transition-colors"
                  aria-label="Mute / Unmute"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-gold-accent" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setVolume(parseFloat(e.target.value));
                    if (isMuted) setIsMuted(false);
                  }}
                  className="w-16 h-1 bg-navy-border rounded-lg appearance-none cursor-pointer accent-gold-accent"
                  aria-label="Volume Slider"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Track Catalog & Playlist */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            
            <div className="space-y-3">
              <div className="flex items-center justify-between px-2 mb-1">
                <span className="text-xs font-mono uppercase tracking-widest text-soft-muted">
                  Pushpraj Originals (3 Songs)
                </span>
                <span className="text-xs font-mono text-gold-accent">
                  Original Tracks
                </span>
              </div>

              {creativeTracks.map((track, idx) => {
                const isCurrent = currentTrackIndex === idx;
                return (
                  <div
                    key={track.id}
                    onClick={() => selectTrack(idx)}
                    className={`cursor-pointer rounded-xl p-4 border transition-all duration-200 flex items-center justify-between ${
                      isCurrent
                        ? "bg-navy-card border-gold-accent/70 shadow-glow-gold/25 scale-[1.01]"
                        : "bg-navy-card/40 border-navy-border/60 hover:bg-navy-card/70 hover:border-navy-border"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-xs ${
                        isCurrent && isPlaying 
                          ? "bg-gold-accent text-navy-deep shadow-glow-gold animate-pulse" 
                          : isCurrent 
                            ? "bg-gold-accent/20 text-gold-accent border border-gold-accent/40"
                            : "bg-navy-deep text-soft-muted border border-navy-border"
                      }`}>
                        {isCurrent && isPlaying ? <Play className="w-4 h-4 fill-navy-deep" /> : track.id}
                      </div>
                      <div>
                        <h4 className={`font-heading font-bold text-sm ${isCurrent ? 'text-gold-accent' : 'text-white'}`}>
                          {track.title}
                        </h4>
                        <p className="text-[11px] text-soft-muted font-mono">
                          {track.role}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedLyricsTrack(track);
                        }}
                        className="p-1.5 rounded-md hover:bg-navy-deep text-soft-muted hover:text-gold-accent transition-colors"
                        title="View Lyrics"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-mono text-soft-muted">
                        {track.duration}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social & Creative Channels */}
            <div className="glass-card rounded-xl p-5 border border-navy-border">
              <div className="text-xs font-mono uppercase tracking-widest text-soft-muted mb-3 flex items-center gap-2">
                <Headphones className="w-3.5 h-3.5 text-electric-blue" />
                Follow & Listen Across Platforms
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-navy-deep hover:bg-navy-card border border-navy-border hover:border-pink-500/50 text-xs font-medium text-white transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-pink-400" />
                  <span>@alfaaz.__.writes</span>
                </a>
                <a
                  href={socialLinks.naadshilpInstagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-navy-deep hover:bg-navy-card border border-navy-border hover:border-gold-accent/50 text-xs font-medium text-white transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-gold-accent" />
                  <span>@naadshilp</span>
                </a>
                <a
                  href={socialLinks.spotify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-navy-deep hover:bg-navy-card border border-navy-border hover:border-emerald-500/50 text-xs font-medium text-white transition-colors"
                >
                  <SpotifyIcon className="w-4 h-4 text-emerald-400" />
                  <span>Spotify Profile</span>
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-navy-deep hover:bg-navy-card border border-navy-border hover:border-electric-blue text-xs font-medium text-white transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-gold-accent" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Lyrics Modal */}
      {selectedLyricsTrack && (
        <SongModal
          track={selectedLyricsTrack}
          onClose={() => setSelectedLyricsTrack(null)}
        />
      )}
    </section>
  );
}
