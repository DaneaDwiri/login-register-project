const loginSection = document.getElementById("login-section");
const registerSection = document.getElementById("register-section");
const welcomeSection = document.getElementById("welcome-section");
const messageEl = document.getElementById("message");

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = "message " + type;
}

function clearMessage() {
  messageEl.textContent = "";
  messageEl.className = "message";
}

function getUsers() {
  return JSON.parse(localStorage.getItem("kg_users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("kg_users", JSON.stringify(users));
}

// التبديل بين شاشة الدخول وإنشاء الحساب
document.getElementById("show-register").addEventListener("click", function (e) {
  e.preventDefault();
  clearMessage();
  loginSection.classList.add("hidden");
  welcomeSection.classList.add("hidden");
  registerSection.classList.remove("hidden");
});

document.getElementById("show-login").addEventListener("click", function (e) {
  e.preventDefault();
  clearMessage();
  registerSection.classList.add("hidden");
  welcomeSection.classList.add("hidden");
  loginSection.classList.remove("hidden");
});

// إنشاء حساب جديد
document.getElementById("register-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const password = document.getElementById("reg-password").value;
  const confirm = document.getElementById("reg-confirm").value;

  if (password !== confirm) {
    showMessage("Passwords do not match.", "error");
    return;
  }

  const users = getUsers();

  if (users.some(function (u) { return u.email === email; })) {
    showMessage("This email is already registered.", "error");
    return;
  }

  users.push({ name: name, email: email, password: password });
  saveUsers(users);

  showMessage("Account created successfully! You can now log in.", "success");
  document.getElementById("register-form").reset();

  setTimeout(function () {
    clearMessage();
    registerSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
  }, 1500);
});

// تسجيل الدخول
document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;

  const users = getUsers();
  const user = users.find(function (u) {
    return u.email === email && u.password === password;
  });

  if (!user) {
    showMessage("Incorrect login information.", "error");
    return;
  }

  clearMessage();
  loginSection.classList.add("hidden");
  registerSection.classList.add("hidden");
  welcomeSection.classList.remove("hidden");

  const displayName = user.name || user.email.split("@")[0];
  document.getElementById("welcome-message").textContent = "Welcome, " + displayName + "!";
});

// تسجيل الخروج
document.getElementById("logout-btn").addEventListener("click", function () {
  welcomeSection.classList.add("hidden");
  loginSection.classList.remove("hidden");
  document.getElementById("login-form").reset();
  clearMessage();
});