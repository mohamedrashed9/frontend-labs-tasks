const user = {
  fullName: "Guest User",
  username: "guest",
};

const greetingName = document.getElementById("greeting-name");
const profileInitials = document.getElementById("profile-initials");
const profileName = document.getElementById("profile-name");
const profileUsername = document.getElementById("profile-username");
const postCount = document.getElementById("post-count");
const emailResult = document.getElementById("email-result");
const feed = document.getElementById("feed");

function getFirstName(fullName) {
  return fullName.slice(0, fullName.indexOf(" "));
}

function getInitials(fullName) {
  const lastName = fullName.slice(fullName.lastIndexOf(" ") + 1);
  return (fullName.charAt(0) + lastName.charAt(0)).toUpperCase();
}

function renderProfile() {
  greetingName.textContent = getFirstName(user.fullName);
  profileInitials.textContent = getInitials(user.fullName);
  profileName.textContent = user.fullName;
  profileUsername.textContent = "@" + user.username;
}

function editName() {
  const input = prompt("Enter your full name (first and last):", user.fullName);
  if (input === null) return;

  const fullName = input.trim().replace(/\s+/g, " ");
  if (!fullName.includes(" ")) {
    alert("Please enter your first AND last name.");
    return;
  }

  user.fullName = fullName;
  renderProfile();
}

function setUsername() {
  const input = prompt("Choose a username (3-12 characters, no spaces):", user.username);
  if (input === null) return;

  const username = input.trim();
  if (username.length < 3 || username.length > 12) {
    alert("Username must be 3-12 characters.");
  } else if (username.includes(" ")) {
    alert("No spaces allowed.");
  } else {
    user.username = username;
    renderProfile();
  }
}

function checkEmail() {
  const input = prompt("Enter an email address:");
  if (input === null) return;

  const email = input.trim();
  const atIndex = email.indexOf("@");
  const domain = email.slice(atIndex + 1);
  const isValid =
    atIndex > 0 &&
    atIndex === email.lastIndexOf("@") &&
    !email.includes(" ") &&
    domain.includes(".") &&
    !domain.startsWith(".") &&
    !domain.endsWith(".");

  emailResult.textContent = isValid
    ? "Looks valid. Domain: " + domain
    : "That doesn't look like a valid email.";
  emailResult.classList.toggle("text-mint", isValid);
  emailResult.classList.toggle("text-coral", !isValid);
}

function buildPost(text) {
  const article = document.createElement("article");
  article.className = "flex gap-3 rounded-2xl bg-cloud p-4 shadow-sm";

  const avatar = document.createElement("div");
  avatar.className =
    "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-grape font-extrabold text-cloud";
  avatar.textContent = getInitials(user.fullName);

  const body = document.createElement("div");
  body.className = "min-w-0 flex-1";

  const meta = document.createElement("p");
  meta.className = "font-bold";
  meta.textContent = user.fullName + " ";

  const handle = document.createElement("span");
  handle.className = "font-normal text-mist";
  handle.textContent = "@" + user.username + " · now";
  meta.append(handle);

  const content = document.createElement("p");
  content.className = "mt-1 break-words";
  content.textContent = text;

  body.append(meta, content);
  article.append(avatar, body);
  return article;
}

function createPost() {
  const input = prompt("What's happening?");
  if (input === null) return;

  const text = input.trim();
  if (text.length === 0) {
    alert("Your post is empty!");
    return;
  }

  feed.prepend(buildPost(text));
  postCount.textContent = feed.children.length;
}

document.getElementById("edit-name-btn").addEventListener("click", editName);
document.getElementById("set-username-btn").addEventListener("click", setUsername);
document.getElementById("check-email-btn").addEventListener("click", checkEmail);
document.querySelectorAll('[data-action="create-post"]').forEach((button) => {
  button.addEventListener("click", createPost);
});
