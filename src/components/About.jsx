import React, { useState } from 'react';
import { 
  GraduationCap, 
  Terminal, 
  Lightbulb, 
  Flame, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  BookOpen,
  Hammer,
  Users2,
  Palette,
  Globe2
} from 'lucide-react';

const journeySteps = [
  {
    step: "01",
    phase: "LEARN",
    title: "Rigorous Fundamentals",
    icon: BookOpen,
    color: "from-blue-500 to-indigo-600",
    glow: "shadow-glow-blue",
    description: "Deep dive into computational thinking, C/C++ memory architectures, Data Structures & Algorithms, Object-Oriented Programming, and database schemas at Kadi Sarva Vishwavidyalaya."
  },
  {
    step: "02",
    phase: "BUILD",
    title: "Practical Systems",
    icon: Hammer,
    color: "from-cyan-500 to-blue-600",
    glow: "shadow-glow-blue",
    description: "Moving beyond theory to code complete working systems — from Hospital & Student management software to constraint-based Timetable Schedulers and marketplace platforms."
  },
  {
    step: "03",
    phase: "LEAD",
    title: "Hackathons & Teams",
    icon: Users2,
    color: "from-blue-600 to-purple-600",
    glow: "shadow-glow-blue",
    description: "Stepping up as team leader in national and institutional hackathons (Smart India Hackathon, Impacthon, Odoo Hackathon) to coordinate architectures and execute under pressure."
  },
  {
    step: "04",
    phase: "CREATE",
    title: "Naadshilp & Music",
    icon: Palette,
    color: "from-gold-accent to-amber-600",
    glow: "shadow-glow-gold",
    description: "Fusing acoustic emotion and entrepreneurial thinking by founding Naadshilp — pioneering sonic branding and bespoke personalized music compositions."
  },
  {
    step: "05",
    phase: "IMPACT",
    title: "Real-World Value",
    icon: Globe2,
    color: "from-emerald-500 to-teal-600",
    glow: "shadow-glow-gold",
    description: "Building scalable technology and timeless art that solves genuine human problems, empowers communities, and leaves a meaningful legacy."
  }
];

export default function About() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-navy-dark/40">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-card border border-electric-blue/30 text-xs font-mono font-semibold text-electric-blue uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-accent" />
            Discover My Story
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            ABOUT <span className="text-electric-blue text-glow-blue">ME</span>
          </h2>
          <p className="text-lg sm:text-xl font-heading font-medium text-gold-accent max-w-2xl mx-auto">
            Technology is my tool. Creativity is my language. Impact is the goal.
          </p>
        </div>

        {/* 2-Column Story & Academic Foundation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          
          {/* Main Story Card */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-8 sm:p-10 border border-navy-border/80 relative flex flex-col justify-between">
            <div className="space-y-5 text-soft-gray text-base sm:text-lg leading-relaxed">
              <p className="text-white font-medium">
                I am a passionate <span className="text-electric-blue font-semibold">BCA student at Kadi Sarva Vishwavidyalaya, Gandhinagar</span>, operating at the crossroads where robust computer systems meet evocative creative expression.
              </p>
              <p>
                My philosophy is grounded in reality: <span className="text-soft-light italic font-medium">"I prefer building practical systems rather than learning technology only theoretically."</span> Whether designing CLI-based database architectures in C/C++, architecting OOP suites, or building responsive web interfaces, I enjoy getting my hands dirty with code that actually runs and solves friction.
              </p>
              <p>
                Beyond standard development, I am deeply fascinated by <span className="text-gold-accent font-medium">Technology Entrepreneurship</span> and <span className="text-white font-medium">Product Building</span>. I constantly explore how thoughtful system design, algorithmic efficiency, and creative identity come together to produce transformative ventures.
              </p>
            </div>

            {/* Core Tech Foundation Chips */}
            <div className="mt-8 pt-6 border-t border-navy-border/60">
              <div className="text-xs font-mono uppercase tracking-widest text-soft-muted mb-3 flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-electric-blue" />
                Hands-On Technical Foundation
              </div>
              <div className="flex flex-wrap gap-2">
                {["C", "C++", "Python", "MySQL", "DSA", "Object-Oriented Programming", "Web Development", "Software Engineering"].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-navy-deep/80 text-soft-light border border-navy-border hover:border-electric-blue/50 hover:text-electric-blue transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Academic & Vision Pillars */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Education Card */}
            <div className="glass-card rounded-2xl p-6 border border-electric-blue/30 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-electric-blue/10 rounded-bl-full pointer-events-none group-hover:bg-electric-blue/20 transition-colors" />
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-electric-blue/15 text-electric-blue border border-electric-blue/30">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-gold-accent">
                    Higher Education
                  </span>
                  <h3 className="font-heading font-bold text-lg text-white mt-0.5">
                    Bachelor of Computer Application (BCA)
                  </h3>
                  <p className="text-sm text-soft-gray mt-1">
                    Kadi Sarva Vishwavidyalaya (KSV), Gandhinagar
                  </p>
                  <p className="text-xs text-soft-muted mt-2 font-mono">
                    Focus: Software Engineering, Data Structures, Modern Computing
                  </p>
                </div>
              </div>
            </div>

            {/* Core Focus Pillars */}
            <div className="glass-card rounded-2xl p-6 border border-navy-border flex-1 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-electric-blue flex items-center gap-2">
                  <Lightbulb className="w-3.5 h-3.5" />
                  Key Ambitions & Pursuits
                </span>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {[
                    { label: "Software Development", sub: "Robust Systems" },
                    { label: "Tech Entrepreneurship", sub: "Venture Building" },
                    { label: "Product Building", sub: "User Centric" },
                    { label: "Innovation & Sound", sub: "Naadshilp" }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-navy-deep/60 border border-navy-border/70 hover:border-gold-accent/40 transition-colors">
                      <div className="font-heading font-semibold text-xs text-white">{item.label}</div>
                      <div className="text-[11px] text-soft-muted font-mono mt-0.5">{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-gold-accent/10 border border-gold-accent/30 text-xs text-gold-accent flex items-center gap-2">
                <Flame className="w-4 h-4 shrink-0 text-gold-accent" />
                <span>Driven by continuous building, real ownership, and creative grit.</span>
              </div>
            </div>

          </div>

        </div>

        {/* "MY JOURNEY" Timeline: LEARN → BUILD → LEAD → CREATE → IMPACT */}
        <div className="mt-12">
          <div className="text-center mb-10">
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-wide">
              MY <span className="text-gold-accent">JOURNEY</span>
            </h3>
            <p className="text-xs sm:text-sm font-mono text-soft-muted uppercase tracking-widest mt-1">
              LEARN → BUILD → LEAD → CREATE → IMPACT
            </p>
          </div>

          {/* Interactive Steps Progression Bar */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {journeySteps.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = activeStep === idx;
              return (
                <div
                  key={item.step}
                  onClick={() => setActiveStep(idx)}
                  className={`cursor-pointer rounded-2xl p-5 border transition-all duration-300 relative text-left flex flex-col justify-between ${
                    isSelected
                      ? 'bg-navy-card border-electric-blue shadow-glow-blue scale-[1.02]'
                      : 'bg-navy-card/40 border-navy-border/60 hover:bg-navy-card/70 hover:border-navy-border'
                  }`}
                >
                  {/* Top Row: Number & Phase */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono font-extrabold text-gold-accent bg-gold-accent/10 px-2 py-0.5 rounded">
                        {item.step}
                      </span>
                      <div className={`p-2 rounded-xl bg-gradient-to-r ${item.color} text-white shadow-sm`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h4 className="font-heading font-extrabold text-lg tracking-wider text-white">
                      {item.phase}
                    </h4>
                    <p className="text-xs font-medium text-electric-blue mt-0.5">
                      {item.title}
                    </p>
                  </div>

                  <p className="text-xs text-soft-gray mt-3 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Indicator Line */}
                  <div className={`mt-4 h-1 rounded-full w-full bg-gradient-to-r ${item.color} ${isSelected ? 'opacity-100' : 'opacity-20'}`} />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
