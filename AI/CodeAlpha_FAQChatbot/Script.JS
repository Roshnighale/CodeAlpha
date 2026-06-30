const chatWindow = document.getElementById("chatWindow");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

function addMessage(text, sender, confidence = null) {
  const msgDiv = document.createElement("div");
  msgDiv.className = `message ${sender}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  msgDiv.appendChild(bubble);

  if (sender === "bot" && confidence !== null) {
    const conf = document.createElement("div");
    conf.className = "confidence";
    conf.textContent = `match confidence: ${(confidence * 100).toFixed(0)}%`;
    msgDiv.appendChild(conf);
  }

  chatWindow.appendChild(msgDiv);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function addTyping() {
  const msgDiv = document.createElement("div");
  msgDiv.className = "message bot";
  msgDiv.id = "typingIndicator";
  msgDiv.innerHTML = `<div class="bubble typing">typing...</div>`;
  chatWindow.appendChild(msgDiv);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById("typingIndicator");
  if (el) el.remove();
}

async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";
  addTyping();

  try {
    const res = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });
    const data = await res.json();
    removeTyping();
    addMessage(data.answer, "bot", data.confidence);
  } catch (err) {
    removeTyping();
    addMessage("Sorry, I couldn't reach the server. Is the Flask app running?", "bot");
  }
}

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});
