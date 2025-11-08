// SPA Navigation
const links = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const goToForm = document.getElementById("goToForm");

links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = link.getAttribute("href").substring(1);
    pages.forEach(page => page.classList.remove("active"));
    document.getElementById(target).classList.add("active");
    links.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});

goToForm.addEventListener("click", () => {
  pages.forEach(p => p.classList.remove("active"));
  document.getElementById("register").classList.add("active");
});

// Form Validation
const form = document.getElementById("registerForm");
const successMsg = document.getElementById("successMessage");

form.addEventListener("submit", e => {
  e.preventDefault();
  let isValid = true;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirm = document.getElementById("confirmPassword");
  const errors = document.querySelectorAll(".error");

  errors.forEach(err => (err.textContent = ""));

  // Name validation
  if (name.value.trim().length < 3) {
    setError(name, "Name must be at least 3 characters long");
    isValid = false;
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email.value.trim())) {
    setError(email, "Enter a valid email address");
    isValid = false;
  }

  // Password validation
  if (password.value.length < 6) {
    setError(password, "Password must be at least 6 characters long");
    isValid = false;
  }

  if (password.value !== confirm.value) {
    setError(confirm, "Passwords do not match");
    isValid = false;
  }

  if (isValid) {
    form.reset();
    successMsg.classList.remove("hidden");
    setTimeout(() => successMsg.classList.add("hidden"), 4000);
  }
});

function setError(input, message) {
  const error = input.parentElement.querySelector(".error");
  error.textContent = message;
}

// Password Strength Indicator
const passwordInput = document.getElementById("password");
const strength = document.getElementById("strength");

passwordInput.addEventListener("input", () => {
  const val = passwordInput.value;
  let strengthValue = 0;

  if (val.match(/[a-z]+/)) strengthValue += 1;
  if (val.match(/[A-Z]+/)) strengthValue += 1;
  if (val.match(/[0-9]+/)) strengthValue += 1;
  if (val.match(/[$@#&!]+/)) strengthValue += 1;

  switch (strengthValue) {
    case 0:
      strength.style.width = "0%";
      break;
    case 1:
      strength.style.width = "25%";
      strength.style.background = "red";
      break;
    case 2:
      strength.style.width = "50%";
      strength.style.background = "orange";
      break;
    case 3:
      strength.style.width = "75%";
      strength.style.background = "yellowgreen";
      break;
    case 4:
      strength.style.width = "100%";
      strength.style.background = "green";
      break;
  }
});
