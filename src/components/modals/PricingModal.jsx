import React from 'react';
import { X, Check, Sparkles, Zap, Shield, Crown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function PricingModal({ isOpen, onClose }) {
  const { user, updateProfile } = useAuth();

  if (!isOpen) return null;

  const tiers = [
    {
      id: 'free',
      name: 'Free Explorer',
      price: '$0',
      period: 'forever',
      description: 'Ideal for everyday queries, light research, and introductory AI tasks.',
      icon: Zap,
      color: 'text-slate-300',
      badge: 'Current',
      features: [
        'Gemini 2.5 Flash Engine access',
        'Multi-turn conversation history',
        'Standard live web search',
        'Basic Code Sandbox runner',
        '5 Document file uploads / month',
        'Community support'
      ]
    },
    {
      id: 'pro',
      name: 'Pro Neural OS',
      price: '$20',
      period: '/ month',
      description: 'Full autonomous intelligence, deep research, and multimodal workflows.',
      icon: Sparkles,
      color: 'text-cyan-400',
      badge: 'Popular',
      isPopular: true,
      features: [
        'Gemini 2.5 Pro & Flash Thinking models',
        'Autonomous 6-Stage AI Agent Mode',
        'Deep Research multi-query whitepapers',
        'AI Visual Studio diffusion generation',
        'Full hands-free Voice HUD',
        'Unlimited Project workspaces',
        'Persistent neural user memory',
        'Priority low-latency streaming'
      ]
    },
    {
      id: 'business',
      name: 'Enterprise Matrix',
      price: '$50',
      period: '/ seat / month',
      description: 'Dedicated enterprise infrastructure, custom model tuning, and governance.',
      icon: Crown,
      color: 'text-amber-400',
      badge: 'Enterprise',
      features: [
        'Dedicated 2M+ context window token limits',
        'Admin diagnostics & analytics console',
        'Custom team workspace sharing',
        'Custom API key & enterprise SSO',
        'Zero data retention agreement',
        '24/7 dedicated support engineer'
      ]
    }
  ];

  const handleSelectTier = (tierName) => {
    updateProfile({ tier: tierName });
    alert(`Upgraded to ${tierName} plan! Enjoy high-throughput intelligence.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-dark-900 border border-dark-border rounded-3xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl relative">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-dark-800 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="p-6 sm:p-8 text-center border-b border-dark-border/80 bg-gradient-to-b from-dark-950 to-dark-900">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TRANSPARENT SUBSCRIPTION TIERS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
            Unlock Full Autonomous Intelligence
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto mt-2">
            Scale your cognitive throughput with Gemini 2.5 Pro, autonomous agents, and deep research whitepapers.
          </p>
        </div>

        {/* Tier Grid */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map(tier => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.id}
                className={`rounded-3xl p-6 flex flex-col justify-between transition-all duration-200 relative border ${
                  tier.isPopular
                    ? 'bg-dark-850 border-cyan-500/50 shadow-glow-cyan/20 ring-1 ring-cyan-500/50'
                    : 'bg-dark-900 border-dark-border hover:border-dark-borderLight'
                }`}
              >
                {tier.isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
                    Most Popular
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2.5 rounded-2xl bg-dark-800 border border-dark-border ${tier.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">{tier.name}</span>
                  </div>

                  <div className="mb-4">
                    <span className="text-3xl font-heading font-extrabold text-white">{tier.price}</span>
                    <span className="text-xs text-slate-400 ml-1.5 font-mono">{tier.period}</span>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">{tier.description}</p>
                  </div>

                  <div className="h-px bg-dark-border my-4" />

                  {/* Feature Checklist */}
                  <ul className="space-y-2.5 mb-6 text-xs text-slate-300">
                    {tier.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start space-x-2">
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleSelectTier(tier.name)}
                  className={`w-full py-2.5 rounded-xl font-semibold text-xs transition-all duration-200 shadow-md ${
                    tier.isPopular
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-glow-cyan active:scale-98'
                      : 'bg-dark-800 hover:bg-dark-750 text-white border border-dark-border'
                  }`}
                >
                  {user?.tier?.toLowerCase().includes(tier.id) ? 'Current Plan' : `Upgrade to ${tier.name}`}
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
