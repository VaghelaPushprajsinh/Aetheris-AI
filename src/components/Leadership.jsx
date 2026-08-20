import React, { useState } from 'react';
import { 
  Trophy, 
  Zap, 
  GitPullRequest, 
  Users, 
  Target, 
  CheckCircle, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Compass
} from 'lucide-react';
import { leadershipData } from '../data/leadershipData';

const iconMap = {
  Trophy,
  Zap,
  GitPullRequest
};

export default function Leadership() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="leadership" className="py-24 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-electric-royal/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-card border border-electric-blue/30 text-xs font-mono font-semibold text-electric-blue uppercase tracking-widest mb-3">
            <Users className="w-3.5 h-3.5" />
            Hackathons & Leadership
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-3">
            LEAD. <span className="text-electric-blue text-glow-blue">COLLABORATE.</span> <span className="text-gold-accent text-glow-gold">BUILD.</span>
          </h2>
          <p className="text-base sm:text-lg text-soft-gray">
            Proven track record of taking technical ownership, coordinating multi-disciplinary teams, and executing under high-stakes hackathon deadlines.
          </p>
        </div>

        {/* Leadership Philosophy Pillars */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {[
            { title: "Technical Ownership", desc: "Setting clear architectural foundations from day zero.", icon: ShieldCheck, color: "text-electric-blue" },
            { title: "Team Collaboration", desc: "Empowering each contributor to excel in their focus area.", icon: Users, color: "text-gold-accent" },
            { title: "Rapid Problem Solving", desc: "Deconstructing ambiguous hurdles into executable sprints.", icon: Target, color: "text-cyan-400" },
            { title: "Purposeful Innovation", desc: "Creating functional prototypes that solve real pain points.", icon: Compass, color: "text-emerald-400" }
          ].map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} className="glass-card rounded-xl p-4 border border-navy-border/60 text-left">
                <Icon className={`w-5 h-5 ${pillar.color} mb-2`} />
                <h4 className="font-heading font-bold text-xs sm:text-sm text-white">{pillar.title}</h4>
                <p className="text-[11px] text-soft-muted mt-1 leading-snug">{pillar.desc}</p>
              </div>
            );
          })}
        </div>

        {/* 3 Hackathon Leadership Cards (Horizontal Timeline Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {leadershipData.map((item, idx) => {
            const Icon = iconMap[item.icon] || Trophy;
            return (
              <div
                key={item.id}
                className="glass-card glass-card-hover rounded-2xl p-7 border border-navy-border flex flex-col justify-between relative overflow-hidden group"
              >
                {/* Top Badge */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-gold-accent/15 text-gold-accent border border-gold-accent/30">
                      {item.role}
                    </span>
                    <div className="p-2.5 rounded-xl bg-navy-deep border border-navy-border text-electric-blue">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-widest text-soft-muted">
                    {item.badge}
                  </span>

                  <h3 className="font-heading font-bold text-2xl text-white mt-1 mb-2 group-hover:text-electric-blue transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs font-medium text-gold-accent mb-4">
                    {item.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-soft-gray leading-relaxed mb-6">
                    {item.summary}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-2.5 mb-6">
                    {item.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs text-soft-light">
                        <CheckCircle className="w-3.5 h-3.5 text-electric-blue shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills Exercised */}
                <div className="pt-4 border-t border-navy-border/60">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-soft-muted mb-2">
                    Core Competencies Demonstrated
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map((s, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-navy-deep text-soft-light border border-navy-border/60"
                      >
                        {s}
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
