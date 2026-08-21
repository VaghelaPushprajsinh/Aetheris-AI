import React, { useState, useEffect, useRef } from 'react';
import { Play, RefreshCw, Terminal, CheckCircle2, AlertCircle } from 'lucide-react';

export default function SandboxRunner({ code, language = 'html' }) {
  const [logs, setLogs] = useState([]);
  const [iframeKey, setIframeKey] = useState(0);
  const iframeRef = useRef(null);

  const isHtml = language === 'html';
  const isJs = language === 'javascript' || language === 'js' || language === 'typescript' || language === 'ts';

  useEffect(() => {
    setLogs([]);
    const handleMessage = (event) => {
      if (event.data && event.data.type === 'SANDBOX_LOG') {
        setLogs(prev => [...prev, event.data.log]);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [code, iframeKey]);

  // Construct isolated Sandbox HTML
  const generateSandboxHtml = () => {
    if (isHtml) {
      return `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
              body { background-color: #0d1118; color: #e2e8f0; font-family: sans-serif; padding: 16px; margin: 0; }
            </style>
          </head>
          <body>
            ${code}
          </body>
        </html>
      `;
    }

    // JavaScript runner
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>body { background: #07090e; color: #38bdf8; font-family: monospace; padding: 12px; margin: 0; }</style>
        </head>
        <body>
          <script>
            const originalLog = console.log;
            console.log = (...args) => {
              window.parent.postMessage({ type: 'SANDBOX_LOG', log: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }, '*');
              originalLog(...args);
            };
            try {
              ${code}
            } catch (err) {
              window.parent.postMessage({ type: 'SANDBOX_LOG', log: '[ERROR]: ' + err.message }, '*');
            }
          </script>
        </body>
      </html>
    `;
  };

  return (
    <div className="rounded-2xl border border-dark-border bg-dark-950 overflow-hidden shadow-2xl flex flex-col h-[400px]">
      
      {/* Sandbox Header Bar */}
      <div className="px-4 py-2 bg-dark-900 border-b border-dark-border flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-white tracking-wide">
            Live Sandbox Preview ({language.toUpperCase()})
          </span>
        </div>
        <button
          onClick={() => { setLogs([]); setIframeKey(k => k + 1); }}
          className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-dark-800 hover:bg-dark-750 text-slate-300 hover:text-white text-xs font-mono transition-colors"
          title="Re-run sandbox"
        >
          <RefreshCw className="w-3 h-3 text-cyan-400" />
          <span>Rerun</span>
        </button>
      </div>

      {/* Main Sandbox Frame */}
      <div className="flex-1 relative bg-dark-900/50">
        <iframe
          key={iframeKey}
          ref={iframeRef}
          srcDoc={generateSandboxHtml()}
          title="Code Sandbox Runner"
          sandbox="allow-scripts"
          className="w-full h-full border-none"
        />
      </div>

      {/* Sandbox Console Output (for JS/TS) */}
      {isJs && (
        <div className="h-36 bg-dark-950 border-t border-dark-border p-3 overflow-y-auto font-mono text-xs">
          <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 font-bold">
            Console Output:
          </div>
          {logs.length === 0 ? (
            <p className="text-slate-600 italic">No output logged yet. Run code to view logs.</p>
          ) : (
            logs.map((log, idx) => (
              <div key={idx} className={`leading-relaxed ${log.startsWith('[ERROR]') ? 'text-rose-400' : 'text-cyan-300'}`}>
                › {log}
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
}
