import React, { useState } from 'react';
import { 
  Code, Play, Copy, Check, Sparkles, Download, 
  RotateCw, Terminal, Layers, Bug, Zap 
} from 'lucide-react';
import SandboxRunner from './SandboxRunner';
import { useAI } from '../../context/AIContext';
import { downloadFile } from '../../utils/export';

const DEFAULT_SNIPPETS = {
  javascript: `// Aetheris Neural Quantum Matrix Simulator
function computeStateEvolution(amplitudes, timeSteps = 10) {
  console.log("Initializing quantum state vectors...");
  
  const results = [];
  for (let t = 0; t <= timeSteps; t++) {
    const phase = (t * Math.PI) / 4;
    const alpha = amplitudes[0] * Math.cos(phase);
    const beta = amplitudes[1] * Math.sin(phase);
    
    // Normalization check
    const norm = Math.sqrt(alpha * alpha + beta * beta);
    console.log(\`[t=\${t}] State: |\u03c8> = \${alpha.toFixed(3)}|0> + \${beta.toFixed(3)}|1> (Norm: \${norm.toFixed(3)})\`);
    results.push({ t, alpha, beta });
  }
  
  return results;
}

computeStateEvolution([0.707, 0.707], 4);`,

  html: `<div class="p-6 max-w-md mx-auto bg-slate-900 rounded-2xl shadow-xl border border-cyan-500/30 text-center">
  <div class="w-12 h-12 mx-auto mb-3 bg-gradient-to-tr from-cyan-400 to-indigo-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
    \u2728
  </div>
  <h2 class="text-xl font-bold text-white mb-2">Aetheris Interactive Sandbox</h2>
  <p class="text-slate-400 text-sm mb-4">
    Production-grade component rendered directly in real-time.
  </p>
  <button onclick="alert('Action Triggered!')" class="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-xl text-sm transition-all shadow-lg shadow-cyan-500/30">
    Interact with Component
  </button>
</div>`,

  python: `# High-Performance Async Data Processing Pipeline
import asyncio
import math

class NeuralDataPipeline:
    def __init__(self, batch_size=64):
        self.batch_size = batch_size
        self.processed = 0

    async def transform_vector(self, data_point):
        await asyncio.sleep(0.01)
        return math.tanh(data_point) * 2.5

    async def run(self, raw_data):
        tasks = [self.transform_vector(x) for x in raw_data]
        results = await asyncio.gather(*tasks)
        self.processed += len(results)
        return results

# Example Execution
pipeline = NeuralDataPipeline()
print("Pipeline initialized for high-throughput batch operations.")`,

  sql: `-- Enterprise Multi-Tenant Analytics Schema
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  tier VARCHAR(50) DEFAULT 'pro',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  model_id VARCHAR(100) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_conversations_user ON conversations(user_id);`
};

export default function CodePlayground() {
  const { sendMessage, isStreaming } = useAI();
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(DEFAULT_SNIPPETS.javascript);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('both'); // 'editor' | 'sandbox' | 'both'

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    if (DEFAULT_SNIPPETS[newLang]) {
      setCode(DEFAULT_SNIPPETS[newLang]);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const extMap = { javascript: 'js', html: 'html', python: 'py', sql: 'sql', typescript: 'ts' };
    const ext = extMap[language] || 'txt';
    downloadFile(code, `aetheris_code.${ext}`, 'text/plain');
  };

  const handleAiAction = (actionType) => {
    let prompt = '';
    if (actionType === 'explain') {
      prompt = `Explain the following ${language} code in depth, detailing its computational complexity and design patterns:\n\n\`\`\`${language}\n${code}\n\`\`\``;
    } else if (actionType === 'optimize') {
      prompt = `Optimize the following ${language} code for maximum performance, lower memory footprint, and clean typing:\n\n\`\`\`${language}\n${code}\n\`\`\``;
    } else if (actionType === 'debug') {
      prompt = `Find any edge cases, security vulnerabilities, or concurrency bugs in this ${language} code:\n\n\`\`\`${language}\n${code}\n\`\`\``;
    }
    sendMessage(prompt);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8 flex flex-col h-[calc(100vh-140px)]">
      
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-dark-900 border border-dark-border rounded-2xl mb-4 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <Code className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide">Code Assistant & IDE</h3>
            <p className="text-[11px] text-slate-400 font-mono">Real-time Syntax & Live Execution Sandbox</p>
          </div>
        </div>

        {/* Language Picker */}
        <div className="flex items-center space-x-2">
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="bg-dark-850 border border-dark-borderLight text-slate-200 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500 font-mono"
          >
            <option value="javascript">JavaScript (Node/ESM)</option>
            <option value="html">HTML5 + Tailwind UI</option>
            <option value="python">Python 3</option>
            <option value="sql">PostgreSQL / SQL</option>
            <option value="typescript">TypeScript</option>
          </select>

          {/* AI Quick Actions */}
          <button
            onClick={() => handleAiAction('optimize')}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 text-xs font-semibold transition-colors"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Optimize</span>
          </button>

          <button
            onClick={() => handleAiAction('debug')}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 hover:bg-rose-500/20 text-xs font-semibold transition-colors"
          >
            <Bug className="w-3.5 h-3.5" />
            <span>Debug</span>
          </button>

          {/* Copy & Download */}
          <button
            onClick={handleCopy}
            className="p-2 rounded-xl bg-dark-800 hover:bg-dark-750 text-slate-300 hover:text-white transition-colors"
            title="Copy Code"
          >
            {copied ? <Check className="w-4 h-4 text-cyan-400" /> : <Copy className="w-4 h-4" />}
          </button>

          <button
            onClick={handleDownload}
            className="p-2 rounded-xl bg-dark-800 hover:bg-dark-750 text-slate-300 hover:text-white transition-colors"
            title="Download Code"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Split Grid: Editor (Left) & Sandbox Runner (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0">
        
        {/* Code Editor */}
        <div className="flex flex-col rounded-2xl border border-dark-border bg-dark-950 overflow-hidden shadow-2xl">
          <div className="px-4 py-2 bg-dark-900 border-b border-dark-border flex items-center justify-between text-xs text-slate-400 font-mono">
            <span className="text-cyan-400 font-bold uppercase">{language} Editor</span>
            <span>{code.split('\n').length} lines</span>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            className="flex-1 p-4 bg-transparent text-slate-200 font-mono text-xs sm:text-sm focus:outline-none resize-none leading-relaxed overflow-y-auto"
          />
        </div>

        {/* Live Sandbox Preview */}
        <div className="flex flex-col">
          <SandboxRunner code={code} language={language} />
        </div>

      </div>

    </div>
  );
}
