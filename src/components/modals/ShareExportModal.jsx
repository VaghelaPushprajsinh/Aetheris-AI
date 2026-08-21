import React, { useState } from 'react';
import { X, Share2, Download, Copy, Check, FileText, Code, Printer } from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { exportToMarkdown, exportToJson, exportToText, downloadFile } from '../../utils/export';

export default function ShareExportModal({ isOpen, onClose }) {
  const { activeConversation } = useAI();
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  if (!isOpen || !activeConversation) return null;

  const handleCopyShareLink = () => {
    const shareUrl = `${window.location.origin}/share/${activeConversation.id}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleDownloadMd = () => {
    const md = exportToMarkdown(activeConversation);
    downloadFile(md, `${activeConversation.title.replace(/[^a-z0-9]/gi, '_')}.md`, 'text/markdown');
  };

  const handleDownloadJson = () => {
    const json = exportToJson(activeConversation);
    downloadFile(json, `${activeConversation.title.replace(/[^a-z0-9]/gi, '_')}.json`, 'application/json');
  };

  const handleDownloadTxt = () => {
    const txt = exportToText(activeConversation);
    downloadFile(txt, `${activeConversation.title.replace(/[^a-z0-9]/gi, '_')}.txt`, 'text/plain');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-dark-900 border border-dark-border rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl p-6 relative">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-5">
          <div className="p-2.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-wide">Share & Export</h3>
            <p className="text-xs text-slate-400">Export conversation history or generate shareable link</p>
          </div>
        </div>

        {/* Share Link Box */}
        <div className="p-4 rounded-2xl bg-dark-850 border border-dark-border mb-5 space-y-2">
          <label className="block text-xs font-semibold text-slate-300">Public Share Link</label>
          <div className="flex gap-2">
            <input
              type="text"
              readOnly
              value={`${window.location.origin}/share/${activeConversation.id}`}
              className="flex-1 bg-dark-900 border border-dark-border rounded-xl px-3 py-2 text-xs text-slate-300 font-mono focus:outline-none"
            />
            <button
              onClick={handleCopyShareLink}
              className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-dark-950 font-semibold text-xs flex items-center space-x-1.5 transition-colors shadow-glow-cyan"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Export Formats */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
            Export Document Format
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={handleDownloadMd}
              className="p-3 rounded-2xl bg-dark-850 hover:bg-dark-800 border border-dark-border hover:border-cyan-500/30 transition-all flex items-center space-x-3 text-left group"
            >
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 group-hover:scale-105 transition-transform">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Markdown (.md)</p>
                <p className="text-[10px] text-slate-500 font-mono">Structured with GFM</p>
              </div>
            </button>

            <button
              onClick={handleDownloadJson}
              className="p-3 rounded-2xl bg-dark-850 hover:bg-dark-800 border border-dark-border hover:border-indigo-500/30 transition-all flex items-center space-x-3 text-left group"
            >
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:scale-105 transition-transform">
                <Code className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">JSON Data (.json)</p>
                <p className="text-[10px] text-slate-500 font-mono">Full message metadata</p>
              </div>
            </button>

            <button
              onClick={handleDownloadTxt}
              className="p-3 rounded-2xl bg-dark-850 hover:bg-dark-800 border border-dark-border hover:border-slate-500/30 transition-all flex items-center space-x-3 text-left group"
            >
              <div className="p-2 rounded-xl bg-slate-800 text-slate-300 group-hover:scale-105 transition-transform">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Plain Text (.txt)</p>
                <p className="text-[10px] text-slate-500 font-mono">Readable plain logs</p>
              </div>
            </button>

            <button
              onClick={handlePrint}
              className="p-3 rounded-2xl bg-dark-850 hover:bg-dark-800 border border-dark-border hover:border-amber-500/30 transition-all flex items-center space-x-3 text-left group"
            >
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 group-hover:scale-105 transition-transform">
                <Printer className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Print / Save PDF</p>
                <p className="text-[10px] text-slate-500 font-mono">Browser print preview</p>
              </div>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
