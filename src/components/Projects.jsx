import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  ArrowUpRight, 
  Sparkles, 
  Terminal, 
  Cpu, 
  LayoutGrid,
  ChevronRight
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { projectsData } from '../data/projectsData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All 06 Projects" },
    { id: "systems", label: "C / OOP Systems" },
    { id: "products", label: "Products & Smart Solutions" },
  ];

  const filteredProjects = projectsData.filter((p) => {
    if (activeFilter === "systems") {
      return p.category.includes("C Programming") || p.category.includes("Object-Oriented");
    }
    if (activeFilter === "products") {
      return p.category.includes("Product") || p.category.includes("AI Concept") || p.category.includes("Smart Solution");
    }
    return true;
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-navy-dark/30">
      {/* Glow Backdrops */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-card border border-electric-blue/30 text-xs font-mono font-semibold text-electric-blue uppercase tracking-widest mb-3">
              <FolderGit2 className="w-3.5 h-3.5" />
              Engineered Work
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              WHAT I'VE <span className="text-electric-blue text-glow-blue">BUILT</span>
            </h2>
            <p className="text-base sm:text-lg text-gold-accent font-medium mt-2">
              Turning ideas into working systems.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-navy-card/90 p-1.5 rounded-xl border border-navy-border/80">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all ${
                  activeFilter === f.id
                    ? "bg-electric-blue text-white shadow-glow-blue"
                    : "text-soft-gray hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 border border-navy-border flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Accent Gradient Line */}
              <div 
                className="absolute top-0 left-0 right-0 h-[2px] opacity-40 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: project.accent }}
              />

              <div>
                {/* Number & Category Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono font-extrabold text-2xl text-soft-muted group-hover:text-gold-accent transition-colors">
                    {project.id}
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-navy-deep/90 border border-navy-border text-electric-blue">
                    {project.category}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="font-heading font-bold text-xl text-white group-hover:text-electric-blue transition-colors duration-200 mb-2">
                  {project.title}
                </h3>

                {/* Short Subtitle */}
                <p className="text-xs text-soft-muted font-mono mb-4">
                  {project.subtitle}
                </p>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-soft-gray leading-relaxed mb-6 line-clamp-3">
                  {project.summary}
                </p>

                {/* Technology Chips */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-navy-deep text-soft-light border border-navy-border/70 group-hover:border-navy-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-navy-border/60 flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading font-bold text-electric-blue group-hover:text-gold-accent transition-colors"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-navy-deep hover:bg-navy-card text-electric-blue hover:text-white border border-electric-blue/40 hover:border-electric-blue transition-colors flex items-center gap-1.5"
                    title="View Source Code on GitHub"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span className="text-[11px] font-mono font-medium hidden sm:inline">Code</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
