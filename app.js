const form = document.getElementById("chatForm");
const input = document.getElementById("promptInput");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const typing = document.getElementById("typing");
const sendBtn = document.getElementById("sendBtn");
const historyEl = document.getElementById("history");
let conversation = [];
let chats = [];

function addMessage(role, content) {
  welcome.classList.add("hidden");
  const row = document.createElement("div");
  row.className = `message ${role}`;
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "assistant" ? "B" : "Y";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = content;
  row.append(avatar, bubble);
  messages.appendChild(row);
  row.scrollIntoView({ behavior: "smooth", block: "end" });
}

function updateHistory(title) {
  if (!chats.length || chats[chats.length - 1] !== title) chats.push(title.slice(0, 38));
  historyEl.innerHTML = "";
  chats.slice().reverse().forEach(item => {
    const button = document.createElement("button");
    button.className = "history-item";
    button.textContent = item;
    button.title = item;
    historyEl.appendChild(button);
  });
}

async function sendMessage(text) {
  const clean = text.trim();
  if (!clean || sendBtn.disabled) return;
  addMessage("user", clean);
  updateHistory(clean);
  conversation.push({ role: "user", content: clean });
  input.value = "";
  input.style.height = "auto";
  sendBtn.disabled = true;
  typing.classList.remove("hidden");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: conversation })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Something went wrong.");
    const answer = data.reply || "I couldn't create a reply. Please try again.";
    conversation.push({ role: "assistant", content: answer });
    addMessage("assistant", answer);
  } catch (error) {
    const message = error.message.includes("Failed to fetch")
      ? "I couldn't connect to the server. Check your internet connection and try again."
      : error.message;
    addMessage("assistant", `Sorry — ${message}`);
    conversation.pop();
  } finally {
    typing.classList.add("hidden");
    sendBtn.disabled = false;
    input.focus();
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  sendMessage(input.value);
});
input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 160)}px`;
});
input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});
document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => {
    input.value = button.dataset.prompt;
    input.focus();
  });
});
document.getElementById("newChatBtn").addEventListener("click", () => {
  conversation = [];
  messages.innerHTML = "";
  welcome.classList.remove("hidden");
  input.value = "";
  document.getElementById("sidebar").classList.remove("open");
});
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});
