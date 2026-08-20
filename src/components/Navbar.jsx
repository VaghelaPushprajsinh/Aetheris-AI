import React, { useState, useEffect } from 'react';
import { Menu, X, Rocket, Sparkles, ChevronRight } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Leadership', href: '#leadership' },
  { name: 'Naadshilp', href: '#naadshilp' },
  { name: 'Music', href: '#music' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResume }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section spy
      const sections = navItems.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-navy-deep/90 backdrop-blur-md border-b border-navy-border/80 shadow-card-dark py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Monogram & Name */}
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, '#home')}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-navy-card to-navy-dark border border-electric-blue/40 group-hover:border-electric-blue group-hover:shadow-glow-blue transition-all duration-300">
              <span className="font-heading font-extrabold text-lg text-white tracking-wider">
                P<span className="text-gold-accent">.</span>
              </span>
              <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-electric-blue to-gold-accent opacity-0 group-hover:opacity-25 blur-sm transition-opacity duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg tracking-wider text-white group-hover:text-electric-blue transition-colors duration-200">
                PUSHPRAJ
              </span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-soft-muted -mt-1">
                Vaghela Pushprajsinh
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                    isActive
                      ? 'text-white bg-navy-card/80 border border-electric-blue/30 shadow-inner-glow'
                      : 'text-soft-gray hover:text-white hover:bg-navy-card/40'
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-electric-blue to-gold-accent rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right CTA Button (LinkedIn banner inspired LET'S CONNECT button) */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="group relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-heading uppercase tracking-wide bg-gradient-to-r from-gold-accent to-gold-hover text-navy-deep hover:shadow-glow-gold transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Rocket className="w-4 h-4 text-navy-deep group-hover:rotate-12 transition-transform duration-300" />
              <span>LET'S CONNECT</span>
              <ChevronRight className="w-4 h-4 text-navy-deep group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold font-heading uppercase bg-gold-accent text-navy-deep shadow-glow-gold"
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>CONNECT</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-navy-card/80 border border-navy-border text-soft-gray hover:text-white focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] p-4 bg-navy-deep/98 backdrop-blur-xl border-b border-navy-border shadow-2xl transition-all duration-300">
          <div className="flex flex-col gap-1 max-w-md mx-auto">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    isActive
                      ? 'text-white bg-navy-card border border-electric-blue/40'
                      : 'text-soft-gray hover:text-white hover:bg-navy-card/50'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-gold-accent shadow-glow-gold" />
                  )}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-navy-border/60">
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-heading font-bold text-sm uppercase bg-gradient-to-r from-gold-accent to-gold-hover text-navy-deep shadow-glow-gold"
              >
                <Rocket className="w-4 h-4" />
                <span>LET'S CONNECT →</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
