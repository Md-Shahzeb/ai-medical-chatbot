# AI Medical Chatbot — MERN + Socket.IO + n8n Webhook

## What's New
- **Send button → n8n Webhook**: Every message is POSTed to `http://localhost:5678/webhook-test/39e23e75-bf62-4539-b7f9-c79a7865043a`
- **No hardcoded history**: All sessions and messages are stored in MongoDB and loaded dynamically
- **Real-time messaging**: Socket.IO powers live updates — bot replies arrive in real-time without polling
- **Typing indicator**: Animated dots show while the webhook is processing your message
- **MongoDB storage**: Every user message and bot reply is persisted in the `messages` collection; sessions tracked in `sessions` collection

---

## Prerequisites

| Tool | Version | Notes |
|------|---------|-------|
| Node.js | v18+ | https://nodejs.org |
| MongoDB | v6+ | Run locally or use MongoDB Atlas |
| n8n | Latest | Your webhook must be running at port 5678 |

---

## Project Structure

```
project/
├── server/               ← Express + Socket.IO backend
│   ├── controllers/
│   │   ├── auth-controller.js
│   │   └── chat-controller.js   ← NEW: webhook call + DB storage
│   ├── middleware/
│   │   ├── auth-middleware.js   ← NEW: JWT protection for chat routes
│   │   ├── error-middleware.js
│   │   └── validate-middleware.js
│   ├── models/
│   │   ├── user-model.js
│   │   ├── message-model.js     ← NEW: stores every message
│   │   └── session-model.js     ← NEW: stores chat sessions
│   ├── router/
│   │   ├── auth-router.js
│   │   └── chat-router.js       ← NEW: /api/chat/* endpoints
│   ├── utils/db.js
│   ├── .env
│   ├── package.json
│   └── server.js               ← UPDATED: Socket.IO integrated
│
└── client/               ← React + Vite frontend
    ├── src/
    │   ├── api/
    │   │   ├── axios.js
    │   │   └── chat.js          ← NEW: chat API helpers
    │   ├── components/
    │   │   └── ChatWindow.jsx   ← UPDATED: spinner, no local state
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── SocketContext.jsx ← NEW: Socket.IO context
    │   └── pages/
    │       └── Chat.jsx         ← UPDATED: MongoDB + webhook + sockets
    ├── package.json
    └── vite.config.js           ← NEW: proxy /api → localhost:5000
```

---

## How to Run

### 1. Start MongoDB
```bash
# macOS/Linux (if installed locally)
mongod --dbpath /data/db

# Windows
"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe"

# Or use MongoDB Atlas — update MONGODB_URI in server/.env
```

### 2. Start n8n (your webhook server)
Make sure n8n is running and your workflow is **active** (not just test mode):
```bash
npx n8n
# or
n8n start
```
The webhook URL used: `http://localhost:5678/webhook-test/39e23e75-bf62-4539-b7f9-c79a7865043a`

> **Important**: In n8n production use, switch from `/webhook-test/` to `/webhook/` in `server/controllers/chat-controller.js`

### 3. Start the Backend
```bash
cd server
npm install
npm run dev
```
Server starts on **http://localhost:5000**

### 4. Start the Frontend
```bash
cd client
npm install
npm run dev
```
Frontend starts on **http://localhost:5173**

---

## Environment Variables

### `server/.env`
```env
MONGODB_URI=mongodb://localhost:27017/AI-medicalchatbot
JWT_SECRET_KEY=BESTWEBAPPLICATION
PORT=5000
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/auth/` | Health check |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/chat/sessions` | Get user's sessions (auth required) |
| POST | `/api/chat/sessions` | Create new session (auth required) |
| PATCH | `/api/chat/sessions/:id` | Update session metadata (auth required) |
| GET | `/api/chat/messages/:sessionId` | Get messages for session (auth required) |
| POST | `/api/chat/messages` | Send message → webhook (auth required) |

---

## Socket.IO Events

| Event | Direction | Payload | Description |
|-------|-----------|---------|-------------|
| `joinSession` | Client → Server | `sessionId` | Join real-time room |
| `leaveSession` | Client → Server | `sessionId` | Leave room |
| `typing` | Server → Client | `true/false` | Bot is processing |
| `botMessage` | Server → Client | `{id, sender, text, time}` | Bot reply |

---

## MongoDB Collections

### `messages`
```json
{
  "_id": "ObjectId",
  "sessionId": "session-xxx",
  "userId": "ObjectId",
  "sender": "user | bot",
  "text": "I have a headache...",
  "time": "ISODate"
}
```

### `sessions`
```json
{
  "_id": "ObjectId",
  "sessionId": "session-xxx",
  "userId": "ObjectId",
  "title": "Headache Consultation",
  "snippet": "I have a headache...",
  "tag": "neurology"
}
```
