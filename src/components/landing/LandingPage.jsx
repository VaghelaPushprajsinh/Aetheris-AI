import React, { useState } from 'react';
import { 
  Sparkles, ArrowRight, MessageSquare, Bot, Compass, 
  Code, Image as ImageIcon, Brain, Shield, Mic, CheckCircle2, 
  Zap, Layers, Terminal, ChevronRight, Play
} from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { useAuth } from '../../context/AuthContext';

export default function LandingPage({ onStartChat }) {
  const { setActiveMode } = useAI();
  const { setPricingModalOpen } = useAuth();
  const [activeTab, setActiveTab] = useState('agent');

  const handleStartMode = (mode) => {
    setActiveMode(mode);
    if (onStartChat) onStartChat();
  };

  const featureTabs = [
    {
      id: 'chat',
      title: 'Multi-Turn Chat & LaTeX',
      icon: MessageSquare,
      color: 'text-cyan-400',
      description: 'Conversational intelligence with word-by-word streaming, rich Markdown formatting, and mathematical formulation with LaTeX equations.',
      snippet: '$$i\\hbar \\frac{\\partial}{\\partial t} |\\psi(t)\\rangle = \\hat{H} |\\psi(t)\\rangle$$\n\nState vectors calculated with high-throughput precision.'
    },
    {
      id: 'agent',
      title: 'Autonomous 6-Stage Agent',
      icon: Bot,
      color: 'text-amber-400',
      description: 'Deconstructs complex objectives into Planning → Searching → Analyzing → Creating → Verifying → Completed, with live tool inspections.',
      snippet: '› Planning: Generated 5-point execution roadmap\n› Searching: Retrieved 4 live verified sources\n› Analyzing: Evaluated constraints & edge cases\n› Creating: Synthesizing production solution\n› Verifying: Self-consistency verified 100%'
    },
    {
      id: 'research',
      title: 'Deep Web Research',
      icon: Compass,
      color: 'text-emerald-400',
      description: 'Multi-query web investigation that queries real internet sources, cross-references contradictory claims, and generates comprehensive whitepapers.',
      snippet: '# Deep Research Whitepaper\n**Sources Evaluated**: 12 verified web domains\n**Confidence**: 99.4%\nExecutive synthesis with inline clickable citations [1].'
    },
    {
      id: 'code',
      title: 'Code Sandbox & IDE',
      icon: Code,
      color: 'text-indigo-400',
      description: 'Full-stack coding workspace with syntax highlighting for 10+ languages and an isolated live HTML/JS sandbox runner with console capture.',
      snippet: 'const state = useTaskManager();\n// Live execution sandbox with instant console logs'
    },
    {
      id: 'images',
      title: 'AI Visual Studio',
      icon: ImageIcon,
      color: 'text-rose-400',
      description: 'Generate photorealistic concepts, 3D renders, and cyberpunk illustrations across configurable aspect ratios and style presets.',
      snippet: 'Generating diffusion pixels at 1024x1024 (1:1 Square)\nStyle: Photorealistic 8k Cinematic Lighting'
    },
    {
      id: 'voice',
      title: 'Hands-Free Voice HUD',
      icon: Mic,
      color: 'text-purple-400',
      description: 'Natural speech-to-text recognition and text-to-speech voice playback with an interactive pulsing neural sphere.',
      snippet: '● Listening to your voice in real-time...\nConversational voice synthesis stream active.'
    }
  ];

  const currentFeature = featureTabs.find(t => t.id === activeTab) || featureTabs[0];

  return (
    <div className="min-h-screen bg-dark-950 text-slate-100 flex flex-col justify-between overflow-x-hidden selection:bg-cyan-500/20 selection:text-cyan-300">
      
      {/* Landing Navigation Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-glow-cyan flex items-center justify-center">
            <div className="w-full h-full bg-dark-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <h1 className="font-heading font-bold text-base tracking-wider text-white flex items-center gap-1.5">
              AETHERIS <span className="text-xs px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-mono">OS</span>
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setPricingModalOpen(true)}
            className="hidden sm:block text-xs font-semibold text-slate-300 hover:text-white px-3 py-2 transition-colors"
          >
            Pricing & Plans
          </button>
          <button
            onClick={onStartChat}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-xs shadow-glow-cyan transition-all"
          >
            Launch Neural OS
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-12 sm:py-20 flex flex-col items-center text-center relative">
        
        {/* Glowing Backdrop Grid */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-purple-500/10 blur-3xl -z-10 rounded-full" />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-900 border border-dark-border text-cyan-400 text-xs font-mono mb-6 shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>POWERED BY GOOGLE GEMINI 2.5 MODELS</span>
        </div>

        {/* Main Headline */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-heading font-black text-white tracking-tight max-w-4xl leading-[1.1] mb-6">
          Your AI. Your Workspace. <br />
          <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
            Your Intelligence.
          </span>
        </h2>

        <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed mb-10">
          Aetheris is an autonomous AI operating system inspired by next-gen assistants. Featuring multi-turn reasoning, 6-stage autonomous agent execution, deep web research, code sandbox preview, and multimodal vision.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-16">
          <button
            onClick={onStartChat}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm shadow-glow-cyan flex items-center justify-center space-x-2.5 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Start Chatting Free</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleStartMode('agent')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-dark-900 hover:bg-dark-850 border border-dark-border hover:border-cyan-500/40 text-slate-200 font-semibold text-sm flex items-center justify-center space-x-2 transition-colors shadow-lg"
          >
            <Bot className="w-4 h-4 text-amber-400" />
            <span>Explore Autonomous Agent</span>
          </button>
        </div>

        {/* Interactive Feature Demo Container */}
        <div className="w-full max-w-5xl rounded-3xl bg-dark-900 border border-dark-border shadow-2xl overflow-hidden text-left">
          
          {/* Feature Selector Tabs */}
          <div className="flex items-center space-x-1 p-2 bg-dark-950/80 border-b border-dark-border overflow-x-auto">
            {featureTabs.map(tab => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    isSelected 
                      ? 'bg-dark-850 text-white border border-cyan-500/30 shadow-md' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-dark-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${tab.color}`} />
                  <span>{tab.title}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Showcase Preview */}
          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <span className="text-xs font-mono uppercase text-cyan-400 bg-cyan-950/60 px-2.5 py-0.5 rounded border border-cyan-800/40">
                  Feature Spotlight
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-3">
                {currentFeature.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                {currentFeature.description}
              </p>
              <button
                onClick={() => handleStartMode(currentFeature.id)}
                className="px-5 py-2.5 rounded-xl bg-dark-800 hover:bg-dark-750 text-cyan-300 text-xs font-semibold flex items-center space-x-2 transition-colors border border-cyan-500/20"
              >
                <span>Launch {currentFeature.title}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Code / Output Snippet Card */}
            <div className="rounded-2xl bg-dark-950 border border-dark-border p-4 font-mono text-xs text-slate-300 leading-relaxed shadow-inner">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-dark-border/80 text-[10px] text-slate-500 uppercase">
                <span>Live Intelligence Stream</span>
                <span className="text-emerald-400">● 100% Operational</span>
              </div>
              <pre className="whitespace-pre-wrap font-mono text-cyan-300/90 text-xs">
                {currentFeature.snippet}
              </pre>
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-8 border-t border-dark-border/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© 2026 Aetheris AI OS. Built with Google Gemini, React & Node.js.</p>
        <div className="flex items-center space-x-6">
          <span>Server-Side Isolated Security</span>
          <span>Zero Client Secrets</span>
          <span>Autonomous Agents</span>
        </div>
      </footer>

    </div>
  );
}
