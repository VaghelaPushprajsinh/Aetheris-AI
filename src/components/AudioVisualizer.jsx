import React, { useRef, useEffect, useState } from 'react';
import { Activity, X, Minimize2, Maximize2, Sparkles, Disc3, Radio } from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { getFrequencyData } from '../utils/audioEngine';

export default function AudioVisualizer() {
  const { isVisualizerOpen, setIsVisualizerOpen, isPlaying, currentTrack } = useMusic();
  const canvasRef = useRef(null);
  const [visualizerMode, setVisualizerMode] = useState('bars'); // 'bars' | 'circle' | 'wave'
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    if (!isVisualizerOpen || isMinimized) return;

    let animationFrameId;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const freqData = getFrequencyData(64);

      if (visualizerMode === 'bars') {
        const barCount = 32;
        const barWidth = (width / barCount) - 2;

        for (let i = 0; i < barCount; i++) {
          const rawVal = freqData[i] || 20;
          const factor = isPlaying ? rawVal / 255 : (Math.sin(Date.now() / 600 + i) * 0.15 + 0.15);
          const barHeight = Math.max(4, factor * (height - 20));
          const x = i * (barWidth + 2) + 1;
          const y = height - barHeight;

          // Gradient from Gold to Sonic Cyan
          const grad = ctx.createLinearGradient(0, height, 0, 0);
          grad.addColorStop(0, '#e5a825');
          grad.addColorStop(0.5, '#f5c34e');
          grad.addColorStop(1, '#38bdf8');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.roundRect ? ctx.roundRect(x, y, barWidth, barHeight, [3, 3, 0, 0]) : ctx.rect(x, y, barWidth, barHeight);
          ctx.fill();

          // Peak dot
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(x, Math.max(0, y - 3), barWidth, 1.5);
        }
      } else if (visualizerMode === 'circle') {
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(width, height) * 0.25;

        // Central glow
        const glowGrad = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, radius * 1.5);
        glowGrad.addColorStop(0, 'rgba(245, 195, 78, 0.25)');
        glowGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Radiating spectrum rays
        const rayCount = 48;
        for (let i = 0; i < rayCount; i++) {
          const angle = (i / rayCount) * Math.PI * 2;
          const val = freqData[i % freqData.length] || 15;
          const factor = isPlaying ? val / 255 : (Math.sin(Date.now() / 500 + i) * 0.1 + 0.15);
          const rayLen = radius + factor * (radius * 0.9);

          const x1 = centerX + Math.cos(angle) * radius;
          const y1 = centerY + Math.sin(angle) * radius;
          const x2 = centerX + Math.cos(angle) * rayLen;
          const y2 = centerY + Math.sin(angle) * rayLen;

          ctx.strokeStyle = i % 2 === 0 ? '#f5c34e' : '#38bdf8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }

        // Center Ring
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.stroke();
      } else if (visualizerMode === 'wave') {
        ctx.beginPath();
        ctx.lineWidth = 2.5;
        const waveGrad = ctx.createLinearGradient(0, 0, width, 0);
        waveGrad.addColorStop(0, '#f5c34e');
        waveGrad.addColorStop(0.5, '#38bdf8');
        waveGrad.addColorStop(1, '#e5a825');
        ctx.strokeStyle = waveGrad;

        const sliceWidth = width / freqData.length;
        let x = 0;

        for (let i = 0; i < freqData.length; i++) {
          const v = (freqData[i] || 30) / 128.0;
          const y = (v * height) / 2;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          x += sliceWidth;
        }
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisualizerOpen, visualizerMode, isPlaying, isMinimized]);

  if (!isVisualizerOpen) return null;

  return (
    <div className="fixed bottom-24 right-4 sm:right-8 z-30 w-80 sm:w-96 rounded-2xl bg-obsidian-950/95 backdrop-blur-2xl border border-gold-400/40 shadow-2xl overflow-hidden animate-fadeIn">
      
      {/* Header Bar */}
      <div className="px-4 py-2.5 bg-obsidian-900/90 border-b border-obsidian-border/80 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-gold-400 animate-pulse" />
          <span className="text-xs font-mono font-bold tracking-wider text-white uppercase">
            Acoustic Spectrum HUD
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Mode Switchers */}
          <button
            onClick={() => setVisualizerMode('bars')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
              visualizerMode === 'bars' ? 'bg-gold-400 text-obsidian-950 font-bold' : 'text-metallic-muted hover:text-white'
            }`}
          >
            Bars
          </button>
          <button
            onClick={() => setVisualizerMode('circle')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
              visualizerMode === 'circle' ? 'bg-gold-400 text-obsidian-950 font-bold' : 'text-metallic-muted hover:text-white'
            }`}
          >
            Cosmic
          </button>
          <button
            onClick={() => setVisualizerMode('wave')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
              visualizerMode === 'wave' ? 'bg-gold-400 text-obsidian-950 font-bold' : 'text-metallic-muted hover:text-white'
            }`}
          >
            Wave
          </button>

          {/* Minimize / Close */}
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1 text-metallic-muted hover:text-white"
            title="Minimize"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsVisualizerOpen(false)}
            className="p-1 text-metallic-muted hover:text-white"
            title="Close Visualizer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Visualizer Canvas Area */}
      {!isMinimized && (
        <div className="p-4 flex flex-col items-center justify-center bg-radial-vignette">
          <canvas
            ref={canvasRef}
            className="w-full h-36 rounded-xl bg-obsidian-900/60 border border-obsidian-border/50"
          />

          <div className="w-full mt-2.5 flex items-center justify-between text-[10px] font-mono text-metallic-dark">
            <span className="flex items-center gap-1 text-gold-300">
              <Sparkles className="w-2.5 h-2.5 text-gold-400" />
              {currentTrack.title}
            </span>
            <span>432Hz Natural Resonance</span>
          </div>
        </div>
      )}

    </div>
  );
}
