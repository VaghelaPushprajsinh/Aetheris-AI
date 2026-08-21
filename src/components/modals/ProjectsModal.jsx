import React, { useState } from 'react';
import { X, Folder, Plus, Trash2, Sparkles, Check, FileText } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';

export default function ProjectsModal({ isOpen, onClose }) {
  const { projects, activeProjectId, setActiveProjectId, createProject, deleteProject } = useProject();
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [instructions, setInstructions] = useState('');

  const handleCreate = async () => {
    if (!name.trim()) return;
    await createProject({
      name: name.trim(),
      description: description.trim(),
      instructions: instructions.trim()
    });
    setName('');
    setDescription('');
    setInstructions('');
    setShowAddForm(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-dark-900 border border-dark-border rounded-3xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="p-5 border-b border-dark-border flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Folder className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">Project Workspaces</h3>
              <p className="text-xs text-slate-400">Manage isolated context, custom instructions, and files</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          
          {showAddForm ? (
            <div className="space-y-3 bg-dark-850 p-4 rounded-2xl border border-dark-border">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Create New Project</h4>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Project Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. CS50 AI Study Assistant"
                  className="w-full bg-dark-900 border border-dark-border rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief summary of the workspace purpose"
                  className="w-full bg-dark-900 border border-dark-border rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Project Instructions</label>
                <textarea
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="e.g. Act as a patient tutor explaining programming and data structures in simple terms."
                  rows={3}
                  className="w-full bg-dark-900 border border-dark-border rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500 resize-none"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <button
                  onClick={handleCreate}
                  disabled={!name.trim()}
                  className="flex-1 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold shadow-glow-cyan disabled:opacity-50"
                >
                  Create Workspace
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 rounded-xl bg-dark-800 text-slate-300 text-xs hover:bg-dark-750"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowAddForm(true)}
              className="w-full py-3 rounded-2xl border-2 border-dashed border-dark-border hover:border-cyan-500/50 bg-dark-850/50 hover:bg-dark-850 text-xs font-semibold text-slate-300 hover:text-cyan-300 flex items-center justify-center space-x-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Workspace</span>
            </button>
          )}

          {/* List of Projects */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Your Workspaces</h4>
            {projects.map(p => {
              const isSelected = activeProjectId === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => { setActiveProjectId(p.id); onClose(); }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between ${
                    isSelected
                      ? 'bg-indigo-500/10 border-indigo-500/40 shadow-glow-indigo/10'
                      : 'bg-dark-850 border-dark-border hover:bg-dark-800'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-xl mt-0.5 ${isSelected ? 'bg-indigo-500 text-white' : 'bg-dark-800 text-slate-400'}`}>
                      <Folder className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h5 className="text-xs font-bold text-white">{p.name}</h5>
                        {isSelected && (
                          <span className="text-[10px] font-mono text-indigo-300 bg-indigo-950/60 px-2 py-0.2 rounded border border-indigo-800/40">
                            Active
                          </span>
                        )}
                      </div>
                      {p.description && (
                        <p className="text-[11px] text-slate-400 mt-0.5">{p.description}</p>
                      )}
                      {p.instructions && (
                        <p className="text-[10px] text-slate-500 font-mono italic mt-1 line-clamp-1">
                          "{p.instructions}"
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={(e) => { e.stopPropagation(); deleteProject(p.id); }}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    title="Delete project"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
}
