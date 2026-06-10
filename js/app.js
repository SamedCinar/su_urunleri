import { fishes } from "./fishes.js";

const viewer = document.getElementById("fish-viewer");
const fishList = document.getElementById("fish-list");
const fishName = document.getElementById("fish-name");
const fishLatin = document.getElementById("fish-latin");
const fishDescription = document.getElementById("fish-description");
const fishHabitat = document.getElementById("fish-habitat");
const fishSize = document.getElementById("fish-size");
const fishDiet = document.getElementById("fish-diet");
const fishDepth = document.getElementById("fish-depth");
const fishFacts = document.getElementById("fish-facts");
const fishAttribution = document.getElementById("fish-attribution");
const loadingOverlay = document.getElementById("loading-overlay");
const viewerHint = document.getElementById("viewer-hint");

let activeFishId = fishes[0].id;

function setLoading(isLoading) {
  loadingOverlay.classList.toggle("hidden", !isLoading);
}

function renderFishList() {
  fishList.innerHTML = fishes
    .map(
      (fish) => `
      <button
        class="fish-card ${fish.id === activeFishId ? "active" : ""}"
        data-id="${fish.id}"
        type="button"
        aria-pressed="${fish.id === activeFishId}"
      >
        ${fish.icon
          ? `<img class="fish-card-icon" src="${fish.icon}" alt="" aria-hidden="true" />`
          : `<span class="fish-card-emoji" aria-hidden="true">${fish.emoji}</span>`
        }
        <span class="fish-card-name">${fish.name}</span>
        <span class="fish-card-latin">${fish.latinName}</span>
      </button>
    `
    )
    .join("");

  fishList.querySelectorAll(".fish-card").forEach((button) => {
    button.addEventListener("click", () => selectFish(button.dataset.id));
  });
}

function updateDetails(fish) {
  fishName.textContent = fish.name;
  fishLatin.textContent = fish.latinName;
  fishDescription.textContent = fish.description;
  fishHabitat.textContent = fish.habitat;
  fishSize.textContent = fish.size;
  fishDiet.textContent = fish.diet;
  fishDepth.textContent = fish.depth;
  fishFacts.innerHTML = fish.facts.map((fact) => `<li>${fact}</li>`).join("");
  fishAttribution.textContent = fish.attribution;
}

function selectFish(fishId) {
  const fish = fishes.find((item) => item.id === fishId);
  if (!fish || fish.id === activeFishId) return;

  activeFishId = fish.id;
  renderFishList();
  updateDetails(fish);
  setLoading(true);

  viewer.removeAttribute("auto-rotate");
  viewer.src = fish.model;
  viewer.alt = `${fish.name} 3D modeli`;
}

viewer.addEventListener("load", () => {
  setLoading(false);
  viewer.setAttribute("auto-rotate", "");
});

viewer.addEventListener("error", () => {
  setLoading(false);
  viewerHint.textContent =
    "Model yüklenemedi. models/ klasöründeki .glb dosyasını kontrol edin.";
});

viewer.addEventListener("mousedown", () => {
  viewer.removeAttribute("auto-rotate");
});

viewer.addEventListener("touchstart", () => {
  viewer.removeAttribute("auto-rotate");
}, { passive: true });

renderFishList();
updateDetails(fishes[0]);
setLoading(true);
