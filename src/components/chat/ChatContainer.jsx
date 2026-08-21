import React, { useEffect, useRef } from 'react';
import MessageItem from './MessageItem';
import EmptyState from './EmptyState';
import ReasoningDrawer from './ReasoningDrawer';
import AgentVisualizer from '../agent/AgentVisualizer';
import DeepResearchView from '../research/DeepResearchView';
import CodePlayground from '../code/CodePlayground';
import ImageStudio from '../image/ImageStudio';
import { useAI } from '../../context/AIContext';
import { Sparkles, AlertTriangle } from 'lucide-react';

export default function ChatContainer() {
  const {
    messages,
    isStreaming,
    streamingText,
    streamingThought,
    agentSteps,
    researchProgress,
    selectedModel,
    activeMode,
    errorBanner,
    setErrorBanner,
    regenerateResponse,
    editMessage
  } = useAI();

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingText, agentSteps, researchProgress]);

  // Dedicated Views based on active mode
  if (activeMode === 'code' && messages.length === 0) {
    return <CodePlayground />;
  }

  if (activeMode === 'images' && messages.length === 0) {
    return <ImageStudio />;
  }

  if (activeMode === 'research' && messages.length === 0) {
    return <DeepResearchView />;
  }

  return (
    <div className="flex-1 overflow-y-auto">
      
      {/* Error Alert Banner */}
      {errorBanner && (
        <div className="max-w-4xl mx-auto m-4 p-3.5 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs flex items-center justify-between shadow-lg">
          <div className="flex items-center space-x-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorBanner}</span>
          </div>
          <button
            onClick={() => setErrorBanner(null)}
            className="text-xs font-semibold px-2 py-1 rounded hover:bg-rose-900/50"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Empty State */}
      {messages.length === 0 && !isStreaming && (
        <EmptyState />
      )}

      {/* Render Message History */}
      <div className="divide-y divide-dark-border/20">
        {messages.map((msg, index) => (
          <MessageItem
            key={msg.id || index}
            message={msg}
            index={index}
            onRegenerate={regenerateResponse}
            onEdit={editMessage}
          />
        ))}

        {/* Live Active Streaming Message */}
        {isStreaming && (
          <div className="py-5 px-4 sm:px-6 bg-dark-900/40 border-y border-dark-border/40">
            <div className="max-w-4xl mx-auto flex items-start space-x-3 sm:space-x-4">
              
              {/* Pulsing Avatar */}
              <div className="shrink-0 mt-0.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-glow-cyan flex items-center justify-center animate-pulse">
                  <div className="w-full h-full bg-dark-950 rounded-[10px] flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                  </div>
                </div>
              </div>

              {/* Streaming Content Body */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-xs font-semibold text-white tracking-wide">
                    Aetheris Intelligence
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-dark-800 text-cyan-400 border border-dark-borderLight">
                    {selectedModel}
                  </span>
                  <span className="text-[10px] text-cyan-400 font-mono animate-pulse">
                    Streaming tokens...
                  </span>
                </div>

                {/* Live Chain of Thought */}
                {streamingThought && (
                  <ReasoningDrawer reasoning={streamingThought} isThinking={true} />
                )}

                {/* Live Agent 6-Stage Timeline */}
                {agentSteps.length > 0 && (
                  <AgentVisualizer steps={agentSteps} />
                )}

                {/* Live Token Streaming Output with cursor */}
                {streamingText ? (
                  <div className="markdown-body text-slate-200">
                    <MessageItem 
                      message={{ role: 'assistant', content: streamingText, model: selectedModel, timestamp: new Date().toISOString() }}
                      index={-1}
                    />
                    <span className="typing-cursor" />
                  </div>
                ) : (
                  !agentSteps.length && !streamingThought && (
                    <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono py-2">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                      <span>Synthesizing response...</span>
                    </div>
                  )
                )}

              </div>

            </div>
          </div>
        )}

      </div>

      <div ref={messagesEndRef} className="h-4" />
    </div>
  );
}
