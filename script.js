// Socket.IO Connection
const socket = io("http://localhost:5000")

// DOM Elements
const messageLog = document.getElementById("message-log")
const chatForm = document.getElementById("chat-form")
const messageInput = document.getElementById("message-input")
const statusIndicator = document.querySelector(".status-indicator")
const themeToggle = document.getElementById("theme-toggle")
const micButton = document.getElementById("mic-button")
const ttsButton = document.getElementById("tts-button")
const clearChatButton = document.getElementById("clear-chat")
const speechToggleButton = document.getElementById("speech-toggle")
const notification = document.getElementById("notification")

// Theme Management
const THEME_STORAGE_KEY = "chatAppTheme"
const DARK_THEME = "dark"
const LIGHT_THEME = "light"

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
  const initialTheme = savedTheme || (prefersDark ? DARK_THEME : LIGHT_THEME)

  setTheme(initialTheme)
}

function setTheme(theme) {
  if (theme === LIGHT_THEME) {
    document.body.classList.add("light-mode")
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>'
  } else {
    document.body.classList.remove("light-mode")
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>'
  }
  localStorage.setItem(THEME_STORAGE_KEY, theme)
}

function toggleTheme() {
  const currentTheme = document.body.classList.contains("light-mode")
    ? LIGHT_THEME
    : DARK_THEME
  const newTheme = currentTheme === LIGHT_THEME ? DARK_THEME : LIGHT_THEME
  setTheme(newTheme)
}

// Speech Recognition Setup
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition
let recognition = null
let isListening = false

function initSpeechRecognition() {
  if (!SpeechRecognition) {
    showNotification("Speech Recognition not supported in your browser", "error")
    return false
  }

  recognition = new SpeechRecognition()
  recognition.continuous = false
  recognition.interimResults = false
  recognition.lang = "en-US"

  recognition.onstart = () => {
    isListening = true
    micButton.classList.add("recording")
    showNotification("Listening...", "success")
  }

  recognition.onend = () => {
    isListening = false
    micButton.classList.remove("recording")
  }

  recognition.onresult = (event) => {
    let transcript = ""
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript
    }
    messageInput.value = transcript
    messageInput.focus()
  }

  recognition.onerror = (event) => {
    showNotification(`Speech recognition error: ${event.error}`, "error")
    micButton.classList.remove("recording")
  }

  return true
}

function toggleSpeechRecognition() {
  if (!recognition && !initSpeechRecognition()) {
    return
  }

  if (isListening) {
    recognition.stop()
  } else {
    messageInput.value = ""
    recognition.start()
  }
}

// Text-to-Speech Functions
function speakMessage(text) {
  if ("speechSynthesis" in window) {
    // Cancel any ongoing speech
    speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 1
    utterance.pitch = 1
    utterance.volume = 1
    utterance.lang = "en-US"

    utterance.onend = () => {
      showNotification("Message read complete", "success")
    }

    utterance.onerror = (event) => {
      showNotification(`Speech synthesis error: ${event.error}`, "error")
    }

    speechSynthesis.speak(utterance)
  } else {
    showNotification("Text-to-Speech not supported in your browser", "error")
  }
}

// Notification System
function showNotification(message, type = "info") {
  notification.textContent = message
  notification.className = `notification ${type}`
  notification.classList.remove("hidden")

  setTimeout(() => {
    notification.classList.add("hidden")
  }, 3000)
}

// Connection status handling
socket.on("connect", () => {
  console.log("Connected to server")
  statusIndicator.style.background = "#22c55e"
})

socket.on("disconnect", () => {
  console.log("Disconnected from server")
  statusIndicator.style.background = "#ef4444"
})

// Send message
chatForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const message = messageInput.value.trim()

  if (message) {
    // Emit message to server
    socket.emit("chat message", message)

    // Display sent message locally
    appendMessage(message, "sent")

    // Clear input field
    messageInput.value = ""
    messageInput.focus()
  }
})

// Receive message from server
socket.on("chat message", (msg) => {
  appendMessage(msg, "received")
})

// Helper function to append messages to the log
function appendMessage(text, type) {
  const li = document.createElement("li")
  li.classList.add("message", type)

  // Message container
  const messageContent = document.createElement("div")
  messageContent.classList.add("message-content")

  // Message text
  const messageText = document.createElement("span")
  messageText.classList.add("message-text")
  messageText.textContent = text
  messageContent.appendChild(messageText)

  // Read button for received messages
  if (type === "received") {
    const readBtn = document.createElement("button")
    readBtn.classList.add("read-btn")
    readBtn.innerHTML = '<i class="fas fa-volume-up"></i>'
    readBtn.title = "Read this message"
    readBtn.onclick = (e) => {
      e.preventDefault()
      speakMessage(text)
    }
    messageContent.appendChild(readBtn)
  }

  li.appendChild(messageContent)

  // Timestamp
  const timestamp = document.createElement("span")
  timestamp.classList.add("timestamp")
  timestamp.textContent = formatTime(new Date())
  li.appendChild(timestamp)

  // Append to message log
  messageLog.appendChild(li)

  // Auto-scroll to bottom
  scrollToBottom()
}

// Scroll to the bottom of the message log
function scrollToBottom() {
  messageLog.scrollTop = messageLog.scrollHeight
}

// Format time for message timestamps
function formatTime(date) {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })
}

// Clear chat history
function clearChat() {
  if (confirm("Are you sure you want to clear the chat history?")) {
    messageLog.innerHTML = ""
    showNotification("Chat cleared", "success")
  }
}

// Event Listeners
themeToggle.addEventListener("click", toggleTheme)
micButton.addEventListener("click", toggleSpeechRecognition)
ttsButton.addEventListener("click", () => {
  const text = messageInput.value.trim()
  if (text) {
    speakMessage(text)
  } else {
    showNotification("Please type a message first", "error")
  }
})
clearChatButton.addEventListener("click", clearChat)

// Detect speech recognition support in header
speechToggleButton.addEventListener("click", () => {
  if (!SpeechRecognition) {
    showNotification("Speech Recognition not supported", "error")
    return
  }
  speechToggleButton.classList.toggle("active")
  showNotification(
    speechToggleButton.classList.contains("active")
      ? "Speech recognition enabled"
      : "Speech recognition disabled",
    "success"
  )
})

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  initTheme()
  initSpeechRecognition()
})
