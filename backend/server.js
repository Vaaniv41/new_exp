// Simple backend server using Express
// Run locally with: npm install, then node server.js
// Later, this same file is what you'd copy onto an EC2 instance.

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Allow the frontend (running on a different origin) to call this API
app.use(cors());
app.use(express.json());

// In-memory "database" just for this example (resets on restart)
let messages = [
  { id: 1, text: "Hello from the backend!" }
];

// GET /api/messages -> returns all messages
app.get("/api/messages", (req, res) => {
  res.json(messages);
});

// POST /api/messages -> adds a new message
app.post("/api/messages", (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "text is required" });
  }
  const newMessage = { id: messages.length + 1, text };
  messages.push(newMessage);
  res.status(201).json(newMessage);
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
