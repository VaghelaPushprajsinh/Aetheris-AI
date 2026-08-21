import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  Heart, 
  FileText, 
  Search, 
  Filter, 
  Disc, 
  Sparkles, 
  Music2, 
  Clock, 
  ListPlus,
  ArrowUpDown
} from 'lucide-react';
import { useMusic } from '../../context/MusicContext';
import { masterTracks } from '../../data/musicData';

export default function SongsView() {
  const { 
    currentTrack, 
    isPlaying, 
    playTrack, 
    togglePlay, 
    setSelectedLyricsTrack,
    isFavorite,
    toggleFavorite,
    addToQueue
  } = useMusic();

  const [selectedGenre, setSelectedGenre] = useState('All');
  const [filterQuery, setFilterQuery] = useState('');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'duration' | 'title'

  const genres = ['All', 'Soulful', 'Hip-Hop', 'Devotional Trance', 'Acoustic'];

  const filteredTracks = masterTracks.filter((track) => {
    const matchesGenre = selectedGenre === 'All' || track.genre.toLowerCase().includes(selectedGenre.toLowerCase());
    const matchesQuery = 
      track.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
      track.category.toLowerCase().includes(filterQuery.toLowerCase()) ||
      track.album.toLowerCase().includes(filterQuery.toLowerCase()) ||
      track.fullLyrics.toLowerCase().includes(filterQuery.toLowerCase());
    return matchesGenre && matchesQuery;
  });

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-obsidian-border/80">
        <div>
          <div className="text-xs font-mono font-bold tracking-widest text-gold-400 uppercase">
            ALFAAZ Complete Discography
          </div>
          <h1 className="text-2xl sm:text-4xl font-heading font-black text-white">
            Master Songs Vault ({filteredTracks.length})
          </h1>
          <p className="text-xs sm:text-sm font-mono text-metallic-muted mt-1">
            Studio master recordings written, composed, and performed by ALFAAZ.
          </p>
        </div>

        {/* Search within Songs */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-metallic-dark" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filter songs or lyrics..."
            className="w-full bg-obsidian-900 border border-obsidian-border rounded-xl pl-10 pr-4 py-2 text-xs font-heading text-white placeholder-metallic-dark focus:outline-none focus:border-gold-400"
          />
        </div>
      </div>

      {/* Genre Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`px-4 py-1.5 rounded-full text-xs font-heading font-semibold transition-all ${
              selectedGenre === genre
                ? 'bg-gold-400 text-obsidian-950 font-bold shadow-glow-gold'
                : 'bg-obsidian-900 text-metallic-muted hover:text-white border border-obsidian-border'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Tracklist Table */}
      <div className="space-y-2">
        {filteredTracks.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-obsidian-900/40 border border-obsidian-border text-metallic-muted text-sm font-mono">
            No tracks found matching "{filterQuery}".
          </div>
        ) : (
          filteredTracks.map((track, idx) => {
            const isCurrent = currentTrack.id === track.id;
            const isLiked = isFavorite(track.id);

            return (
              <div
                key={track.id}
                onClick={() => playTrack(track)}
                className={`cursor-pointer p-3.5 sm:p-4 rounded-2xl border transition-all flex items-center justify-between group ${
                  isCurrent
                    ? 'bg-obsidian-900 border-gold-400/60 shadow-glow-gold/20'
                    : 'bg-obsidian-900/50 hover:bg-obsidian-900 border-obsidian-border/70 hover:border-gold-400/30'
                }`}
              >
                {/* Left: Track Index, Image, Title & Metadata */}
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
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center">
                      {isCurrent && isPlaying ? (
                        <Pause className="w-4 h-4 fill-white text-white" />
                      ) : (
                        <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                      )}
                    </div>
                  </div>

                  <div className="truncate text-left">
                    <h3 className={`text-sm font-heading font-bold truncate ${isCurrent ? 'text-gold-300' : 'text-white group-hover:text-gold-300'}`}>
                      {track.title}
                    </h3>
                    <p className="text-xs font-mono text-metallic-muted truncate">
                      ALFAAZ • <span className="text-gold-400/90">{track.album}</span> • {track.genre}
                    </p>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="hidden lg:inline text-xs font-mono text-metallic-dark">
                    {track.releaseYear}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedLyricsTrack(track);
                    }}
                    className="p-2 rounded-lg text-metallic-dark hover:text-gold-300 hover:bg-obsidian-800 transition-colors"
                    title="View Full Lyrics"
                  >
                    <FileText className="w-4 h-4" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToQueue(track);
                    }}
                    className="hidden sm:inline-block p-2 rounded-lg text-metallic-dark hover:text-sonic-cyan hover:bg-obsidian-800 transition-colors"
                    title="Add to Queue"
                  >
                    <ListPlus className="w-4 h-4" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(track.id);
                    }}
                    className="p-2 rounded-lg text-metallic-dark hover:text-rose-400 hover:bg-obsidian-800 transition-colors"
                    title="Favorite"
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'text-rose-500 fill-rose-500' : ''}`} />
                  </button>

                  <span className="text-xs font-mono text-metallic-muted">
                    {track.duration}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
