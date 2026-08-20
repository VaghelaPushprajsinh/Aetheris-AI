import React from 'react';
import { Code, Rocket, Boxes, Music, ArrowUpRight, Sparkles, CheckCircle2 } from 'lucide-react';

const focusCards = [
  {
    num: "01",
    title: "Software Development",
    subtitle: "Robust Systems & Data Foundations",
    icon: Code,
    accent: "#087CFF",
    desc: "Strengthening core programming depth across C/C++, Python, MySQL, and modern web architectures with a focus on memory performance, clean modularity, and algorithmic efficiency.",
    tags: ["Systems Code", "Algorithms", "DSA Mastery"]
  },
  {
    num: "02",
    title: "Entrepreneurship",
    subtitle: "Scaling Naadshilp & Venture Strategy",
    icon: Rocket,
    accent: "#FFC928",
    desc: "Expanding Naadshilp's footprint in sonic branding for enterprises while conceptualizing new venture models that address real market inefficiencies.",
    tags: ["Sonic Branding", "Market Strategy", "Venture Growth"]
  },
  {
    num: "03",
    title: "Product Building",
    subtitle: "Turning Ideas into Shippable Tools",
    icon: Boxes,
    accent: "#145DFF",
    desc: "Architecting end-to-end products — from constraint solvers to automated management platforms — focused strictly on intuitive usability, clean UI, and real utility.",
    tags: ["Full Stack", "System UX", "Agile Execution"]
  },
  {
    num: "04",
    title: "Creative & Musical Expression",
    subtitle: "Songwriting & Sonic Identity",
    icon: Music,
    accent: "#FFD54F",
    desc: "Continuing studio songwriting, lyric composition, vocal delivery, and exploring the psychological depth of acoustic frequencies in personal and commercial identities.",
    tags: ["Original Lyrics", "Vocal Delivery", "Acoustic Craft"]
  }
];

export default function CurrentFocus() {
  return (
    <section className="py-24 relative overflow-hidden bg-navy-dark/30">
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-electric-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-card border border-electric-blue/30 text-xs font-mono font-semibold text-electric-blue uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-accent" />
            Active Trajectory
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            CURRENT <span className="text-electric-blue text-glow-blue">FOCUS</span>
          </h2>
          
          {/* Statement required by prompt */}
          <div className="p-4 sm:p-5 rounded-2xl glass-card border border-gold-accent/30 max-w-3xl mx-auto">
            <p className="text-sm sm:text-base text-soft-light font-medium leading-relaxed">
              "Currently focused on strengthening technical capabilities, gaining meaningful industry exposure, and solving problems where technology can create practical value."
            </p>
          </div>
        </div>

        {/* 4 Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {focusCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.num}
                className="glass-card glass-card-hover rounded-2xl p-6 border border-navy-border flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Number & Icon */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono font-bold text-2xl text-soft-muted group-hover:text-gold-accent transition-colors">
                      {card.num}
                    </span>
                    <div 
                      className="p-2.5 rounded-xl border flex items-center justify-center"
                      style={{ 
                        backgroundColor: `${card.accent}15`, 
                        borderColor: `${card.accent}40`,
                        color: card.accent
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-white mb-1 group-hover:text-electric-blue transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs font-mono text-gold-accent mb-3">
                    {card.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-soft-gray leading-relaxed mb-6">
                    {card.desc}
                  </p>
                </div>

                {/* Focus Tags */}
                <div className="pt-4 border-t border-navy-border/50">
                  <div className="flex flex-wrap gap-1.5">
                    {card.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-navy-deep text-soft-muted border border-navy-border/60"
                      >
                        {tag}
                      </span>
                    ))}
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
