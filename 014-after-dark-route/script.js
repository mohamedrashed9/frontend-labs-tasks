// After Dark Route
let exhibits = [
  {
    name: "The Blue Room",
    type: "Modern art",
    minutes: 18,
    note: "Quiet light installations",
  },
  {
    name: "Ancient Maps",
    type: "History",
    minutes: 32,
    note: "Routes from another world",
  },
  {
    name: "Sound Garden",
    type: "Interactive",
    minutes: 24,
    note: "Wear the headphones",
  },
  {
    name: "The Long Table",
    type: "Design",
    minutes: 41,
    note: "Objects made for gathering",
  },
];

/** Asks a question with prompt and returns the trimmed answer, or null if cancelled. */
function ask(question) {
  const answer = prompt(question);
  return answer === null ? null : answer.trim();
}

/** Escapes text typed by the visitor so it is shown as text, not as HTML. */
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Shows a short status message above the exhibit cards. */
function showMessage(text) {
  const message = document.getElementById("message");
  message.innerHTML = escapeHtml(text);
  message.style.display = "block";
}

/** Adds up the visit minutes of every stop with a for loop. */
function getTotalMinutes() {
  let total = 0;
  for (let i = 0; i < exhibits.length; i++) {
    total = total + exhibits[i].minutes;
  }
  return total;
}

/** Updates the stop count and the estimated time in the summary panel. */
function updateSummary() {
  document.getElementById("stopCount").innerHTML = exhibits.length;
  document.getElementById("totalTime").innerHTML = getTotalMinutes() + " min";
}

/** Builds the HTML for one exhibit card; the number is padded to two digits (01, 02...). */
function buildExhibitCard(exhibit, index) {
  const number = String(index + 1).padStart(2, "0");

  return `
    <article class="flex flex-col border border-line bg-panel p-5 transition hover:border-lime">
      <div class="flex items-start justify-between gap-3">
        <span class="font-mono text-xs text-meta">${number}</span>
        <i class="fa-solid fa-arrow-up-right-from-square text-lg text-sky" aria-hidden="true"></i>
      </div>
      <h3 class="mt-8 text-2xl font-bold break-words">${escapeHtml(exhibit.name)}</h3>
      <p class="mt-1 font-mono text-xs tracking-widest text-lime uppercase">${escapeHtml(exhibit.type)}</p>
      <p class="mt-4 text-sm text-muted">${escapeHtml(exhibit.note)}</p>
      <div class="mt-auto pt-5">
        <p class="border-t border-meta/60 pt-4 font-mono text-xs text-meta">
          <i class="fa-regular fa-clock mr-2" aria-hidden="true"></i>${exhibit.minutes} minutes
        </p>
      </div>
    </article>`;
}

/** Draws one card per exhibit with a for loop and innerHTML, then refreshes the summary. */
function renderExhibits() {
  const list = document.getElementById("exhibitList");
  let cards = "";

  for (let i = 0; i < exhibits.length; i++) {
    cards += buildExhibitCard(exhibits[i], i);
  }

  list.innerHTML =
    cards || `<p class="border border-dashed border-line p-6 text-center text-sm text-muted sm:col-span-2">No stops yet. Add one to start your route.</p>`;
  updateSummary();
}

/** Sorts the route from the shortest visit to the longest. */
function sortExhibits() {
  exhibits.sort((a, b) => a.minutes - b.minutes);
  showMessage("Route sorted from shortest visit to longest.");
  renderExhibits();
}

/** Flips the order of the route. */
function reverseRoute() {
  exhibits.reverse();
  showMessage("Route direction reversed.");
  renderExhibits();
}

/** Asks for a new exhibition with prompt and inserts it at the chosen position with splice. */
function addExhibit() {
  const name = ask("Name the new exhibition:");
  if (name === null) return;
  if (name === "") {
    alert("The exhibition needs a name.");
    return;
  }

  const minutesAnswer = ask("How many minutes should visitors spend there?");
  if (minutesAnswer === null) return;
  const minutes = Number(minutesAnswer);
  if (!Number.isInteger(minutes) || minutes <= 0) {
    alert("Enter a whole number greater than zero.");
    return;
  }

  const type = ask("What is its type? (Art, History, Design...)");
  if (type === null) return;
  if (type === "") {
    alert("The exhibition needs a type.");
    return;
  }

  const note = ask("Add a short note for visitors (optional):");
  if (note === null) return;

  const newExhibit = {
    name: name,
    type: type,
    minutes: minutes,
    note: note || "A new stop for tonight",
  };

  const positionAnswer = ask("Insert it at which number? (1 = first, empty = last)");
  if (positionAnswer === null) return;
  let index = Number(positionAnswer) - 1;
  if (positionAnswer === "" || !Number.isInteger(index) || index < 0 || index > exhibits.length) {
    index = exhibits.length;
  }

  exhibits.splice(index, 0, newExhibit);
  showMessage(newExhibit.name + " added to the route as stop " + (index + 1) + ".");
  renderExhibits();
}

/** Asks for a stop number with prompt and removes that stop with splice. */
function removeExhibit() {
  if (exhibits.length === 0) {
    alert("There are no stops to remove.");
    return;
  }

  const answer = ask("Enter the stop number to remove (1-" + exhibits.length + "):");
  if (answer === null) return;
  const number = Number(answer);
  if (!Number.isInteger(number) || number < 1 || number > exhibits.length) {
    alert("That stop number does not exist.");
    return;
  }

  const removed = exhibits.splice(number - 1, 1)[0];
  showMessage(removed.name + " removed from the route.");
  renderExhibits();
}

document.getElementById("sort-btn").addEventListener("click", sortExhibits);
document.getElementById("reverse-btn").addEventListener("click", reverseRoute);
document.getElementById("add-btn").addEventListener("click", addExhibit);
document.getElementById("remove-btn").addEventListener("click", removeExhibit);

renderExhibits();
