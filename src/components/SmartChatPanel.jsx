import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import {
  ChevronLeft,
  Copy,
  MoreVertical,
  RefreshCw,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import AiOrb from './AiOrb';
import ChatMessageText from './ChatMessageText';
import PromptComposer from './PromptComposer';
import UserAvatar from './UserAvatar';
import '../style/SmartChatPanel.css';

export default function SmartChatPanel({ onBack }) {
  const {
    messages,
    isAiTyping,
    navigateScreen,
    toggleMessageReaction,
    regenerateAiMessage,
    resetConversation,
    setEnvModalOpen,
    showToast,
    selectedAiModel,
    updateSelectedAiModel,
  } = useAppState();

  const [menuOpen, setMenuOpen] = useState(false);
  const feedRef = useRef(null);
  const prevCountRef = useRef(messages.length);

  useEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;
    feed.scrollTo({ top: feed.scrollHeight, behavior: 'smooth' });

    if (
      messages.length > prevCountRef.current &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const lastRow = feed.querySelector('.chat-row:last-of-type');
      if (lastRow) {
        gsap.fromTo(
          lastRow,
          { autoAlpha: 0, y: 12, scale: 0.98 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: 'power2.out' },
        );
      }
    }
    prevCountRef.current = messages.length;
  }, [messages.length, isAiTyping]);

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied message to clipboard');
    } catch {
      showToast('Copied preview text');
    }
  };

  return (
    <section className="phone-screen-card chat-panel" aria-label="Smart Chat">
      <div className="phone-screen-body chat-body">
        {/* Top Screen Bar */}
        <header className="screen-top-bar">
          <button
            type="button"
            className="screen-circle-btn"
            onClick={onBack || (() => navigateScreen('tutor'))}
            aria-label="Back to Kane AI Tutor"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <h2 className="screen-title">Kane AI Tutor</h2>

          <div className="screen-more-wrap">
            <button
              type="button"
              className="screen-circle-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Chat options"
              aria-expanded={menuOpen}
            >
              <MoreVertical size={17} aria-hidden="true" />
            </button>

            {menuOpen && (
              <div className="screen-dropdown-menu" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    resetConversation();
                  }}
                >
                  Reset Conversation
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    setEnvModalOpen(true);
                  }}
                >
                  API Key (.env) Status
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Scrollable Conversation Feed */}
        <div className="chat-feed" ref={feedRef}>
          {messages.map((msg) => {
            const isAi = msg.sender === 'ai';
            return (
              <div key={msg.id} className={`chat-row ${isAi ? 'is-ai' : 'is-user'}`}>
                {isAi && (
                  <div className="chat-avatar-slot">
                    <AiOrb size={28} />
                  </div>
                )}

                <div className="chat-bubble-col">
                  <div
                    className={`chat-bubble ${isAi ? 'chat-bubble-ai' : 'chat-bubble-user'}${
                      msg.attachments?.length ? ' has-attachments' : ''
                    }`}
                  >
                    {msg.attachments?.length > 0 && (
                      <div className="chat-bubble-attachments">
                        {msg.attachments.map((attachment) => (
                          <img
                            key={attachment.id || attachment.name}
                            className="chat-bubble-image"
                            src={attachment.dataUrl}
                            alt={attachment.name || 'Lampiran gambar'}
                          />
                        ))}
                      </div>
                    )}

                    {msg.text &&
                      (isAi ? (
                        <ChatMessageText text={msg.text} />
                      ) : (
                        <p className="chat-text">{msg.text}</p>
                      ))}
                  </div>

                  {isAi && (
                    <div className="chat-ai-actions">
                      <div className="chat-action-group">
                        <button
                          type="button"
                          className="chat-action-icon"
                          onClick={() => handleCopy(msg.text)}
                          aria-label="Copy message"
                          title="Copy"
                        >
                          <Copy size={13} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className={`chat-action-icon ${msg.liked === 'up' ? 'is-active' : ''}`}
                          onClick={() => toggleMessageReaction(msg.id, 'up')}
                          aria-label="Helpful response"
                          title="Helpful"
                        >
                          <ThumbsUp size={13} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className={`chat-action-icon ${msg.liked === 'down' ? 'is-active' : ''}`}
                          onClick={() => toggleMessageReaction(msg.id, 'down')}
                          aria-label="Needs improvement"
                          title="Needs improvement"
                        >
                          <ThumbsDown size={13} aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="chat-action-icon"
                        onClick={() => regenerateAiMessage(msg.id)}
                        aria-label="Regenerate response"
                        title="Regenerate"
                      >
                        <RefreshCw size={13} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>

                {!isAi && (
                  <div className="chat-avatar-slot">
                    <UserAvatar size={28} />
                  </div>
                )}
              </div>
            );
          })}

          {isAiTyping && (
            <div className="chat-row is-ai">
              <div className="chat-avatar-slot">
                <AiOrb size={28} listening />
              </div>
              <div className="chat-bubble chat-bubble-ai chat-typing-bubble" aria-label="AI is typing">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          )}
        </div>

        <PromptComposer placeholder="Ask anything about your learning..." mode="chat" fixed hideCredits />
      </div>
    </section>
  );
}
