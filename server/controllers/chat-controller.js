const Message = require("../models/message-model");
const Session = require("../models/session-model");
const axios = require("axios");

const WEBHOOK_URL =
  "http://localhost:5678/webhook-test/39e23e75-bf62-4539-b7f9-c79a7865043a";

// Get all sessions for a user
const getSessions = async (req, res) => {
  try {
    const userId = req.user.userId;
    const sessions = await Session.find({ userId }).sort({ updatedAt: -1 });
    res.status(200).json({ sessions });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch sessions" });
  }
};

// Create a new session
const createSession = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { sessionId, title, tag } = req.body;

    const session = await Session.create({ sessionId, userId, title, tag });
    res.status(201).json({ session });
  } catch (error) {
    res.status(500).json({ message: "Failed to create session" });
  }
};

// Update session metadata
const updateSession = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { title, snippet, tag } = req.body;
    const session = await Session.findOneAndUpdate(
      { sessionId },
      { title, snippet, tag },
      { new: true }
    );
    res.status(200).json({ session });
  } catch (error) {
    res.status(500).json({ message: "Failed to update session" });
  }
};

// Get messages for a session
const getMessages = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const messages = await Message.find({ sessionId }).sort({ time: 1 });
    res.status(200).json({ messages });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch messages" });
  }
};

// Send a message to the webhook and store both user + bot messages
const sendMessage = async (req, res, io) => {
  try {
    const userId = req.user.userId;
    const { sessionId, text, isFirstUserMessage, currentTitle } = req.body;

    // 1. Save user message to MongoDB
    const userMsg = await Message.create({
      sessionId,
      userId,
      sender: "user",
      text,
      time: new Date(),
    });

    // 2. Emit typing indicator via socket
    io.to(sessionId).emit("typing", true);

    // 3. Call the n8n webhook
    let botText =
      "I'm sorry, I couldn't reach the AI service right now. Please try again.";
    try {
      const webhookRes = await axios.post(
        WEBHOOK_URL,
        { message: text, sessionId, userId },
        { timeout: 15000 }
      );
      // Accept text from various response shapes
      const data = webhookRes.data;
      botText =
        (typeof data === "string" ? data : null) ||
        data?.reply ||
        data?.text ||
        data?.message ||
        data?.output ||
        (Array.isArray(data) && data[0]?.text) ||
        botText;
    } catch (webhookErr) {
      console.error("Webhook error:", webhookErr.message);
    }

    // 4. Save bot reply to MongoDB
    const botMsg = await Message.create({
      sessionId,
      userId,
      sender: "bot",
      text: botText,
      time: new Date(),
    });

    // 5. Update session metadata
    const updateData = { snippet: text.slice(0, 60) + (text.length > 60 ? "..." : "") };
    if (isFirstUserMessage) {
      updateData.title =
        currentTitle && currentTitle !== "New Consultation"
          ? currentTitle
          : text.length > 28
          ? text.slice(0, 28) + "..."
          : text;
    }
    await Session.findOneAndUpdate({ sessionId }, updateData);

    // 6. Stop typing indicator
    io.to(sessionId).emit("typing", false);

    // 7. Emit bot reply to everyone in the room
    io.to(sessionId).emit("botMessage", {
      id: botMsg._id.toString(),
      sender: "bot",
      text: botText,
      time: botMsg.time,
    });

    res.status(200).json({
      userMessage: {
        id: userMsg._id.toString(),
        sender: "user",
        text,
        time: userMsg.time,
      },
      botMessage: {
        id: botMsg._id.toString(),
        sender: "bot",
        text: botText,
        time: botMsg.time,
      },
    });
  } catch (error) {
    console.error("sendMessage error:", error);
    res.status(500).json({ message: "Failed to send message" });
  }
};

module.exports = { getSessions, createSession, updateSession, getMessages, sendMessage };
