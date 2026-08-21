import React, { useState } from 'react';
import { ListMusic, Play, Sparkles, Heart, FileText, Music2 } from 'lucide-react';
import { useMusic } from '../../context/MusicContext';
import { curatedPlaylists, masterTracks } from '../../data/musicData';

export default function PlaylistsView() {
  const { 
    playPlaylist, 
    playTrack, 
    currentTrack, 
    isPlaying, 
    setSelectedLyricsTrack, 
    isFavorite, 
    toggleFavorite 
  } = useMusic();

  const [activePlaylistId, setActivePlaylistId] = useState(curatedPlaylists[0].id);
  const activePlaylist = curatedPlaylists.find((p) => p.id === activePlaylistId) || curatedPlaylists[0];
  const playlistTracks = masterTracks.filter((t) => activePlaylist.trackIds.includes(t.id));

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header */}
      <div className="pb-4 border-b border-obsidian-border/80">
        <div className="text-xs font-mono font-bold tracking-widest text-gold-400 uppercase">
          Curated Soundscapes
        </div>
        <h1 className="text-2xl sm:text-4xl font-heading font-black text-white">
          Mood Playlists & Energy States
        </h1>
        <p className="text-xs sm:text-sm font-mono text-metallic-muted mt-1">
          Handcrafted by ALFAAZ for introspection, intense workout drive, late night chintan, and meditative calm.
        </p>
      </div>

      {/* Playlist Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {curatedPlaylists.map((playlist) => {
          const isSelected = activePlaylistId === playlist.id;

          return (
            <div
              key={playlist.id}
              onClick={() => setActivePlaylistId(playlist.id)}
              className={`cursor-pointer rounded-2xl p-5 border transition-all duration-300 ${
                isSelected 
                  ? 'border-gold-400 bg-obsidian-850 shadow-glow-gold/30 scale-[1.02]' 
                  : 'border-obsidian-border bg-obsidian-900/60 hover:bg-obsidian-900 hover:border-metallic-dark'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <ListMusic className={`w-5 h-5 ${isSelected ? 'text-gold-400' : 'text-metallic-muted'}`} />
                <span className="text-[10px] font-mono text-metallic-muted">
                  {playlist.trackCount} Tracks
                </span>
              </div>

              <h3 className={`text-base font-heading font-bold ${isSelected ? 'text-gold-300' : 'text-white'}`}>
                {playlist.title}
              </h3>
              <p className="text-xs text-metallic-muted mt-1 leading-snug">
                {playlist.tagline}
              </p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playPlaylist(playlist);
                }}
                className="mt-4 w-full py-2 rounded-xl text-xs font-heading font-bold bg-gold-400 text-obsidian-950 hover:bg-gold-300 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Play className="w-3.5 h-3.5 fill-obsidian-950" />
                <span>Play Playlist</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Selected Playlist Tracklist */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-obsidian-border space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-obsidian-border/80">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-bold">
              Active Playlist View
            </div>
            <h2 className="text-xl sm:text-2xl font-heading font-black text-white">
              {activePlaylist.title}
            </h2>
            <p className="text-xs font-mono text-metallic-muted">
              {activePlaylist.tagline}
            </p>
          </div>

          <button
            onClick={() => playPlaylist(activePlaylist)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-heading font-bold bg-gradient-to-r from-gold-400 to-amber-500 text-obsidian-950 shadow-glow-gold hover:scale-105 active:scale-95 transition-all"
          >
            <Play className="w-4 h-4 fill-obsidian-950" />
            <span>Play All ({playlistTracks.length} Songs)</span>
          </button>
        </div>

        {/* Tracks */}
        <div className="space-y-2">
          {playlistTracks.map((track, idx) => {
            const isCurrent = currentTrack.id === track.id;
            const isLiked = isFavorite(track.id);

            return (
              <div
                key={track.id}
                onClick={() => playTrack(track)}
                className={`cursor-pointer p-3.5 sm:p-4 rounded-2xl border transition-all flex items-center justify-between group ${
                  isCurrent
                    ? 'bg-obsidian-900 border-gold-400/60 shadow-glow-gold/20'
                    : 'bg-obsidian-900/40 hover:bg-obsidian-900 border-obsidian-border/60 hover:border-gold-400/30'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="font-mono text-xs font-bold text-metallic-dark w-4 text-center">
                    {idx + 1}
                  </span>

                  <div className="truncate">
                    <h4 className={`text-sm font-heading font-bold truncate ${isCurrent ? 'text-gold-300' : 'text-white group-hover:text-gold-300'}`}>
                      {track.title}
                    </h4>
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

      </div>

    </div>
  );
}
