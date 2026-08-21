import React from 'react';
import { 
  X, 
  Sparkles, 
  ShieldCheck, 
  Mic2, 
  Flame, 
  Radio, 
  ExternalLink, 
  Heart, 
  Music, 
  Quote,
  Feather
} from 'lucide-react';
import { useMusic } from '../../context/MusicContext';
import { artistProfile, socialLinks } from '../../data/musicData';

export default function AboutAlfaazModal() {
  const { isAboutAlfaazOpen, setIsAboutAlfaazOpen, playAllTracks } = useMusic();

  if (!isAboutAlfaazOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] bg-obsidian-950 rounded-3xl border border-gold-400/40 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header Hero with Banner */}
        <div className="relative h-48 sm:h-56 overflow-hidden bg-obsidian-900 border-b border-obsidian-border/80 flex-shrink-0">
          <img 
            src={artistProfile.banner || "/images/banner.jpg"} 
            alt="ALFAAZ" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/60 to-transparent" />

          {/* Close Button */}
          <button
            onClick={() => setIsAboutAlfaazOpen(false)}
            className="absolute top-5 right-5 p-2 rounded-xl bg-obsidian-900/80 backdrop-blur-md border border-obsidian-border hover:border-gold-400/40 text-metallic-muted hover:text-white transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Floating Profile Info */}
          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-gold-400 shadow-glow-gold bg-obsidian-800 flex-shrink-0">
                <img 
                  src={artistProfile.avatar || "/images/profile.jpg"} 
                  alt="ALFAAZ" 
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl sm:text-3xl font-heading font-black text-white tracking-tight">
                    ALFAAZ
                  </h2>
                  <ShieldCheck className="w-5 h-5 text-gold-400 fill-gold-400/20" />
                </div>
                <p className="text-xs sm:text-sm font-mono text-gold-300 font-semibold">
                  Singer • Songwriter • Lyricist • Founder
                </p>
                <p className="text-[11px] font-mono text-metallic-muted">
                  Legal Name: {artistProfile.realName} • {artistProfile.location}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setIsAboutAlfaazOpen(false);
                playAllTracks();
              }}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-heading font-bold bg-gold-400 text-obsidian-950 hover:bg-gold-300 transition-colors shadow-glow-gold"
            >
              <Music className="w-3.5 h-3.5" />
              <span>Stream All Songs</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          
          {/* Tagline / Mantra */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-gold-400/15 via-obsidian-900 to-obsidian-950 border border-gold-400/30 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-bold">
                Official Artist Tagline
              </div>
              <div className="text-lg sm:text-xl font-heading font-bold text-white mt-0.5">
                “{artistProfile.tagline}”
              </div>
            </div>
            <Feather className="w-6 h-6 text-gold-400/60 hidden sm:block" />
          </div>

          {/* Biography */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              The Story & Artistic Journey
            </h3>
            <p className="text-sm sm:text-base text-metallic-silver leading-relaxed whitespace-pre-wrap">
              {artistProfile.bio}
            </p>
          </div>

          {/* Artistic Philosophy Quote */}
          <div className="p-5 rounded-2xl bg-obsidian-900 border border-obsidian-border relative">
            <Quote className="w-6 h-6 text-gold-400/40 mb-2" />
            <p className="text-sm sm:text-base font-heading italic text-white leading-relaxed">
              {artistProfile.artisticPhilosophy}
            </p>
            <div className="mt-2 text-right text-xs font-mono text-gold-400">
              — ALFAAZ
            </div>
          </div>

          {/* Creative Pillars */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-metallic-muted font-bold mb-3">
              Core Disciplines & Craft
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {artistProfile.disciplines.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-obsidian-900/80 border border-obsidian-border">
                  <div className="text-xs font-heading font-bold text-white flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                    {item.name}
                  </div>
                  <div className="text-[11px] font-mono text-metallic-muted mt-1">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Channels */}
          <div className="pt-4 border-t border-obsidian-border flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-obsidian-900 hover:bg-obsidian-800 border border-obsidian-border hover:border-pink-500/40 text-xs font-mono text-metallic-silver hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                <span>@alfaaz.__.writes</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <a
                href={socialLinks.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-obsidian-900 hover:bg-obsidian-800 border border-obsidian-border hover:border-emerald-500/40 text-xs font-mono text-metallic-silver hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                <span>Spotify Artist Page</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <button
              onClick={() => setIsAboutAlfaazOpen(false)}
              className="px-6 py-2 rounded-xl text-xs font-heading font-bold bg-obsidian-850 hover:bg-obsidian-800 text-white border border-obsidian-border transition-colors"
            >
              Close Profile
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
