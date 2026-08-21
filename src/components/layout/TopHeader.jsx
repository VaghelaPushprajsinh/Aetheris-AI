import React, { useState } from 'react';
import { 
  Menu, Sparkles, ChevronDown, Check, Share2, 
  Download, MessageSquare, Search, Compass, Bot, 
  Code, Image as ImageIcon, Zap, Brain, Wand2, Sun, Moon,
  Volume2, VolumeX
} from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { useProject } from '../../context/ProjectContext';
import { useTheme } from '../../context/ThemeContext';
import { MODELS, APP_MODES } from '../../data/modelInfo';
import { Speech } from '../../utils/speech';

export default function TopHeader({ onOpenMobileSidebar }) {
  const {
    selectedModel,
    setSelectedModel,
    activeMode,
    setActiveMode,
    setShareModalOpen,
    activeConversation,
    voiceAutoRead,
    setVoiceAutoRead
  } = useAI();

  const { activeProject } = useProject();
  const { theme, toggleTheme } = useTheme();
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);

  const currentModel = MODELS.find(m => m.id === selectedModel) || MODELS[0];

  const getModeIcon = (modeId) => {
    switch (modeId) {
      case 'chat': return MessageSquare;
      case 'search': return Search;
      case 'research': return Compass;
      case 'agent': return Bot;
      case 'code': return Code;
      case 'images': return ImageIcon;
      default: return MessageSquare;
    }
  };

  const handleToggleVoiceAutoRead = () => {
    const nextState = !voiceAutoRead;
    setVoiceAutoRead(nextState);
    if (!nextState) {
      Speech.stopSpeaking();
    } else {
      Speech.speak("Voice output enabled.");
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full h-16 bg-dark-950/80 backdrop-blur-xl border-b border-dark-border px-4 sm:px-6 flex items-center justify-between">
      
      {/* Left: Mobile Menu + Model Selector */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Model Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
            className="flex items-center space-x-2.5 px-3 py-1.5 rounded-xl bg-dark-900 border border-dark-border hover:border-cyan-500/40 transition-all text-left shadow-sm group"
          >
            <div className={`p-1 rounded-lg ${currentModel.bgColor}`}>
              <currentModel.icon className={`w-3.5 h-3.5 ${currentModel.color}`} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-white tracking-wide">{currentModel.name}</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded font-mono bg-dark-800 text-cyan-400 border border-dark-borderLight">
                  {currentModel.badge}
                </span>
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-transform" />
          </button>

          {/* Dropdown Menu */}
          {modelDropdownOpen && (
            <>
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setModelDropdownOpen(false)} 
              />
              <div className="absolute left-0 top-full mt-2 w-80 sm:w-96 glass-dropdown rounded-2xl p-2 z-50 shadow-2xl border border-dark-border animate-in fade-in zoom-in-95 duration-150">
                <div className="px-3 py-2 border-b border-dark-border/80">
                  <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Select Intelligence Engine</p>
                </div>
                <div className="p-1 space-y-1">
                  {MODELS.map(m => {
                    const isSelected = selectedModel === m.id;
                    const Icon = m.icon;
                    return (
                      <button
                        key={m.id}
                        onClick={() => {
                          setSelectedModel(m.id);
                          setModelDropdownOpen(false);
                        }}
                        className={`w-full text-left p-2.5 rounded-xl flex items-start space-x-3 transition-all ${
                          isSelected 
                            ? 'bg-dark-800 border border-cyan-500/30' 
                            : 'hover:bg-dark-850 text-slate-300'
                        }`}
                      >
                        <div className={`p-2 rounded-xl ${m.bgColor} shrink-0 mt-0.5`}>
                          <Icon className={`w-4 h-4 ${m.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-0.5">
                            <span className="text-xs font-semibold text-white">{m.name}</span>
                            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-1.5 py-0.5 rounded border border-cyan-800/40">
                              {m.badge}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{m.description}</p>
                          <div className="flex items-center gap-3 mt-1.5 text-[10px] text-slate-500 font-mono">
                            <span>Context: {m.context}</span>
                          </div>
                        </div>
                        {isSelected && (
                          <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Active Project Workspace Pill */}
        {activeProject && (
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            <span className="font-mono text-[11px] truncate max-w-[140px]">{activeProject.name}</span>
          </div>
        )}
      </div>

      {/* Center: Mode Switcher Pills (Desktop) */}
      <div className="hidden md:flex items-center bg-dark-900/90 border border-dark-border p-1 rounded-xl shadow-inner">
        {APP_MODES.map(mode => {
          const Icon = getModeIcon(mode.id);
          const isActive = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              className={`
                flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all
                ${isActive 
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-glow-cyan' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-dark-800/60'}
              `}
              title={mode.desc}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{mode.label}</span>
            </button>
          );
        })}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center space-x-2">
        {/* Voice Auto-Read Aloud Toggle */}
        <button
          onClick={handleToggleVoiceAutoRead}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors shadow-sm ${
            voiceAutoRead 
              ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300' 
              : 'bg-dark-900 border-dark-border text-slate-400 hover:text-slate-200'
          }`}
          title={voiceAutoRead ? "Voice Auto-Speech is ON (AI reads answers aloud)" : "Voice Auto-Speech is OFF"}
        >
          {voiceAutoRead ? <Volume2 className="w-3.5 h-3.5 text-cyan-400" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{voiceAutoRead ? "Voice ON" : "Voice OFF"}</span>
        </button>

        <button
          onClick={() => setShareModalOpen(true)}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-dark-900 border border-dark-border text-xs text-slate-300 hover:text-white hover:border-cyan-500/40 transition-colors shadow-sm"
          title="Share or Export Conversation"
        >
          <Share2 className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden sm:inline">Share</span>
        </button>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-dark-900 border border-dark-border text-slate-400 hover:text-white hover:border-cyan-500/40 transition-colors shadow-sm"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
        </button>
      </div>

    </header>
  );
}
