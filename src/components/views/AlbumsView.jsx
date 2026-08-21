import React, { useState } from 'react';
import { Play, Pause, Disc, Sparkles, Music, Clock, FileText, Heart } from 'lucide-react';
import { useMusic } from '../../context/MusicContext';
import { albumsData, masterTracks } from '../../data/musicData';

export default function AlbumsView() {
  const { 
    playAlbum, 
    playTrack, 
    currentTrack, 
    isPlaying, 
    selectedAlbum, 
    setSelectedAlbum,
    setSelectedLyricsTrack,
    isFavorite,
    toggleFavorite
  } = useMusic();

  const [expandedAlbumId, setExpandedAlbumId] = useState(selectedAlbum ? selectedAlbum.id : null);

  const handleAlbumClick = (album) => {
    setExpandedAlbumId(expandedAlbumId === album.id ? null : album.id);
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header */}
      <div className="pb-4 border-b border-obsidian-border/80">
        <div className="text-xs font-mono font-bold tracking-widest text-sonic-cyan uppercase">
          ALFAAZ Discography
        </div>
        <h1 className="text-2xl sm:text-4xl font-heading font-black text-white">
          Studio Albums & Extended Plays
        </h1>
        <p className="text-xs sm:text-sm font-mono text-metallic-muted mt-1">
          Thematic musical bodies of work exploring philosophy, love, Sanskrit trance, and raw acoustic solitude.
        </p>
      </div>

      {/* Album Cards */}
      <div className="space-y-6">
        {albumsData.map((album) => {
          const isExpanded = expandedAlbumId === album.id;
          const albumTracks = masterTracks.filter((t) => album.trackIds.includes(t.id));

          return (
            <div 
              key={album.id}
              className="glass-panel rounded-3xl p-6 sm:p-8 border border-obsidian-border/80 space-y-6 transition-all"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                
                {/* Album Cover */}
                <div className="md:col-span-4 lg:col-span-3">
                  <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-obsidian-900 border border-gold-400/30 group">
                    <img 
                      src={album.coverImage || "/images/banner.jpg"} 
                      alt={album.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <button
                        onClick={() => playAlbum(album)}
                        className="p-4 rounded-full bg-gold-400 text-obsidian-950 shadow-glow-gold hover:scale-110 transition-all"
                      >
                        <Play className="w-6 h-6 fill-obsidian-950 ml-0.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Album Narrative */}
                <div className="md:col-span-8 lg:col-span-9 space-y-3 text-left">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-gold-400/15 text-gold-300 border border-gold-400/30 uppercase">
                      STUDIO ALBUM • {album.releaseYear}
                    </span>
                    <span className="text-xs font-mono text-metallic-muted">
                      {album.trackCount} Tracks • {album.duration}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-heading font-black text-white">
                    {album.title}
                  </h2>
                  <p className="text-sm font-mono text-gold-400 font-semibold">
                    {album.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-metallic-silver leading-relaxed max-w-2xl">
                    {album.description}
                  </p>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={() => playAlbum(album)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-heading font-bold bg-gradient-to-r from-gold-400 to-amber-500 text-obsidian-950 shadow-glow-gold hover:scale-105 active:scale-95 transition-all"
                    >
                      <Play className="w-3.5 h-3.5 fill-obsidian-950" />
                      <span>Play Entire Album</span>
                    </button>

                    <button
                      onClick={() => handleAlbumClick(album)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-heading font-semibold bg-obsidian-900 hover:bg-obsidian-850 text-metallic-white border border-obsidian-border transition-colors"
                    >
                      <Music className="w-3.5 h-3.5 text-gold-400" />
                      <span>{isExpanded ? "Hide Tracklist" : "View Tracklist"}</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* Collapsible Tracklist */}
              {isExpanded && (
                <div className="pt-4 border-t border-obsidian-border/70 space-y-2 animate-fadeIn">
                  <div className="text-[10px] font-mono font-bold tracking-widest text-gold-400 uppercase mb-2">
                    Album Tracklist
                  </div>

                  {albumTracks.map((track, idx) => {
                    const isCurrent = currentTrack.id === track.id;
                    const isLiked = isFavorite(track.id);

                    return (
                      <div
                        key={track.id}
                        onClick={() => playTrack(track)}
                        className={`cursor-pointer p-3 rounded-xl border transition-all flex items-center justify-between group ${
                          isCurrent
                            ? 'bg-obsidian-900 border-gold-400/60 shadow-glow-gold/20'
                            : 'bg-obsidian-900/40 hover:bg-obsidian-900 border-obsidian-border/60 hover:border-gold-400/30'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-xs font-mono text-metallic-dark w-4 text-center font-bold">
                            {idx + 1}
                          </span>

                          <div className="truncate">
                            <h4 className={`text-xs sm:text-sm font-heading font-bold truncate ${isCurrent ? 'text-gold-300' : 'text-white group-hover:text-gold-300'}`}>
                              {track.title}
                            </h4>
                            <p className="text-[10px] font-mono text-metallic-muted truncate">
                              {track.role}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedLyricsTrack(track);
                            }}
                            className="p-1.5 rounded text-metallic-dark hover:text-gold-300 transition-colors"
                            title="Lyrics"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(track.id);
                            }}
                            className="p-1.5 rounded text-metallic-dark hover:text-rose-400 transition-colors"
                          >
                            <Heart className={`w-3.5 h-3.5 ${isLiked ? 'text-rose-500 fill-rose-500' : ''}`} />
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
        })}
      </div>

    </div>
  );
}
