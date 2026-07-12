const chatWindow = document.getElementById("chatWindow");
const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const emptyState = document.getElementById("emptyState");
const clearBtn = document.getElementById("clearBtn");

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const message = messageInput.value.trim();
  if (!message) return;

  emptyState.style.display = "none";

  addMessage("user", message);
  messageInput.value = "";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: message
      })
    });

    const data = await response.json();

    if (data.reply) {
      addMessage("assistant", data.reply);
    } else {
      addMessage("assistant", data.error || "Something went wrong.");
    }

  } catch (error) {
    addMessage("assistant", "❌ Unable to connect to the server.");
    console.error(error);
  }
});

function addMessage(role, text) {
  const row = document.createElement("div");
  row.className = `message-row ${role}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  row.appendChild(bubble);
  chatWindow.appendChild(row);

  chatWindow.scrollTop = chatWindow.scrollHeight;
}

clearBtn.addEventListener("click", () => {
  chatWindow.innerHTML = "";
  chatWindow.appendChild(emptyState);
  emptyState.style.display = "block";
});