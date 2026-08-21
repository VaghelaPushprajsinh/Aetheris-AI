import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  Heart, 
  ShieldCheck, 
  Sparkles, 
  Mic2, 
  Disc, 
  ListMusic, 
  FileText, 
  Share2, 
  ExternalLink, 
  Radio, 
  Flame, 
  Music, 
  Check, 
  Copy,
  Info,
  Clock
} from 'lucide-react';
import { useMusic } from '../../context/MusicContext';
import { artistProfile, masterTracks, albumsData, curatedPlaylists, socialLinks } from '../../data/musicData';

export default function ArtistView() {
  const { 
    currentTrack, 
    isPlaying, 
    playTrack, 
    togglePlay, 
    playAllTracks, 
    setSelectedLyricsTrack,
    setSelectedAlbum,
    setSelectedPlaylist,
    setActiveView,
    isFavorite,
    toggleFavorite,
    playAlbum,
    playPlaylist
  } = useMusic();

  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'popular' | 'albums' | 'singles' | 'playlists' | 'lyrics' | 'about'
  const [copiedLink, setCopiedLink] = useState(false);

  const popularSongs = masterTracks.filter((t) => t.isPopular);
  const latestReleases = masterTracks.filter((t) => t.isLatest);
  const singles = masterTracks.filter((t) => t.isSingle);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="space-y-10 pb-16">
      
      {/* ========================================================================= */}
      {/* ARTIST HERO HEADER */}
      {/* ========================================================================= */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-obsidian-850 to-obsidian-950 border border-gold-400/30 p-6 sm:p-10 shadow-2xl">
        <div className="absolute inset-0 bg-radial-vignette opacity-80 pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-end gap-6 sm:gap-8">
          
          {/* Artist Avatar */}
          <div className="relative w-36 h-36 sm:w-48 sm:h-48 rounded-3xl overflow-hidden border-2 border-gold-400 shadow-glow-gold-lg bg-obsidian-800 flex-shrink-0 group">
            <img 
              src={artistProfile.avatar || "/images/profile.jpg"} 
              alt="ALFAAZ" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-center">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-gold-400/20 text-gold-300 border border-gold-400/40">
                VERIFIED ARTIST
              </span>
            </div>
          </div>

          {/* Artist Info */}
          <div className="space-y-2 text-center md:text-left flex-1">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-400/15 text-gold-300 text-xs font-mono font-bold uppercase tracking-wider border border-gold-400/30">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                Verified Musical Identity
              </span>
              <span className="text-xs font-mono text-metallic-muted">
                {artistProfile.location}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black text-white tracking-tight">
              ALFAAZ
            </h1>

            {/* Singer • Songwriter • Artist */}
            <blockquote className="text-base sm:text-xl font-heading font-semibold text-gold-300 italic">
              Singer • Songwriter • Artist
            </blockquote>

            <p className="text-xs sm:text-sm font-mono text-metallic-silver max-w-xl">
              “{artistProfile.tagline}” — Creator of soulful poetic ballads, high-octane Sanskrit trance, and conscious cadences.
            </p>

            {/* Stats & Actions */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-3">
              <button
                onClick={playAllTracks}
                className="flex items-center gap-2.5 px-6 py-3 rounded-xl font-heading font-bold text-xs sm:text-sm bg-gradient-to-r from-gold-400 to-amber-500 text-obsidian-950 shadow-glow-gold hover:scale-105 active:scale-95 transition-all"
              >
                <Play className="w-4 h-4 fill-obsidian-950" />
                <span>Play Discography</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-mono bg-obsidian-900 hover:bg-obsidian-850 text-metallic-white border border-obsidian-border transition-colors"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4 text-gold-400" />}
                <span>{copiedLink ? "Link Copied!" : "Share Artist"}</span>
              </button>

              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-3 rounded-xl text-xs font-mono bg-obsidian-900 hover:bg-obsidian-850 text-metallic-white border border-obsidian-border transition-colors"
              >
                <span>@alfaaz.__.writes</span>
                <ExternalLink className="w-3 h-3 text-gold-400" />
              </a>
            </div>

          </div>

        </div>

        {/* Section Navigation Tabs */}
        <div className="flex items-center gap-2 mt-8 pt-4 border-t border-obsidian-border/70 overflow-x-auto pb-1">
          {[
            { id: 'all', label: 'Overview' },
            { id: 'popular', label: 'Popular Songs' },
            { id: 'latest', label: 'Latest Releases' },
            { id: 'albums', label: 'Albums & EPs' },
            { id: 'singles', label: 'Singles' },
            { id: 'playlists', label: 'Playlists' },
            { id: 'lyrics', label: 'Lyrics Vault' },
            { id: 'about', label: 'About ALFAAZ' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-heading font-semibold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-gold-400 text-obsidian-950 font-bold shadow-glow-gold'
                  : 'text-metallic-muted hover:text-white hover:bg-obsidian-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 1. POPULAR SONGS SECTION */}
      {/* ========================================================================= */}
      {(activeTab === 'all' || activeTab === 'popular') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-400" />
              Popular Songs
            </h2>
            <span className="text-xs font-mono text-metallic-dark">
              Ranked by Resonance
            </span>
          </div>

          <div className="space-y-2">
            {popularSongs.map((track, idx) => {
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
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono text-xs sm:text-sm font-bold text-metallic-dark w-4 text-center">
                      {idx + 1}
                    </span>

                    <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-obsidian-800 flex-shrink-0">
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

                    <div className="truncate">
                      <h3 className={`text-sm font-heading font-bold truncate ${isCurrent ? 'text-gold-300' : 'text-white group-hover:text-gold-300'}`}>
                        {track.title}
                      </h3>
                      <p className="text-xs font-mono text-metallic-muted truncate">
                        {track.category} • Album: {track.album}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline text-xs font-mono text-metallic-dark">
                      {track.plays} plays
                    </span>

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
            })}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 2. LATEST RELEASES SECTION */}
      {/* ========================================================================= */}
      {(activeTab === 'all' || activeTab === 'latest') && (
        <section className="space-y-4">
          <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-gold-400" />
            Latest Releases
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {latestReleases.map((track) => (
              <div
                key={track.id}
                onClick={() => playTrack(track)}
                className="cursor-pointer glass-panel rounded-2xl p-4 border border-obsidian-border hover:border-gold-400/40 glass-panel-hover flex flex-col justify-between group"
              >
                <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-obsidian-900 mb-3">
                  <img 
                    src={track.coverImage || "/images/banner.jpg"} 
                    alt={track.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-transparent" />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-gold-400 text-obsidian-950 uppercase">
                    NEW RELEASE
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playTrack(track);
                    }}
                    className="absolute bottom-2 right-2 p-2.5 rounded-full bg-gold-400 text-obsidian-950 shadow-glow-gold hover:scale-110 transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-obsidian-950 ml-0.5" />
                  </button>
                </div>

                <div>
                  <h4 className="text-sm font-heading font-bold text-white group-hover:text-gold-300 transition-colors">
                    {track.title}
                  </h4>
                  <p className="text-[11px] font-mono text-gold-400/90 mt-0.5">
                    {track.role}
                  </p>
                  <p className="text-xs text-metallic-muted mt-1.5 line-clamp-2 italic">
                    "{track.excerpt}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 3. ALBUMS & EPS SECTION */}
      {/* ========================================================================= */}
      {(activeTab === 'all' || activeTab === 'albums') && (
        <section className="space-y-4">
          <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
            <Disc className="w-5 h-5 text-sonic-cyan" />
            Albums & Extended Plays
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {albumsData.map((album) => (
              <div
                key={album.id}
                onClick={() => playAlbum(album)}
                className="cursor-pointer glass-panel rounded-3xl p-5 border border-obsidian-border hover:border-gold-400/40 glass-panel-hover flex flex-col justify-between group"
              >
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-obsidian-900 mb-3">
                  <img 
                    src={album.coverImage || "/images/banner.jpg"} 
                    alt={album.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-obsidian-950/80 text-gold-300 border border-gold-400/30">
                      {album.trackCount} Tracks • {album.duration}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        playAlbum(album);
                      }}
                      className="p-2.5 rounded-full bg-gold-400 text-obsidian-950 shadow-glow-gold hover:scale-110 transition-all"
                    >
                      <Play className="w-4 h-4 fill-obsidian-950 ml-0.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-heading font-extrabold text-white group-hover:text-gold-300 transition-colors">
                    {album.title}
                  </h3>
                  <p className="text-xs font-mono text-gold-400/90 mt-0.5">
                    {album.subtitle}
                  </p>
                  <p className="text-xs text-metallic-muted mt-2 line-clamp-2">
                    {album.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 4. SINGLES SECTION */}
      {/* ========================================================================= */}
      {(activeTab === 'all' || activeTab === 'singles') && (
        <section className="space-y-4">
          <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
            <Radio className="w-5 h-5 text-gold-400" />
            Standalone Singles & Anthems
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {singles.map((track) => (
              <div
                key={track.id}
                onClick={() => playTrack(track)}
                className="cursor-pointer p-4 rounded-2xl bg-obsidian-900/60 hover:bg-obsidian-900 border border-obsidian-border hover:border-gold-400/30 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-obsidian-800 flex-shrink-0">
                    <img 
                      src={track.coverImage || "/images/banner.jpg"} 
                      alt={track.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="truncate">
                    <h4 className="text-sm font-heading font-bold text-white group-hover:text-gold-300 transition-colors truncate">
                      {track.title}
                    </h4>
                    <p className="text-xs font-mono text-gold-400 truncate">
                      Single • {track.category}
                    </p>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedLyricsTrack(track);
                  }}
                  className="p-2 rounded-lg text-metallic-dark hover:text-gold-300 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 5. PLAYLISTS SECTION */}
      {/* ========================================================================= */}
      {(activeTab === 'all' || activeTab === 'playlists') && (
        <section className="space-y-4">
          <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
            <ListMusic className="w-5 h-5 text-emerald-400" />
            Curated Playlists
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {curatedPlaylists.map((playlist) => (
              <div
                key={playlist.id}
                onClick={() => playPlaylist(playlist)}
                className={`cursor-pointer rounded-2xl p-5 border border-obsidian-border hover:border-gold-400/40 bg-gradient-to-b ${playlist.color} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group`}
              >
                <div className="flex items-center justify-between mb-3">
                  <ListMusic className="w-5 h-5 text-white" />
                  <span className="text-[10px] font-mono text-metallic-muted">
                    {playlist.trackCount} Songs
                  </span>
                </div>

                <h3 className="text-base font-heading font-bold text-white group-hover:text-gold-300 transition-colors">
                  {playlist.title}
                </h3>
                <p className="text-xs text-metallic-muted mt-1 leading-snug">
                  {playlist.tagline}
                </p>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gold-300">
                  <span>Curated by ALFAAZ</span>
                  <Play className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 6. LYRICS VAULT SECTION */}
      {/* ========================================================================= */}
      {(activeTab === 'all' || activeTab === 'lyrics') && (
        <section className="space-y-4">
          <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-gold-400" />
            Official Lyrics & Poetic Archive
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {masterTracks.map((track) => (
              <div
                key={track.id}
                onClick={() => setSelectedLyricsTrack(track)}
                className="cursor-pointer p-5 rounded-2xl bg-obsidian-900/60 hover:bg-obsidian-900 border border-obsidian-border/80 hover:border-gold-400/40 transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-bold">
                    {track.category}
                  </span>
                  <span className="text-xs font-mono text-metallic-dark">
                    {track.duration}
                  </span>
                </div>

                <h4 className="text-base font-heading font-bold text-white group-hover:text-gold-300 transition-colors">
                  {track.title}
                </h4>

                <p className="text-xs text-metallic-silver italic line-clamp-3 leading-relaxed">
                  "{track.fullLyrics.split('\n').slice(0, 4).join(' ')}"
                </p>

                <div className="pt-2 text-xs font-mono text-gold-400 flex items-center gap-1">
                  <span>Read Full Devanagari & English Translation</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 7. ABOUT ALFAAZ SECTION */}
      {/* ========================================================================= */}
      {(activeTab === 'all' || activeTab === 'about') && (
        <section className="p-8 rounded-3xl bg-gradient-to-b from-obsidian-900 to-obsidian-950 border border-gold-400/30 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
            <Info className="w-4 h-4" />
            About ALFAAZ
          </div>

          <div className="space-y-4 text-metallic-silver text-sm sm:text-base leading-relaxed max-w-4xl">
            <h3 className="text-2xl sm:text-3xl font-heading font-black text-white">
              “Har Ehsaas Ki Awaaz.”
            </h3>
            <p>
              {artistProfile.bio}
            </p>
            <div className="p-4 rounded-2xl bg-obsidian-950 border border-obsidian-border italic font-heading text-white">
              {artistProfile.artisticPhilosophy}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
