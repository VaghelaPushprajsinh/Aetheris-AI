import React from 'react';
import { 
  Menu, 
  Search, 
  Activity, 
  ListMusic, 
  Sliders, 
  Sparkles, 
  Volume2, 
  ShieldCheck,
  Disc3,
  X
} from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { brandInfo } from '../data/musicData';

export default function TopHeader({ onOpenMobileSidebar }) {
  const { 
    activeView, 
    setActiveView, 
    searchQuery, 
    setSearchQuery, 
    isPlaying, 
    isVisualizerOpen, 
    setIsVisualizerOpen, 
    isQueueOpen, 
    setIsQueueOpen, 
    setIsSettingsOpen,
    audioQuality,
    queue
  } = useMusic();

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim() && activeView !== 'search') {
      setActiveView('search');
    }
  };

  const getBreadcrumbTitle = () => {
    switch (activeView) {
      case 'home': return 'Universe Gateway';
      case 'artist': return 'ALFAAZ — Singer • Songwriter • Artist';
      case 'songs': return 'Master Discography & Originals';
      case 'albums': return 'Studio Albums & Extended Plays';
      case 'playlists': return 'Curated Emotional Playlists';
      case 'favorites': return 'Your Liked Masterpieces';
      case 'history': return 'Listening History';
      case 'search': return `Search Results for "${searchQuery}"`;
      case 'naadshilp-hub': return 'NAADSHILP — Sonic Branding & Label Studio';
      default: return 'Music Stream';
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-obsidian-950/85 backdrop-blur-xl border-b border-obsidian-border/70 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
      
      {/* Left: Mobile Menu Trigger & Dynamic Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 rounded-xl bg-obsidian-900 border border-obsidian-border text-metallic-muted hover:text-white transition-colors"
          aria-label="Open Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 truncate">
          <span className="hidden sm:inline-block text-[11px] font-mono uppercase tracking-widest text-gold-400/90 font-bold bg-gold-400/10 px-2 py-0.5 rounded border border-gold-400/30">
            NAADSHILP
          </span>
          <span className="hidden sm:inline-block text-metallic-dark font-mono text-xs">/</span>
          <h1 className="text-xs sm:text-sm font-heading font-semibold text-white truncate">
            {getBreadcrumbTitle()}
          </h1>
        </div>
      </div>

      {/* Center: Interactive Search Input */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-metallic-dark" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search ALFAAZ songs, poetry, albums, moods..."
            className="w-full bg-obsidian-900/90 hover:bg-obsidian-900 focus:bg-obsidian-850 border border-obsidian-border/90 focus:border-gold-400/60 rounded-full pl-10 pr-10 py-2 text-xs sm:text-sm font-heading text-white placeholder-metallic-dark focus:outline-none focus:ring-1 focus:ring-gold-400/40 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-metallic-dark hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Right: Quick Audio HUD Toggles */}
      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        
        {/* Audio Quality Pill */}
        <button
          onClick={() => setIsSettingsOpen(true)}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-obsidian-900 border border-obsidian-border hover:border-gold-400/40 text-[11px] font-mono text-metallic-muted hover:text-gold-300 transition-colors"
          title="Audio Engine Settings"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="uppercase font-bold text-white tracking-wider">
            {audioQuality === 'lossless' ? '96kHz FLAC' : '320k MP3'}
          </span>
        </button>

        {/* Live Audio Visualizer HUD Toggle */}
        <button
          onClick={() => setIsVisualizerOpen(!isVisualizerOpen)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-bold border transition-all ${
            isVisualizerOpen 
              ? 'bg-gold-400/20 text-gold-300 border-gold-400/60 shadow-glow-gold/30' 
              : 'bg-obsidian-900 text-metallic-muted border-obsidian-border hover:text-white hover:border-metallic-dark'
          }`}
          title="Toggle Canvas Audio Visualizer"
        >
          <Activity className={`w-3.5 h-3.5 ${isPlaying ? 'text-gold-400 animate-pulse' : ''}`} />
          <span className="hidden sm:inline">Visualizer</span>
        </button>

        {/* Queue Drawer Trigger */}
        <button
          onClick={() => setIsQueueOpen(!isQueueOpen)}
          className={`relative p-2 rounded-xl border transition-all ${
            isQueueOpen
              ? 'bg-gold-400/20 text-gold-300 border-gold-400/60'
              : 'bg-obsidian-900 text-metallic-muted border-obsidian-border hover:text-white hover:border-metallic-dark'
          }`}
          title="View Playing Queue"
        >
          <ListMusic className="w-4 h-4" />
          {queue.length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gold-400 text-obsidian-950 text-[9px] font-mono font-bold flex items-center justify-center shadow-glow-gold">
              {queue.length}
            </span>
          )}
        </button>

        {/* Verified Artist Indicator */}
        <div 
          onClick={() => setActiveView('artist')}
          className="cursor-pointer flex items-center gap-2 pl-2 border-l border-obsidian-border/80"
          title="ALFAAZ Verified Artist Profile"
        >
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-gold-400/50 shadow-glow-gold/20">
            <img 
              src="/images/profile.jpg" 
              alt="ALFAAZ" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden xl:block text-left">
            <div className="text-xs font-heading font-bold text-white flex items-center gap-1">
              ALFAAZ
              <ShieldCheck className="w-3.5 h-3.5 text-gold-400 fill-gold-400/20" />
            </div>
            <div className="text-[9px] font-mono text-metallic-dark">
              Artist / Founder
            </div>
          </div>
        </div>

      </div>

    </header>
  );
}
