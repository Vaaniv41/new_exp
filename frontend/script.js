// IMPORTANT: This is the one line you change when you deploy.
// Locally, the backend runs on localhost:3000.
// On AWS, replace this with your EC2 instance's public URL, e.g.
// const API_URL = "http://<your-ec2-public-ip>:3000/api/messages";
const API_URL = "http://localhost:3000/api/messages";

const messageList = document.getElementById("messageList");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

// Load existing messages from the backend
async function loadMessages() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    renderMessages(data);
  } catch (err) {
    messageList.innerHTML = "<li>Could not reach backend. Is the server running?</li>";
  }
}

function renderMessages(messages) {
  messageList.innerHTML = "";
  messages.forEach((msg) => {
    const li = document.createElement("li");
    li.textContent = msg.text;
    messageList.appendChild(li);
  });
}

// Send a new message to the backend
async function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  messageInput.value = "";
  loadMessages();
}

sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

loadMessages();
