import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { ApiService } from '../services/api';
import { useProject } from './ProjectContext';
import { useAuth } from './AuthContext';

const AIContext = createContext();

export function AIProvider({ children }) {
  const { activeProject } = useProject();
  const { user } = useAuth();
  const prevUserIdRef = useRef(user?.id);

  // State
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [selectedModel, setSelectedModel] = useState('gemini-3.5-flash');
  const [activeMode, setActiveMode] = useState('chat'); // 'chat' | 'search' | 'research' | 'agent' | 'code' | 'images'
  
  // Streaming & Generation State
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [streamingThought, setStreamingThought] = useState('');
  const [agentSteps, setAgentSteps] = useState([]);
  const [researchProgress, setResearchProgress] = useState(null);
  
  // Files & Attachments
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [fileUploadLoading, setFileUploadLoading] = useState(false);

  // Modals & UI Toggles
  const [promptLibraryOpen, setPromptLibraryOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [feedbackTargetMessage, setFeedbackTargetMessage] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchFilter, setSearchFilter] = useState('');
  const [voiceAutoRead, setVoiceAutoRead] = useState(true);
  const [errorBanner, setErrorBanner] = useState(null);

  const abortControllerRef = useRef(null);

  // Initial Load of Conversations
  const loadConversations = useCallback(async () => {
    try {
      const res = await ApiService.getConversations();
      if (res.conversations && res.conversations.length > 0) {
        setConversations(res.conversations);
        if (!activeConversationId) {
          setActiveConversationId(res.conversations[0].id);
          setMessages(res.conversations[0].messages || []);
        }
      }
    } catch (err) {
      console.warn('[AIContext] Failed to load conversations:', err);
    }
  }, [activeConversationId]);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  // When user logs in or logs out, start fresh session without leaking previous conversations
  useEffect(() => {
    if (prevUserIdRef.current !== user?.id) {
      prevUserIdRef.current = user?.id;
      setMessages([]);
      setUploadedFiles([]);
      setIsStreaming(false);
      setStreamingText('');
      setStreamingThought('');
      createNewConversation('chat');
    }
  }, [user?.id]);

  // Load selected conversation
  const selectConversation = (id) => {
    if (isStreaming) stopGeneration();
    const conv = conversations.find(c => c.id === id);
    if (conv) {
      setActiveConversationId(id);
      setMessages(conv.messages || []);
      setSelectedModel(conv.model || 'gemini-2.5-flash');
      setActiveMode(conv.mode || 'chat');
      setUploadedFiles([]);
    }
  };

  // Create New Conversation
  const createNewConversation = async (mode = 'chat') => {
    if (isStreaming) stopGeneration();
    try {
      const newConv = await ApiService.createConversation({
        title: 'New Conversation',
        model: selectedModel,
        mode: mode || activeMode,
        projectId: activeProject?.id || null,
        messages: []
      });
      setConversations(prev => [newConv, ...prev]);
      setActiveConversationId(newConv.id);
      setMessages([]);
      setUploadedFiles([]);
      setActiveMode(mode || activeMode);
      return newConv;
    } catch (err) {
      console.error('[AIContext] Error creating new conversation:', err);
    }
  };

  // Rename Conversation
  const renameConversation = async (id, newTitle) => {
    try {
      await ApiService.updateConversation(id, { title: newTitle });
      setConversations(prev => prev.map(c => c.id === id ? { ...c, title: newTitle } : c));
    } catch (err) {
      console.error('[AIContext] Rename conversation error:', err);
    }
  };

  // Pin Conversation
  const pinConversation = async (id) => {
    const conv = conversations.find(c => c.id === id);
    if (!conv) return;
    const isPinned = !conv.isPinned;
    try {
      await ApiService.updateConversation(id, { isPinned });
      setConversations(prev => prev.map(c => c.id === id ? { ...c, isPinned } : c));
    } catch (err) {
      console.error('[AIContext] Pin conversation error:', err);
    }
  };

  // Archive Conversation
  const archiveConversation = async (id) => {
    const conv = conversations.find(c => c.id === id);
    if (!conv) return;
    const isArchived = !conv.isArchived;
    try {
      await ApiService.updateConversation(id, { isArchived });
      setConversations(prev => prev.map(c => c.id === id ? { ...c, isArchived } : c));
    } catch (err) {
      console.error('[AIContext] Archive conversation error:', err);
    }
  };

  // Delete Conversation
  const deleteConversation = async (id) => {
    try {
      await ApiService.deleteConversation(id);
      const remaining = conversations.filter(c => c.id !== id);
      setConversations(remaining);
      if (activeConversationId === id) {
        if (remaining.length > 0) {
          selectConversation(remaining[0].id);
        } else {
          createNewConversation();
        }
      }
    } catch (err) {
      console.error('[AIContext] Delete conversation error:', err);
    }
  };

  // Stop Generation
  const stopGeneration = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsStreaming(false);
  };

  // Upload File Attachment
  const uploadFile = async (file) => {
    try {
      setFileUploadLoading(true);
      const res = await ApiService.uploadFile(file);
      if (res.file) {
        setUploadedFiles(prev => [...prev, res.file]);
      }
    } catch (err) {
      setErrorBanner(`File upload failed: ${err.message}`);
    } finally {
      setFileUploadLoading(false);
    }
  };

  const removeUploadedFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
  };

  // Send Message Dispatcher
  const sendMessage = async (userPrompt, overrideFiles = null) => {
    const promptText = (userPrompt || '').trim();
    const currentFiles = overrideFiles || [...uploadedFiles];
    if (!promptText && currentFiles.length === 0) return;

    if (isStreaming) {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      setIsStreaming(false);
    }

    setErrorBanner(null);

    // Make sure we have an active conversation without wiping messages
    let convId = activeConversationId;
    if (!convId) {
      try {
        const newConv = await ApiService.createConversation({
          title: promptText.slice(0, 40) || 'New Conversation',
          model: selectedModel,
          mode: activeMode,
          projectId: activeProject?.id || null,
          messages: []
        });
        convId = newConv.id;
        setActiveConversationId(convId);
        setConversations(prev => [newConv, ...prev.filter(c => c.id !== newConv.id)]);
      } catch (err) {
        convId = `conv_${Date.now()}`;
      }
    }

    setUploadedFiles([]);

    // 1. Add User Message to UI State
    const userMsg = {
      id: `msg_u_${Date.now()}`,
      role: 'user',
      content: promptText,
      files: currentFiles.length > 0 ? currentFiles : undefined,
      timestamp: new Date().toISOString()
    };

    const newMessagesList = [...messages, userMsg];
    setMessages(newMessagesList);

    // Save user message to backend
    ApiService.addMessage(convId, userMsg);

    // Prepare Streaming State
    setIsStreaming(true);
    setStreamingText('');
    setStreamingThought('');
    setAgentSteps([]);
    setResearchProgress(null);

    abortControllerRef.current = new AbortController();

    // Route by active mode
    if (activeMode === 'agent') {
      // Agent Autonomous Workflow
      try {
        await ApiService.streamAgent({
          objective: userPrompt,
          model: selectedModel,
          onStep: (update) => {
            setAgentSteps(update.steps || []);
          },
          onDone: (result) => {
            const assistantMsg = {
              id: `msg_a_${Date.now()}`,
              role: 'assistant',
              content: result.result,
              sources: result.sources,
              agentSteps: result.steps,
              model: selectedModel,
              timestamp: new Date().toISOString()
            };
            setMessages(prev => [...prev, assistantMsg]);
            ApiService.addMessage(convId, assistantMsg);
            setIsStreaming(false);
          },
          onError: (err) => {
            setErrorBanner(`Agent execution halted: ${err.message}`);
            setIsStreaming(false);
          },
          signal: abortControllerRef.current.signal
        });
      } catch (err) {
        setIsStreaming(false);
      }
    } else if (activeMode === 'research') {
      // Deep Research Workflow
      try {
        await ApiService.streamResearch({
          topic: userPrompt,
          model: selectedModel,
          onProgress: (prog) => {
            setResearchProgress(prog);
          },
          onDone: (result) => {
            const assistantMsg = {
              id: `msg_a_${Date.now()}`,
              role: 'assistant',
              content: result.report,
              sources: result.sources,
              model: selectedModel,
              timestamp: new Date().toISOString()
            };
            setMessages(prev => [...prev, assistantMsg]);
            ApiService.addMessage(convId, assistantMsg);
            setIsStreaming(false);
          },
          onError: (err) => {
            setErrorBanner(`Research error: ${err.message}`);
            setIsStreaming(false);
          },
          signal: abortControllerRef.current.signal
        });
      } catch (err) {
        setIsStreaming(false);
      }
    } else {
      // Standard Chat / Search / Code Mode
      let accumulated = '';
      let accumulatedThought = '';

      try {
        await ApiService.streamChat({
          conversationId: convId,
          messages: newMessagesList,
          model: selectedModel,
          systemInstruction: activeProject?.instructions || '',
          files: currentFiles,
          onChunk: (chunk) => {
            accumulated += chunk;
            setStreamingText(accumulated);
          },
          onThought: (thought) => {
            accumulatedThought += thought;
            setStreamingThought(accumulatedThought);
          },
          onDone: (doneData) => {
            const finalContent = accumulated || doneData?.content || 'Hello, how can I assist you today?';
            const assistantMsg = {
              id: `msg_a_${Date.now()}`,
              role: 'assistant',
              content: finalContent,
              reasoning: accumulatedThought || undefined,
              model: selectedModel,
              timestamp: new Date().toISOString()
            };
            setMessages(prev => [...prev, assistantMsg]);
            setStreamingText('');
            setStreamingThought('');
            setIsStreaming(false);
            loadConversations();

            // Auto-speak response if voiceAutoRead is enabled and modal is closed
            if (voiceAutoRead && finalContent && !voiceModalOpen) {
              Speech.speak(finalContent);
            }
          },
          onError: (err) => {
            setErrorBanner(`AI Response error: ${err.message}`);
            setIsStreaming(false);
          },
          signal: abortControllerRef.current.signal
        });
      } catch (err) {
        setIsStreaming(false);
      }
    }
  };

  // Regenerate Response
  const regenerateResponse = (messageIndex) => {
    if (isStreaming) return;
    const historyUpToUser = messages.slice(0, messageIndex);
    const lastUser = historyUpToUser[historyUpToUser.length - 1];
    if (lastUser && lastUser.role === 'user') {
      setMessages(historyUpToUser.slice(0, -1));
      sendMessage(lastUser.content, lastUser.files);
    }
  };

  // Edit Message
  const editMessage = (messageIndex, newContent) => {
    if (isStreaming) return;
    const trimmed = messages.slice(0, messageIndex);
    setMessages(trimmed);
    sendMessage(newContent);
  };

  const activeConversation = conversations.find(c => c.id === activeConversationId) || null;

  return (
    <AIContext.Provider value={{
      conversations,
      activeConversationId,
      activeConversation,
      messages,
      selectedModel,
      setSelectedModel,
      activeMode,
      setActiveMode,
      isStreaming,
      streamingText,
      streamingThought,
      agentSteps,
      researchProgress,
      uploadedFiles,
      fileUploadLoading,
      uploadFile,
      removeUploadedFile,
      sendMessage,
      stopGeneration,
      regenerateResponse,
      editMessage,
      createNewConversation,
      selectConversation,
      renameConversation,
      pinConversation,
      archiveConversation,
      deleteConversation,
      promptLibraryOpen,
      setPromptLibraryOpen,
      settingsOpen,
      setSettingsOpen,
      shareModalOpen,
      setShareModalOpen,
      feedbackModalOpen,
      setFeedbackModalOpen,
      feedbackTargetMessage,
      setFeedbackTargetMessage,
      adminOpen,
      setAdminOpen,
      voiceModalOpen,
      setVoiceModalOpen,
      sidebarOpen,
      setSidebarOpen,
      searchFilter,
      setSearchFilter,
      voiceAutoRead,
      setVoiceAutoRead,
      errorBanner,
      setErrorBanner
    }}>
      {children}
    </AIContext.Provider>
  );
}

export function useAI() {
  const context = useContext(AIContext);
  if (!context) throw new Error('useAI must be used within AIProvider');
  return context;
}
