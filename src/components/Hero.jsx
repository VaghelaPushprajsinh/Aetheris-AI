import React from 'react';
import { 
  ArrowRight, 
  Code2, 
  Music2, 
  TrendingUp, 
  Target, 
  Sparkles, 
  Mail, 
  FileText,
  Terminal,
  Layers
} from 'lucide-react';

export default function Hero({ onOpenResume }) {
  const scrollToSection = (href) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Geometric Elements inspired by LinkedIn Banner */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft Blue Glow in Top-Right / Center */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-electric-blue/15 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-electric-royal/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-gold-accent/5 rounded-full blur-3xl" />

        {/* Diagonal Tech Cut Lines */}
        <div className="tech-lines" />

        {/* Dot Grid Background Overlay */}
        <div className="absolute inset-0 bg-grid-dots opacity-40" />

        {/* Geometric Accent Line */}
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-electric-blue/20 to-transparent transform -rotate-12 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Intro */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Greeting Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-card/90 border border-electric-blue/30 backdrop-blur-md mb-6 shadow-inner-glow">
              <span className="w-2 h-2 rounded-full bg-electric-blue animate-pulse" />
              <span className="text-xs sm:text-sm font-mono font-medium text-soft-gray tracking-wider">
                HELLO, I'M PUSHPRAJ 👋
              </span>
            </div>

            {/* Core Brand Large Headline */}
            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl xl:text-7xl tracking-tight leading-[1.1] mb-6">
              <span className="text-white drop-shadow-sm">CODE.</span>{' '}
              <span className="text-electric-blue text-glow-blue">CREATE.</span>{' '}
              <span className="text-gold-accent text-glow-gold">ELEVATE.</span>
            </h1>

            {/* Supporting Tagline (Directly from banner) */}
            <div className="flex items-center gap-2 mb-6 flex-wrap">
              <p className="text-base sm:text-xl font-heading font-medium text-soft-light/95 border-l-2 border-electric-blue pl-3">
                Building Smart Solutions <span className="text-electric-blue">|</span> Writing Timeless Songs <span className="text-gold-accent">|</span> Creating Real Impact
              </p>
            </div>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-soft-gray font-normal leading-relaxed max-w-2xl mb-8">
              BCA student at Kadi Sarva Vishwavidyalaya, problem solver, songwriter, and entrepreneur building at the intersection of <span className="text-white font-medium">technology</span>, <span className="text-electric-blue font-medium">creativity</span>, and <span className="text-gold-accent font-medium">innovation</span>.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => scrollToSection('#projects')}
                className="group relative inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-xl font-heading font-bold text-sm sm:text-base text-white bg-gradient-to-r from-electric-blue to-electric-royal hover:shadow-glow-blue-lg transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>

              <button
                onClick={() => scrollToSection('#contact')}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl font-heading font-semibold text-sm sm:text-base text-soft-light bg-navy-card/80 hover:bg-navy-card border border-navy-border hover:border-electric-blue/50 transition-all duration-300 hover:text-white"
              >
                <Mail className="w-4 h-4 text-gold-accent" />
                <span>Let's Connect</span>
              </button>

              {onOpenResume && (
                <button
                  onClick={onOpenResume}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-heading font-medium text-xs sm:text-sm text-soft-gray hover:text-white bg-transparent border border-navy-border/50 hover:border-navy-border transition-all"
                  title="View Resume Summary"
                >
                  <FileText className="w-4 h-4 text-electric-blue" />
                  <span>Resume</span>
                </button>
              )}
            </div>

            {/* Quick Metrics / Foundation Tickers */}
            <div className="grid grid-cols-3 gap-6 pt-10 mt-10 border-t border-navy-border/60 w-full max-w-xl">
              <div>
                <div className="font-heading font-bold text-xl sm:text-2xl text-white">BCA @ KSV</div>
                <div className="text-xs text-soft-muted font-mono uppercase mt-0.5">Gandhinagar</div>
              </div>
              <div>
                <div className="font-heading font-bold text-xl sm:text-2xl text-gold-accent">Naadshilp</div>
                <div className="text-xs text-soft-muted font-mono uppercase mt-0.5">Founder & Creator</div>
              </div>
              <div>
                <div className="font-heading font-bold text-xl sm:text-2xl text-electric-blue">3+ Hackathons</div>
                <div className="text-xs text-soft-muted font-mono uppercase mt-0.5">Team Leader</div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Portrait & Floating Identity Cards */}
          <div className="lg:col-span-5 relative flex items-center justify-center mt-6 lg:mt-0">
            
            {/* Glow Aura Layers */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-electric-blue/30 via-transparent to-gold-accent/25 blur-2xl opacity-70 pointer-events-none" />
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-b from-electric-blue/40 via-navy-border/20 to-gold-accent/30 opacity-80" />

            {/* Portrait Frame */}
            <div className="relative w-72 sm:w-88 md:w-96 rounded-2xl overflow-hidden bg-navy-card border-2 border-electric-blue/40 shadow-card-dark z-10 group">
              <div className="aspect-[4/5] w-full overflow-hidden bg-navy-dark relative">
                <img
                  src="/images/profile.jpg"
                  alt="Vaghela Pushprajsinh - Professional Portrait"
                  className="w-full h-full object-cover object-center filter contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/10 to-transparent pointer-events-none" />
                
                {/* Subtle Diagonal Cut Accent in Corner */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-electric-blue/40 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-soft-gray">
                  <span className="text-white font-medium">Vaghela Pushprajsinh</span>
                  <span className="text-gold-accent">EST. 2026</span>
                </div>
              </div>
            </div>

            {/* 4 Floating Identity Cards (Matching the 4 Pillars in LinkedIn Banner) */}
            
            {/* Badge 1: Tech Enthusiast (Top Left) */}
            <div className="absolute -top-4 -left-4 sm:-left-8 z-20 animate-float-slow">
              <div className="glass-card px-3.5 py-2.5 rounded-xl border border-electric-blue/40 shadow-glow-blue flex items-center gap-3 backdrop-blur-md">
                <div className="p-2 rounded-lg bg-electric-blue/15 text-electric-blue">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-white">
                    TECH ENTHUSIAST
                  </div>
                  <div className="text-[10px] text-soft-gray">Problem Solver</div>
                </div>
              </div>
            </div>

            {/* Badge 2: Songwriter (Top Right) */}
            <div className="absolute top-12 -right-4 sm:-right-8 z-20 animate-float-delayed">
              <div className="glass-card px-3.5 py-2.5 rounded-xl border border-gold-accent/40 shadow-glow-gold flex items-center gap-3 backdrop-blur-md">
                <div className="p-2 rounded-lg bg-gold-accent/15 text-gold-accent">
                  <Music2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-white">
                    SONGWRITER
                  </div>
                  <div className="text-[10px] text-soft-gray">Lyricist & Singer</div>
                </div>
              </div>
            </div>

            {/* Badge 3: Entrepreneur (Bottom Left) */}
            <div className="absolute bottom-16 -left-4 sm:-left-10 z-20 animate-float-delayed">
              <div className="glass-card px-3.5 py-2.5 rounded-xl border border-electric-royal/40 shadow-card-dark flex items-center gap-3 backdrop-blur-md">
                <div className="p-2 rounded-lg bg-electric-royal/20 text-electric-blue">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-white">
                    ENTREPRENEUR
                  </div>
                  <div className="text-[10px] text-gold-accent">Founder — Naadshilp</div>
                </div>
              </div>
            </div>

            {/* Badge 4: Impact Driven (Bottom Right) */}
            <div className="absolute -bottom-4 -right-2 sm:-right-6 z-20 animate-float-slow">
              <div className="glass-card px-3.5 py-2.5 rounded-xl border border-gold-accent/40 shadow-glow-gold flex items-center gap-3 backdrop-blur-md">
                <div className="p-2 rounded-lg bg-gold-accent/20 text-gold-accent">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-white">
                    IMPACT DRIVEN
                  </div>
                  <div className="text-[10px] text-soft-gray">Purpose Focused</div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
