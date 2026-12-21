// Lab Opening To-Do List
let checks = [
  {
    name: "Put on safety goggles",
    area: "Personal safety",
    note: "Goggles are in the blue cabinet.",
  },
  {
    name: "Check the gas valves",
    area: "Utilities",
    note: "All valves should point to OFF before class.",
  },
  {
    name: "Clear the emergency exit",
    area: "Room access",
    note: "The exit path must stay completely open.",
  },
  {
    name: "Prepare clean beakers",
    area: "Equipment",
    note: "Count one beaker for each lab table.",
  },
];
let completedChecks = [];

/** Asks a required question with prompt; returns the trimmed answer, or null if cancelled or empty. */
function askRequired(question, label) {
  const answer = prompt(question);
  if (answer === null) return null;
  if (answer.trim() === "") {
    alert(`The task needs a ${label}.`);
    return null;
  }
  return answer.trim();
}

/** Escapes text typed by the user so it is shown as text, not as HTML. */
function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Creates one pending row and connects its hover, focus and click events. */
function createCheckRow(check) {
  const row = document.createElement("article");
  row.className =
    "flex flex-wrap items-center gap-4 px-5 py-5 transition hover:bg-todo/60 sm:flex-nowrap sm:px-7";
  row.innerHTML = `
    <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-todo text-lg text-muted">
      <i class="fa-solid fa-check" aria-hidden="true"></i>
    </span>
    <div class="min-w-0 flex-1">
      <p class="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
        <span class="tracking-widest break-all uppercase">${escapeHtml(check.area)}</span>
        <span class="rounded-full bg-todo px-2 py-1">Pending</span>
      </p>
      <h3 class="mt-2 text-lg font-bold break-words">${escapeHtml(check.name)}</h3>
      <p class="mt-1 text-sm text-muted">Read the field note, then choose an action.</p>
    </div>
    <button
      type="button"
      class="w-full shrink-0 cursor-pointer rounded-lg bg-green px-3 py-2 text-xs font-bold text-white transition hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green sm:w-auto"
    >
      Mark checked
    </button>`;

  row.addEventListener("mouseover", () => showCheckTip(check));
  row.addEventListener("mouseleave", hideCheckTip);
  row.addEventListener("focusin", () => showCheckTip(check));
  row.addEventListener("focusout", hideCheckTip);
  row.querySelector("button").addEventListener("click", () => toggleCheck(check));

  return row;
}

/** Draws a row for every task that is not completed yet. */
function renderChecklist() {
  const list = document.getElementById("checklist");
  const pendingChecks = checks.filter(
    (check) => !completedChecks.includes(check.name),
  );

  list.innerHTML = "";
  pendingChecks.forEach((check) => list.appendChild(createCheckRow(check)));

  if (pendingChecks.length === 0) {
    list.innerHTML = `<p class="px-5 py-8 text-sm text-muted sm:px-7">No pending tasks. Add a new task to continue.</p>`;
  }
}

/** Redraws both lists, the progress panel and the status message after any change. */
function refreshPage() {
  renderChecklist();
  renderCompletedList();
  updateProgress();
  hideCheckTip();
}

/** Moves a pending task to the completed list. */
function toggleCheck(check) {
  if (completedChecks.includes(check.name)) return;
  completedChecks.push(check.name);
  refreshPage();
}

/** Asks for a new task with prompt and adds it; names stay unique because they identify completed tasks. */
function addTask() {
  const name = askRequired("Task name:", "name");
  if (name === null) return;

  const isDuplicate = checks.some(
    (check) => check.name.toLowerCase() === name.toLowerCase(),
  );
  if (isDuplicate) {
    alert("This task is already on the list.");
    return;
  }

  const area = askRequired("Task area (Utilities, Equipment...):", "area");
  if (area === null) return;

  const note = askRequired("Field note:", "field note");
  if (note === null) return;

  checks.push({ name: name, area: area, note: note });
  refreshPage();
}

/** Draws the completed tasks in the side panel. */
function renderCompletedList() {
  const list = document.getElementById("completedList");
  let items = "";

  completedChecks.forEach((name) => {
    items += `
      <p class="flex items-center gap-3 border-b border-line py-3 text-sm text-muted">
        <i class="fa-solid fa-circle-check text-green" aria-hidden="true"></i>
        <del class="min-w-0 break-words">${escapeHtml(name)}</del>
      </p>`;
  });

  list.innerHTML =
    items || `<p class="text-sm text-muted">Completed tasks will appear here.</p>`;
}

/** Shows the field note of the task under the pointer or keyboard focus. */
function showCheckTip(check) {
  document.getElementById("statusMessage").innerHTML =
    `<strong class="text-ink">Field note:</strong> ${escapeHtml(check.note)}`;
}

/** Restores the normal status message, or the ready message when everything is done. */
function hideCheckTip() {
  const isReady = completedChecks.length === checks.length;
  document.getElementById("statusMessage").innerHTML = isReady
    ? "The lab is ready for class."
    : "Hover over a task to read its field note.";
}

/** Calculates the completion percentage and updates the progress panel. */
function updateProgress() {
  const percent = Math.round((completedChecks.length / checks.length) * 100);

  document.getElementById("progressCount").innerHTML =
    `${completedChecks.length} / ${checks.length} complete`;
  document.getElementById("progressPercent").innerHTML = `${percent}%`;
  document.getElementById("progressBar").style.width = `${percent}%`;
}

/** Empties the completed list so every task is pending again. */
function resetChecklist() {
  completedChecks = [];
  refreshPage();
}

document.getElementById("add-btn").addEventListener("click", addTask);
document.getElementById("reset-btn").addEventListener("click", resetChecklist);

refreshPage();
