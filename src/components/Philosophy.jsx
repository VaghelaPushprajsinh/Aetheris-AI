import React from 'react';
import { Sparkles, Terminal, Flame, Compass, Heart } from 'lucide-react';

const philosophyLines = [
  {
    num: "01",
    action: "LEARN",
    rest: "WITH CURIOSITY.",
    desc: "Relentless inquiry into first principles, computer architectures, and foundational logic.",
    icon: Terminal,
    color: "text-white group-hover:text-electric-blue",
    glow: "group-hover:border-electric-blue"
  },
  {
    num: "02",
    action: "BUILD",
    rest: "WITH PURPOSE.",
    desc: "Writing code that solves actual human friction rather than just adding theoretical complexity.",
    icon: Flame,
    color: "text-white group-hover:text-gold-accent",
    glow: "group-hover:border-gold-accent"
  },
  {
    num: "03",
    action: "LEAD",
    rest: "WITH COURAGE.",
    desc: "Taking ownership in high-stakes environments, guiding teams, and shipping under pressure.",
    icon: Compass,
    color: "text-white group-hover:text-cyan-400",
    glow: "group-hover:border-cyan-400"
  },
  {
    num: "04",
    action: "CREATE",
    rest: "WITH SOUL.",
    desc: "Infusing emotional resonance, music, and art into everything built for the world.",
    icon: Heart,
    color: "text-white group-hover:text-gold-accent",
    glow: "group-hover:border-gold-accent"
  }
];

export default function Philosophy() {
  return (
    <section className="py-24 relative overflow-hidden bg-navy-deep border-y border-navy-border/50">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-96 bg-electric-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Pill */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-gold-accent bg-gold-accent/10 px-4 py-1 rounded-full border border-gold-accent/30">
            Personal Philosophy & Core Principles
          </span>
        </div>

        {/* 4 Kinetic Typography Statements */}
        <div className="space-y-4 max-w-5xl mx-auto">
          {philosophyLines.map((line) => {
            const Icon = line.icon;
            return (
              <div
                key={line.num}
                className={`glass-card p-6 sm:p-8 rounded-2xl border border-navy-border transition-all duration-300 group hover:bg-navy-card/80 ${line.glow}`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-mono font-extrabold text-lg sm:text-xl text-soft-muted group-hover:text-gold-accent transition-colors">
                      {line.num}
                    </span>
                    
                    <h3 className="font-heading font-extrabold text-2xl sm:text-4xl md:text-5xl tracking-tight leading-none text-white">
                      <span className={`${line.color} transition-colors`}>{line.action}</span>{' '}
                      <span className="text-soft-light group-hover:text-white transition-colors">{line.rest}</span>
                    </h3>
                  </div>

                  <div className="md:max-w-xs text-xs sm:text-sm text-soft-gray font-normal leading-relaxed pl-10 md:pl-0 border-l border-navy-border/60 md:border-l-0">
                    {line.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
