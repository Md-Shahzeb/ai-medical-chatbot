require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PATCH"],
  },
});

const authRouter = require("./router/auth-router");
const createChatRouter = require("./router/chat-router");
const connectDb = require("./utils/db");
const errorMiddleware = require("./middleware/error-middleware");

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/chat", createChatRouter(io));

app.use(errorMiddleware);

// Socket.IO — join/leave session rooms for real-time messaging
io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("joinSession", (sessionId) => {
    socket.join(sessionId);
    console.log(`Socket ${socket.id} joined session: ${sessionId}`);
  });

  socket.on("leaveSession", (sessionId) => {
    socket.leave(sessionId);
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 5000;

connectDb().then(() => {
  server.listen(PORT, () => {
    console.log(`Server running at port: ${PORT}`);
  });
});
