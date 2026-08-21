import React, { useState } from 'react';
import { 
  Compass, Search, Globe, CheckCircle2, ArrowRight, 
  ExternalLink, FileText, Download, Sparkles, Loader2 
} from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { downloadFile } from '../../utils/export';

export default function DeepResearchView() {
  const { sendMessage, isStreaming, researchProgress } = useAI();
  const [topicInput, setTopicInput] = useState('');

  const sampleResearchTopics = [
    'Frontier AI Scaling Laws & Test-Time Compute in 2026',
    'Solid-State Battery Breakthroughs & Grid Energy Storage',
    'Post-Quantum Cryptography & NIST Standardization Transition',
    'CRISPR Epigenome Editing Clinical Trials & Therapeutic Efficacy'
  ];

  const handleStartResearch = (topicToRun) => {
    const t = topicToRun || topicInput;
    if (t.trim()) {
      sendMessage(t.trim());
      setTopicInput('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      
      {/* Header Banner */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4 shadow-glow-emerald">
          <Compass className="w-8 h-8" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-2">
          Deep Web Research & Synthesis
        </h2>
        <p className="text-sm text-slate-400 max-w-lg mx-auto">
          Autonomous multi-query web investigations. Evaluates tens of live verified sources to produce structured executive whitepapers with complete citations.
        </p>
      </div>

      {/* Input Box */}
      <div className="p-4 sm:p-6 rounded-2xl bg-dark-900 border border-dark-border shadow-2xl mb-8">
        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
          Research Objective / Question
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleStartResearch()}
            placeholder="e.g. Current breakthroughs in room-temperature superconductivity..."
            className="flex-1 bg-dark-850 border border-dark-border focus:border-emerald-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
          />
          <button
            onClick={() => handleStartResearch()}
            disabled={!topicInput.trim() || isStreaming}
            className={`
              px-6 py-3 rounded-xl font-semibold text-sm flex items-center justify-center space-x-2 transition-all
              ${topicInput.trim() && !isStreaming 
                ? 'bg-emerald-500 hover:bg-emerald-400 text-dark-950 shadow-glow-emerald cursor-pointer' 
                : 'bg-dark-800 text-slate-500 cursor-not-allowed'}
            `}
          >
            {isStreaming ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Investigating...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Begin Research</span>
              </>
            )}
          </button>
        </div>

        {/* Example Topics */}
        <div className="mt-4 pt-4 border-t border-dark-border/60">
          <p className="text-xs text-slate-500 mb-2">Suggested Investigations:</p>
          <div className="flex flex-wrap gap-2">
            {sampleResearchTopics.map((topic, i) => (
              <button
                key={i}
                onClick={() => handleStartResearch(topic)}
                className="text-xs text-slate-300 hover:text-emerald-300 bg-dark-850 hover:bg-dark-800 border border-dark-border px-3 py-1.5 rounded-lg transition-colors text-left"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Research Progress Visualizer */}
      {researchProgress && (
        <div className="p-5 rounded-2xl bg-dark-950 border border-emerald-500/30 shadow-2xl mb-8">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Compass className="w-5 h-5 text-emerald-400 animate-spin-slow" />
              <span className="text-sm font-semibold text-white">Research In Progress</span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold">
              {researchProgress.progressPct || 0}%
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 rounded-full bg-dark-800 overflow-hidden mb-3">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-300 rounded-full"
              style={{ width: `${researchProgress.progressPct || 10}%` }}
            />
          </div>

          <p className="text-xs text-slate-300 font-mono">
            {researchProgress.message}
          </p>

          {researchProgress.subQueries && (
            <div className="mt-4 pt-3 border-t border-dark-border space-y-1.5">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Sub-Query Matrix:</p>
              {researchProgress.subQueries.map((sq, sIdx) => (
                <div key={sIdx} className="flex items-center space-x-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">{sq}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
