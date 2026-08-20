import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Rocket, 
  CheckCircle2, 
  AlertCircle,
  Sparkles, 
  FileText, 
  MessageSquare, 
  MapPin, 
  Clock,
  ArrowRight,
  ExternalLink,
  Info
} from 'lucide-react';
import { LinkedinIcon, GithubIcon, InstagramIcon } from './SocialIcons';
import confetti from 'canvas-confetti';
import { socialLinks } from '../data/musicData';

export default function Contact({ onOpenResume }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getEncodedSubject = () => {
    return encodeURIComponent(
      formData.subject 
        ? `[Portfolio Inquiry] ${formData.subject}` 
        : `[Portfolio Inquiry] Message from ${formData.name || 'Visitor'}`
    );
  };

  const getEncodedBody = () => {
    return encodeURIComponent(
      `Name: ${formData.name || 'Visitor'}\n` +
      `Email: ${formData.email || 'Not provided'}\n` +
      `Topic: ${formData.subject || 'General'}\n\n` +
      `Message:\n${formData.message || 'Hi Pushprajsinh,\nI would like to connect with you regarding your portfolio and projects.'}`
    );
  };

  const handleOpenGmail = () => {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${socialLinks.email}&su=${getEncodedSubject()}&body=${getEncodedBody()}`;
    window.open(gmailUrl, '_blank');
  };

  const handleOpenDefaultMail = () => {
    const mailtoUrl = `mailto:${socialLinks.email}?subject=${getEncodedSubject()}&body=${getEncodedBody()}`;
    window.location.href = mailtoUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        type: 'error',
        message: 'Please fill in your name, email, and message.'
      });
      setIsSubmitting(false);
      return;
    }

    try {
      // Direct FormSubmit POST to pushprajvaghela06@gmail.com
      const response = await fetch(`https://formsubmit.co/ajax/${socialLinks.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject ? `[Portfolio] ${formData.subject}` : `[Portfolio] New message from ${formData.name}`,
          message: formData.message,
          _captcha: 'false',
          _template: 'table'
        })
      });

      const result = await response.json();

      if (response.ok || result.success === 'true' || result.success === true) {
        setStatus({
          type: 'success',
          message: `Your message has been dispatched to pushprajvaghela06@gmail.com! (Note: If this is your first time using FormSubmit, please check your Gmail Spam/Updates folder for the 1-time activation confirmation link).`
        });

        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.65 },
            colors: ['#087CFF', '#FFC928', '#FFFFFF']
          });
        } catch (err) {}

        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(result.message || 'Submission error');
      }
    } catch (error) {
      console.warn("API delivery fallback, launching direct mail client:", error);
      handleOpenGmail();
      setStatus({
        type: 'success',
        message: `Opening your Gmail composer to send directly to ${socialLinks.email}...`
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-navy-dark/40">
      {/* Glow Backdrops */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-gold-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-card border border-gold-accent/30 text-xs font-mono font-semibold text-gold-accent uppercase tracking-widest mb-3 shadow-glow-gold">
            <Rocket className="w-3.5 h-3.5" />
            Get In Touch
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            LET'S <span className="text-gold-accent text-glow-gold">CONNECT</span>
          </h2>
          <p className="text-base sm:text-xl text-soft-light font-heading font-medium max-w-2xl mx-auto">
            Have an idea, opportunity, collaboration, or simply want to talk? Let's build something meaningful.
          </p>
        </div>

        {/* 2 Column Layout: Direct Contact Info + Modern Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Info & Quick CTAs */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Personal Email Card */}
            <a
              href={`mailto:${socialLinks.email}`}
              className="glass-card glass-card-hover rounded-2xl p-5 border border-electric-blue/30 block group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-electric-blue/15 text-electric-blue border border-electric-blue/30 group-hover:bg-electric-blue group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-soft-muted">
                    Personal / Engineering Inquiries
                  </span>
                  <h3 className="font-heading font-bold text-sm sm:text-base text-white group-hover:text-electric-blue transition-colors">
                    {socialLinks.email}
                  </h3>
                  <span className="text-[11px] text-gold-accent font-mono">Send Email Directly →</span>
                </div>
              </div>
            </a>

            {/* Naadshilp Official Email Card */}
            <a
              href={`mailto:${socialLinks.naadshilpEmail}`}
              className="glass-card glass-card-hover rounded-2xl p-5 border border-gold-accent/30 block group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gold-accent/15 text-gold-accent border border-gold-accent/30 group-hover:bg-gold-accent group-hover:text-navy-deep transition-colors">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-gold-accent">
                    Naadshilp Venture Inquiries
                  </span>
                  <h3 className="font-heading font-bold text-sm sm:text-base text-white group-hover:text-gold-accent transition-colors">
                    {socialLinks.naadshilpEmail}
                  </h3>
                  <span className="text-[11px] text-electric-blue font-mono">Sonic Branding & Music Collaborations →</span>
                </div>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover rounded-2xl p-6 border border-navy-border block group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-navy-deep text-electric-blue border border-navy-border group-hover:border-electric-blue transition-colors">
                  <LinkedinIcon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-soft-muted">
                    Professional Network
                  </span>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-white group-hover:text-electric-blue transition-colors">
                    LinkedIn / Pushprajsinh Vaghela
                  </h3>
                  <span className="text-xs text-electric-blue font-mono">Connect & Network →</span>
                </div>
              </div>
            </a>

            {/* Quick Action CTAs */}
            <div className="glass-card rounded-2xl p-6 border border-navy-border space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-soft-muted block">
                Quick Action Links
              </span>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleOpenGmail}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-heading font-bold text-xs sm:text-sm uppercase tracking-wider bg-electric-blue hover:bg-electric-royal text-white shadow-glow-blue transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>COMPOSE IN GMAIL</span>
                </button>

                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-heading font-bold text-xs sm:text-sm uppercase tracking-wider bg-gold-accent hover:bg-gold-hover text-navy-deep shadow-glow-gold transition-all"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>CONNECT ON LINKEDIN</span>
                </a>
              </div>

              {onOpenResume && (
                <button
                  onClick={onOpenResume}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-heading font-semibold text-xs text-soft-light bg-navy-deep hover:bg-navy-card border border-navy-border hover:border-electric-blue/40 transition-colors"
                >
                  <FileText className="w-4 h-4 text-gold-accent" />
                  <span>View Full Candidate Profile / Resume</span>
                </button>
              )}
            </div>

            {/* Location & Availability Badges */}
            <div className="p-4 rounded-xl bg-navy-deep/80 border border-navy-border flex items-center justify-between text-xs font-mono text-soft-muted">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-electric-blue" />
                <span>Gandhinagar / Ahmedabad, India</span>
              </div>
              <div className="flex items-center gap-2 text-gold-accent">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open for Opportunities</span>
              </div>
            </div>

          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-7 sm:p-9 border border-navy-border relative shadow-2xl">
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-gold-accent" />
                  <h3 className="font-heading font-bold text-xl text-white">
                    Send a Direct Message
                  </h3>
                </div>
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Direct Delivery
                </span>
              </div>

              {status.message && (
                <div
                  className={`p-4 rounded-xl mb-6 text-sm flex items-start gap-3 ${
                    status.type === 'success'
                      ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                      : 'bg-red-500/15 border border-red-500/40 text-red-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
                  )}
                  <span className="leading-relaxed">{status.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-soft-gray uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Johnson"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-navy-deep border border-navy-border focus:border-electric-blue focus:ring-1 focus:ring-electric-blue text-white text-sm placeholder:text-soft-muted outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-soft-gray uppercase tracking-wider mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. alex@company.com"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-navy-deep border border-navy-border focus:border-electric-blue focus:ring-1 focus:ring-electric-blue text-white text-sm placeholder:text-soft-muted outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-soft-gray uppercase tracking-wider mb-1.5">
                    Subject / Discussion Topic
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Software Project / Naadshilp Collaboration / Hiring"
                    className="w-full px-4 py-3 rounded-xl bg-navy-deep border border-navy-border focus:border-electric-blue focus:ring-1 focus:ring-electric-blue text-white text-sm placeholder:text-soft-muted outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-soft-gray uppercase tracking-wider mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your note, idea, or opportunity here..."
                    required
                    className="w-full px-4 py-3 rounded-xl bg-navy-deep border border-navy-border focus:border-electric-blue focus:ring-1 focus:ring-electric-blue text-white text-sm placeholder:text-soft-muted outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit & 1-Click Direct Apps */}
                <div className="space-y-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl font-heading font-bold text-sm sm:text-base uppercase tracking-wider bg-gradient-to-r from-gold-accent to-gold-hover text-navy-deep shadow-glow-gold hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'DISPATCHING MESSAGE...' : 'SEND MESSAGE →'}</span>
                  </button>

                  <div className="flex items-center justify-center gap-3 pt-1">
                    <span className="text-[11px] font-mono text-soft-muted">Or open in:</span>
                    <button
                      type="button"
                      onClick={handleOpenGmail}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono text-red-400 hover:text-white bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 transition-colors inline-flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Web Gmail</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleOpenDefaultMail}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono text-electric-blue hover:text-white bg-electric-blue/10 hover:bg-electric-blue/20 border border-electric-blue/30 transition-colors inline-flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Default Mail App</span>
                    </button>
                  </div>
                </div>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
