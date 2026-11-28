'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Send, X } from 'lucide-react';
import { generateJoeResponse, ChatMessage } from '@/lib/joeBot';
import styles from './JoeChatbot.module.scss';

export default function JoeChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'joe',
      text: "Hi! I'm JOE, Aditri's personal AI companion 🤖 Ask me anything about her skills, projects, or background!",
      timestamp: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (userText?: string) => {
    const textToSend = userText || input;
    if (!textToSend.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!userText) setInput('');

    // Simulate smart AI response
    setTimeout(() => {
      const responseText = generateJoeResponse(textToSend);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'joe',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 400);
  };

  return (
    <div className={styles.joeWrapper}>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className={styles.triggerBtn}
          aria-label="Open JOE AI Chatbot"
        >
          <div className={styles.botAvatarWrap}>
            <Image
              src="/images/joe-avatar.png"
              alt="JOE AI Robot"
              width={38}
              height={38}
              className={styles.botAvatarImg}
            />
          </div>
          <div className={styles.triggerText}>
            <span className={styles.botName}>Ask JOE</span>
            <span className={styles.botStatus}>Aditri&apos;s AI</span>
          </div>
          <span className={styles.pulseIndicator} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={styles.chatWindow}>
          <div className={styles.chatHeader}>
            <div className={styles.headerInfo}>
              <div className={styles.headerAvatarWrap}>
                <Image
                  src="/images/joe-avatar.png"
                  alt="JOE AI"
                  width={34}
                  height={34}
                  className={styles.botAvatarImg}
                />
              </div>
              <div>
                <h4>
                  JOE <span>AI ASSISTANT</span>
                </h4>
                <p className={styles.subtext}>Always active &amp; ready</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className={styles.closeBtn}
              aria-label="Close Chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className={styles.messagesList}>
            {messages.map((m) => (
              <div
                key={m.id}
                className={`${styles.messageRow} ${m.sender === 'user' ? styles.user : styles.joe}`}
              >
                {m.sender === 'joe' && (
                  <div className={styles.msgAvatarWrap}>
                    <Image
                      src="/images/joe-avatar.png"
                      alt="JOE"
                      width={22}
                      height={22}
                      className={styles.botAvatarImg}
                    />
                  </div>
                )}
                <div className={styles.bubbleCol}>
                  <div className={styles.bubble}>{m.text}</div>
                  <span className={styles.time}>{m.timestamp}</span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Quick Questions */}
          <div className={styles.quickSuggestions}>
            <button onClick={() => handleSend('What are Aditri’s top projects?')}>
              🚀 Projects
            </button>
            <button onClick={() => handleSend('What technical skills does she have?')}>
              🛠️ Skills
            </button>
            <button onClick={() => handleSend('How can I contact her?')}>
              ✉️ Contact
            </button>
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className={styles.chatInputForm}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask JOE about Aditri..."
              className={styles.inputField}
            />
            <button type="submit" className={styles.sendBtn} disabled={!input.trim()}>
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
