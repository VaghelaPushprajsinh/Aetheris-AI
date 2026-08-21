import React from 'react';
import { Clock, Play, FileText, Heart, Trash2, ArrowRight } from 'lucide-react';
import { useMusic } from '../../context/MusicContext';
import { masterTracks } from '../../data/musicData';

export default function HistoryView() {
  const { 
    history, 
    playTrack, 
    currentTrack, 
    setSelectedLyricsTrack, 
    isFavorite, 
    toggleFavorite,
    setActiveView 
  } = useMusic();

  const historyTracksWithTime = history.map((item) => {
    const track = masterTracks.find((t) => t.id === item.trackId);
    return track ? { ...track, playedAt: item.timestamp } : null;
  }).filter(Boolean);

  const formatRelativeTime = (timestamp) => {
    const diffMs = Date.now() - timestamp;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-obsidian-border/80">
        <div>
          <div className="text-xs font-mono font-bold tracking-widest text-sonic-cyan uppercase flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-sonic-cyan" />
            Session Playback Logs
          </div>
          <h1 className="text-2xl sm:text-4xl font-heading font-black text-white">
            Recently Played ({historyTracksWithTime.length})
          </h1>
          <p className="text-xs sm:text-sm font-mono text-metallic-muted mt-1">
            Revisit your recently streamed master tracks.
          </p>
        </div>
      </div>

      {/* History List */}
      {historyTracksWithTime.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-obsidian-900/40 border border-obsidian-border space-y-4">
          <Clock className="w-12 h-12 text-metallic-dark mx-auto stroke-1" />
          <h3 className="text-lg font-heading font-bold text-white">
            No recently played songs yet
          </h3>
          <p className="text-xs font-mono text-metallic-muted max-w-sm mx-auto">
            Play any song from the ALFAAZ universe and your listening stream will appear here.
          </p>
          <button
            onClick={() => setActiveView('songs')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-heading font-semibold bg-gold-400 text-obsidian-950 hover:bg-gold-300 transition-colors"
          >
            <span>Start Listening</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {historyTracksWithTime.map((track, idx) => {
            const isCurrent = currentTrack.id === track.id;
            const isLiked = isFavorite(track.id);

            return (
              <div
                key={`${track.id}-${idx}`}
                onClick={() => playTrack(track)}
                className={`cursor-pointer p-3.5 sm:p-4 rounded-2xl border transition-all flex items-center justify-between group ${
                  isCurrent
                    ? 'bg-obsidian-900 border-gold-400/60 shadow-glow-gold/20'
                    : 'bg-obsidian-900/50 hover:bg-obsidian-900 border-obsidian-border/70 hover:border-gold-400/30'
                }`}
              >
                <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                  <span className="font-mono text-xs font-bold text-metallic-dark w-4 text-center">
                    {idx + 1}
                  </span>

                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-obsidian-800 flex-shrink-0">
                    <img 
                      src={track.coverImage || "/images/banner.jpg"} 
                      alt={track.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="truncate text-left">
                    <h3 className={`text-sm font-heading font-bold truncate ${isCurrent ? 'text-gold-300' : 'text-white group-hover:text-gold-300'}`}>
                      {track.title}
                    </h3>
                    <p className="text-xs font-mono text-metallic-muted truncate">
                      ALFAAZ • {track.album} • {track.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-mono text-gold-400/80 bg-gold-400/10 px-2 py-0.5 rounded border border-gold-400/20">
                    {formatRelativeTime(track.playedAt)}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedLyricsTrack(track);
                    }}
                    className="p-1.5 rounded-lg text-metallic-dark hover:text-gold-300 transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(track.id);
                    }}
                    className="p-1.5 rounded-lg text-metallic-dark hover:text-rose-400 transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'text-rose-500 fill-rose-500' : ''}`} />
                  </button>

                  <span className="text-xs font-mono text-metallic-muted">
                    {track.duration}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
