const maxNoteLength = 60;
const seatLetters = "ABCDEF";
let noteCount = 1;

const greetingName = document.getElementById("greeting-name");
const avatar = document.getElementById("avatar");
const passName = document.getElementById("pass-name");
const passFrom = document.getElementById("pass-from");
const passTo = document.getElementById("pass-to");
const passSeat = document.getElementById("pass-seat");
const notesList = document.getElementById("notes");
const noteCountLabel = document.getElementById("note-count");

function ask(question, defaultValue = "") {
  const answer = prompt(question, defaultValue);
  return answer === null ? null : answer.trim();
}

function getFirstName(fullName) {
  return fullName.slice(0, fullName.indexOf(" "));
}

function getInitials(fullName) {
  const lastName = fullName.slice(fullName.lastIndexOf(" ") + 1);
  return (fullName.charAt(0) + lastName.charAt(0)).toUpperCase();
}

function getFrom(route) {
  return route.slice(0, route.indexOf("-"));
}

function getTo(route) {
  return route.slice(route.indexOf("-") + 1);
}

function isLetters(text) {
  return /^[A-Z]+$/.test(text);
}

function editName() {
  const input = ask("Enter the passenger's full name (first and last):", passName.textContent);
  if (input === null) return;

  const fullName = input.replace(/\s+/g, " ");
  if (!fullName.includes(" ")) {
    alert("Please enter your first AND last name.");
    return;
  }

  passName.textContent = fullName;
  avatar.textContent = getInitials(fullName);
  greetingName.textContent = getFirstName(fullName);
}

function setRoute() {
  const input = ask("Enter your route, like CAI-DXB:", passFrom.textContent + "-" + passTo.textContent);
  if (input === null) return;

  const route = input.replaceAll(" ", "").toUpperCase();
  const from = getFrom(route);
  const to = getTo(route);

  if (route.length !== 7 || route.indexOf("-") !== 3 || !isLetters(from) || !isLetters(to)) {
    alert("Use the format AAA-BBB, for example CAI-DXB.");
  } else if (from === to) {
    alert("Departure and arrival can't be the same airport.");
  } else {
    passFrom.textContent = from;
    passTo.textContent = to;
  }
}

function chooseSeat() {
  const input = ask("Choose your seat, like 12A (letters A-F):", passSeat.textContent);
  if (input === null) return;

  const seat = input.toUpperCase();
  const row = Number(seat.slice(0, -1));
  const letter = seat.charAt(seat.length - 1);

  if (seat.length < 2 || seat.length > 3 || !Number.isInteger(row) || row < 1) {
    alert("A seat looks like 7C or 12A.");
  } else if (!seatLetters.includes(letter)) {
    alert("The seat letter must be A, B, C, D, E or F.");
  } else {
    passSeat.textContent = row + letter;
  }
}

function buildNote(text) {
  const item = document.createElement("li");
  item.className = "flex gap-3 rounded-xl bg-mist p-3";

  const icon = document.createElement("i");
  icon.className = "fa-solid fa-note-sticky mt-1 text-sunrise";

  const content = document.createElement("span");
  content.className = "min-w-0 break-words";
  content.textContent = text;

  item.append(icon, content);
  return item;
}

function addNote() {
  const note = ask("Add a note for your trip:");
  if (note === null) return;

  if (note.length === 0) {
    alert("Your note is empty!");
  } else if (note.length > maxNoteLength) {
    alert("Too long! " + note.length + " / " + maxNoteLength + " characters.");
  } else {
    notesList.append(buildNote(note));
    noteCount = noteCount + 1;
    noteCountLabel.textContent = noteCount;
  }
}

document.getElementById("edit-name-btn").addEventListener("click", editName);
document.getElementById("set-route-btn").addEventListener("click", setRoute);
document.getElementById("choose-seat-btn").addEventListener("click", chooseSeat);
document.querySelectorAll('[data-action="add-note"]').forEach((button) => {
  button.addEventListener("click", addNote);
});
