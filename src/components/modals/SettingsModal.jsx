import React, { useState, useEffect } from 'react';
import { 
  X, Settings, Brain, Sliders, Shield, User, 
  Trash2, Plus, Check, Sparkles, Server, AlertCircle 
} from 'lucide-react';
import { ApiService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function SettingsModal({ isOpen, onClose }) {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('memory'); // 'memory' | 'personalization' | 'model' | 'api'
  
  // Memory State
  const [memories, setMemories] = useState([]);
  const [memoryEnabled, setMemoryEnabled] = useState(true);
  const [newMemoryText, setNewMemoryText] = useState('');
  
  // Settings State
  const [settings, setSettings] = useState({
    displayName: 'Pushpraj Vaghela',
    responseStyle: 'balanced',
    customInstructions: '',
    defaultModel: 'gemini-2.5-flash',
    temperature: 0.7,
    maxTokens: 4096
  });

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [apiHealth, setApiHealth] = useState(null);

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  const loadData = async () => {
    try {
      const [memRes, setRes, healthRes] = await Promise.all([
        ApiService.getMemories(),
        ApiService.getSettings(),
        ApiService.getHealth()
      ]);

      if (memRes.memories) setMemories(memRes.memories);
      if (memRes.memoryEnabled !== undefined) setMemoryEnabled(memRes.memoryEnabled);
      if (setRes.settings) setSettings(setRes.settings);
      setApiHealth(healthRes);
    } catch (err) {
      console.warn('[SettingsModal] Error loading data:', err);
    }
  };

  const handleToggleMemory = async () => {
    const next = !memoryEnabled;
    setMemoryEnabled(next);
    await ApiService.toggleMemory(next);
  };

  const handleAddMemory = async () => {
    if (!newMemoryText.trim()) return;
    try {
      const res = await ApiService.addMemory(newMemoryText.trim());
      if (res.id) {
        setMemories(prev => [...prev, res]);
        setNewMemoryText('');
      }
    } catch (err) {
      console.error('[SettingsModal] Add memory error:', err);
    }
  };

  const handleDeleteMemory = async (id) => {
    try {
      await ApiService.deleteMemory(id);
      setMemories(prev => prev.filter(m => m.id !== id));
    } catch (err) {
      console.error('[SettingsModal] Delete memory error:', err);
    }
  };

  const handleClearAllMemories = async () => {
    if (window.confirm('Are you sure you want to delete all saved memories?')) {
      await ApiService.clearMemories();
      setMemories([]);
    }
  };

  const handleSaveSettings = async () => {
    try {
      await ApiService.updateSettings(settings);
      updateProfile({ name: settings.displayName });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2500);
    } catch (err) {
      console.error('[SettingsModal] Save settings error:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-dark-900 border border-dark-border rounded-3xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="p-5 border-b border-dark-border flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">System Settings & Memory</h3>
              <p className="text-xs text-slate-400">Configure personalization, persistent memory, and AI parameters</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-2 px-5 pt-3 border-b border-dark-border/80 bg-dark-950/40 text-xs">
          <button
            onClick={() => setActiveTab('memory')}
            className={`flex items-center space-x-2 px-3 py-2 border-b-2 font-medium transition-colors ${
              activeTab === 'memory' 
                ? 'border-indigo-400 text-indigo-300' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>Persistent Memory ({memories.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('personalization')}
            className={`flex items-center space-x-2 px-3 py-2 border-b-2 font-medium transition-colors ${
              activeTab === 'personalization' 
                ? 'border-cyan-400 text-cyan-300' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Personalization</span>
          </button>

          <button
            onClick={() => setActiveTab('model')}
            className={`flex items-center space-x-2 px-3 py-2 border-b-2 font-medium transition-colors ${
              activeTab === 'model' 
                ? 'border-amber-400 text-amber-300' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Generation Parameters</span>
          </button>

          <button
            onClick={() => setActiveTab('api')}
            className={`flex items-center space-x-2 px-3 py-2 border-b-2 font-medium transition-colors ${
              activeTab === 'api' 
                ? 'border-emerald-400 text-emerald-300' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Server className="w-3.5 h-3.5" />
            <span>API & Security</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          
          {/* TAB 1: MEMORY */}
          {activeTab === 'memory' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-dark-850 border border-dark-border flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white mb-0.5">Enable Neural Memory</h4>
                  <p className="text-[11px] text-slate-400">
                    Allows Aetheris to retain key facts, coding preferences, and instructions across sessions.
                  </p>
                </div>
                <button
                  onClick={handleToggleMemory}
                  className={`w-11 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${
                    memoryEnabled ? 'bg-indigo-500' : 'bg-dark-700'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ease-in-out ${
                    memoryEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Add Memory Box */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-400">Add New Memory</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMemoryText}
                    onChange={(e) => setNewMemoryText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddMemory()}
                    placeholder="e.g. Always write React components with TypeScript and Tailwind CSS"
                    className="flex-1 bg-dark-850 border border-dark-border rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    onClick={handleAddMemory}
                    disabled={!newMemoryText.trim()}
                    className="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-semibold disabled:opacity-50 transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Memory List */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                  <span>Saved Memories ({memories.length})</span>
                  {memories.length > 0 && (
                    <button
                      onClick={handleClearAllMemories}
                      className="text-rose-400 hover:underline text-[11px]"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {memories.length === 0 ? (
                  <p className="text-xs text-slate-500 italic p-3 bg-dark-850 rounded-xl">
                    No memories saved yet. Add instructions above or let Aetheris learn organically.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {memories.map(mem => (
                      <div
                        key={mem.id}
                        className="p-3 rounded-xl bg-dark-850 border border-dark-border flex items-center justify-between text-xs text-slate-300"
                      >
                        <span className="flex-1 mr-2">{mem.text}</span>
                        <button
                          onClick={() => handleDeleteMemory(mem.id)}
                          className="p-1 rounded text-slate-500 hover:text-rose-400 transition-colors"
                          title="Delete memory"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: PERSONALIZATION */}
          {activeTab === 'personalization' && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Display Name</label>
                <input
                  type="text"
                  value={settings.displayName}
                  onChange={(e) => setSettings({ ...settings, displayName: e.target.value })}
                  className="w-full bg-dark-850 border border-dark-border rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">AI Response Style</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {['concise', 'balanced', 'detailed', 'creative', 'professional'].map(style => (
                    <button
                      key={style}
                      onClick={() => setSettings({ ...settings, responseStyle: style })}
                      className={`p-2.5 rounded-xl text-left capitalize text-xs border transition-all ${
                        settings.responseStyle === style
                          ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40 font-semibold'
                          : 'bg-dark-850 text-slate-400 border-dark-border hover:bg-dark-800'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Custom System Instructions</label>
                <p className="text-[11px] text-slate-500 mb-2">
                  What would you like Aetheris to know about your background and how should it respond?
                </p>
                <textarea
                  value={settings.customInstructions}
                  onChange={(e) => setSettings({ ...settings, customInstructions: e.target.value })}
                  placeholder="e.g. I am a Principal Engineer. Provide deep technical explanations with code snippets."
                  rows={4}
                  className="w-full bg-dark-850 border border-dark-border rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-500 resize-none leading-relaxed"
                />
              </div>

              <button
                onClick={handleSaveSettings}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold shadow-glow-cyan flex items-center justify-center space-x-1.5"
              >
                {savedSuccess ? <Check className="w-4 h-4 text-emerald-300" /> : <Sparkles className="w-4 h-4" />}
                <span>{savedSuccess ? 'Settings Saved Successfully!' : 'Save Personalization'}</span>
              </button>
            </div>
          )}

          {/* TAB 3: MODEL PARAMETERS */}
          {activeTab === 'model' && (
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-400">Temperature (Creativity vs Determinism)</label>
                  <span className="text-xs font-mono text-cyan-400">{settings.temperature}</span>
                </div>
                <input
                  type="range"
                  min="0.0"
                  max="1.0"
                  step="0.05"
                  value={settings.temperature}
                  onChange={(e) => setSettings({ ...settings, temperature: parseFloat(e.target.value) })}
                  className="w-full accent-cyan-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                  <span>0.0 (Precise & Deterministic)</span>
                  <span>1.0 (Highly Creative)</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-400">Max Token Limit per Response</label>
                  <span className="text-xs font-mono text-cyan-400">{settings.maxTokens} tokens</span>
                </div>
                <select
                  value={settings.maxTokens}
                  onChange={(e) => setSettings({ ...settings, maxTokens: parseInt(e.target.value) })}
                  className="w-full bg-dark-850 border border-dark-border rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                >
                  <option value={2048}>2,048 tokens (~1,500 words)</option>
                  <option value={4096}>4,096 tokens (~3,000 words)</option>
                  <option value={8192}>8,192 tokens (~6,000 words)</option>
                </select>
              </div>

              <button
                onClick={handleSaveSettings}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold shadow-glow-cyan"
              >
                Apply Parameters
              </button>
            </div>
          )}

          {/* TAB 4: API & SECURITY */}
          {activeTab === 'api' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-dark-850 border border-dark-border space-y-3">
                <div className="flex items-center space-x-2 text-xs font-bold text-white">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>Server-Side Isolation Security</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  All Google Gemini API calls are securely authenticated on the Express backend via server environment variables. API keys are <strong>never</strong> transmitted to or exposed in client browser JavaScript.
                </p>
                <div className="p-3 bg-dark-900 rounded-xl font-mono text-xs text-emerald-400 flex items-center justify-between border border-dark-border">
                  <span>Backend Engine Status:</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/40 text-emerald-300">
                    {apiHealth?.status === 'healthy' ? 'CONNECTED & SECURE' : 'ONLINE'}
                  </span>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
