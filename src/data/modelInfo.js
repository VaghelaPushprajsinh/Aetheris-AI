import { Zap, Sparkles, Brain, Wand2, Compass } from 'lucide-react';

export const MODELS = [
  {
    id: 'gemini-3.5-flash',
    name: 'Gemini 3.5 Flash',
    shortName: 'Flash 3.5',
    badge: 'Fast & Responsive',
    description: 'Sub-second latency with high reasoning throughput and multimodal vision.',
    icon: Zap,
    color: 'text-amber-400',
    bgColor: 'bg-amber-400/10 border-amber-400/30',
    context: '1M tokens',
    isDefault: true
  },
  {
    id: 'gemini-3.6-flash',
    name: 'Gemini 3.6 Flash',
    shortName: 'Advanced Flash',
    badge: 'Deep Intelligence',
    description: 'Premier model for complex logic, full-stack coding, deep research, and long-context synthesis.',
    icon: Sparkles,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-400/10 border-cyan-400/30',
    context: '2M tokens',
    isDefault: false
  },
  {
    id: 'gemini-3.1-flash-lite',
    name: 'Gemini 3.1 Flash Lite',
    shortName: 'Lite',
    badge: 'Low Latency',
    description: 'Lightweight high-speed model optimized for immediate responses.',
    icon: Brain,
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-400/10 border-indigo-400/30',
    context: '1M tokens',
    isDefault: false
  },
  {
    id: 'gemini-creative',
    name: 'Gemini Creative',
    shortName: 'Creative',
    badge: 'High Temperature',
    description: 'Tuned for imaginative writing, storytelling, copy brainstorming, and artistic ideation.',
    icon: Wand2,
    color: 'text-rose-400',
    bgColor: 'bg-rose-400/10 border-rose-400/30',
    context: '1M tokens',
    isDefault: false
  },
  {
    id: 'auto',
    name: 'Aetheris Auto-Route',
    shortName: 'Auto',
    badge: 'Dynamic Routing',
    description: 'Automatically chooses the most optimal model based on query complexity.',
    icon: Compass,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-400/10 border-emerald-400/30',
    context: 'Dynamic',
    isDefault: false
  }
];

export const APP_MODES = [
  { id: 'chat', label: 'Chat', icon: 'MessageSquare', desc: 'Standard conversational intelligence' },
  { id: 'search', label: 'Search', icon: 'Search', desc: 'Live web search with verified sources' },
  { id: 'research', label: 'Deep Research', icon: 'Compass', desc: 'Multi-query deep investigation' },
  { id: 'agent', label: 'AI Agent', icon: 'Bot', desc: 'Autonomous 6-stage goal execution' },
  { id: 'code', label: 'Code Assistant', icon: 'Code', desc: 'IDE playground & live sandbox execution' },
  { id: 'images', label: 'Image Studio', icon: 'Image', desc: 'AI visual generation & prompt remixer' },
];
