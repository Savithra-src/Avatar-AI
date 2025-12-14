async function sendMessage() {
  const input = document.getElementById("userInput").value;

  // Simulated AI Response (replace with OpenAI + HeyGen API)
  document.getElementById("avatar").innerText =
    "Avatar speaking live: " + input;
}
