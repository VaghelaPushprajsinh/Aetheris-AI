import React, { useState } from 'react';
import { X, ThumbsUp, ThumbsDown, Check, Send } from 'lucide-react';
import { ApiService } from '../../services/api';
import { useAI } from '../../context/AIContext';

export default function FeedbackModal({ isOpen, onClose }) {
  const { feedbackTargetMessage } = useAI();
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    try {
      await ApiService.sendFeedback({
        messageId: feedbackTargetMessage?.id,
        type: feedbackTargetMessage?.feedbackType || 'general',
        comment
      });
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setComment('');
        onClose();
      }, 1500);
    } catch (err) {
      console.error('[FeedbackModal] Error:', err);
    }
  };

  const isLike = feedbackTargetMessage?.feedbackType === 'like';

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-dark-900 border border-dark-border rounded-3xl w-full max-w-md overflow-hidden shadow-2xl p-6 relative">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className={`p-2.5 rounded-2xl ${isLike ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
            {isLike ? <ThumbsUp className="w-5 h-5" /> : <ThumbsDown className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">
              {isLike ? 'Positive Feedback' : 'Help Improve Aetheris'}
            </h3>
            <p className="text-xs text-slate-400">
              {isLike ? 'What made this response helpful?' : 'What went wrong with this response?'}
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="py-6 text-center text-emerald-400 space-y-2">
            <Check className="w-8 h-8 mx-auto" />
            <p className="text-xs font-semibold">Thank you for your feedback!</p>
          </div>
        ) : (
          <div className="space-y-3">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Optional: Provide more context to improve model fine-tuning..."
              rows={3}
              className="w-full bg-dark-850 border border-dark-border rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 resize-none leading-relaxed"
            />
            <button
              onClick={handleSubmit}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-xs shadow-glow-cyan flex items-center justify-center space-x-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Feedback</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
