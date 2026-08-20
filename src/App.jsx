import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Leadership from './components/Leadership';
import Naadshilp from './components/Naadshilp';
import MusicSection from './components/MusicSection';
import Philosophy from './components/Philosophy';
import CurrentFocus from './components/CurrentFocus';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-navy-deep text-white font-body relative overflow-x-hidden selection:bg-electric-blue selection:text-white">
      {/* Interactive Canvas Particles Background */}
      <ParticleBackground />

      {/* Desktop Custom Glowing Cursor */}
      <CustomCursor />

      {/* Fixed Glassmorphism Navbar */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Leadership />
        <Naadshilp />
        <MusicSection />
        <Philosophy />
        <CurrentFocus />
        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Recruiter / Profile Resume Modal */}
      {resumeOpen && (
        <ResumeModal onClose={() => setResumeOpen(false)} />
      )}
    </div>
  );
}
