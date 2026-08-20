import React from 'react';
import { ArrowUp, Mail, Rocket } from 'lucide-react';
import { LinkedinIcon, GithubIcon, InstagramIcon, YoutubeIcon, SpotifyIcon } from './SocialIcons';
import { socialLinks } from '../data/musicData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-navy-deep border-t border-navy-border/80 pt-16 pb-12 relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-electric-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-navy-border/60">
          
          {/* Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-navy-card border border-electric-blue/40 shadow-glow-blue">
                <span className="font-heading font-extrabold text-lg text-white">
                  P<span className="text-gold-accent">.</span>
                </span>
              </div>
              <span className="font-heading font-extrabold text-2xl tracking-wider text-white">
                PUSHPRAJ
              </span>
            </div>

            <p className="font-heading font-bold text-base text-electric-blue tracking-wide">
              Code. Create. Elevate.
            </p>

            <p className="text-xs sm:text-sm text-gold-accent font-mono uppercase tracking-widest">
              Technology × Creativity × Entrepreneurship
            </p>

            <p className="text-xs sm:text-sm text-soft-gray max-w-md leading-relaxed pt-1">
              Building smart computational systems, crafting timeless songs, and driving scalable sonic ventures at Kadi Sarva Vishwavidyalaya and Naadshilp.
            </p>
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-soft-muted block mb-4">
              Navigation
            </span>
            <ul className="space-y-2 text-xs sm:text-sm font-medium text-soft-gray">
              {[
                { name: "Home", id: "home" },
                { name: "About", id: "about" },
                { name: "Projects", id: "projects" },
                { name: "Naadshilp", id: "naadshilp" },
                { name: "Music", id: "music" },
                { name: "Contact", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => scrollToSection(e, link.id)}
                    className="hover:text-gold-accent hover:translate-x-1 inline-block transition-all"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Connect Column */}
          <div className="md:col-span-3 space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-soft-muted block">
              Connect With Me
            </span>

            <div className="flex items-center gap-2.5">
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-navy-card hover:bg-electric-blue/20 text-soft-gray hover:text-electric-blue border border-navy-border hover:border-electric-blue/40 transition-all"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-navy-card hover:bg-electric-blue/20 text-soft-gray hover:text-white border border-navy-border hover:border-white/40 transition-all"
                title="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-navy-card hover:bg-pink-500/20 text-soft-gray hover:text-pink-400 border border-navy-border hover:border-pink-500/40 transition-all"
                title="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href={socialLinks.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-navy-card hover:bg-emerald-500/20 text-soft-gray hover:text-emerald-400 border border-navy-border hover:border-emerald-500/40 transition-all"
                title="Spotify Artist"
              >
                <SpotifyIcon className="w-4 h-4" />
              </a>

              <a
                href={socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-navy-card hover:bg-red-500/20 text-soft-gray hover:text-red-400 border border-navy-border hover:border-red-500/40 transition-all"
                title="YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${socialLinks.email}`}
                className="p-2.5 rounded-xl bg-navy-card hover:bg-gold-accent/20 text-soft-gray hover:text-gold-accent border border-navy-border hover:border-gold-accent/40 transition-all"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-gold-accent hover:underline"
              >
                <Rocket className="w-3.5 h-3.5" />
                <span>Let's talk about building next-gen solutions →</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-soft-muted">
          <div>
            © 2026 Pushpraj. All Rights Reserved.
          </div>

          <div className="flex items-center gap-1 text-soft-gray">
            <span>Designed & Engineered for</span>
            <span className="text-white font-medium">Vaghela Pushprajsinh</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 p-2 rounded-xl bg-navy-card hover:bg-navy-cardLight border border-navy-border hover:border-electric-blue text-soft-gray hover:text-white transition-all"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4 text-gold-accent" />
            <span className="text-[11px] font-mono">BACK TO TOP</span>
          </button>
        </div>

      </div>
    </footer>
  );
}
