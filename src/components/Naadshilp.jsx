import React, { useState, useRef } from 'react';
import { 
  Radio, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  ArrowRight, 
  Building2, 
  UserCheck, 
  Play, 
  Pause,
  Disc3,
  Layers,
  Zap,
  Music2
} from 'lucide-react';
import { InstagramIcon } from './SocialIcons';

export default function Naadshilp() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleSound = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.error("Audio playback error:", err);
      });
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="naadshilp" className="py-24 relative overflow-hidden bg-gradient-to-b from-navy-deep via-navy-card/60 to-navy-deep border-y border-navy-border/60">
      
      {/* Native HTML5 Audio Element for Direct Real Audio Playback */}
      <audio
        ref={audioRef}
        src="/audio/naadshilp-signature.mp3"
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Luxury Golden Glow Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-gold-accent/10 via-electric-blue/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-grid-dots-dense opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-accent/10 border border-gold-accent/40 text-xs font-mono font-bold text-gold-accent uppercase tracking-widest mb-3 shadow-glow-gold">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            Venture Spotlight
          </div>
          <h2 className="font-heading font-extrabold text-4xl sm:text-6xl text-white tracking-tight">
            NAAD<span className="text-gold-accent text-glow-gold">SHILP</span>
          </h2>
          <p className="text-lg sm:text-2xl font-heading font-semibold text-electric-blue mt-2">
            Where Sound Meets Branding.
          </p>
          <p className="text-xs sm:text-sm font-mono text-soft-muted uppercase tracking-widest mt-1">
            Founder — Vaghela Pushprajsinh
          </p>
        </div>

        {/* Split Layout: Left Visual / Emblem + Right Founder Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Side: Luxury Naadshilp Acoustic Emblem & Sound Visualizer */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-md aspect-square rounded-3xl bg-gradient-to-b from-navy-card to-navy-deep border-2 border-gold-accent/30 p-8 flex flex-col items-center justify-between shadow-2xl overflow-hidden group">
              
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold-accent/70 m-4 rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold-accent/70 m-4 rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold-accent/70 m-4 rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold-accent/70 m-4 rounded-br-lg" />

              {/* Ambient Rotating Ring */}
              <div className="absolute inset-8 rounded-full border border-electric-blue/20 border-dashed animate-spin-slow pointer-events-none" />
              
              {/* Top Tag */}
              <div className="text-center z-10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-accent bg-gold-accent/10 px-3 py-1 rounded-full border border-gold-accent/30">
                  Official Sonic Signature
                </span>
              </div>

              {/* Central Official Logo Emblem */}
              <div className="relative flex flex-col items-center justify-center my-3 z-10 w-full">
                <div className={`relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden bg-white p-2.5 shadow-glow-gold border-2 border-gold-accent transition-all duration-500 ${isPlaying ? 'scale-105 shadow-glow-blue' : 'group-hover:scale-102'}`}>
                  <img
                    src="/images/naadshilp-logo.jpg"
                    alt="Naadshilp Official Logo — Where Sound Meets Branding"
                    className="w-full h-full object-contain rounded-xl"
                  />
                  {isPlaying && (
                    <div className="absolute inset-0 bg-gold-accent/10 pointer-events-none animate-pulse" />
                  )}
                </div>
                <div className="mt-3 font-heading font-extrabold text-xl sm:text-2xl tracking-widest text-white">
                  NAAD<span className="text-gold-accent text-glow-gold">SHILP</span>
                </div>
                <div className="text-[11px] font-mono text-soft-gray tracking-wider mt-0.5">
                  SONIC BRANDING & MUSIC
                </div>
              </div>

              {/* Interactive Sound Wave & Song Trigger */}
              <div className="w-full z-10">
                <div className="flex items-center justify-center gap-1.5 h-10 mb-4">
                  {[40, 70, 95, 60, 30, 85, 100, 75, 45, 90, 65, 35, 80, 55, 90].map((h, i) => (
                    <span
                      key={i}
                      className={`w-1.5 rounded-full transition-all duration-300 ${
                        isPlaying 
                          ? 'bg-gradient-to-t from-gold-accent via-cyan-400 to-electric-blue animate-pulse' 
                          : 'bg-navy-border group-hover:bg-gold-accent/40'
                      }`}
                      style={{ 
                        height: isPlaying ? `${Math.sin((i + 1) * 1.2) * 18 + 20}px` : `${(h / 100) * 24}px` 
                      }}
                    />
                  ))}
                </div>

                <button
                  onClick={toggleSound}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-heading font-bold text-xs sm:text-sm uppercase tracking-wider bg-gradient-to-r from-gold-accent to-gold-hover text-navy-deep shadow-glow-gold hover:brightness-105 transition-all active:scale-95"
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-navy-deep" /> : <Play className="w-4 h-4 fill-navy-deep" />}
                  <span>{isPlaying ? "Pause Signature Song" : "Play Naadshilp Signature Song"}</span>
                </button>
              </div>

            </div>
          </div>

          {/* Right Side: Founder Story Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
            
            <div className="space-y-4 text-soft-gray text-base sm:text-lg leading-relaxed">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-electric-blue font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-gold-accent" />
                The Founder's Vision
              </div>
              <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-white tracking-tight">
                Combining Entrepreneurship, Music, Creativity, and Technology.
              </h3>
              <p>
                As both a developer and a songwriter, I realized that in a world flooded with visual stimuli, <span className="text-white font-medium">sound is the most direct bridge to human emotion and long-term brand recall</span>.
              </p>
              <p>
                <strong className="text-gold-accent font-semibold">Naadshilp</strong> was founded on a simple yet radical premise: brands and individuals deserve bespoke sonic identities crafted with the precision of code and the soul of timeless music. We engineer distinct audio logos, sonic branding architectures, and customized songs for meaningful milestones.
              </p>
            </div>

            {/* Core Venture Tenets */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-navy-deep/80 border border-navy-border">
                <div className="text-xs font-mono text-gold-accent font-bold">SONIC DNA</div>
                <div className="text-[11px] text-soft-muted mt-0.5">Acoustic Identity</div>
              </div>
              <div className="p-3 rounded-xl bg-navy-deep/80 border border-navy-border">
                <div className="text-xs font-mono text-electric-blue font-bold">EMOTIONAL FIT</div>
                <div className="text-[11px] text-soft-muted mt-0.5">Lyrical Craft</div>
              </div>
              <div className="p-3 rounded-xl bg-navy-deep/80 border border-navy-border">
                <div className="text-xs font-mono text-white font-bold">TECH DRIVEN</div>
                <div className="text-[11px] text-soft-muted mt-0.5">Audio Precision</div>
              </div>
            </div>

            {/* Explore Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-heading font-bold text-sm sm:text-base text-white bg-gradient-to-r from-electric-blue to-electric-royal hover:shadow-glow-blue transition-all"
              >
                <span>Explore Naadshilp Collaboration</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://www.instagram.com/naadshilp/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-heading font-semibold text-xs sm:text-sm text-gold-accent hover:text-white bg-navy-card/80 hover:bg-navy-card border border-gold-accent/40 hover:border-gold-accent transition-all"
              >
                <InstagramIcon className="w-4 h-4 text-gold-accent" />
                <span>@naadshilp</span>
              </a>
            </div>

          </div>

        </div>

        {/* 2 Two Distinct Service Offerings: B2B vs B2C Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Service 1: B2B Sonic Branding */}
          <div className="glass-card rounded-2xl p-8 border border-electric-blue/40 relative overflow-hidden group hover:border-electric-blue transition-all">
            <div className="flex items-center justify-between mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-electric-blue/15 text-electric-blue border border-electric-blue/30">
                B2B SERVICE
              </span>
              <div className="p-3 rounded-xl bg-electric-blue/15 text-electric-blue">
                <Building2 className="w-6 h-6" />
              </div>
            </div>

            <h3 className="font-heading font-bold text-2xl text-white mb-2 group-hover:text-electric-blue transition-colors">
              Sonic Branding
            </h3>
            <p className="text-sm font-semibold text-gold-accent mb-4">
              Helping brands create memorable identity through sound.
            </p>

            <p className="text-sm text-soft-gray leading-relaxed mb-6">
              Just like a logo visually defines a company, an audio logo and acoustic soundscape define how a brand lives in the subconscious mind of customers. We design tailor-made audio signatures, product chimes, and sonic guidelines.
            </p>

            <div className="space-y-2 pt-4 border-t border-navy-border/60">
              <div className="text-xs font-mono text-soft-light flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-electric-blue" />
                <span>Audio Logos & Brand Jingles</span>
              </div>
              <div className="text-xs font-mono text-soft-light flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-electric-blue" />
                <span>UI / UX Micro-Sound Interaction Design</span>
              </div>
              <div className="text-xs font-mono text-soft-light flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-electric-blue" />
                <span>Podcast & Commercial Soundscapes</span>
              </div>
            </div>
          </div>

          {/* Service 2: B2C Personalised Music */}
          <div className="glass-card rounded-2xl p-8 border border-gold-accent/40 relative overflow-hidden group hover:border-gold-accent transition-all">
            <div className="flex items-center justify-between mb-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-gold-accent/15 text-gold-accent border border-gold-accent/30">
                B2C SERVICE
              </span>
              <div className="p-3 rounded-xl bg-gold-accent/15 text-gold-accent">
                <UserCheck className="w-6 h-6" />
              </div>
            </div>

            <h3 className="font-heading font-bold text-2xl text-white mb-2 group-hover:text-gold-accent transition-colors">
              Personalised Music
            </h3>
            <p className="text-sm font-semibold text-electric-blue mb-4">
              Creating meaningful, customised musical experiences.
            </p>

            <p className="text-sm text-soft-gray leading-relaxed mb-6">
              Transforming personal milestones, love stories, life achievements, and tribute moments into customized original studio-quality songs written and composed specifically for the individual.
            </p>

            <div className="space-y-2 pt-4 border-t border-navy-border/60">
              <div className="text-xs font-mono text-soft-light flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-gold-accent" />
                <span>Custom Lyrical Compositions for Milestones</span>
              </div>
              <div className="text-xs font-mono text-soft-light flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-gold-accent" />
                <span>Personalized Acoustic & Vocal Arrangements</span>
              </div>
              <div className="text-xs font-mono text-soft-light flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-gold-accent" />
                <span>Dedication Anthems & Tribute Tracks</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
