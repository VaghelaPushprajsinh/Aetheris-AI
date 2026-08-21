import React from 'react';
import { 
  Home, 
  Search, 
  Mic2, 
  Music, 
  Disc, 
  ListMusic, 
  Heart, 
  Clock, 
  Info, 
  Radio, 
  Sparkles, 
  Sliders, 
  Volume2, 
  ExternalLink,
  Zap,
  Layers,
  X
} from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { brandInfo, socialLinks } from '../data/musicData';

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const { 
    activeView, 
    setActiveView, 
    favorites, 
    isPlaying, 
    setIsSettingsOpen,
    setIsAboutAlfaazOpen,
    is432HzActive,
    play432HzResonance
  } = useMusic();

  const navItems = [
    { id: 'home', label: 'Home', icon: Home, badge: null },
    { id: 'search', label: 'Search', icon: Search, badge: null },
    { id: 'artist', label: 'ALFAAZ', icon: Mic2, badge: 'Artist Hub' },
    { id: 'songs', label: 'Songs', icon: Music, badge: 'Discography' },
    { id: 'albums', label: 'Albums', icon: Disc, badge: null },
    { id: 'playlists', label: 'Playlists', icon: ListMusic, badge: null },
    { id: 'favorites', label: 'Favorites', icon: Heart, badge: favorites.length > 0 ? favorites.length : null },
    { id: 'history', label: 'Recently Played', icon: Clock, badge: null },
  ];

  const handleNavClick = (viewId) => {
    setActiveView(viewId);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Main Sidebar Shell */}
      <aside className={`
        fixed top-0 bottom-0 left-0 w-64 sm:w-72 bg-obsidian-950/95 backdrop-blur-2xl border-r border-obsidian-border/70 z-40 flex flex-col justify-between transition-transform duration-300 ease-out
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        
        {/* Top Header & Brand Emblem */}
        <div className="p-5 pb-3 border-b border-obsidian-border/60">
          <div className="flex items-center justify-between">
            
            {/* Platform Brand Identity */}
            <button 
              onClick={() => handleNavClick('home')} 
              className="flex items-center gap-3 text-left group transition-all"
            >
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400/20 via-obsidian-800 to-obsidian-950 border border-gold-400/40 flex items-center justify-center shadow-glow-gold group-hover:scale-105 transition-transform overflow-hidden">
                <div className="font-cinzel font-black text-lg text-gold-300">N</div>
                {isPlaying && (
                  <span className="absolute inset-0 bg-gold-400/10 animate-pulse pointer-events-none" />
                )}
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-heading font-extrabold text-base tracking-wider text-white">
                    NAAD<span className="gold-text">SHILP</span>
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
                </div>
                <div className="text-[10px] font-mono tracking-widest text-metallic-muted uppercase">
                  ALFAAZ • UNIVERSE
                </div>
              </div>
            </button>

            {/* Mobile Close Button */}
            <button 
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded-lg text-metallic-muted hover:text-white hover:bg-obsidian-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tagline Pill */}
          <div className="mt-3 px-3 py-1.5 rounded-lg bg-obsidian-900/90 border border-obsidian-border/80 flex items-center justify-between">
            <span className="text-[11px] font-mono italic text-gold-300/90 truncate">
              "{brandInfo.tagline}"
            </span>
            <span className="text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-gold-400/15 text-gold-300 border border-gold-400/30">
              OFFICIAL
            </span>
          </div>
        </div>

        {/* Middle Scrollable Main Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
          <div className="px-3 pb-2 text-[10px] font-mono font-bold tracking-widest text-metallic-dark uppercase">
            Platform Menu
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`
                  w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-heading text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 group
                  ${isActive 
                    ? 'bg-gradient-to-r from-gold-400/20 via-obsidian-800 to-obsidian-900 text-white border border-gold-400/40 shadow-glow-gold/30' 
                    : 'text-metallic-muted hover:text-white hover:bg-obsidian-900/80 hover:border-obsidian-border'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-gold-400' : 'text-metallic-dark group-hover:text-gold-300'
                  }`} />
                  <span className={isActive ? 'text-white font-bold' : ''}>
                    {item.label}
                  </span>
                </div>

                {item.badge && (
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${
                    isActive 
                      ? 'bg-gold-400 text-obsidian-950 shadow-sm' 
                      : 'bg-obsidian-800 text-metallic-muted border border-obsidian-border'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          {/* 432Hz Sacred Resonance Trigger Card */}
          <div className="pt-4 px-1">
            <div className="p-3.5 rounded-2xl bg-gradient-to-b from-obsidian-900 via-obsidian-850 to-obsidian-950 border border-gold-400/30 relative overflow-hidden group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-300 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-gold-400" />
                  Sacred 432Hz
                </span>
                <span className="text-[9px] font-mono text-metallic-dark">
                  Resonator
                </span>
              </div>
              <p className="text-[11px] text-metallic-muted leading-snug mb-3">
                Experience natural harmonic balance engineered by ALFAAZ.
              </p>
              <button
                onClick={play432HzResonance}
                disabled={is432HzActive}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-mono font-bold bg-gold-400/15 hover:bg-gold-400 text-gold-300 hover:text-obsidian-950 border border-gold-400/40 hover:border-gold-400 transition-all shadow-glow-gold/20"
              >
                <Radio className={`w-3.5 h-3.5 ${is432HzActive ? 'animate-spin' : ''}`} />
                <span>{is432HzActive ? 'Harmonizing (432Hz)...' : 'Play 432Hz Chime'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Platform Hub & Utilities */}
        <div className="p-3 border-t border-obsidian-border/70 bg-obsidian-900/60 space-y-1">
          <div className="px-3 py-1 text-[10px] font-mono font-bold tracking-widest text-metallic-dark uppercase">
            Artist & Studio
          </div>

          <button
            onClick={() => {
              setIsAboutAlfaazOpen(true);
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-heading font-medium text-metallic-muted hover:text-white hover:bg-obsidian-800 transition-colors"
          >
            <Info className="w-3.5 h-3.5 text-gold-400" />
            <span>About ALFAAZ</span>
          </button>

          <button
            onClick={() => handleNavClick('naadshilp-hub')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-heading font-medium transition-colors ${
              activeView === 'naadshilp-hub'
                ? 'text-gold-300 bg-obsidian-800 font-bold'
                : 'text-metallic-muted hover:text-white hover:bg-obsidian-800'
            }`}
          >
            <div className="flex items-center gap-3">
              <Zap className="w-3.5 h-3.5 text-sonic-cyan" />
              <span>NAADSHILP Platform</span>
            </div>
            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-sonic-cyan/15 text-sonic-cyan border border-sonic-cyan/30">
              B2B / B2C
            </span>
          </button>

          <button
            onClick={() => {
              setIsSettingsOpen(true);
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-heading font-medium text-metallic-muted hover:text-white hover:bg-obsidian-800 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Sliders className="w-3.5 h-3.5 text-metallic-dark" />
              <span>Audio & Settings</span>
            </div>
            <span className="text-[9px] font-mono text-gold-400">
              24-bit FLAC
            </span>
          </button>

          {/* Social Links Mini Bar */}
          <div className="pt-2 px-2 flex items-center justify-between border-t border-obsidian-border/50 text-[11px] text-metallic-dark">
            <a 
              href={socialLinks.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-gold-300 transition-colors flex items-center gap-1"
            >
              @alfaaz
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <span>•</span>
            <a 
              href={socialLinks.naadshilpInstagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-sonic-cyan transition-colors flex items-center gap-1"
            >
              @naadshilp
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <span>•</span>
            <a 
              href={socialLinks.spotify} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-emerald-400 transition-colors flex items-center gap-1"
            >
              Spotify
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>

        </div>

      </aside>
    </>
  );
}
