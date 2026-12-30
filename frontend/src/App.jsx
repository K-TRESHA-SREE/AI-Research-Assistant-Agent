import React, { useEffect, useRef, useState } from "react";
import { Bot, Menu, Plus, Search, Sparkles, Wifi, WifiOff } from "lucide-react";
import Message from "./components/Message";
import ChatInput from "./components/ChatInput";
import { checkBackend, sendMessage } from "./services/chatService";

const suggestions = [
  "What are AI agents and how do they work?",
  "Explain the difference between RAG and fine-tuning.",
  "Research the latest trends in backend development."
];

export default function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [backendOnline, setBackendOnline] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    checkBackend()
      .then(() => setBackendOnline(true))
      .catch(() => setBackendOnline(false));
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSend(query) {
    setMessages((current) => [...current, { role: "user", content: query }]);
    setLoading(true);
    try {
      const answer = await sendMessage(query);
      setMessages((current) => [...current, { role: "assistant", content: answer || "The assistant returned an empty response." }]);
    } catch (error) {
      const detail = error.response?.data?.message || error.message || "Unable to connect to the backend.";
      setMessages((current) => [...current, {
        role: "assistant",
        content: `I couldn't complete that request. Please check that your backend is running and try again.\n\n**Error:** ${detail}`
      }]);
    } finally {
      setLoading(false);
    }
  }

  function newChat() {
    setMessages([]);
    setSidebarOpen(false);
  }

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="mobile-backdrop" onClick={() => setSidebarOpen(false)} aria-label="Close menu" />}
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Sparkles size={19} /></div>
          <span>Research AI</span>
        </div>
        <button className="new-chat-button" onClick={newChat}><Plus size={17} /> New chat</button>
        <div className="sidebar-label">YOUR WORKSPACE</div>
        <div className="sidebar-note">
          <Search size={16} />
          <span>Start a conversation to research a topic or explore a webpage.</span>
        </div>
        <div className="sidebar-footer">
          <div className={`status-dot ${backendOnline ? "online" : backendOnline === false ? "offline" : ""}`} />
          <span>{backendOnline === null ? "Checking backend..." : backendOnline ? "Backend connected" : "Backend not connected"}</span>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <button className="menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open menu"><Menu size={21} /></button>
          <div className="mobile-brand"><Sparkles size={17} /> Research AI</div>
          <div className="topbar-status">
            {backendOnline ? <><Wifi size={15} /> Connected</> : backendOnline === false ? <><WifiOff size={15} /> Offline</> : "Connecting..."}
          </div>
        </header>

        <section className={`chat-area ${messages.length === 0 ? "empty-chat" : ""}`}>
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcome-icon"><Bot size={27} /></div>
              <p className="eyebrow">YOUR AI RESEARCH ASSISTANT</p>
              <h1>What would you like<br className="desktop-break" /> to explore?</h1>
              <p className="welcome-copy">Ask a question, research a topic, or share a webpage URL.</p>
              <div className="suggestion-list">
                {suggestions.map((suggestion) => (
                  <button key={suggestion} className="suggestion" onClick={() => handleSend(suggestion)}>
                    <span>{suggestion}</span><span className="suggestion-arrow">↗</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="messages">
              {messages.map((message, index) => <Message key={index} message={message} />)}
              {loading && (
                <div className="message-row assistant-row">
                  <div className="avatar bot-avatar"><Bot size={18} /></div>
                  <div className="message-content">
                    <div className="message-author">Research Assistant</div>
                    <div className="typing"><span /><span /><span /> <small>Researching...</small></div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </section>

        <div className="composer-wrap">
          <ChatInput onSend={handleSend} loading={loading} />
        </div>
      </main>
    </div>
  );
}