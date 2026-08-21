import React, { useState } from 'react';
import { 
  CheckCircle2, Circle, Loader2, ChevronDown, ChevronRight, 
  Terminal, ShieldCheck, Search, FileCode, Sparkles, Database
} from 'lucide-react';

export default function AgentVisualizer({ steps = [] }) {
  const [expandedStep, setExpandedStep] = useState(null);

  if (!steps || steps.length === 0) return null;

  const getStepIcon = (id, status) => {
    if (status === 'running') {
      return <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />;
    }
    if (status === 'completed') {
      return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
    }
    return <Circle className="w-4 h-4 text-slate-600" />;
  };

  return (
    <div className="my-4 rounded-2xl bg-dark-950/80 border border-dark-border p-4 shadow-xl">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-dark-border/60">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <Sparkles className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white tracking-wide uppercase">
              Autonomous Agent Pipeline
            </h4>
            <p className="text-[10px] text-slate-400 font-mono">
              6-Stage Cognitive Execution Architecture
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-1.5 text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span>Active</span>
        </div>
      </div>

      {/* 6-Stage Timeline Graph */}
      <div className="space-y-2">
        {steps.map((step, idx) => {
          const isExpanded = expandedStep === idx;
          const hasLogs = step.logs && step.logs.length > 0;

          return (
            <div 
              key={step.id || idx}
              className={`rounded-xl border transition-all ${
                step.status === 'running'
                  ? 'bg-dark-900 border-cyan-500/40 shadow-glow-cyan/10'
                  : step.status === 'completed'
                  ? 'bg-dark-900/50 border-dark-borderLight/40'
                  : 'bg-dark-950/40 border-dark-border/40 opacity-60'
              }`}
            >
              {/* Step Summary Bar */}
              <div 
                onClick={() => hasLogs && setExpandedStep(isExpanded ? null : idx)}
                className={`px-3.5 py-2.5 flex items-center justify-between cursor-pointer ${
                  hasLogs ? 'hover:bg-dark-850/50' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  {getStepIcon(step.id, step.status)}
                  <div>
                    <span className="text-xs font-semibold text-white mr-2">
                      {idx + 1}. {step.label}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {step.description}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                    step.status === 'completed' 
                      ? 'text-emerald-400 bg-emerald-950/40 border border-emerald-800/40'
                      : step.status === 'running'
                      ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 animate-pulse'
                      : 'text-slate-500 bg-dark-900'
                  }`}>
                    {step.status}
                  </span>
                  {hasLogs && (
                    isExpanded ? <ChevronDown className="w-3.5 h-3.5 text-slate-400" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </div>
              </div>

              {/* Expandable Step Logs & Tool Details */}
              {isExpanded && hasLogs && (
                <div className="px-4 py-3 bg-dark-950 border-t border-dark-border text-[11px] font-mono text-slate-300 space-y-1.5">
                  {step.logs.map((log, lIdx) => (
                    <div key={lIdx} className="flex items-start space-x-2">
                      <span className="text-slate-500 text-[10px]">{log.time}</span>
                      <span className="text-cyan-400">›</span>
                      <span className="flex-1">{log.message}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
