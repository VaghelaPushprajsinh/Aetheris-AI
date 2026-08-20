import React from 'react';
import { X, Music2, Mic, FileText, Sparkles } from 'lucide-react';

export default function SongModal({ track, onClose }) {
  if (!track) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-deep/90 backdrop-blur-md animate-fadeIn">
      <div 
        className="glass-card rounded-2xl border border-gold-accent/40 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-navy-card/80 border border-navy-border hover:border-gold-accent text-soft-gray hover:text-white transition-all"
          aria-label="Close Lyrics View"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-gold-accent/15 text-gold-accent border border-gold-accent/30">
            ORIGINAL COMPOSITION CONCEPT
          </span>
          <span className="text-xs font-mono text-soft-muted">
            {track.category}
          </span>
        </div>

        <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mb-1">
          {track.title}
        </h2>
        <p className="text-sm font-mono text-electric-blue mb-6">
          {track.role} • Theme: {track.theme}
        </p>

        {/* Lyrics Container */}
        <div className="bg-navy-deep/90 rounded-xl p-6 border border-navy-border/70 mb-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-soft-muted mb-4">
            <Mic className="w-4 h-4 text-gold-accent" />
            Lyrical Structure & Concept
          </div>
          <pre className="font-sans text-sm sm:text-base text-soft-light whitespace-pre-wrap leading-relaxed">
            {track.fullLyrics}
          </pre>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-navy-border">
          <div className="flex flex-wrap gap-2">
            {track.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-navy-card text-soft-gray border border-navy-border"
              >
                #{tag}
              </span>
            ))}
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs sm:text-sm font-heading font-bold bg-gold-accent text-navy-deep hover:bg-gold-hover transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
