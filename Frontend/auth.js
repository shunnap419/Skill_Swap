const registerTab = document.getElementById("registerTab");
const loginTab = document.getElementById("loginTab");
const formHeading = document.getElementById("formHeading");
const formSubheading = document.getElementById("formSubheading");
const nameGroup = document.getElementById("nameGroup");
const fullNameInput = document.getElementById("fullName");
const submitBtn = document.getElementById("submitBtn");
const authForm = document.getElementById("authForm");

let currentMode = "register";

function switchMode(mode) {
  currentMode = mode;

  if (mode === "register") {
    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    formHeading.textContent = "Create an account";
    formSubheading.textContent = "Start swapping skills with curious learners.";
    nameGroup.classList.remove("hidden");
    fullNameInput.required = true;
    submitBtn.innerHTML = "Create account <span>&rarr;</span>";
  } else {
    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    formHeading.textContent = "Welcome back";
    formSubheading.textContent = "Your learning community is waiting.";
    nameGroup.classList.add("hidden");
    fullNameInput.required = false;
    submitBtn.innerHTML = "Log in <span>&rarr;</span>";
  }
}

const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get("mode") === "login") {
  switchMode("login");
} else {
  switchMode("register");
}

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;

  if (currentMode === "register") {
    const name = fullNameInput.value;
    alert(`Welcome to SkillSwap, ${name}! Your account (${email}) has been created.`);
  } else {
    alert(`Welcome back! Logged in as ${email}.`);
  }

  window.location.href = "welcomePg.html";
});