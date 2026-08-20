import React from 'react';
import { X, Download, Printer, Mail, ExternalLink, GraduationCap, Code2, Trophy, Disc3 } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './SocialIcons';
import { socialLinks } from '../data/musicData';

export default function ResumeModal({ onClose }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-deep/90 backdrop-blur-md animate-fadeIn">
      <div 
        className="glass-card rounded-2xl border border-electric-blue/40 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Controls */}
        <div className="flex items-center justify-between border-b border-navy-border pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-electric-blue/15 text-electric-blue border border-electric-blue/30">
              CANDIDATE PROFILE SUMMARY
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 rounded-xl bg-navy-deep hover:bg-navy-card text-soft-gray hover:text-white border border-navy-border transition-colors flex items-center gap-1.5 text-xs font-mono"
              title="Print / Save as PDF"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-navy-card/80 border border-navy-border hover:border-electric-blue text-soft-gray hover:text-white transition-all"
              aria-label="Close Resume"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-navy-border">
          <div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
              Vaghela Pushprajsinh
            </h1>
            <p className="text-sm font-heading font-semibold text-gold-accent mt-0.5">
              BCA Student • Software Developer • Founder @ Naadshilp • Songwriter
            </p>
            <p className="text-xs text-soft-muted font-mono mt-1">
              Gandhinagar, Gujarat, India • pushprajvaghela06@gmail.com
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-navy-deep text-soft-gray hover:text-electric-blue border border-navy-border transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-navy-deep text-soft-gray hover:text-white border border-navy-border transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${socialLinks.email}`}
              className="p-2 rounded-lg bg-navy-deep text-soft-gray hover:text-gold-accent border border-navy-border transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Education */}
        <div className="py-5 border-b border-navy-border">
          <h2 className="text-xs font-mono uppercase tracking-wider text-electric-blue flex items-center gap-2 mb-3">
            <GraduationCap className="w-4 h-4" />
            Education
          </h2>
          <div className="bg-navy-deep/60 p-4 rounded-xl border border-navy-border/60">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h3 className="font-heading font-bold text-base text-white">
                Bachelor of Computer Application (BCA)
              </h3>
              <span className="text-xs font-mono text-gold-accent">In Progress</span>
            </div>
            <p className="text-xs sm:text-sm text-soft-gray">
              Kadi Sarva Vishwavidyalaya (KSV), Gandhinagar
            </p>
            <p className="text-xs text-soft-muted mt-1 font-mono">
              Core Coursework: C, C++, Python, MySQL, DSA, OOP, Software Engineering, Web Development
            </p>
          </div>
        </div>

        {/* Technical Skills */}
        <div className="py-5 border-b border-navy-border">
          <h2 className="text-xs font-mono uppercase tracking-wider text-electric-blue flex items-center gap-2 mb-3">
            <Code2 className="w-4 h-4" />
            Core Technical & Creative Competencies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-navy-deep/60 rounded-xl border border-navy-border/60">
              <span className="font-mono text-gold-accent font-bold">Programming:</span>
              <p className="text-soft-gray mt-1">C, C++, Python, MySQL, HTML5, CSS3, JavaScript</p>
            </div>
            <div className="p-3 bg-navy-deep/60 rounded-xl border border-navy-border/60">
              <span className="font-mono text-gold-accent font-bold">Computer Science:</span>
              <p className="text-soft-gray mt-1">DSA, OOP, Software Architecture, File Systems</p>
            </div>
            <div className="p-3 bg-navy-deep/60 rounded-xl border border-navy-border/60">
              <span className="font-mono text-gold-accent font-bold">Entrepreneurship & Venture:</span>
              <p className="text-soft-gray mt-1">Founder @ Naadshilp, Sonic Branding, Product Strategy</p>
            </div>
            <div className="p-3 bg-navy-deep/60 rounded-xl border border-navy-border/60">
              <span className="font-mono text-gold-accent font-bold">Creative:</span>
              <p className="text-soft-gray mt-1">Songwriting, Lyricist, Vocal Performance, Sound Design</p>
            </div>
          </div>
        </div>

        {/* Leadership & Hackathons */}
        <div className="py-5">
          <h2 className="text-xs font-mono uppercase tracking-wider text-gold-accent flex items-center gap-2 mb-3">
            <Trophy className="w-4 h-4" />
            Leadership & Hackathon Track Record
          </h2>
          <div className="space-y-3">
            <div className="p-3.5 bg-navy-deep/60 rounded-xl border border-navy-border/60">
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-sm text-white">Smart India Hackathon</span>
                <span className="text-xs font-mono text-electric-blue">Role: Team Leader</span>
              </div>
              <p className="text-xs text-soft-gray mt-1">
                Led a high-velocity team architecting and presenting technical solutions for national-level problem statements.
              </p>
            </div>

            <div className="p-3.5 bg-navy-deep/60 rounded-xl border border-navy-border/60">
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-sm text-white">Impacthon @ KSV</span>
                <span className="text-xs font-mono text-gold-accent">Role: Leader / Co-Leader</span>
              </div>
              <p className="text-xs text-soft-gray mt-1">
                Spearheaded ideation and rapid prototyping of practical technology systems tackling institutional hurdles.
              </p>
            </div>

            <div className="p-3.5 bg-navy-deep/60 rounded-xl border border-navy-border/60">
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-sm text-white">Odoo Hackathon</span>
                <span className="text-xs font-mono text-cyan-400">Role: Leader / Co-Leader</span>
              </div>
              <p className="text-xs text-soft-gray mt-1">
                Guided workflow automation and modular ERP integrations under intensive competition timelines.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-navy-border flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl font-heading font-bold text-xs sm:text-sm bg-gradient-to-r from-gold-accent to-gold-hover text-navy-deep shadow-glow-gold"
          >
            Close Resume
          </button>
        </div>

      </div>
    </div>
  );
}
