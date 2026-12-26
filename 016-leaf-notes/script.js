// Leaf Notes | Plant Journal
const STORAGE_KEY = "leaf-notes-plants";

let plants = [
  {
    id: 1,
    name: "Milo",
    type: "Monstera",
    waterDays: 7,
    light: "Bright",
    watered: false,
  },
  {
    id: 2,
    name: "Olive",
    type: "Snake plant",
    waterDays: 14,
    light: "Low",
    watered: true,
  },
  {
    id: 3,
    name: "Fernie",
    type: "Fern",
    waterDays: 4,
    light: "Medium",
    watered: false,
  },
];

/** Escapes text typed by the user so it is shown as text, not as HTML. */
function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Saves the plants in localStorage so they are still there after a refresh. */
function savePlants() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
}

/** Replaces the starter plants with the saved ones, if there are any. */
function loadPlants() {
  const savedPlants = localStorage.getItem(STORAGE_KEY);
  if (savedPlants !== null) {
    plants = JSON.parse(savedPlants);
  }
}

/** Creates one plant card and connects its watering button. */
function createPlantCard(plant) {
  const card = document.createElement("article");
  card.className =
    "flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between";

  const badgeStyle = plant.watered ? "bg-butter text-ink" : "bg-white text-fog";
  const buttonStyle = plant.watered
    ? "cursor-not-allowed border-rule text-fog/60"
    : "cursor-pointer border-herb bg-herb text-white transition hover:border-ink hover:bg-ink";

  card.innerHTML = `
    <div class="flex min-w-0 items-center gap-4">
      <span class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-butter text-2xl">
        <i class="fa-solid fa-seedling" aria-hidden="true"></i>
      </span>
      <div class="min-w-0">
        <p class="font-mono text-tiny tracking-wider break-words text-fog uppercase">${escapeHtml(plant.type)}</p>
        <h3 class="mt-1 text-xl font-extrabold break-words">${escapeHtml(plant.name)}</h3>
      </div>
    </div>
    <div class="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-3 text-xs text-fog">
      <span><i class="fa-regular fa-clock mr-1 text-clay" aria-hidden="true"></i>Every ${plant.waterDays} ${plant.waterDays === 1 ? "day" : "days"}</span>
      <span><i class="fa-solid fa-sun mr-1 text-clay" aria-hidden="true"></i>${plant.light} light</span>
      <span class="rounded-full px-2 py-1 font-mono text-tiny uppercase ${badgeStyle}">${plant.watered ? "Watered" : "Needs water"}</span>
      <button
        type="button"
        ${plant.watered ? "disabled" : ""}
        class="rounded-lg border px-3 py-2 font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-herb ${buttonStyle}"
      >
        ${plant.watered ? "Watered today" : "Mark watered"}
      </button>
    </div>`;

  card
    .querySelector("button")
    .addEventListener("click", () => toggleWatered(plant.id));

  return card;
}

/** Draws a card for every plant on the shelf. */
function renderPlants() {
  const list = document.getElementById("plant-list");
  list.innerHTML = "";
  plants.forEach((plant) => list.appendChild(createPlantCard(plant)));
}

/** Reads the form and adds the new plant to the end of the shelf. */
function addPlant(event) {
  event.preventDefault();
  const form = event.target;
  const message = document.getElementById("form-message");
  const name = form.elements.plantName.value.trim();
  const type = form.elements.plantType.value.trim();

  // The required attribute accepts spaces, so empty text is checked here too.
  if (name === "" || type === "") {
    message.textContent = "Please write the plant name and type.";
    return;
  }

  plants.push({
    id: Date.now(),
    name: name,
    type: type,
    waterDays: Number(form.elements.waterDays.value),
    light: form.elements.light.value,
    watered: false,
  });

  savePlants();
  renderPlants();
  form.reset();
  message.textContent = `${name} was added to your shelf.`;
}

/** Marks a plant as watered; its button is disabled after that. */
function toggleWatered(id) {
  const plant = plants.find((plant) => plant.id === id);
  plant.watered = true;
  savePlants();
  renderPlants();
}

/** Shows plants that need water first, the most frequent routine on top. */
function sortByUnwatered() {
  plants.sort((a, b) => a.watered - b.watered || a.waterDays - b.waterDays);
  renderPlants();
}

/** Shows watered plants before the ones that need water. */
function sortByWatered() {
  plants.sort((a, b) => b.watered - a.watered);
  renderPlants();
}

/** Deletes the saved journal and reloads the page with the starter plants. */
function resetShelf() {
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

document.getElementById("plant-form").addEventListener("submit", addPlant);
document.getElementById("watered-btn").addEventListener("click", sortByWatered);
document
  .getElementById("unwatered-btn")
  .addEventListener("click", sortByUnwatered);
document.getElementById("reset-btn").addEventListener("click", resetShelf);

loadPlants();
renderPlants();
