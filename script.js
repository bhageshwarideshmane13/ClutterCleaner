// On page load, check login status
window.onload = function () {
  const name = localStorage.getItem('name');
  if (name) {
    showMainApp(name);
  } else {
    document.getElementById('loginPage').classList.remove('hidden');
  }
};

// Login handler
function handleLogin() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!name || !email) {
    showToast("Please enter your name and email.");
    return;
  }

  localStorage.setItem('name', name);
  localStorage.setItem('email', email);
  showMainApp(name);
}

// Show the main application
function showMainApp(name) {
  document.getElementById('loginPage').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
  document.getElementById('welcomeMessage').innerText = `👋 Welcome, ${name}`;
}

// Logout handler
function handleLogout() {
  localStorage.clear();
  location.reload();
}

// Simplify Text
function simplifyText() {
  const input = document.getElementById('inputText').value;

  if (!input.trim()) {
    showToast("Please enter some text.");
    return;
  }

  // Step 1: Remove special characters (except periods and spaces), normalize spaces
  let cleaned = input
    .replace(/[^\w\s.]/g, '')         // Remove special characters except periods
    .replace(/\s+/g, ' ')             // Normalize multiple spaces to single space
    .trim();

  // Step 2: Remove repeated words
  let prev;
  do {
    prev = cleaned;
    cleaned = cleaned.replace(/\b(\w+)(\s+\1\b)+/gi, '$1');
  } while (cleaned !== prev);

  // Step 3: Remove filler words
  cleaned = cleaned.replace(/\b(u+h*m*|u+m+|y+a+|like|you know|so+)\b/gi, '');

  // Step 4: Normalize spaces again after filler removal
  cleaned = cleaned.replace(/\s+/g, ' ').trim();

  // Step 5: Output the result
  document.getElementById('outputText').value = cleaned || "No simplification needed.";
  showToast("✔ Simplified!");
}

// Voice input using Web Speech API
function startListening() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showToast("❌ Voice recognition not supported.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  showToast("🎤 Listening...");

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    document.getElementById('inputText').value = transcript;
    showToast("📝 Transcribed!");
  };

  recognition.onerror = (event) => {
    showToast(`⚠️ Error: ${event.error}`);
  };

  recognition.onend = () => {
    showToast("🎤 Done listening");
  };

  recognition.start();
}

// Show a temporary toast notification
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.className = "show";
  setTimeout(() => {
    toast.className = toast.className.replace("show", "");
  }, 3000);
}

// Show thank-you page
function showThankYou() {
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('thankYouPage').classList.remove('hidden');
}

// Go back to main page
function goToMain() {
  document.getElementById('thankYouPage').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
}
