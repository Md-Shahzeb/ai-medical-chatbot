const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chat-controller");
const authMiddleware = require("../middleware/auth-middleware");

// Inject io instance so chat controller can emit events
const createChatRouter = (io) => {
  router.use(authMiddleware);

  router.get("/sessions", chatController.getSessions);
  router.post("/sessions", chatController.createSession);
  router.patch("/sessions/:sessionId", chatController.updateSession);
  router.get("/messages/:sessionId", chatController.getMessages);
  router.post("/messages", (req, res) => chatController.sendMessage(req, res, io));

  return router;
};

module.exports = createChatRouter;
