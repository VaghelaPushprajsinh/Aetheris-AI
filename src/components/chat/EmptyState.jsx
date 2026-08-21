import React from 'react';
import { 
  Sparkles, Code, Search, Compass, Bot, 
  Brain, FileText, BarChart3, Atom, ArrowRight, Wand2
} from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { DEFAULT_PROMPTS } from '../../data/defaultPrompts';

export default function EmptyState() {
  const { sendMessage, setActiveMode } = useAI();

  const starterCards = [
    {
      icon: Atom,
      title: 'Explain Quantum Computing',
      category: 'Science & Physics',
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
      prompt: 'Explain quantum computing simply with intuitive analogies, state formulation ($|\\psi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle$), and 3 real-world advantages.'
    },
    {
      icon: Code,
      title: 'Build Full-Stack App Architecture',
      category: 'Software Engineering',
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
      prompt: 'Design a production-grade full-stack architecture for a high-concurrency SaaS platform. Include database schema, caching layers, and API design.'
    },
    {
      icon: Compass,
      title: 'Deep Research AI Reasoning Models',
      category: 'Deep Research',
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      prompt: 'Conduct deep research into the latest 2026 AI test-time compute paradigms, reasoning benchmarks, and multi-agent coordination frameworks.'
    },
    {
      icon: Bot,
      title: 'Autonomous System Security Audit',
      category: 'Agent Execution',
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      prompt: 'Perform an autonomous security review of modern OAuth2 / JWT authorization flows. Identify common vulnerabilities and mitigation strategies.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-16 flex flex-col items-center justify-center text-center">
      
      {/* Glowing Brand Icon */}
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-0.5 shadow-glow-cyan animate-float">
          <div className="w-full h-full bg-dark-950 rounded-[14px] flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-cyan-400 animate-pulse-subtle" />
          </div>
        </div>
        <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-2xl blur-xl opacity-30 -z-10" />
      </div>

      {/* Main Hero Title */}
      <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white tracking-tight mb-3">
        What can <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Aetheris</span> solve for you?
      </h2>
      <p className="text-sm sm:text-base text-slate-400 max-w-xl mb-10 leading-relaxed">
        Your autonomous AI workspace powered by Google Gemini. Multi-turn reasoning, live web search, code sandbox execution, and multimodal intelligence.
      </p>

      {/* Recommended Starter Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-3xl mb-8">
        {starterCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <button
              key={idx}
              onClick={() => sendMessage(card.prompt)}
              className="group text-left p-4 rounded-2xl bg-dark-900/70 hover:bg-dark-850 border border-dark-border hover:border-cyan-500/40 transition-all duration-200 shadow-sm hover:shadow-glow-cyan/20 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <div className={`p-2 rounded-xl border ${card.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 group-hover:text-cyan-400 transition-colors">
                    {card.category}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors mb-1">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {card.prompt}
                </p>
              </div>

              <div className="flex items-center gap-1 text-[11px] text-slate-500 group-hover:text-cyan-400 mt-3 font-medium">
                <span>Start task</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Quick Mode Shortcuts */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
        <span className="text-slate-500 font-mono text-[11px]">Quick Modes:</span>
        <button 
          onClick={() => setActiveMode('search')}
          className="px-2.5 py-1 rounded-lg bg-dark-900 border border-dark-border hover:border-cyan-500/40 text-slate-300 hover:text-cyan-400 flex items-center gap-1.5 transition-colors"
        >
          <Search className="w-3 h-3 text-cyan-400" /> Live Web Search
        </button>
        <button 
          onClick={() => setActiveMode('agent')}
          className="px-2.5 py-1 rounded-lg bg-dark-900 border border-dark-border hover:border-cyan-500/40 text-slate-300 hover:text-amber-400 flex items-center gap-1.5 transition-colors"
        >
          <Bot className="w-3 h-3 text-amber-400" /> AI Agent
        </button>
        <button 
          onClick={() => setActiveMode('code')}
          className="px-2.5 py-1 rounded-lg bg-dark-900 border border-dark-border hover:border-cyan-500/40 text-slate-300 hover:text-indigo-400 flex items-center gap-1.5 transition-colors"
        >
          <Code className="w-3 h-3 text-indigo-400" /> Code Sandbox
        </button>
      </div>

    </div>
  );
}
