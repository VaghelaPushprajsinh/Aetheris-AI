import React, { useState, useEffect } from 'react';
import { 
  Wand2, Image as ImageIcon, Download, Share2, 
  Sparkles, RefreshCw, Layers, Sliders, ExternalLink, Loader2 
} from 'lucide-react';
import { ApiService } from '../../services/api';
import { downloadFile } from '../../utils/export';

const STYLE_OPTIONS = [
  { id: 'photorealistic', name: 'Photorealistic', desc: '8k cinematic lighting, 35mm lens' },
  { id: 'cyberpunk', name: 'Cyberpunk Neon', desc: 'Holographic cityscapes, volumetric glow' },
  { id: 'anime', name: 'Anime Masterpiece', desc: 'Makoto Shinkai aesthetic, vivid skies' },
  { id: 'render3d', name: '3D Pixar Octane', desc: 'Soft ray-traced ambient lighting' },
  { id: 'minimalist', name: 'Minimalist Vector', desc: 'Clean Bauhaus graphic art' },
  { id: 'oil_painting', name: 'Classical Oil', desc: 'Fine textured canvas, chiaroscuro' },
];

const ASPECT_RATIOS = [
  { id: '1:1', label: '1:1 Square', desc: 'Social & Avatars' },
  { id: '16:9', label: '16:9 Widescreen', desc: 'Wallpapers & Banners' },
  { id: '9:16', label: '9:16 Portrait', desc: 'Mobile & Stories' },
  { id: '4:3', label: '4:3 Standard', desc: 'Editorial & Print' },
];

export default function ImageStudio() {
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('photorealistic');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await ApiService.getImageHistory();
      if (res.images && res.images.length > 0) {
        setGallery(res.images);
        if (!generatedImage) setGeneratedImage(res.images[0]);
      }
    } catch (err) {
      console.warn('[ImageStudio] History load warning:', err);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);

    try {
      const res = await ApiService.generateImage({
        prompt: prompt.trim(),
        style: selectedStyle,
        aspectRatio
      });

      if (res.success && res.image) {
        setGeneratedImage(res.image);
        setGallery(prev => [res.image, ...prev]);
      } else {
        setError(res.error || 'Failed to generate image');
      }
    } catch (err) {
      setError(err.message || 'Image generation service error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10">
      
      {/* Studio Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
          <ImageIcon className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-wide">
            AI Visual & Concept Studio
          </h2>
          <p className="text-xs text-slate-400">
            Synthesize high-fidelity concept art, photorealistic portraits, and 3D scenes.
          </p>
        </div>
      </div>

      {/* Main Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Prompt & Controls (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Prompt Box */}
          <div className="p-4 rounded-2xl bg-dark-900 border border-dark-border shadow-xl space-y-3">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Visual Prompt
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. A futuristic cybernetic metropolis floating in space with neon aurora reflections..."
              rows={4}
              className="w-full bg-dark-850 border border-dark-border focus:border-rose-500 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none resize-none leading-relaxed transition-colors"
            />

            {/* Style Selector */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Artistic Style
              </label>
              <div className="grid grid-cols-2 gap-2">
                {STYLE_OPTIONS.map(st => (
                  <button
                    key={st.id}
                    onClick={() => setSelectedStyle(st.id)}
                    className={`p-2 rounded-xl text-left text-xs transition-all border ${
                      selectedStyle === st.id
                        ? 'bg-rose-500/15 text-rose-300 border-rose-500/40 font-semibold'
                        : 'bg-dark-850 text-slate-400 border-dark-border hover:bg-dark-800 hover:text-slate-200'
                    }`}
                  >
                    <div className="truncate">{st.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio Selector */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Aspect Ratio
              </label>
              <div className="grid grid-cols-2 gap-2">
                {ASPECT_RATIOS.map(ar => (
                  <button
                    key={ar.id}
                    onClick={() => setAspectRatio(ar.id)}
                    className={`p-2 rounded-xl text-left text-xs transition-all border ${
                      aspectRatio === ar.id
                        ? 'bg-rose-500/15 text-rose-300 border-rose-500/40 font-semibold'
                        : 'bg-dark-850 text-slate-400 border-dark-border hover:bg-dark-800 hover:text-slate-200'
                    }`}
                  >
                    <div>{ar.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className={`
                w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center space-x-2 transition-all duration-200
                ${prompt.trim() && !isGenerating 
                  ? 'bg-gradient-to-r from-rose-500 to-indigo-600 hover:from-rose-400 hover:to-indigo-500 text-white shadow-xl shadow-rose-500/20 active:scale-98' 
                  : 'bg-dark-800 text-slate-500 cursor-not-allowed'}
              `}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Diffusion Pixels...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  <span>Generate AI Visual</span>
                </>
              )}
            </button>

            {error && (
              <p className="text-xs text-rose-400 font-mono mt-2">{error}</p>
            )}
          </div>

        </div>

        {/* Right Column: Active Preview & Gallery (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Main Visual Display Card */}
          <div className="rounded-2xl border border-dark-border bg-dark-950 overflow-hidden shadow-2xl p-4 flex flex-col items-center justify-center min-h-[420px] relative">
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 animate-pulse">
                  <Wand2 className="w-8 h-8 animate-spin-slow" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">Generating Neural Image</h4>
                  <p className="text-xs text-slate-400 max-w-sm">
                    Diffusion neural network is sampling latent vectors and refining details...
                  </p>
                </div>
              </div>
            ) : generatedImage ? (
              <div className="w-full space-y-3">
                <div className="relative rounded-xl overflow-hidden group bg-dark-900 flex items-center justify-center max-h-[420px]">
                  <img
                    src={generatedImage.url}
                    alt={generatedImage.originalPrompt}
                    className="w-full h-auto object-contain max-h-[420px] rounded-xl"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
                    <a
                      href={generatedImage.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-dark-900/90 text-white hover:bg-rose-500 transition-colors"
                      title="Open full resolution"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                  <p className="truncate max-w-[300px] text-slate-300 font-medium">
                    "{generatedImage.originalPrompt}"
                  </p>
                  <span className="font-mono text-[10px] text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-800/40">
                    {generatedImage.aspectRatio} • {generatedImage.style}
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 text-slate-500 space-y-2">
                <ImageIcon className="w-12 h-12 mx-auto text-slate-600 mb-2" />
                <p className="text-sm font-medium text-slate-400">No image generated yet</p>
                <p className="text-xs text-slate-600 max-w-xs">
                  Enter a visual concept on the left and select your preferred artistic style to begin.
                </p>
              </div>
            )}
          </div>

          {/* Gallery History Strip */}
          {gallery.length > 0 && (
            <div className="p-3 rounded-2xl bg-dark-900 border border-dark-border">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Recent Creations
              </p>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {gallery.map(img => (
                  <button
                    key={img.id}
                    onClick={() => setGeneratedImage(img)}
                    className={`rounded-lg overflow-hidden border transition-all aspect-square ${
                      generatedImage?.id === img.id
                        ? 'border-rose-500 scale-95 shadow-md shadow-rose-500/20'
                        : 'border-dark-border hover:border-slate-500'
                    }`}
                  >
                    <img src={img.url} alt={img.originalPrompt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
