import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProjectProvider, useProject } from './context/ProjectContext';
import { AIProvider, useAI } from './context/AIContext';

// Layout & Core Views
import Sidebar from './components/layout/Sidebar';
import TopHeader from './components/layout/TopHeader';
import ChatContainer from './components/chat/ChatContainer';
import ChatComposer from './components/chat/ChatComposer';
import LandingPage from './components/landing/LandingPage';

// Modals
import VoiceModal from './components/voice/VoiceModal';
import PromptLibraryModal from './components/modals/PromptLibraryModal';
import SettingsModal from './components/modals/SettingsModal';
import ProjectsModal from './components/modals/ProjectsModal';
import AuthModal from './components/modals/AuthModal';
import ShareExportModal from './components/modals/ShareExportModal';
import FeedbackModal from './components/modals/FeedbackModal';
import PricingModal from './components/modals/PricingModal';
import AdminDashboard from './components/admin/AdminDashboard';

function MainAppShell() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [showLanding, setShowLanding] = useState(false);

  const {
    sidebarOpen,
    voiceModalOpen,
    setVoiceModalOpen,
    promptLibraryOpen,
    setPromptLibraryOpen,
    settingsOpen,
    setSettingsOpen,
    shareModalOpen,
    setShareModalOpen,
    feedbackModalOpen,
    setFeedbackModalOpen,
    adminOpen,
    setAdminOpen
  } = useAI();

  const {
    authModalOpen,
    setAuthModalOpen,
    pricingModalOpen,
    setPricingModalOpen
  } = useAuth();

  const {
    projectModalOpen,
    setProjectModalOpen
  } = useProject();

  if (showLanding) {
    return <LandingPage onStartChat={() => setShowLanding(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#040507] text-slate-100 font-body relative overflow-x-hidden selection:bg-cyan-500/20 selection:text-cyan-300 flex">
      
      {/* Collapsible Sidebar */}
      <Sidebar 
        mobileOpen={mobileSidebarOpen} 
        onCloseMobile={() => setMobileSidebarOpen(false)} 
      />

      {/* Main Content Workspace (Offset for desktop sidebar) */}
      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out ${
        sidebarOpen ? 'lg:pl-72' : 'lg:pl-20'
      }`}>
        
        {/* Sticky Top Header */}
        <TopHeader onOpenMobileSidebar={() => setMobileSidebarOpen(true)} />

        {/* Dynamic Chat & Mode Workspace View */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          <ChatContainer />
          <ChatComposer />
        </main>

      </div>

      {/* Modals & Overlays */}
      <VoiceModal 
        isOpen={voiceModalOpen} 
        onClose={() => setVoiceModalOpen(false)} 
      />

      <PromptLibraryModal 
        isOpen={promptLibraryOpen} 
        onClose={() => setPromptLibraryOpen(false)} 
      />

      <SettingsModal 
        isOpen={settingsOpen} 
        onClose={() => setSettingsOpen(false)} 
      />

      <ProjectsModal 
        isOpen={projectModalOpen} 
        onClose={() => setProjectModalOpen(false)} 
      />

      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
      />

      <ShareExportModal 
        isOpen={shareModalOpen} 
        onClose={() => setShareModalOpen(false)} 
      />

      <FeedbackModal 
        isOpen={feedbackModalOpen} 
        onClose={() => setFeedbackModalOpen(false)} 
      />

      <PricingModal 
        isOpen={pricingModalOpen} 
        onClose={() => setPricingModalOpen(false)} 
      />

      <AdminDashboard 
        isOpen={adminOpen} 
        onClose={() => setAdminOpen(false)} 
      />

    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProjectProvider>
          <AIProvider>
            <MainAppShell />
          </AIProvider>
        </ProjectProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
