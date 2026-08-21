import React from 'react';
import { Heart, Play, FileText, Music, Sparkles, ArrowRight } from 'lucide-react';
import { useMusic } from '../../context/MusicContext';
import { masterTracks } from '../../data/musicData';

export default function FavoritesView() {
  const { 
    favorites, 
    playTrack, 
    currentTrack, 
    isPlaying, 
    setSelectedLyricsTrack, 
    toggleFavorite,
    setActiveView 
  } = useMusic();

  const favoriteTracks = masterTracks.filter((t) => favorites.includes(t.id));

  const handlePlayAllFavorites = () => {
    if (favoriteTracks.length > 0) {
      playTrack(favoriteTracks[0], favoriteTracks);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-obsidian-border/80">
        <div>
          <div className="text-xs font-mono font-bold tracking-widest text-rose-400 uppercase flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
            Your Private Collection
          </div>
          <h1 className="text-2xl sm:text-4xl font-heading font-black text-white">
            Liked Songs ({favoriteTracks.length})
          </h1>
          <p className="text-xs sm:text-sm font-mono text-metallic-muted mt-1">
            Tracks saved to your device for instant high-fidelity streaming.
          </p>
        </div>

        {favoriteTracks.length > 0 && (
          <button
            onClick={handlePlayAllFavorites}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-heading font-bold text-xs sm:text-sm bg-gradient-to-r from-gold-400 to-amber-500 text-obsidian-950 shadow-glow-gold hover:scale-105 active:scale-95 transition-all"
          >
            <Play className="w-4 h-4 fill-obsidian-950" />
            <span>Play Liked Songs</span>
          </button>
        )}
      </div>

      {/* Tracklist */}
      {favoriteTracks.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-obsidian-900/40 border border-obsidian-border space-y-4">
          <Heart className="w-12 h-12 text-metallic-dark mx-auto stroke-1" />
          <h3 className="text-lg font-heading font-bold text-white">
            No favorite songs yet
          </h3>
          <p className="text-xs font-mono text-metallic-muted max-w-sm mx-auto">
            Click the heart icon on any song in the ALFAAZ discography to save it here.
          </p>
          <button
            onClick={() => setActiveView('songs')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-heading font-semibold bg-gold-400 text-obsidian-950 hover:bg-gold-300 transition-colors"
          >
            <span>Explore Songs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {favoriteTracks.map((track, idx) => {
            const isCurrent = currentTrack.id === track.id;

            return (
              <div
                key={track.id}
                onClick={() => playTrack(track, favoriteTracks)}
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
                      ALFAAZ • {track.album} • {track.genre}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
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
                    className="p-1.5 rounded-lg text-rose-500 hover:text-rose-400 transition-colors"
                    title="Remove from favorites"
                  >
                    <Heart className="w-4 h-4 fill-rose-500" />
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
