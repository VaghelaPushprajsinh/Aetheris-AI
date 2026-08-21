import React, { useState } from 'react';
import { Brain, ChevronDown, ChevronRight, Clock } from 'lucide-react';

export default function ReasoningDrawer({ reasoning, isThinking = false }) {
  const [isOpen, setIsOpen] = useState(isThinking);

  if (!reasoning && !isThinking) return null;

  return (
    <div className="mb-4 rounded-xl bg-dark-900/60 border border-indigo-500/20 overflow-hidden shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-dark-850/50 transition-colors"
      >
        <div className="flex items-center space-x-2 text-xs font-medium text-indigo-300">
          <Brain className={`w-3.5 h-3.5 ${isThinking ? 'animate-pulse text-cyan-400' : 'text-indigo-400'}`} />
          <span>
            {isThinking ? 'Cognitive reasoning in progress...' : 'Thinking process & verification'}
          </span>
        </div>
        <div className="flex items-center space-x-2 text-[11px] text-slate-500 font-mono">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {isThinking ? 'Live' : 'Completed'}
          </span>
          {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
        </div>
      </button>

      {isOpen && (
        <div className="px-4 py-3 bg-dark-950/50 border-t border-indigo-500/10 text-xs text-slate-400 font-mono leading-relaxed whitespace-pre-wrap">
          {reasoning || (
            <span className="text-cyan-400/80 animate-pulse">
              Formulating optimal logical pathway and evaluating constraints...
            </span>
          )}
        </div>
      )}
    </div>
  );
}
