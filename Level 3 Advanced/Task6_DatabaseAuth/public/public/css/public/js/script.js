const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const messageBox = document.getElementById("messageBox");
const profileDiv = document.getElementById("profile");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

// Toggle forms
showRegister.addEventListener("click", () => {
  registerForm.classList.remove("hidden");
  loginForm.classList.add("hidden");
  showRegister.classList.add("active");
  showLogin.classList.remove("active");
});
showLogin.addEventListener("click", () => {
  loginForm.classList.remove("hidden");
  registerForm.classList.add("hidden");
  showLogin.classList.add("active");
  showRegister.classList.remove("active");
});

// Register
registerForm.addEventListener("submit", async e => {
  e.preventDefault();
  const name = regName.value.trim();
  const email = regEmail.value.trim();
  const password = regPassword.value.trim();

  const res = await fetch("/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await res.json();
  messageBox.textContent = data.message || data.error;
  registerForm.reset();
});

// Login
loginForm.addEventListener("submit", async e => {
  e.preventDefault();
  const email = logEmail.value.trim();
  const password = logPassword.value.trim();

  const res = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();
  messageBox.textContent = data.message || data.error;

  if (data.token) {
    localStorage.setItem("token", data.token);
    loadProfile();
  }
});

// Load Profile
async function loadProfile() {
  const token = localStorage.getItem("token");
  if (!token) return;
  const res = await fetch("/api/profile", {
    headers: { Authorization: token },
  });
  const user = await res.json();
  profileDiv.classList.remove("hidden");
  profileDiv.innerHTML = `
    <h3>Welcome, ${user.name}</h3>
    <p>Email: ${user.email}</p>
    <button onclick="logout()">Logout</button>
  `;
}

// Logout
function logout() {
  localStorage.removeItem("token");
  profileDiv.classList.add("hidden");
  messageBox.textContent = "Logged out successfully";
}
