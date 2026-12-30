import React, { useState } from "react";
import { ArrowUp, Paperclip } from "lucide-react";

export default function ChatInput({ onSend, loading }) {
  const [value, setValue] = useState("");

  function submit(event) {
    event.preventDefault();
    const query = value.trim();
    if (!query || loading) return;
    onSend(query);
    setValue("");
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit(event);
    }
  }

  return (
    <form className="composer" onSubmit={submit}>
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask anything or paste a URL to research..."
        rows={1}
        aria-label="Your message"
      />
      <div className="composer-bottom">
        <span className="input-hint">AI can make mistakes. Verify important information.</span>
        <button className="send-button" type="submit" disabled={!value.trim() || loading} aria-label="Send message">
          <ArrowUp size={19} />
        </button>
      </div>
    </form>
  );
}