async function loadResponses() {
  const response = await fetch("data.json");
  return await response.json();
}

// Function to find best match using simple fuzzy search
function findBestMatch(input, data) {
  input = input.toLowerCase();
  let bestMatch = "default";
  let highestScore = 0;

  for (let key in data) {
    let score = 0;
    const keywords = key.split(" ");
    for (let word of keywords) {
      if (input.includes(word)) score++;
    }
    if (score > highestScore) {
      highestScore = score;
      bestMatch = key;
    }
  }

  if (highestScore === 0) bestMatch = "default";
  return data[bestMatch];
}

async function main() {
  const responses = await loadResponses();
  const chatBox = document.getElementById("chat-box");
  const userInput = document.getElementById("user-input");
  const sendBtn = document.getElementById("send-btn");

  function addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.classList.add(sender === "bot" ? "bot-message" : "user-message");
    msg.textContent = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  sendBtn.addEventListener("click", () => {
    let input = userInput.value.trim();
    if (!input) return;

    addMessage(input, "user");
    userInput.value = "";

    setTimeout(() => {
      const reply = findBestMatch(input, responses);
      addMessage(reply, "bot");
    }, 500);
  });

  userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendBtn.click();
  });
}

main();
