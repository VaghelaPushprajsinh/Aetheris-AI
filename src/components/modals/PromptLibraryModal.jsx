import React, { useState, useEffect } from 'react';
import { 
  X, Search, BookOpen, Plus, Sparkles, 
  ArrowRight, Copy, Check, Trash2, Tag 
} from 'lucide-react';
import { ApiService } from '../../services/api';
import { useAI } from '../../context/AIContext';
import { DEFAULT_PROMPTS, CATEGORIES } from '../../data/defaultPrompts';

export default function PromptLibraryModal({ isOpen, onClose }) {
  const { sendMessage } = useAI();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [customPrompts, setCustomPrompts] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Coding');
  const [newPromptText, setNewPromptText] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    if (isOpen) {
      loadCustomPrompts();
    }
  }, [isOpen]);

  const loadCustomPrompts = async () => {
    try {
      const res = await ApiService.getPrompts();
      if (res.prompts) setCustomPrompts(res.prompts);
    } catch (err) {
      console.warn('[PromptLibrary] Failed to load prompts:', err);
    }
  };

  const handleCreatePrompt = async () => {
    if (!newTitle.trim() || !newPromptText.trim()) return;
    try {
      const res = await ApiService.createPrompt({
        title: newTitle.trim(),
        category: newCategory,
        prompt: newPromptText.trim()
      });
      if (res.id) {
        setCustomPrompts(prev => [...prev, res]);
        setShowAddForm(false);
        setNewTitle('');
        setNewPromptText('');
      }
    } catch (err) {
      console.error('[PromptLibrary] Create prompt error:', err);
    }
  };

  const handleDeletePrompt = async (id, e) => {
    e.stopPropagation();
    try {
      await ApiService.deletePrompt(id);
      setCustomPrompts(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error('[PromptLibrary] Delete prompt error:', err);
    }
  };

  const handleUsePrompt = (promptText) => {
    sendMessage(promptText);
    onClose();
  };

  const handleCopyPrompt = (id, text, e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!isOpen) return null;

  // Combine default prompts and custom prompts
  const allPrompts = [...customPrompts, ...DEFAULT_PROMPTS];
  const filteredPrompts = allPrompts.filter(p => {
    const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchSearch = !searchQuery || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.prompt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-dark-900 border border-dark-border rounded-3xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-dark-border flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">Prompt Intelligence Library</h3>
              <p className="text-xs text-slate-400">Curated prompts and personalized intelligence templates</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-glow-cyan"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{showAddForm ? 'View Prompts' : 'Create Template'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search & Categories Bar */}
        {!showAddForm && (
          <div className="p-4 border-b border-dark-border/80 bg-dark-950/40 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search templates by title or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-dark-850 border border-dark-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            {/* Category Pills */}
            <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      : 'text-slate-400 hover:bg-dark-800 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-5">
          {showAddForm ? (
            /* Create Prompt Form */
            <div className="max-w-xl mx-auto space-y-4 py-4">
              <h4 className="text-sm font-bold text-white mb-2">Create Custom Prompt Template</h4>
              
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Clean Architecture Code Review"
                  className="w-full bg-dark-850 border border-dark-border rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full bg-dark-850 border border-dark-border rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                >
                  {CATEGORIES.filter(c => c !== 'All').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Prompt Template</label>
                <textarea
                  value={newPromptText}
                  onChange={(e) => setNewPromptText(e.target.value)}
                  placeholder="Enter the detailed system prompt instruction template..."
                  rows={5}
                  className="w-full bg-dark-850 border border-dark-border rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500 resize-none leading-relaxed"
                />
              </div>

              <button
                onClick={handleCreatePrompt}
                disabled={!newTitle.trim() || !newPromptText.trim()}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold shadow-glow-cyan disabled:opacity-50"
              >
                Save to Prompt Library
              </button>
            </div>
          ) : (
            /* Prompt Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredPrompts.map(p => (
                <div
                  key={p.id}
                  onClick={() => handleUsePrompt(p.prompt)}
                  className="group p-4 rounded-2xl bg-dark-850 hover:bg-dark-800 border border-dark-border hover:border-cyan-500/40 transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-glow-cyan/10"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-semibold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40">
                        {p.category}
                      </span>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={(e) => handleCopyPrompt(p.id, p.prompt, e)}
                          className="p-1 rounded-lg hover:bg-dark-700 text-slate-400 hover:text-white transition-colors"
                          title="Copy prompt"
                        >
                          {copiedId === p.id ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                        {customPrompts.some(cp => cp.id === p.id) && (
                          <button
                            onClick={(e) => handleDeletePrompt(p.id, e)}
                            className="p-1 rounded-lg hover:bg-rose-500/20 text-slate-500 hover:text-rose-400 transition-colors"
                            title="Delete custom prompt"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors mb-1.5">
                      {p.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 line-clamp-3 leading-relaxed">
                      {p.prompt}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-dark-border/40 flex items-center justify-between text-[11px] text-slate-500 group-hover:text-cyan-400 font-medium">
                    <span>Insert into composer</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
