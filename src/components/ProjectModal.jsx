import React from 'react';
import { X, ExternalLink, Layers, CheckCircle2, Terminal, Code2 } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-deep/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="glass-card rounded-2xl border border-electric-blue/40 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-navy-card/80 border border-navy-border hover:border-electric-blue text-soft-gray hover:text-white transition-all"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-electric-blue/15 text-electric-blue border border-electric-blue/30">
            PROJECT {project.id}
          </span>
          <span className="text-xs font-mono text-gold-accent">
            {project.category}
          </span>
        </div>

        <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight mb-2">
          {project.title}
        </h2>
        <p className="text-sm sm:text-base text-electric-blue/90 font-medium mb-6">
          {project.subtitle}
        </p>

        {/* Overview & Architecture Details */}
        <div className="space-y-6">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-soft-muted flex items-center gap-2 mb-2">
              <Terminal className="w-4 h-4 text-electric-blue" />
              Technical Architecture & Overview
            </h3>
            <p className="text-sm sm:text-base text-soft-gray leading-relaxed bg-navy-deep/80 p-4 rounded-xl border border-navy-border/60">
              {project.description}
            </p>
          </div>

          {/* Key Engineering Features */}
          {project.features && (
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-soft-muted flex items-center gap-2 mb-3">
                <Layers className="w-4 h-4 text-gold-accent" />
                Key Engineered Capabilities
              </h3>
              <div className="space-y-2.5">
                {project.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-navy-card/50 border border-navy-border/50 text-xs sm:text-sm text-soft-light"
                  >
                    <CheckCircle2 className="w-4 h-4 text-electric-blue shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Chips */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-soft-muted flex items-center gap-2 mb-2">
              <Code2 className="w-4 h-4 text-electric-blue" />
              Technologies & Methodologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-navy-deep text-electric-blue border border-electric-blue/30"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-8 pt-6 border-t border-navy-border flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs font-mono text-soft-muted">
            Vaghela Pushprajsinh Engineering Portfolio
          </div>
          <div className="flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-semibold bg-navy-deep hover:bg-navy-card border border-electric-blue/40 hover:border-electric-blue text-white transition-all shadow-glow-blue/10"
              >
                <GithubIcon className="w-4 h-4 text-electric-blue" />
                <span>View on GitHub</span>
              </a>
            )}
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl text-xs sm:text-sm font-heading font-bold bg-gradient-to-r from-electric-blue to-electric-royal text-white shadow-glow-blue"
            >
              Done
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
