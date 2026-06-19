import { useEffect, useRef, useState, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import RightPanel from "../components/RightPanel";
import { io } from "socket.io-client";
import {
  fetchSessions,
  createSession,
  fetchMessages,
  sendMessage,
  updateSession,
} from "../api/chat";

const greeting = () => ({
  id: `m-${Date.now()}`,
  sender: "bot",
  text: "Hello! I'm your AI Medical Assistant. Please describe your symptoms and I'll help with recommendations.",
  time: new Date(),
});

const makeNewSessionId = () => `session-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const Chat = () => {
  const { user, logout } = useAuth();
  const socketRef = useRef(null);

  const [sessions, setSessions] = useState([]);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [messages, setMessages] = useState([greeting()]);
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTag, setActiveTag] = useState("default");

  // ── Socket.IO setup ──────────────────────────────────────────────────────
  useEffect(() => {
    const socket = io("http://localhost:5000", { transports: ["websocket"] });
    socketRef.current = socket;

    socket.on("typing", (val) => setIsTyping(val));

    socket.on("botMessage", (msg) => {
      setMessages((prev) => [
        ...prev,
        { ...msg, time: new Date(msg.time) },
      ]);
    });

    return () => socket.disconnect();
  }, []);

  // ── Join / leave socket room when active session changes ─────────────────
  useEffect(() => {
    const socket = socketRef.current;
    if (!socket || !activeSessionId) return;

    socket.emit("joinSession", activeSessionId);
    return () => socket.emit("leaveSession", activeSessionId);
  }, [activeSessionId]);

  // ── Load sessions from MongoDB ───────────────────────────────────────────
  useEffect(() => {
    const loadSessions = async () => {
      try {
        const res = await fetchSessions();
        const fetched = res.data.sessions || [];
        if (fetched.length > 0) {
          setSessions(fetched.map((s) => ({ ...s, id: s.sessionId })));
          setActiveSessionId(fetched[0].sessionId);
        } else {
          await handleNewConsultation(true);
        }
      } catch (err) {
        console.error("Load sessions error:", err);
        // Fallback: create a local-only session so the UI isn't blank
        const localId = makeNewSessionId();
        setSessions([{ id: localId, sessionId: localId, title: "New Consultation", tag: "default" }]);
        setActiveSessionId(localId);
      } finally {
        setLoading(false);
      }
    };
    loadSessions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Load messages when active session changes ────────────────────────────
  useEffect(() => {
    if (!activeSessionId) return;
    const load = async () => {
      try {
        const res = await fetchMessages(activeSessionId);
        const msgs = res.data.messages || [];
        if (msgs.length === 0) {
          setMessages([greeting()]);
        } else {
          setMessages(
            msgs.map((m) => ({
              id: m._id,
              sender: m.sender,
              text: m.text,
              time: new Date(m.time),
            }))
          );
        }
      } catch {
        setMessages([greeting()]);
      }
    };
    load();
  }, [activeSessionId]);

  // ── Derive active session object ─────────────────────────────────────────
  const activeSession = sessions.find((s) => (s.sessionId || s.id) === activeSessionId);

  // ── New consultation ─────────────────────────────────────────────────────
  const handleNewConsultation = useCallback(async (silent = false) => {
    const sessionId = makeNewSessionId();
    try {
      await createSession({ sessionId, title: "New Consultation", tag: "default" });
    } catch {
      // If server is down, still allow local session
    }
    const newSession = {
      id: sessionId,
      sessionId,
      title: "New Consultation",
      snippet: "Start describing your symptoms...",
      tag: "default",
    };
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(sessionId);
    setMessages([greeting()]);
    setActiveTag("default");
    if (!silent) setSidebarOpen(false);
  }, []);

  // ── Select session ───────────────────────────────────────────────────────
  const handleSelectSession = (id) => {
    setActiveSessionId(id);
    setSidebarOpen(false);
  };

  // ── Send message → webhook ───────────────────────────────────────────────
  const handleSendMessage = async (text) => {
    if (!activeSessionId) return;

    const isFirstUserMessage = !messages.some((m) => m.sender === "user");

    const userMessage = {
      id: `m-${Date.now()}`,
      sender: "user",
      text,
      time: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    // Optimistically update sidebar snippet
    setSessions((prev) =>
      prev.map((s) =>
        (s.sessionId || s.id) === activeSessionId
          ? {
              ...s,
              snippet: text.length > 36 ? text.slice(0, 36) + "..." : text,
              title: isFirstUserMessage
                ? text.length > 28 ? text.slice(0, 28) + "..." : text
                : s.title,
            }
          : s
      )
    );

    try {
      const res = await sendMessage({
        sessionId: activeSessionId,
        text,
        isFirstUserMessage,
        currentTitle: activeSession?.title,
      });

      // botMessage is also emitted via socket, but use HTTP response as fallback
      // if socket hasn't delivered it yet
      setIsTyping(false);

      if (res.data.botMessage) {
        const bot = res.data.botMessage;
        setMessages((prev) => {
          // Avoid duplicate if socket already delivered it
          if (prev.find((m) => m.id === bot.id)) return prev;
          return [...prev, { id: bot.id, sender: "bot", text: bot.text, time: new Date(bot.time) }];
        });
      }

      // Update tag based on keywords (simple heuristic)
      const lower = text.toLowerCase();
      let tag = "default";
      if (/heart|chest|blood pressure|cardiac/.test(lower)) tag = "cardiology";
      else if (/skin|rash|itch|derma/.test(lower)) tag = "dermatology";
      else if (/mental|anxiety|depress|stress|sleep/.test(lower)) tag = "mental-health";
      else if (/bone|joint|muscle|back|spine/.test(lower)) tag = "orthopedics";
      else if (/stomach|gut|digest|nausea|vomit/.test(lower)) tag = "gastroenterology";

      setActiveTag(tag);
      setSessions((prev) =>
        prev.map((s) =>
          (s.sessionId || s.id) === activeSessionId ? { ...s, tag } : s
        )
      );
    } catch (err) {
      console.error("Send message error:", err);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `m-err-${Date.now()}`,
          sender: "bot",
          text: "Sorry, I couldn't connect to the AI service. Please check that the webhook server is running and try again.",
          time: new Date(),
        },
      ]);
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-sand-50">
        <p className="text-espresso-900/50 text-sm animate-pulse">Loading your consultations…</p>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-sand-50">
      <Sidebar
        sessions={sessions}
        activeSessionId={activeSessionId}
        onSelectSession={handleSelectSession}
        onNewConsultation={() => handleNewConsultation()}
        user={user}
        onLogout={logout}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <ChatWindow
        messages={messages}
        isTyping={isTyping}
        onSendMessage={handleSendMessage}
        onNewChat={() => handleNewConsultation()}
        onOpenSidebar={() => setSidebarOpen(true)}
        onOpenPanel={() => setPanelOpen(true)}
      />

      <RightPanel
        tag={activeTag}
        isOpen={panelOpen}
        onClose={() => setPanelOpen(false)}
      />
    </div>
  );
};

export default Chat;
