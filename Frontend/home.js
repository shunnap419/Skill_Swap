const landingView = document.getElementById("landing-view");
const authView = document.getElementById("auth-view");
const authHeading = document.getElementById("auth-heading");
const authSubtitle = document.getElementById("auth-subtitle");
const tabRegister = document.getElementById("tab-register");
const tabLogin = document.getElementById("tab-login");
const fullNameGroup = document.getElementById("full-name-group");
const fullNameInput = document.getElementById("full-name");
const authSubmitBtn = document.getElementById("auth-submit-btn");
const authFeedback = document.getElementById("auth-feedback");

let currentMode = "login";

function showLanding() {
  authView.classList.add("d-none-view");
  landingView.classList.remove("d-none-view");
  authFeedback.classList.add("d-none-view");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function openAuth(mode) {
  landingView.classList.add("d-none-view");
  authView.classList.remove("d-none-view");
  switchAuthMode(mode);
  window.scrollTo({ top: 0, behavior: "instant" });
}

function switchAuthMode(mode) {
  currentMode = mode;
  authFeedback.classList.add("d-none-view");

  if (mode === "register") {
    tabRegister.classList.add("active");
    tabLogin.classList.remove("active");
    authHeading.textContent = "Create your account";
    authSubtitle.textContent = "Start your first skill exchange today.";
    fullNameGroup.classList.remove("d-none-view");
    fullNameInput.required = true;
    authSubmitBtn.innerHTML = "Create account &rarr;";
  } else {
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
    authHeading.textContent = "Welcome back";
    authSubtitle.textContent = "Your learning community is waiting.";
    fullNameGroup.classList.add("d-none-view");
    fullNameInput.required = false;
    authSubmitBtn.innerHTML = "Log in &rarr;";
  }
}

function handleAuthSubmit(event) {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  const fullName = fullNameInput.value.trim();

  authFeedback.classList.remove("d-none-view");
  if (currentMode === "register") {
    authFeedback.textContent = `Account ready for ${fullName} (${email}).`;
  } else {
    authFeedback.textContent = `Logged in as ${email}.`;
  }
}