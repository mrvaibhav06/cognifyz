const app = document.getElementById("app");
let userData = null;

/* ---------------- ROUTING ---------------- */

window.addEventListener("hashchange", router);
window.addEventListener("load", router);

function router() {
  const route = location.hash || "#/";
  if (route === "#/") homePage();
  else if (route === "#/register") registerPage();
  else if (route === "#/profile") profilePage();
}

/* ---------------- PAGES ---------------- */

function homePage() {
  app.innerHTML = `
    <div class="container">
      <h2>Home</h2>
      <p>Welcome to Task 4 Demo</p>
    </div>
  `;
}

function registerPage() {
  app.innerHTML = `
    <div class="container">
      <h2>Register</h2>

      <input type="text" id="username" placeholder="Username" />
      <div id="userError" class="error"></div>

      <input type="password" id="password" placeholder="Password" />
      <div id="passError" class="error"></div>

      <button onclick="handleRegister()">Register</button>
    </div>
  `;
}

function profilePage() {
  if (!userData) {
    app.innerHTML = `
      <div class="container">
        <p class="error">Please register first!</p>
      </div>
    `;
    return;
  }

  app.innerHTML = `
    <div class="container">
      <h2>Profile</h2>
      <p><strong>Username:</strong> ${userData.username}</p>
      <p class="success">Registration Successful 🎉</p>
    </div>
  `;
}

/* ---------------- VALIDATION & DOM ---------------- */

function handleRegister() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  let valid = true;

  // Username validation
  if (username.length < 3) {
    document.getElementById("userError").innerText =
      "Username must be at least 3 characters";
    valid = false;
  } else {
    document.getElementById("userError").innerText = "";
  }

  // Password strength validation
  const strongPassword =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!strongPassword.test(password)) {
    document.getElementById("passError").innerText =
      "Password must be 8+ chars, include uppercase, number & symbol";
    valid = false;
  } else {
    document.getElementById("passError").innerText = "";
  }

  if (valid) {
    userData = { username };
    location.hash = "#/profile";
  }
}
