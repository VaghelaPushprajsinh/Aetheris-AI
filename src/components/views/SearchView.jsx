import React from 'react';
import { Search, Play, FileText, Heart, Disc, Sparkles, X, Music } from 'lucide-react';
import { useMusic } from '../../context/MusicContext';
import { masterTracks, albumsData, curatedPlaylists } from '../../data/musicData';

export default function SearchView() {
  const { 
    searchQuery, 
    setSearchQuery, 
    playTrack, 
    currentTrack, 
    setSelectedLyricsTrack, 
    isFavorite, 
    toggleFavorite,
    playAlbum,
    playPlaylist
  } = useMusic();

  const q = searchQuery.toLowerCase().trim();

  const matchedTracks = q ? masterTracks.filter((track) => 
    track.title.toLowerCase().includes(q) ||
    track.category.toLowerCase().includes(q) ||
    track.genre.toLowerCase().includes(q) ||
    track.album.toLowerCase().includes(q) ||
    track.theme.toLowerCase().includes(q) ||
    track.fullLyrics.toLowerCase().includes(q) ||
    (track.tags && track.tags.some(tag => tag.toLowerCase().includes(q)))
  ) : masterTracks;

  const matchedAlbums = q ? albumsData.filter((album) =>
    album.title.toLowerCase().includes(q) ||
    album.subtitle.toLowerCase().includes(q) ||
    album.genre.toLowerCase().includes(q) ||
    album.description.toLowerCase().includes(q)
  ) : [];

  const matchedPlaylists = q ? curatedPlaylists.filter((pl) =>
    pl.title.toLowerCase().includes(q) ||
    pl.tagline.toLowerCase().includes(q)
  ) : [];

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header & Big Search Bar */}
      <div className="space-y-4">
        <div>
          <div className="text-xs font-mono font-bold tracking-widest text-gold-400 uppercase">
            Universal Search
          </div>
          <h1 className="text-2xl sm:text-4xl font-heading font-black text-white">
            Explore ALFAAZ Universe
          </h1>
        </div>

        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by song name, Hindi lyrics, Sanskrit chant, album, mood..."
            className="w-full bg-obsidian-900 border-2 border-obsidian-border focus:border-gold-400 rounded-2xl pl-12 pr-12 py-3.5 text-sm sm:text-base font-heading text-white placeholder-metallic-dark focus:outline-none focus:ring-2 focus:ring-gold-400/20 transition-all"
            autoFocus
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-metallic-dark hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Quick Suggestion Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-mono">
          <span className="text-metallic-dark">Popular searches:</span>
          {['Tu Abhi Yahi Hai', 'Fractured Frequency', 'Alakh Niranjan', 'Ruhaaniyat', 'Shiva', 'Poetry'].map((term) => (
            <button
              key={term}
              onClick={() => setSearchQuery(term)}
              className="px-3 py-1 rounded-full bg-obsidian-900 hover:bg-obsidian-850 text-metallic-muted hover:text-gold-300 border border-obsidian-border transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Matched Albums if any */}
      {matchedAlbums.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-sm font-mono uppercase tracking-widest text-gold-400 font-bold">
            Matched Albums ({matchedAlbums.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {matchedAlbums.map((album) => (
              <div
                key={album.id}
                onClick={() => playAlbum(album)}
                className="cursor-pointer glass-panel rounded-2xl p-4 border border-obsidian-border hover:border-gold-400/40 transition-all group flex items-center gap-3"
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-obsidian-800 flex-shrink-0">
                  <img src={album.coverImage || "/images/banner.jpg"} alt={album.title} className="w-full h-full object-cover" />
                </div>
                <div className="truncate">
                  <h4 className="text-sm font-heading font-bold text-white group-hover:text-gold-300 transition-colors truncate">
                    {album.title}
                  </h4>
                  <p className="text-xs font-mono text-metallic-muted truncate">
                    Album • {album.trackCount} Tracks
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Matched Songs */}
      <section className="space-y-3">
        <h3 className="text-sm font-mono uppercase tracking-widest text-gold-400 font-bold">
          {searchQuery ? `Songs & Lyrics Matching "${searchQuery}" (${matchedTracks.length})` : `All Songs (${matchedTracks.length})`}
        </h3>

        {matchedTracks.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-obsidian-900/40 border border-obsidian-border text-metallic-muted text-sm font-mono">
            No songs found for "{searchQuery}". Try searching for words like "pyaar", "alakh", "souls", "trance", or "chintan".
          </div>
        ) : (
          <div className="space-y-2">
            {matchedTracks.map((track, idx) => {
              const isCurrent = currentTrack.id === track.id;
              const isLiked = isFavorite(track.id);

              return (
                <div
                  key={track.id}
                  onClick={() => playTrack(track, matchedTracks)}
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
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedLyricsTrack(track);
                      }}
                      className="p-1.5 rounded-lg text-metallic-dark hover:text-gold-300 transition-colors"
                      title="Read Lyrics"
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
      </section>

    </div>
  );
}
