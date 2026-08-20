import React, { useState } from 'react';
import { 
  Code2, 
  Cpu, 
  Database, 
  Music, 
  Rocket, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  Terminal,
  Zap
} from 'lucide-react';
import { skillCategories } from '../data/skillsData';

const iconMap = {
  Code2,
  Cpu,
  Database,
  Music,
  Rocket
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredCategories = selectedCategory === "all"
    ? skillCategories
    : skillCategories.filter(cat => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background Subtle Highlights */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-electric-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-grid-dots opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-card border border-gold-accent/30 text-xs font-mono font-semibold text-gold-accent uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Core Competencies
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            TECHNICAL & CREATIVE <span className="text-electric-blue text-glow-blue">SKILLS</span>
          </h2>
          <p className="text-base sm:text-lg text-soft-gray">
            A balanced synthesis of low-level computational logic, modern software engineering, musical artistry, and entrepreneurial strategy.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-semibold transition-all duration-200 ${
              selectedCategory === "all"
                ? "bg-gradient-to-r from-electric-blue to-electric-royal text-white shadow-glow-blue"
                : "bg-navy-card/80 text-soft-gray hover:text-white border border-navy-border hover:border-electric-blue/40"
            }`}
          >
            All Disciplines
          </button>
          {skillCategories.map((cat) => {
            const Icon = iconMap[cat.icon] || Code2;
            const isCurrent = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-semibold transition-all duration-200 ${
                  isCurrent
                    ? "bg-gradient-to-r from-electric-blue to-electric-royal text-white shadow-glow-blue"
                    : "bg-navy-card/80 text-soft-gray hover:text-white border border-navy-border hover:border-electric-blue/40"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredCategories.map((category) => {
            const Icon = iconMap[category.icon] || Code2;
            const isCreative = category.id === "creative";
            const isEntrepreneur = category.id === "entrepreneurship";
            
            return (
              <div
                key={category.id}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 border border-navy-border flex flex-col justify-between relative overflow-hidden group"
              >
                {/* Top Corner Glow on hover */}
                <div 
                  className="absolute top-0 right-0 w-28 h-28 opacity-10 group-hover:opacity-25 rounded-bl-full transition-opacity pointer-events-none"
                  style={{ backgroundColor: category.accent }}
                />

                <div>
                  {/* Category Title & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div 
                        className="p-3 rounded-xl border flex items-center justify-center"
                        style={{ 
                          backgroundColor: `${category.accent}15`, 
                          borderColor: `${category.accent}40`,
                          color: category.accent
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-lg text-white">
                          {category.title}
                        </h3>
                        <span className="text-[11px] font-mono text-soft-muted">
                          {category.skills.length} core proficiencies
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-soft-gray mb-6 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Skill Items (NO fake percentages - high quality chips with context) */}
                  <div className="space-y-3">
                    {category.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3 rounded-xl bg-navy-deep/80 border border-navy-border/60 hover:border-electric-blue/40 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-heading font-semibold text-sm text-white flex items-center gap-2">
                            <span 
                              className="w-1.5 h-1.5 rounded-full" 
                              style={{ backgroundColor: category.accent }} 
                            />
                            {skill.name}
                          </span>
                          <span className="text-[11px] font-mono text-soft-muted bg-navy-card px-2 py-0.5 rounded border border-navy-border/40">
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-xs text-soft-gray font-sans pl-3.5">
                          {skill.highlight}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Tag */}
                <div className="mt-6 pt-4 border-t border-navy-border/50 flex items-center justify-between text-xs font-mono text-soft-muted">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" style={{ color: category.accent }} />
                    Applied in real projects
                  </span>
                  <span className="text-white font-medium">Verified</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner Highlighting Hands-On Ethos */}
        <div className="mt-12 glass-card rounded-2xl p-6 border border-electric-blue/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 rounded-xl bg-gold-accent/15 text-gold-accent shrink-0 border border-gold-accent/30">
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-base text-white">
                Practical Execution Over Pure Theory
              </h4>
              <p className="text-xs sm:text-sm text-soft-gray">
                Every skill listed is actively exercised through full-stack projects, C/C++ memory architectures, hackathons, and original creative production.
              </p>
            </div>
          </div>
          <a
            href="#projects"
            className="shrink-0 px-5 py-2.5 rounded-xl text-xs font-heading font-bold uppercase tracking-wider bg-navy-card hover:bg-navy-cardLight border border-electric-blue/40 text-electric-blue hover:text-white transition-colors"
          >
            See Them In Action →
          </a>
        </div>

      </div>
    </section>
  );
}
