import React, { useState } from 'react';
import { 
  Building2, 
  UserCheck, 
  Sparkles, 
  Zap, 
  Radio, 
  Play, 
  Pause, 
  ArrowRight, 
  Mail, 
  Check, 
  ExternalLink,
  ShieldCheck,
  Disc3,
  Layers,
  HeartHandshake
} from 'lucide-react';
import { useMusic } from '../../context/MusicContext';
import { brandInfo, naadshilpPlatformData, socialLinks, masterTracks } from '../../data/musicData';
import { playChimeTone } from '../../utils/audioEngine';

export default function NaadshilpHubView() {
  const { playTrack, currentTrack, isPlaying, togglePlay } = useMusic();
  const signatureTrack = masterTracks.find((t) => t.id === "04") || masterTracks[3];
  
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Sonic Branding (B2B)');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isSignaturePlaying = currentTrack.id === signatureTrack.id && isPlaying;

  const handlePlaySignature = () => {
    if (currentTrack.id === signatureTrack.id) {
      togglePlay();
    } else {
      playTrack(signatureTrack);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setInquiryName('');
      setInquiryEmail('');
      setInquiryMessage('');
    }, 4000);
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* ========================================================================= */}
      {/* PLATFORM HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-obsidian-850 via-obsidian-900 to-obsidian-950 border border-gold-400/40 p-6 sm:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-sonic-grid opacity-30 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-400/15 border border-gold-400/40 text-xs font-mono font-bold text-gold-300 uppercase tracking-widest shadow-glow-gold">
              <Radio className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
              Official Label & Sonic Studio
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-cinzel font-black text-white tracking-tight">
              NAAD<span className="gold-text">SHILP</span>
            </h1>

            <p className="text-xl sm:text-2xl font-heading font-bold text-gold-300">
              Where Sound Meets Branding.
            </p>

            <p className="text-sm sm:text-base text-metallic-silver leading-relaxed max-w-xl">
              {naadshilpPlatformData.vision}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={handlePlaySignature}
                className="flex items-center gap-3 px-6 py-3.5 rounded-xl font-heading font-extrabold text-xs sm:text-sm bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 text-obsidian-950 shadow-glow-gold hover:scale-105 active:scale-95 transition-all"
              >
                {isSignaturePlaying ? <Pause className="w-4 h-4 fill-obsidian-950" /> : <Play className="w-4 h-4 fill-obsidian-950" />}
                <span>{isSignaturePlaying ? "Pause Sonic Signature" : "Play Platform Signature Song"}</span>
              </button>

              <a
                href={socialLinks.naadshilpInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl text-xs font-mono bg-obsidian-900 hover:bg-obsidian-850 text-gold-300 border border-gold-400/30 transition-colors"
              >
                <span>@naadshilp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Signature Emblem Badge */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm rounded-3xl bg-obsidian-950/90 border-2 border-gold-400/40 p-6 shadow-glow-gold flex flex-col items-center text-center space-y-4">
              
              <div className="relative w-36 h-36 rounded-2xl overflow-hidden bg-white p-3 shadow-glow-gold border-2 border-gold-400 group">
                <img 
                  src="/images/naadshilp-logo.jpg" 
                  alt="NAADSHILP" 
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <h3 className="font-heading font-extrabold text-xl text-white">
                  NAAD<span className="gold-text">SHILP</span>
                </h3>
                <p className="text-xs font-mono text-gold-400 tracking-wider">
                  SONIC BRANDING & MUSIC
                </p>
                <p className="text-[11px] font-mono text-metallic-muted mt-1">
                  Founded by Vaghela Pushprajsinh (ALFAAZ)
                </p>
              </div>

              {/* Sound Wave Animation */}
              <div className="flex items-center justify-center gap-1 h-8 w-full">
                {[40, 75, 100, 60, 30, 85, 95, 50, 70, 40, 80, 60, 90].map((h, idx) => (
                  <span
                    key={idx}
                    className={`w-1.5 rounded-full transition-all duration-300 ${
                      isSignaturePlaying ? 'bg-gold-400 animate-pulse' : 'bg-obsidian-800'
                    }`}
                    style={{ height: isSignaturePlaying ? `${Math.sin(idx + 1) * 14 + 16}px` : `${h * 0.2}px` }}
                  />
                ))}
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* SERVICE OFFERINGS: B2B vs B2C */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs font-mono font-bold tracking-widest text-gold-400 uppercase">
            Acoustic Capabilities
          </div>
          <h2 className="text-2xl sm:text-4xl font-heading font-black text-white mt-1">
            Studio Services & Brand Engineering
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {naadshilpPlatformData.services.map((svc) => (
            <div
              key={svc.id}
              className="glass-panel rounded-3xl p-6 sm:p-8 border border-obsidian-border hover:border-gold-400/40 glass-panel-hover flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-gold-400/15 text-gold-300 border border-gold-400/30">
                    {svc.type}
                  </span>
                  {svc.id === 'sonic-branding' && <Building2 className="w-5 h-5 text-sonic-cyan" />}
                  {svc.id === 'personalized-music' && <UserCheck className="w-5 h-5 text-gold-400" />}
                  {svc.id === '432hz-sound-lab' && <Radio className="w-5 h-5 text-emerald-400" />}
                </div>

                <h3 className="text-xl font-heading font-bold text-white">
                  {svc.title}
                </h3>
                <p className="text-xs font-mono text-gold-400/90 mt-1">
                  {svc.tagline}
                </p>

                <ul className="mt-4 space-y-2 text-xs text-metallic-silver leading-relaxed">
                  {svc.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Zap className="w-3.5 h-3.5 text-gold-400 flex-shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-obsidian-border/70 text-[11px] font-mono text-metallic-dark">
                Engineered exclusively by NAADSHILP
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 432HZ INTERACTIVE CHIME LAB */}
      {/* ========================================================================= */}
      <section className="p-8 rounded-3xl bg-obsidian-900 border border-gold-400/30 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Interactive Harmonic Chime Lab
            </div>
            <h3 className="text-xl font-heading font-bold text-white mt-1">
              Pythagorean Harmonic Frequencies (432Hz Scale)
            </h3>
            <p className="text-xs font-mono text-metallic-muted">
              Click any node below to synthesize a pure natural tuning chime in real-time.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 pt-2">
          {[
            { name: "Root (Sa)", freq: 432, note: "432 Hz" },
            { name: "Re", freq: 486, note: "486 Hz" },
            { name: "Ga", freq: 540, note: "540 Hz" },
            { name: "Ma", freq: 576, note: "576 Hz" },
            { name: "Pa", freq: 648, note: "648 Hz" },
            { name: "Dha", freq: 720, note: "720 Hz" },
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => playChimeTone(item.freq, 1.2)}
              className="p-3.5 rounded-2xl bg-obsidian-950 hover:bg-gold-400/20 border border-obsidian-border hover:border-gold-400 text-left transition-all active:scale-95 group"
            >
              <div className="text-xs font-heading font-bold text-white group-hover:text-gold-300">
                {item.name}
              </div>
              <div className="text-[10px] font-mono text-gold-400 mt-0.5">
                {item.note}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* INQUIRY & COLLABORATION FORM */}
      {/* ========================================================================= */}
      <section className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-obsidian-900 to-obsidian-950 border border-obsidian-border space-y-6">
        <div className="max-w-xl">
          <div className="text-xs font-mono font-bold tracking-widest text-gold-400 uppercase">
            Inquire & Collaborate
          </div>
          <h3 className="text-2xl font-heading font-black text-white mt-1">
            Commission a Sonic Identity or Custom Song
          </h3>
          <p className="text-xs sm:text-sm text-metallic-muted mt-1">
            Reach out directly to the NAADSHILP studio for sonic branding, milestone compositions, or platform inquiries.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
          <div>
            <label className="block text-xs font-mono text-metallic-silver mb-1">Your Name</label>
            <input
              type="text"
              required
              value={inquiryName}
              onChange={(e) => setInquiryName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className="w-full bg-obsidian-950 border border-obsidian-border rounded-xl p-3 text-xs text-white placeholder-metallic-dark focus:border-gold-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-metallic-silver mb-1">Your Email</label>
            <input
              type="email"
              required
              value={inquiryEmail}
              onChange={(e) => setInquiryEmail(e.target.value)}
              placeholder="e.g. rahul@company.com"
              className="w-full bg-obsidian-950 border border-obsidian-border rounded-xl p-3 text-xs text-white placeholder-metallic-dark focus:border-gold-400 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-mono text-metallic-silver mb-1">Service Type</label>
            <select
              value={inquiryType}
              onChange={(e) => setInquiryType(e.target.value)}
              className="w-full bg-obsidian-950 border border-obsidian-border rounded-xl p-3 text-xs text-white focus:border-gold-400 focus:outline-none"
            >
              <option>Sonic Branding (B2B Audio Logo / Theme)</option>
              <option>Personalized Music (B2C Milestone Song / Wedding)</option>
              <option>ALFAAZ Live Performance / Booking</option>
              <option>General Platform Inquiry</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-mono text-metallic-silver mb-1">Message / Project Vision</label>
            <textarea
              rows="3"
              required
              value={inquiryMessage}
              onChange={(e) => setInquiryMessage(e.target.value)}
              placeholder="Describe your brand or the milestone story you want to transform into song..."
              className="w-full bg-obsidian-950 border border-obsidian-border rounded-xl p-3 text-xs text-white placeholder-metallic-dark focus:border-gold-400 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-heading font-bold text-xs sm:text-sm bg-gradient-to-r from-gold-400 to-amber-500 text-obsidian-950 shadow-glow-gold hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              {submitted ? (
                <>
                  <Check className="w-4 h-4 text-obsidian-950" />
                  <span>Inquiry Sent Successfully! We'll reach out soon.</span>
                </>
              ) : (
                <>
                  <span>Send Studio Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        <div className="pt-4 border-t border-obsidian-border text-xs font-mono text-metallic-dark flex flex-wrap gap-4">
          <span>Official Email: {socialLinks.email}</span>
          <span>•</span>
          <span>Founder Email: {socialLinks.artistEmail}</span>
        </div>
      </section>

    </div>
  );
}
