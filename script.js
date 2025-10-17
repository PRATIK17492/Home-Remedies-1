// TAB SWITCHING FOR LOGIN/REGISTER
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

loginTab.addEventListener("click", () => {
  loginForm.style.display = "block";
  registerForm.style.display = "none";
  loginTab.style.background = "#05a14a";
  loginTab.style.color = "white";
  registerTab.style.background = "#e6ffe6";
  registerTab.style.color = "black";
});

registerTab.addEventListener("click", () => {
  loginForm.style.display = "none";
  registerForm.style.display = "block";
  registerTab.style.background = "#05a14a";
  registerTab.style.color = "white";
  loginTab.style.background = "#e6ffe6";
  loginTab.style.color = "black";
});

// REGISTER USER
function registerUser() {
  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value.trim();

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find(u => u.email === email)) {
    alert("User already exists");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("✅ Registered successfully! Please login now.");
  registerForm.style.display = "none";
  loginForm.style.display = "block";
}

// LOGIN USER
function loginUser() {
  const name = document.getElementById("loginName").value.trim();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Invalid login credentials!");
    return;
  }

  localStorage.setItem("loggedInUser", JSON.stringify(user));
  document.getElementById("auth-page").style.display = "none";
  document.getElementById("main-page").style.display = "block";
  document.getElementById("usernameDisplay").innerText = `Welcome, ${user.name}`;
}

// LOGOUT
function logoutUser() {
  localStorage.removeItem("loggedInUser");
  document.getElementById("auth-page").style.display = "block";
  document.getElementById("main-page").style.display = "none";
}

// PAGE SHOWERS
function showHome() {
  hideAll();
  document.getElementById("home-section").style.display = "block";
}

function showHistory() {
  hideAll();
  document.getElementById("history-section").style.display = "block";
  loadHistory();
}

function showAlphabetical() {
  hideAll();
  document.getElementById("alphabetical-section").style.display = "block";
  showAlphabeticalList();
}

function showUsers() {
  hideAll();
  document.getElementById("users-section").style.display = "block";
  loadUsers();
}

function showChangePassword() {
  hideAll();
  document.getElementById("password-section").style.display = "block";
}

function hideAll() {
  document.querySelectorAll("#content > div").forEach(div => div.style.display = "none");
}

// SEARCH REMEDIES
let history = JSON.parse(localStorage.getItem("history")) || [];

function searchRemedy() {
  const input = document.getElementById("searchInput").value.toLowerCase().trim();
  const resultsDiv = document.getElementById("searchResults");
  resultsDiv.innerHTML = "";

  const remedy = remedies[input] || remedies[Object.keys(remedies).find(k => k.includes(input))];
  if (remedy) {
    const card = document.createElement("div");
    card.className = "remedy-card";
    card.innerHTML = `
      <h3>${remedy.title}</h3>
      <p><strong>Description:</strong> ${remedy.description}</p>
      <p><strong>Symptoms:</strong> ${remedy.symptoms}</p>
      <p><strong>Remedies:</strong> <ul>${remedy.remedies.map(r=>`<li>${r}</li>`).join("")}</ul></p>
      <p><strong>First Aid:</strong> <ul>${remedy.firstAid.map(f=>`<li>${f}</li>`).join("")}</ul></p>
    `;
    resultsDiv.appendChild(card);
    history.push(remedy.title);
    localStorage.setItem("history", JSON.stringify(history));
  } else {
    resultsDiv.innerHTML = `<p>❌ No remedies found for "${input}"</p>`;
  }
}

// HISTORY FUNCTIONS
function loadHistory() {
  const list = document.getElementById("historyList");
  list.innerHTML = "";
  history.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function clearHistory() {
  localStorage.removeItem("history");
  history = [];
  loadHistory();
}

function searchHistory() {
  const query = document.getElementById("historySearch").value.toLowerCase();
  const list = document.getElementById("historyList");
  list.querySelectorAll("li").forEach(li => {
    li.style.display = li.textContent.toLowerCase().includes(query) ? "block" : "none";
  });
}

// ALPHABETICAL LIST
function showAlphabeticalList() {
  const container = document.getElementById("alphabeticalList");
  container.innerHTML = "";
  const keys = Object.keys(remedies).sort();
  keys.forEach(k => {
    const div = document.createElement("div");
    div.className = "remedy-card";
    div.textContent = remedies[k].title;
    container.appendChild(div);
  });
}

function filterAlphabetical() {
  const query = document.getElementById("alphaSearch").value.toLowerCase();
  const container = document.getElementById("alphabeticalList");
  container.querySelectorAll(".remedy-card").forEach(div => {
    div.style.display = div.textContent.toLowerCase().includes(query) ? "block" : "none";
  });
}

// USERS LIST
function loadUsers() {
  const list = document.getElementById("registeredList");
  list.innerHTML = "";
  const users = JSON.parse(localStorage.getItem("users")) || [];
  users.forEach(u => {
    const li = document.createElement("li");
    li.textContent = `${u.name} — ${u.email}`;
    list.appendChild(li);
  });
}

// CHANGE PASSWORD
function changePassword() {
  const oldPass = document.getElementById("oldPassword").value;
  const newPass = document.getElementById("newPassword").value;
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  const index = users.findIndex(u => u.email === user.email);

  if (users[index].password === oldPass) {
    users[index].password = newPass;
    localStorage.setItem("users", JSON.stringify(users));
    alert("✅ Password changed successfully!");
  } else {
    alert("❌ Old password is incorrect!");
  }
}
