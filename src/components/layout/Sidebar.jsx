import React, { useState } from 'react';
import { 
  Plus, MessageSquare, Search, Pin, Archive, Trash2, Edit2, 
  Share2, Download, Folder, BookOpen, Settings, ShieldCheck, 
  LogOut, Sparkles, ChevronDown, ChevronRight, Moon, Sun, Layers,
  PanelLeftClose, PanelLeft, Bot, Compass, Code, Image as ImageIcon, X
} from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { useAuth } from '../../context/AuthContext';
import { useProject } from '../../context/ProjectContext';
import { useTheme } from '../../context/ThemeContext';

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const {
    conversations,
    activeConversationId,
    selectConversation,
    createNewConversation,
    renameConversation,
    pinConversation,
    archiveConversation,
    deleteConversation,
    sidebarOpen,
    setSidebarOpen,
    searchFilter,
    setSearchFilter,
    setPromptLibraryOpen,
    setSettingsOpen,
    setAdminOpen,
    setShareModalOpen,
    setActiveMode
  } = useAI();

  const { user, logout, setAuthModalOpen, setPricingModalOpen } = useAuth();
  const { projects, activeProjectId, setActiveProjectId, setProjectModalOpen } = useProject();
  const { theme, toggleTheme } = useTheme();

  const [renamingId, setRenamingId] = useState(null);
  const [renameInput, setRenameInput] = useState('');
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [projectsExpanded, setProjectsExpanded] = useState(true);

  // Filter conversations
  const filtered = conversations.filter(c => {
    if (searchFilter && !c.title.toLowerCase().includes(searchFilter.toLowerCase())) {
      return false;
    }
    if (activeProjectId && c.projectId !== activeProjectId) {
      return false;
    }
    return !c.isArchived;
  });

  const pinnedChats = filtered.filter(c => c.isPinned);
  const recentChats = filtered.filter(c => !c.isPinned);

  const startRename = (conv, e) => {
    e.stopPropagation();
    setRenamingId(conv.id);
    setRenameInput(conv.title);
    setActiveMenuId(null);
  };

  const handleSaveRename = (id) => {
    if (renameInput.trim()) {
      renameConversation(id, renameInput.trim());
    }
    setRenamingId(null);
  };

  const handleCreateNew = () => {
    createNewConversation('chat');
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40 lg:hidden animate-in fade-in duration-200"
          onClick={onCloseMobile}
        />
      )}

      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 lg:z-40
        w-72 bg-dark-900 border-r border-dark-border flex flex-col
        transition-transform duration-300 ease-in-out
        ${mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
        lg:translate-x-0
        ${sidebarOpen ? 'lg:w-72' : 'lg:w-20'}
      `}>
        
        {/* Top Header / Branding */}
        <div className="p-4 border-b border-dark-border flex items-center justify-between">
          <div 
            onClick={() => { createNewConversation('chat'); if (onCloseMobile) onCloseMobile(); }}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-glow-cyan flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-dark-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            {(sidebarOpen || mobileOpen) && (
              <div>
                <h1 className="font-heading font-bold text-base tracking-wider text-white flex items-center gap-1.5">
                  AETHERIS <span className="text-xs px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-mono">OS</span>
                </h1>
                <p className="text-[10px] text-slate-400 font-mono tracking-widest">NEURAL AI WORKSPACE</p>
              </div>
            )}
          </div>

          {/* Desktop Toggle Button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
            title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
          >
            {sidebarOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeft className="w-4 h-4" />}
          </button>

          {/* Mobile Close Button */}
          <button
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
            title="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* New Chat & Search */}
        <div className="p-3 space-y-2">
          <button
            onClick={handleCreateNew}
            className={`
              w-full py-2.5 px-3 rounded-xl font-medium text-sm
              bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500
              text-white shadow-glow-cyan flex items-center justify-center space-x-2
              transition-all duration-200 active:scale-[0.98]
            `}
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            {(sidebarOpen || mobileOpen) && <span>New Intelligence</span>}
          </button>

          {(sidebarOpen || mobileOpen) && (
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-dark-850 border border-dark-border/80 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
              />
            </div>
          )}
        </div>

        {/* Navigation / Workspace List */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-4">
          
          {/* Projects / Workspaces Section */}
          {(sidebarOpen || mobileOpen) && (
            <div className="space-y-1">
              <div 
                className="flex items-center justify-between text-[11px] font-semibold text-slate-400 px-2 py-1 uppercase tracking-wider cursor-pointer hover:text-slate-200"
                onClick={() => setProjectsExpanded(!projectsExpanded)}
              >
                <span className="flex items-center gap-1.5">
                  <Folder className="w-3.5 h-3.5 text-cyan-400" />
                  Workspaces
                </span>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setProjectModalOpen(true); }}
                    className="p-0.5 rounded hover:bg-dark-800 text-slate-400 hover:text-cyan-300"
                    title="Add Workspace"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                  {projectsExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                </div>
              </div>

              {projectsExpanded && (
                <div className="space-y-0.5 pl-1">
                  <button
                    onClick={() => { setActiveProjectId(null); if (onCloseMobile) onCloseMobile(); }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors ${
                      activeProjectId === null 
                        ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-medium' 
                        : 'text-slate-400 hover:bg-dark-800 hover:text-slate-200'
                    }`}
                  >
                    <span className="truncate">All Conversations</span>
                    <span className="text-[10px] font-mono opacity-60">{conversations.length}</span>
                  </button>
                  {projects.map(proj => (
                    <button
                      key={proj.id}
                      onClick={() => { setActiveProjectId(proj.id); if (onCloseMobile) onCloseMobile(); }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors ${
                        activeProjectId === proj.id 
                          ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 font-medium' 
                          : 'text-slate-400 hover:bg-dark-800 hover:text-slate-200'
                      }`}
                    >
                      <span className="truncate">{proj.name}</span>
                      <span className="text-[10px] font-mono opacity-60">
                        {conversations.filter(c => c.projectId === proj.id).length}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Pinned Conversations */}
          {pinnedChats.length > 0 && (sidebarOpen || mobileOpen) && (
            <div className="space-y-1">
              <div className="text-[11px] font-semibold text-slate-400 px-2 py-1 uppercase tracking-wider flex items-center gap-1.5">
                <Pin className="w-3 h-3 text-amber-400" />
                Pinned
              </div>
              <div className="space-y-0.5">
                {pinnedChats.map(conv => renderConvItem(conv))}
              </div>
            </div>
          )}

          {/* Recent Conversations */}
          {(sidebarOpen || mobileOpen) ? (
            <div className="space-y-1">
              <div className="text-[11px] font-semibold text-slate-400 px-2 py-1 uppercase tracking-wider">
                Recent Chats
              </div>
              <div className="space-y-0.5">
                {recentChats.length === 0 ? (
                  <p className="text-xs text-slate-500 px-2 py-2 italic">No conversations yet</p>
                ) : (
                  recentChats.map(conv => renderConvItem(conv))
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-2 py-2 flex flex-col items-center">
              {conversations.slice(0, 8).map(conv => (
                <button
                  key={conv.id}
                  onClick={() => selectConversation(conv.id)}
                  title={conv.title}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    activeConversationId === conv.id 
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
                      : 'text-slate-400 hover:bg-dark-800 hover:text-white'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* Quick Tools & Features Shortcuts */}
        {(sidebarOpen || mobileOpen) && (
          <div className="p-3 border-t border-dark-border/80 space-y-1 bg-dark-950/40">
            <button
              onClick={() => { setPromptLibraryOpen(true); if (onCloseMobile) onCloseMobile(); }}
              className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-dark-800 hover:text-white transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>Prompt Library</span>
              <span className="ml-auto text-[10px] bg-dark-800 px-1.5 py-0.5 rounded text-cyan-400 font-mono">24+</span>
            </button>

            <button
              onClick={() => { setSettingsOpen(true); if (onCloseMobile) onCloseMobile(); }}
              className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-dark-800 hover:text-white transition-colors"
            >
              <Settings className="w-3.5 h-3.5 text-indigo-400" />
              <span>Settings & Memory</span>
            </button>

            {user?.role === 'admin' && (
              <button
                onClick={() => { setAdminOpen(true); if (onCloseMobile) onCloseMobile(); }}
                className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs text-amber-300/90 hover:bg-amber-500/10 hover:text-amber-300 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Admin Diagnostics</span>
              </button>
            )}
          </div>
        )}

        {/* User Profile Card & Tier */}
        <div className="p-3 border-t border-dark-border bg-dark-950/80 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 overflow-hidden">
            <img
              src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
              alt={user?.name || 'User'}
              className="w-8 h-8 rounded-full object-cover border border-cyan-500/30 shrink-0"
            />
            {(sidebarOpen || mobileOpen) && (
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-white truncate">{user?.name || 'Explorer'}</p>
                <p 
                  onClick={() => { setPricingModalOpen(true); if (onCloseMobile) onCloseMobile(); }}
                  className="text-[10px] text-cyan-400 font-mono truncate hover:underline cursor-pointer flex items-center gap-1"
                >
                  <Sparkles className="w-2.5 h-2.5" />
                  {user?.tier || 'Pro Plan'}
                </p>
              </div>
            )}
          </div>

          {(sidebarOpen || mobileOpen) && (
            <div className="flex items-center space-x-1">
              <button
                onClick={toggleTheme}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
                title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
              >
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => {
                  if (user?.isGuest) setAuthModalOpen(true);
                  else logout();
                  if (onCloseMobile) onCloseMobile();
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-dark-800 transition-colors"
                title={user?.isGuest ? "Sign In" : "Log Out"}
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

      </aside>
    </>
  );

  function renderConvItem(conv) {
    const isActive = activeConversationId === conv.id;
    const isMenuOpen = activeMenuId === conv.id;

    return (
      <div 
        key={conv.id}
        className={`group relative rounded-xl px-2.5 py-2 flex items-center justify-between cursor-pointer transition-all ${
          isActive 
            ? 'bg-dark-800 text-white font-medium shadow-inner border border-dark-borderLight' 
            : 'text-slate-400 hover:bg-dark-850 hover:text-slate-200'
        }`}
        onClick={() => {
          selectConversation(conv.id);
          if (onCloseMobile) onCloseMobile();
        }}
      >
        {renamingId === conv.id ? (
          <input
            type="text"
            value={renameInput}
            onChange={(e) => setRenameInput(e.target.value)}
            onBlur={() => handleSaveRename(conv.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSaveRename(conv.id);
              if (e.key === 'Escape') setRenamingId(null);
            }}
            autoFocus
            className="w-full bg-dark-900 border border-cyan-500/50 rounded px-1.5 py-0.5 text-xs text-white focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <div className="flex items-center space-x-2.5 overflow-hidden flex-1 mr-1">
            <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
            <span className="text-xs truncate">{conv.title}</span>
          </div>
        )}

        {/* 3-Dot Actions Trigger */}
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveMenuId(isMenuOpen ? null : conv.id);
            }}
            className={`p-1 rounded text-slate-500 hover:text-white transition-opacity ${
              isActive || isMenuOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
          >
            •••
          </button>

          {/* Context Dropdown Menu */}
          {isMenuOpen && (
            <div 
              className="absolute right-0 top-full mt-1 w-40 glass-dropdown rounded-xl p-1 z-50 shadow-2xl border border-dark-border text-xs"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={(e) => startRename(conv, e)}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-slate-300 hover:bg-dark-800 hover:text-white"
              >
                <Edit2 className="w-3 h-3 text-cyan-400" />
                <span>Rename</span>
              </button>
              <button
                onClick={() => { pinConversation(conv.id); setActiveMenuId(null); }}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-slate-300 hover:bg-dark-800 hover:text-white"
              >
                <Pin className="w-3 h-3 text-amber-400" />
                <span>{conv.isPinned ? 'Unpin' : 'Pin'}</span>
              </button>
              <button
                onClick={() => { archiveConversation(conv.id); setActiveMenuId(null); }}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-slate-300 hover:bg-dark-800 hover:text-white"
              >
                <Archive className="w-3 h-3 text-slate-400" />
                <span>Archive</span>
              </button>
              <button
                onClick={() => { setShareModalOpen(true); setActiveMenuId(null); }}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-slate-300 hover:bg-dark-800 hover:text-white"
              >
                <Share2 className="w-3 h-3 text-indigo-400" />
                <span>Share & Export</span>
              </button>
              <div className="h-px bg-dark-border my-1" />
              <button
                onClick={() => { deleteConversation(conv.id); setActiveMenuId(null); }}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10"
              >
                <Trash2 className="w-3 h-3 text-rose-400" />
                <span>Delete</span>
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }
}
