"use strict";

const STORAGE_KEYS = {
  region: "cultureconnect-home-region-v1",
  quest: "cultureconnect-home-quest-v1",
  name: "cultureconnect-home-name-v1"
};

const regionStories = {
  Asia: {
    title: "Many languages, many daily rhythms",
    copy: "Asia spans a wide range of communities and languages. Explore a specific place or practice, and remember that a regional label can never tell a whole story."
  },
  Africa: {
    title: "A continent of varied experiences",
    copy: "Africa is home to thousands of languages and many distinct histories. Start with one community or tradition, and leave room for differences within it."
  },
  Europe: {
    title: "Local histories shape everyday life",
    copy: "Across Europe, languages, landscapes, and histories meet in many ways. A closer look at one place can reveal more than a broad label can."
  },
  Americas: {
    title: "Stories across connected places",
    copy: "The Americas include many Indigenous, diasporic, and local communities. Their experiences are diverse and continue to change across generations."
  },
  Oceania: {
    title: "Island and mainland perspectives",
    copy: "Oceania includes many island and mainland communities, languages, and ways of life. Explore a particular place while keeping its wider context in view."
  }
};

const searchableStories = [
  { title: "Spring beneath the blossoms", region: "Asia · Japan", href: "#asia", text: "hanami spring cherry blossoms seasonal traditions" },
  { title: "Patterns woven with care", region: "Africa · Ghana", href: "#africa", text: "kente cloth weaving textile patterns craft" },
  { title: "Many voices, one song", region: "Europe · Georgia", href: "#europe", text: "polyphonic singing music voices" },
  { title: "Remembering loved ones", region: "Americas · Mexico", href: "#americas", text: "Día de Muertos memory celebration family" },
  { title: "Language in daily life", region: "Oceania", href: "#oceania", text: "language identity home school community" },
  { title: "Learning Pathways", region: "Learn", href: "#learn", text: "language identity patterns community music learning" },
  { title: "Featured Quest", region: "Quests", href: "#quests", text: "hanami spring cherry blossoms quest" }
];

let storageAvailable = true;

function readStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    storageAvailable = false;
    return fallback;
  }
}

function saveStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    storageAvailable = false;
    return false;
  }
}

function setRegion(region, persist = true) {
  const selectedRegion = Object.hasOwn(regionStories, region) ? region : "";
  document.querySelectorAll(".region-button").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.region === selectedRegion));
  });

  const title = document.querySelector("#highlight-title");
  const copy = document.querySelector("#highlight-copy");
  if (selectedRegion) {
    title.textContent = regionStories[selectedRegion].title;
    copy.textContent = regionStories[selectedRegion].copy;
  } else {
    title.textContent = "The world is full of starting points";
    copy.textContent = "Pick a region to open a short introduction. Each highlight is one perspective, not a summary of everyone who lives there.";
  }

  if (persist) saveStored(STORAGE_KEYS.region, selectedRegion);
}

function renderSearchResults(query) {
  const panel = document.querySelector("#search-results");
  const cleanedQuery = query.trim().toLocaleLowerCase();
  panel.replaceChildren();

  if (!cleanedQuery) {
    panel.hidden = true;
    return;
  }

  const matches = searchableStories.filter(item =>
    `${item.title} ${item.region} ${item.text}`.toLocaleLowerCase().includes(cleanedQuery)
  );

  if (!matches.length) {
    const message = document.createElement("p");
    message.textContent = "No matches yet. Try a region, language, or tradition.";
    panel.append(message);
  } else {
    matches.forEach(item => {
      const link = document.createElement("a");
      link.href = item.href;
      const region = document.createElement("span");
      region.textContent = item.region;
      const title = document.createElement("strong");
      title.textContent = item.title;
      link.append(region, title);
      panel.append(link);
    });
  }
  panel.hidden = false;
}

function initSearch() {
  const form = document.querySelector("#search-form");
  const input = document.querySelector("#site-search");
  const panel = document.createElement("div");
  panel.className = "search-results";
  panel.id = "search-results";
  panel.setAttribute("aria-live", "polite");
  panel.hidden = true;
  document.querySelector(".header-actions").append(panel);

  form.addEventListener("submit", event => {
    event.preventDefault();
    renderSearchResults(input.value);
  });
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      renderSearchResults(input.value);
    }
    if (event.key === "Escape") panel.hidden = true;
  });
  input.addEventListener("input", () => {
    if (!input.value.trim()) panel.hidden = true;
  });
  panel.addEventListener("click", event => {
    if (event.target.closest("a")) panel.hidden = true;
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".header-actions")) panel.hidden = true;
  });
}

function initMobileNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#primary-nav");
  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    nav.classList.toggle("is-open", isOpen);
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMenu();
  });
}

function initQuest() {
  const progress = document.querySelector("#quest-progress");
  const label = document.querySelector("#quest-progress-label");
  const button = document.querySelector("#quest-step");
  const feedback = document.querySelector("#quest-feedback");
  const storedProgress = readStored(STORAGE_KEYS.quest, 0);
  let completed = Number.isInteger(storedProgress) ? Math.min(3, Math.max(0, storedProgress)) : 0;

  const updateQuest = () => {
    progress.value = completed;
    label.textContent = `${completed} of 3`;
    progress.setAttribute("aria-label", `Spring beneath the blossoms: ${completed} of 3 steps complete`);
    button.disabled = completed === 3;
    button.innerHTML = completed === 3 ? "Quest complete <span aria-hidden=\"true\">✓</span>" : "Complete a step <span aria-hidden=\"true\">→</span>";
    feedback.textContent = completed === 3
      ? "Lovely work. Your quest is complete."
      : storageAvailable
        ? "Your progress is saved on this device."
        : "Browser storage is unavailable; progress may not last after you leave.";
  };

  button.addEventListener("click", () => {
    if (completed >= 3) return;
    completed += 1;
    const saved = saveStored(STORAGE_KEYS.quest, completed);
    updateQuest();
    if (!saved) feedback.textContent = "Progress updated for this visit, but could not be saved in this browser.";
  });
  updateQuest();
}

function initProfile() {
  const button = document.querySelector("#profile-button");
  let savedName = readStored(STORAGE_KEYS.name, "");
  if (typeof savedName === "string" && savedName.trim()) {
    button.setAttribute("aria-label", `Update display name: ${savedName.trim()}`);
    button.title = `Hello, ${savedName.trim()}`;
  }
  button.addEventListener("click", () => {
    const currentName = typeof savedName === "string" ? savedName : "";
    const answer = window.prompt("Choose a display name for this device:", currentName);
    if (answer === null) return;
    const name = answer.trim().slice(0, 40);
    if (!saveStored(STORAGE_KEYS.name, name)) {
      button.title = "Your display name could not be saved in this browser.";
      return;
    }
    savedName = name;
    button.setAttribute("aria-label", name ? `Update display name: ${name}` : "Set your display name");
    button.title = name ? `Hello, ${name}` : "Set your display name";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileNavigation();
  initSearch();
  initQuest();
  initProfile();

  document.querySelectorAll(".region-button").forEach(button => {
    button.addEventListener("click", () => setRegion(button.dataset.region));
  });
  const savedRegion = readStored(STORAGE_KEYS.region, "");
  setRegion(typeof savedRegion === "string" ? savedRegion : "", false);
  document.querySelector("#current-year").textContent = String(new Date().getFullYear());
});
