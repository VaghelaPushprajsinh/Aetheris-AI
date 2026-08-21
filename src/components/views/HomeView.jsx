import React from 'react';
import { 
  Play, 
  Pause, 
  Music, 
  Sparkles, 
  Disc, 
  Heart, 
  Flame, 
  Radio, 
  ArrowRight, 
  FileText, 
  Mic2, 
  Activity, 
  ShieldCheck, 
  Layers, 
  Volume2,
  ListMusic
} from 'lucide-react';
import { useMusic } from '../../context/MusicContext';
import { brandInfo, masterTracks, albumsData, curatedPlaylists, artistProfile } from '../../data/musicData';

export default function HomeView() {
  const { 
    currentTrack, 
    isPlaying, 
    playTrack, 
    togglePlay, 
    playAllTracks, 
    setActiveView, 
    setSelectedAlbum, 
    setSelectedPlaylist, 
    setSelectedLyricsTrack,
    isFavorite,
    toggleFavorite,
    playAlbum,
    playPlaylist
  } = useMusic();

  const featuredTracks = masterTracks.slice(0, 4);

  return (
    <div className="space-y-12 pb-16">
      
      {/* ========================================================================= */}
      {/* HOMEPAGE HERO SECTION */}
      {/* Requirements: */}
      {/* NAADSHILP */}
      {/* ALFAAZ */}
      {/* "Har Ehsaas Ki Awaaz." */}
      {/* Buttons: ▶ Play All, ♫ Explore Music */}
      {/* ========================================================================= */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-obsidian-850 via-obsidian-900 to-obsidian-950 border border-gold-400/30 p-6 sm:p-10 lg:p-12 shadow-2xl">
        
        {/* Cinematic Lighting & Ambient Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-gold-400/15 via-amber-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sonic-cyan/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-sonic-grid opacity-30 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Hero Narrative */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Brand Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-400/10 border border-gold-400/30 text-xs font-mono font-bold text-gold-300 uppercase tracking-widest shadow-glow-gold/30">
                <Radio className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
                Artist-Owned Music Universe
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-obsidian-800 text-[11px] font-mono text-metallic-muted border border-obsidian-border">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                24-Bit Studio Master FLAC
              </div>
            </div>

            {/* Main Brand Hierarchy Display */}
            <div className="space-y-1">
              <div className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-gold-400/90 font-bold">
                {brandInfo.platformName} • {brandInfo.platformRole}
              </div>

              <h1 className="font-cinzel text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight">
                NAAD<span className="gold-text">SHILP</span>
              </h1>

              <div className="flex items-center gap-3 pt-1">
                <span className="font-heading text-2xl sm:text-4xl font-extrabold text-metallic-white tracking-wide">
                  ALFAAZ
                </span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-gold-400/20 text-gold-300 border border-gold-400/40 uppercase font-semibold">
                  Singer • Songwriter
                </span>
              </div>

              {/* Tagline */}
              <p className="text-lg sm:text-2xl font-heading font-semibold text-gold-300 italic pt-2">
                “{brandInfo.tagline}”
              </p>
            </div>

            <p className="text-sm sm:text-base text-metallic-silver max-w-xl leading-relaxed">
              Step into the bespoke sonic universe of <strong>ALFAAZ</strong>. Where ancient Sanskrit resonance meets deep emotional Hindi poetry and conscious hip-hop cadences.
            </p>

            {/* HERO BUTTONS: ▶ Play All & ♫ Explore Music */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              
              {/* ▶ Play All Button */}
              <button
                onClick={playAllTracks}
                className="flex items-center gap-3 px-7 py-3.5 rounded-2xl font-heading font-extrabold text-sm sm:text-base bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 text-obsidian-950 shadow-glow-gold hover:scale-105 active:scale-95 transition-all group"
              >
                <Play className="w-5 h-5 fill-obsidian-950 group-hover:scale-110 transition-transform" />
                <span>Play All Songs</span>
              </button>

              {/* ♫ Explore Music Button */}
              <button
                onClick={() => setActiveView('songs')}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-heading font-semibold text-sm sm:text-base bg-obsidian-900/90 hover:bg-obsidian-800 text-metallic-white hover:text-gold-300 border border-obsidian-border hover:border-gold-400/50 transition-all"
              >
                <Music className="w-4 h-4 text-gold-400" />
                <span>Explore Music</span>
              </button>

            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-3 pt-4 max-w-md border-t border-obsidian-border/70 text-left">
              <div>
                <div className="text-sm sm:text-base font-heading font-bold text-white">
                  {artistProfile.monthlyListeners}
                </div>
                <div className="text-[10px] font-mono text-metallic-dark uppercase">
                  Monthly Streams
                </div>
              </div>
              <div>
                <div className="text-sm sm:text-base font-heading font-bold text-gold-400">
                  {masterTracks.length} Releases
                </div>
                <div className="text-[10px] font-mono text-metallic-dark uppercase">
                  Original Vault
                </div>
              </div>
              <div>
                <div className="text-sm sm:text-base font-heading font-bold text-sonic-cyan">
                  432Hz
                </div>
                <div className="text-[10px] font-mono text-metallic-dark uppercase">
                  Harmonic Tuning
                </div>
              </div>
            </div>

          </div>

          {/* Right Hero: Featured Spotlight Vinyl Card */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm rounded-3xl bg-obsidian-950/90 border border-gold-400/40 p-6 shadow-glow-gold/20 flex flex-col justify-between group overflow-hidden">
              
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-gold-400 m-3 rounded-tl" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-gold-400 m-3 rounded-tr" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-gold-400 m-3 rounded-bl" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-gold-400 m-3 rounded-br" />

              <div className="flex items-center justify-between mb-3 text-[10px] font-mono text-gold-400 font-bold uppercase tracking-wider">
                <span>Featured Master Track</span>
                <span>FLAC Studio</span>
              </div>

              {/* Artwork / Vinyl */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-obsidian-900 border border-gold-400/30 my-2">
                <img 
                  src={masterTracks[0].coverImage || "/images/banner.jpg"} 
                  alt={masterTracks[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-transparent" />
                
                {/* Play Trigger on Cover */}
                <button
                  onClick={() => playTrack(masterTracks[0])}
                  className="absolute bottom-4 right-4 p-3.5 rounded-full bg-gold-400 text-obsidian-950 shadow-glow-gold hover:scale-110 active:scale-95 transition-all"
                  aria-label="Play Featured Song"
                >
                  {currentTrack.id === masterTracks[0].id && isPlaying ? (
                    <Pause className="w-5 h-5 fill-obsidian-950" />
                  ) : (
                    <Play className="w-5 h-5 fill-obsidian-950 ml-0.5" />
                  )}
                </button>
              </div>

              <div className="mt-2 space-y-1">
                <h3 className="font-heading font-extrabold text-lg text-white">
                  {masterTracks[0].title}
                </h3>
                <p className="text-xs font-mono text-gold-300">
                  ALFAAZ • {masterTracks[0].category}
                </p>
                <p className="text-xs text-metallic-muted italic line-clamp-2 mt-1">
                  "{masterTracks[0].excerpt}"
                </p>
              </div>

              <button
                onClick={() => setSelectedLyricsTrack(masterTracks[0])}
                className="mt-4 w-full py-2 rounded-xl text-xs font-mono font-semibold text-metallic-silver bg-obsidian-900 hover:bg-obsidian-850 border border-obsidian-border hover:border-gold-400/40 transition-colors flex items-center justify-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-gold-400" />
                <span>Read Full Lyrics & Poetry</span>
              </button>

            </div>
          </div>

        </div>

      </section>

      {/* ========================================================================= */}
      {/* FEATURED MASTERPIECES SECTION */}
      {/* ========================================================================= */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono font-bold tracking-widest text-gold-400 uppercase">
              Trending in ALFAAZ Universe
            </div>
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-white">
              Featured Masterpieces
            </h2>
          </div>

          <button
            onClick={() => setActiveView('songs')}
            className="flex items-center gap-1.5 text-xs font-mono text-gold-300 hover:text-white transition-colors"
          >
            <span>View All ({masterTracks.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {featuredTracks.map((track, idx) => {
            const isCurrent = currentTrack.id === track.id;
            const isLiked = isFavorite(track.id);

            return (
              <div
                key={track.id}
                onClick={() => playTrack(track)}
                className={`cursor-pointer p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                  isCurrent
                    ? 'bg-obsidian-900 border-gold-400/60 shadow-glow-gold/20 scale-[1.01]'
                    : 'bg-obsidian-900/60 hover:bg-obsidian-900 border-obsidian-border/80 hover:border-gold-400/30'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-obsidian-800 flex-shrink-0">
                    <img 
                      src={track.coverImage || "/images/banner.jpg"} 
                      alt={track.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      {isCurrent && isPlaying ? (
                        <Pause className="w-4 h-4 text-white fill-white" />
                      ) : (
                        <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                      )}
                    </div>
                  </div>

                  <div className="truncate">
                    <h3 className={`text-sm font-heading font-bold truncate ${isCurrent ? 'text-gold-300' : 'text-white group-hover:text-gold-300'}`}>
                      {track.title}
                    </h3>
                    <p className="text-xs font-mono text-metallic-muted truncate">
                      ALFAAZ • {track.genre}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedLyricsTrack(track);
                    }}
                    className="p-1.5 rounded-lg text-metallic-dark hover:text-gold-300 hover:bg-obsidian-800 transition-colors"
                    title="View Lyrics"
                  >
                    <FileText className="w-4 h-4" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(track.id);
                    }}
                    className="p-1.5 rounded-lg text-metallic-dark hover:text-rose-400 hover:bg-obsidian-800 transition-colors"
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

      {/* ========================================================================= */}
      {/* LATEST ALBUMS & EPS SHOWCASE */}
      {/* ========================================================================= */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono font-bold tracking-widest text-sonic-cyan uppercase">
              Official Discography
            </div>
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-white">
              Albums & Extended Plays
            </h2>
          </div>

          <button
            onClick={() => setActiveView('albums')}
            className="flex items-center gap-1.5 text-xs font-mono text-gold-300 hover:text-white transition-colors"
          >
            <span>View All ({albumsData.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {albumsData.slice(0, 3).map((album) => (
            <div
              key={album.id}
              onClick={() => {
                setSelectedAlbum(album);
                setActiveView('albums');
              }}
              className="cursor-pointer glass-panel rounded-3xl p-5 border border-obsidian-border hover:border-gold-400/40 glass-panel-hover flex flex-col justify-between group"
            >
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-obsidian-900 border border-obsidian-border mb-4">
                <img 
                  src={album.coverImage || "/images/banner.jpg"} 
                  alt={album.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-transparent" />
                
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-obsidian-900/90 text-gold-300 border border-gold-400/30">
                    {album.trackCount} Tracks • {album.duration}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playAlbum(album);
                    }}
                    className="p-2.5 rounded-full bg-gold-400 text-obsidian-950 shadow-glow-gold hover:scale-110 active:scale-95 transition-all"
                    title="Play Entire Album"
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
                <p className="text-xs text-metallic-muted mt-2 line-clamp-2 leading-relaxed">
                  {album.description}
                </p>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CURATED MOOD PLAYLISTS */}
      {/* ========================================================================= */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono font-bold tracking-widest text-gold-400 uppercase">
              Curated Listening
            </div>
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-white">
              Moods & Emotional States
            </h2>
          </div>

          <button
            onClick={() => setActiveView('playlists')}
            className="flex items-center gap-1.5 text-xs font-mono text-gold-300 hover:text-white transition-colors"
          >
            <span>Explore Playlists</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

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
                <Play className="w-3.5 h-3.5 fill-gold-400 text-gold-400 group-hover:scale-125 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* NAADSHILP PLATFORM SPOTLIGHT */}
      {/* ========================================================================= */}
      <section className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-obsidian-900 via-obsidian-850 to-obsidian-950 border border-gold-400/40 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-xs font-mono text-gold-300 uppercase tracking-widest">
            <Sparkles className="w-3 h-3 text-gold-400" />
            Platform & Sonic Venture
          </div>

          <h2 className="text-2xl sm:text-4xl font-heading font-black text-white">
            Where Sound Meets Branding.
          </h2>

          <p className="text-sm sm:text-base text-metallic-silver leading-relaxed">
            <strong>NAADSHILP</strong> is more than a streaming home—it is an audio architecture label designing custom sonic identities for high-growth brands and bespoke original milestone songs.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setActiveView('naadshilp-hub')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-heading font-bold text-xs sm:text-sm bg-gradient-to-r from-gold-400 to-amber-500 text-obsidian-950 shadow-glow-gold hover:brightness-110 transition-all"
            >
              <span>Explore NAADSHILP Platform</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveView('artist')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-heading font-semibold text-xs sm:text-sm bg-obsidian-900 hover:bg-obsidian-800 text-white border border-obsidian-border transition-colors"
            >
              <span>Meet ALFAAZ</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
