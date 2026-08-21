/**
 * AI Model Registry Configuration
 * Defines supported Gemini models, capabilities, and token limits.
 */
export const AVAILABLE_MODELS = [
  {
    id: 'gemini-3.5-flash',
    name: 'Gemini 3.5 Flash',
    shortName: 'Flash 3.5',
    badge: 'Ultra Fast',
    description: 'Sub-second response speed, multimodal, ideal for general chat and quick reasoning.',
    contextWindow: '1M tokens',
    latency: 'Ultra-low',
    capabilities: ['chat', 'vision', 'search', 'tools', 'code'],
    isDefault: true,
    geminiModelName: 'gemini-3.5-flash'
  },
  {
    id: 'gemini-3.6-flash',
    name: 'Gemini 3.6 Flash',
    shortName: 'Advanced Flash',
    badge: 'Deep Intelligence',
    description: 'Next-generation multimodal reasoning, complex coding, and deep long-context synthesis.',
    contextWindow: '2M tokens',
    latency: 'Standard',
    capabilities: ['chat', 'vision', 'search', 'tools', 'code', 'research'],
    isDefault: false,
    geminiModelName: 'gemini-3.6-flash'
  },
  {
    id: 'gemini-3.1-flash-lite',
    name: 'Gemini 3.1 Flash Lite',
    shortName: 'Lite',
    badge: 'Low Latency',
    description: 'Ultra lightweight and optimized for high-throughput responses.',
    contextWindow: '1M tokens',
    latency: 'Instant',
    capabilities: ['chat', 'search', 'code'],
    isDefault: false,
    geminiModelName: 'gemini-3.1-flash-lite'
  },
  {
    id: 'gemini-creative',
    name: 'Gemini Creative',
    shortName: 'Creative',
    badge: 'High Temperature',
    description: 'Optimized for fiction, brainstorming, roleplay, and artistic ideation.',
    contextWindow: '1M tokens',
    latency: 'Fast',
    capabilities: ['chat', 'writing', 'brainstorming'],
    isDefault: false,
    geminiModelName: 'gemini-3.5-flash'
  },
  {
    id: 'auto',
    name: 'Aetheris Auto-Route',
    shortName: 'Auto',
    badge: 'Smart Dynamic',
    description: 'Automatically chooses the most optimal model based on query complexity and intent.',
    contextWindow: 'Dynamic',
    latency: 'Optimized',
    capabilities: ['all'],
    isDefault: false,
    geminiModelName: 'gemini-3.5-flash'
  }
];

export const RESPONSE_STYLES = {
  concise: 'Keep your response brief, direct, and to the point without excessive fluff or repetition.',
  balanced: 'Provide a well-structured, clear, and comprehensive answer with natural balance.',
  detailed: 'Provide deep, in-depth explanations with complete technical context, background, and examples.',
  creative: 'Adopt a rich, engaging, imaginative, and expressive tone.',
  professional: 'Maintain a formal, authoritative, corporate, and executive tone.'
};
