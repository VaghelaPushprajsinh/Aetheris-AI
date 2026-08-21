import React from 'react';
import { X, ListMusic, Play, Trash2, Disc3, Sparkles, Volume2 } from 'lucide-react';
import { useMusic } from '../context/MusicContext';

export default function QueueDrawer() {
  const {
    isQueueOpen,
    setIsQueueOpen,
    queue,
    currentTrack,
    currentTrackIndex,
    playTrack,
    removeFromQueue,
    clearQueue,
    isPlaying
  } = useMusic();

  if (!isQueueOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 animate-fadeIn"
        onClick={() => setIsQueueOpen(false)}
      />

      {/* Drawer Panel */}
      <aside className="fixed top-0 bottom-0 right-0 w-80 sm:w-96 bg-obsidian-950/98 backdrop-blur-2xl border-l border-obsidian-border/80 z-50 flex flex-col justify-between p-5 shadow-2xl animate-slideLeft">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-obsidian-border/70">
          <div className="flex items-center gap-2">
            <ListMusic className="w-5 h-5 text-gold-400" />
            <h3 className="font-heading font-bold text-base text-white">
              Playback Queue ({queue.length})
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {queue.length > 1 && (
              <button
                onClick={clearQueue}
                className="px-2.5 py-1 rounded text-xs font-mono text-metallic-muted hover:text-rose-400 hover:bg-obsidian-900 transition-colors"
                title="Clear Upcoming Queue"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setIsQueueOpen(false)}
              className="p-1.5 rounded-lg text-metallic-muted hover:text-white hover:bg-obsidian-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto py-4 space-y-6">
          
          {/* Section 1: Now Playing */}
          <div>
            <div className="text-[10px] font-mono font-bold tracking-widest text-gold-400 uppercase mb-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
              Now Playing
            </div>

            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-gold-400/15 via-obsidian-900 to-obsidian-850 border border-gold-400/40 flex items-center justify-between shadow-glow-gold/20">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-obsidian-800 flex-shrink-0">
                  <img 
                    src={currentTrack.coverImage || "/images/banner.jpg"} 
                    alt={currentTrack.title}
                    className="w-full h-full object-cover"
                  />
                  {isPlaying && (
                    <div className="absolute inset-0 bg-gold-400/20 flex items-center justify-center">
                      <Disc3 className="w-5 h-5 text-gold-300 animate-spin" />
                    </div>
                  )}
                </div>

                <div className="truncate">
                  <h4 className="text-sm font-heading font-bold text-white truncate">
                    {currentTrack.title}
                  </h4>
                  <p className="text-xs font-mono text-gold-400">
                    ALFAAZ • {currentTrack.duration}
                  </p>
                </div>
              </div>

              <div className="text-xs font-mono text-gold-400 font-bold px-2 py-1 rounded bg-gold-400/10 border border-gold-400/30">
                Active
              </div>
            </div>
          </div>

          {/* Section 2: Next Up */}
          <div>
            <div className="text-[10px] font-mono font-bold tracking-widest text-metallic-dark uppercase mb-2">
              Next Up in Queue
            </div>

            {queue.length <= 1 ? (
              <div className="p-6 rounded-2xl bg-obsidian-900/50 border border-obsidian-border text-center text-xs font-mono text-metallic-muted">
                No more queued songs. Add more from the ALFAAZ discography!
              </div>
            ) : (
              <div className="space-y-2">
                {queue.map((track, idx) => {
                  if (idx === currentTrackIndex) return null;
                  return (
                    <div
                      key={`${track.id}-${idx}`}
                      onClick={() => playTrack(track)}
                      className="cursor-pointer p-3 rounded-xl bg-obsidian-900/60 hover:bg-obsidian-850 border border-obsidian-border/70 hover:border-gold-400/40 transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg overflow-hidden bg-obsidian-800 flex-shrink-0 relative">
                          <img 
                            src={track.coverImage || "/images/banner.jpg"} 
                            alt={track.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <Play className="w-3.5 h-3.5 fill-white text-white" />
                          </div>
                        </div>

                        <div className="truncate">
                          <h5 className="text-xs font-heading font-semibold text-white group-hover:text-gold-300 transition-colors truncate">
                            {track.title}
                          </h5>
                          <p className="text-[10px] font-mono text-metallic-muted truncate">
                            ALFAAZ • {track.category}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-metallic-dark">
                          {track.duration}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFromQueue(idx);
                          }}
                          className="p-1 text-metallic-dark hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Remove from queue"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

        {/* Footer info */}
        <div className="pt-3 border-t border-obsidian-border/70 text-[10px] font-mono text-metallic-dark flex items-center justify-between">
          <span className="flex items-center gap-1 text-gold-400">
            <Sparkles className="w-3 h-3" />
            ALFAAZ Private Stream
          </span>
          <span>FLAC 24-bit Mode</span>
        </div>

      </aside>
    </>
  );
}
