import { useEffect, useRef, useState } from "react";
import { Menu, Plus, Send, Stethoscope, SlidersHorizontal, Wifi, WifiOff } from "lucide-react";
import MessageBubble from "./MessageBubble";
import { quickReplies } from "../data/medicalData";

const TypingIndicator = () => (
  <div className="flex items-start gap-3 msg-in">
    <div className="w-9 h-9 rounded-full bg-sand-400/30 text-espresso-900 flex items-center justify-center shrink-0">
      <Stethoscope className="w-4 h-4" />
    </div>
    <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex items-center gap-1">
      <span className="w-1.5 h-1.5 rounded-full bg-espresso-900/40 typing-dot" />
      <span className="w-1.5 h-1.5 rounded-full bg-espresso-900/40 typing-dot" />
      <span className="w-1.5 h-1.5 rounded-full bg-espresso-900/40 typing-dot" />
    </div>
  </div>
);

const ChatWindow = ({
  messages,
  isTyping,
  onSendMessage,
  onNewChat,
  onOpenSidebar,
  onOpenPanel,
}) => {
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  const handleSend = async (text) => {
    const value = (text ?? input).trim();
    if (!value || sending) return;
    setInput("");
    setSending(true);
    try {
      await onSendMessage(value);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-sand-50 min-w-0">
      {/* Header */}
      <header className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-sand-200 bg-white">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onOpenSidebar}
            className="lg:hidden text-espresso-900/70 hover:text-espresso-900"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="font-serif text-lg text-espresso-900 truncate">
              AI Medical Chatbot
            </h1>
            <p className="text-xs text-sage-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-sage-500 inline-block" />
              Online · Ready to assist
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenPanel}
            className="xl:hidden flex items-center gap-1.5 border border-sand-300 rounded-full px-3 py-2 text-xs font-medium text-espresso-900 hover:bg-sand-50"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onNewChat}
            className="flex items-center gap-1.5 border border-sand-300 rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-espresso-900 hover:bg-sand-50 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Chat</span>
          </button>
        </div>
      </header>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto scroll-thin px-4 sm:px-6 py-6 space-y-5"
      >
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
        {isTyping && <TypingIndicator />}
      </div>

      {/* Quick replies */}
      <div className="px-4 sm:px-6 pt-3 pb-2 flex gap-2 overflow-x-auto scroll-thin border-t border-sand-200 bg-white">
        {quickReplies.map((q) => (
          <button
            key={q}
            onClick={() => handleSend(q)}
            disabled={sending}
            className="whitespace-nowrap text-xs sm:text-sm bg-sand-100 hover:bg-sand-200 text-espresso-900 rounded-full px-4 py-2 transition-colors shrink-0 disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-2 bg-white">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your symptoms..."
            disabled={sending}
            className="flex-1 rounded-full border border-sand-200 bg-sand-50 px-5 py-3 text-sm text-espresso-900 placeholder:text-espresso-900/35 focus:outline-none focus:ring-2 focus:ring-sand-400/50 focus:border-sand-400 disabled:opacity-60"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || sending}
            className="w-12 h-12 rounded-full bg-espresso-900 text-sand-50 flex items-center justify-center hover:bg-espresso-950 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            {sending ? (
              <span className="w-4 h-4 border-2 border-sand-50/40 border-t-sand-50 rounded-full animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
        {sending && (
          <p className="text-xs text-espresso-900/40 text-center mt-2 animate-pulse">
            Sending to AI service…
          </p>
        )}
      </div>
    </div>
  );
};

export default ChatWindow;
