"use strict";

const STORAGE_KEYS = {
  displayName: "cultureconnect-display-name-v1",
  questProgress: "cultureconnect-quest-progress-v1",
  region: "cultureconnect-explore-region-v1"
};

const regionDetails = {
  Africa: {
    title: "Many histories, many languages",
    copy: "Across Africa, thousands of languages and varied local histories shape everyday life. Start with one community or story, and make room for differences within it."
  },
  Americas: {
    title: "Stories across connected places",
    copy: "The Americas include Indigenous, diasporic, and local communities with distinct experiences. Explore a particular place while keeping its history and present in view."
  },
  Asia: {
    title: "A region of many perspectives",
    copy: "Asia spans a wide range of communities, landscapes, and languages. A closer look at one place or practice reveals more than a broad label can."
  },
  Europe: {
    title: "Local histories shape daily life",
    copy: "Across Europe, languages, landscapes, and histories meet in many ways. Begin with a specific place and listen for the perspectives within it."
  },
  Oceania: {
    title: "Island and mainland perspectives",
    copy: "Oceania includes many island and mainland communities, languages, and ways of life. Explore a particular place while keeping its wider context in view."
  }
};

const searchItems = [
  { title: "Hanami: making time for spring", section: "Explore · Japan", href: "explore.html", keywords: "cherry blossom seasonal spring gathering tradition" },
  { title: "Global map finder", section: "Explore · Regions", href: "explore.html#global-map", keywords: "map Africa Americas Asia Europe Oceania" },
  { title: "Patterns woven with care", section: "Explore · Craft", href: "explore.html", keywords: "textile craft fabric memory" },
  { title: "Many voices, one song", section: "Explore · Music", href: "explore.html", keywords: "music singing voices" },
  { title: "Stories of the season", section: "Quests · Adventure", href: "quests.html", keywords: "quest spring blossoms nature" },
  { title: "A world of greetings", section: "Quests · Language", href: "quests.html", keywords: "language communication greeting" },
  { title: "Language & identity", section: "Learn · Course", href: "learn.html", keywords: "words belonging identity" },
  { title: "Community study groups", section: "Learn · Community", href: "learn.html#community-buzz", keywords: "study group community" }
];

function readStored(key, fallback) {
  try {
    const stored = window.localStorage.getItem(key);
    return stored === null ? fallback : JSON.parse(stored);
  } catch (error) {
    return fallback;
  }
}

function writeStored(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

function initNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#primary-nav");
  if (!toggle || !nav) return;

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

function initSearch() {
  const form = document.querySelector("#search-form");
  const input = document.querySelector("#site-search");
  const actions = document.querySelector(".header-actions");
  if (!form || !input || !actions) return;

  const trigger = form.querySelector(".search-icon");
  trigger?.addEventListener("click", () => input.focus());

  const panel = document.createElement("div");
  panel.className = "search-results";
  panel.id = "search-results";
  panel.setAttribute("aria-live", "polite");
  panel.hidden = true;
  actions.append(panel);

  const renderResults = () => {
    panel.replaceChildren();
    const query = input.value.trim().toLocaleLowerCase();
    if (!query) {
      panel.hidden = true;
      return;
    }

    const matches = searchItems.filter(item =>
      `${item.title} ${item.section} ${item.keywords}`.toLocaleLowerCase().includes(query)
    );
    if (!matches.length) {
      const empty = document.createElement("p");
      empty.textContent = "No matches yet. Try a region, language, or tradition.";
      panel.append(empty);
    } else {
      matches.slice(0, 5).forEach(item => {
        const link = document.createElement("a");
        link.href = item.href;
        const section = document.createElement("span");
        section.textContent = item.section;
        const title = document.createElement("strong");
        title.textContent = item.title;
        link.append(section, title);
        panel.append(link);
      });
    }
    panel.hidden = false;
  };

  form.addEventListener("submit", event => {
    event.preventDefault();
    renderResults();
  });
  input.addEventListener("input", renderResults);
  input.addEventListener("keydown", event => {
    if (event.key === "Escape") panel.hidden = true;
  });
  panel.addEventListener("click", event => {
    if (event.target.closest("a")) panel.hidden = true;
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".header-actions")) panel.hidden = true;
  });
}

function initProfile() {
  const button = document.querySelector("#profile-button");
  if (!button) return;

  let name = readStored(STORAGE_KEYS.displayName, "");
  const updateButton = () => {
    const cleanName = typeof name === "string" ? name.trim() : "";
    button.setAttribute("aria-label", cleanName ? `Update display name: ${cleanName}` : "Set your display name");
    button.title = cleanName ? `Hello, ${cleanName}` : "Set your display name";
  };
  updateButton();

  button.addEventListener("click", () => {
    const answer = window.prompt("Choose a display name for this device:", name || "");
    if (answer === null) return;
    const nextName = answer.trim().slice(0, 40);
    if (!writeStored(STORAGE_KEYS.displayName, nextName)) {
      button.title = "Your display name could not be saved in this browser.";
      return;
    }
    name = nextName;
    updateButton();
  });
}

function initRegionPicker() {
  const buttons = [...document.querySelectorAll("[data-region]")];
  const title = document.querySelector("#region-title");
  const copy = document.querySelector("#region-copy");
  if (!buttons.length || !title || !copy) return;

  const selectRegion = region => {
    const detail = regionDetails[region];
    if (!detail) return;
    buttons.forEach(button => {
      const selected = button.dataset.region === region;
      button.setAttribute("aria-pressed", String(selected));
    });
    title.textContent = detail.title;
    copy.textContent = detail.copy;
    if (!writeStored(STORAGE_KEYS.region, region)) {
      copy.textContent += " Your selection will remain until you leave this page.";
    }
  };

  buttons.forEach(button => button.addEventListener("click", () => selectRegion(button.dataset.region)));
  const requestedRegion = new URLSearchParams(window.location.search).get("region");
  const savedRegion = readStored(STORAGE_KEYS.region, "");
  const initialRegion = regionDetails[requestedRegion] ? requestedRegion : savedRegion;
  if (regionDetails[initialRegion]) {
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.region === initialRegion)));
    title.textContent = regionDetails[initialRegion].title;
    copy.textContent = regionDetails[initialRegion].copy;
  }
}

function initQuestProgress() {
  const items = [...document.querySelectorAll("[data-progress-id]")];
  if (!items.length) return;
  const stored = readStored(STORAGE_KEYS.questProgress, {});
  const progress = stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
  const stepCounts = { seasonal: 3, greetings: 4, table: 5 };

  const updateItem = item => {
    const id = item.dataset.progressId;
    const total = stepCounts[id] || 1;
    const storedCount = Number(progress[id]);
    const completed = Number.isFinite(storedCount) ? Math.min(total, Math.max(0, storedCount)) : 0;
    const percentage = Math.round(completed / total * 100);
    const value = item.querySelector(".progress-value");
    const bar = item.querySelector(".progress-track");
    const fill = bar?.querySelector("span");
    const button = item.querySelector("[data-progress-step]");
    if (value) value.textContent = `${percentage}%`;
    if (bar) bar.setAttribute("aria-valuenow", String(percentage));
    if (fill) fill.style.setProperty("--progress", `${percentage}%`);
    if (button) {
      button.disabled = completed === total;
      button.innerHTML = completed === total
        ? "Quest complete <span aria-hidden=\"true\">✓</span>"
        : "Continue quest <span aria-hidden=\"true\">→</span>";
    }
  };

  items.forEach(item => {
    const id = item.dataset.progressId;
    const count = stepCounts[id] || 1;
    const storedCount = Number(progress[id]);
    progress[id] = Number.isFinite(storedCount) ? Math.min(count, Math.max(0, storedCount)) : 0;
    updateItem(item);
    item.querySelector("[data-progress-step]")?.addEventListener("click", () => {
      progress[id] = Math.min(count, progress[id] + 1);
      updateItem(item);
      if (!writeStored(STORAGE_KEYS.questProgress, progress)) {
        const action = item.querySelector("[data-progress-step]");
        if (action) action.title = "Progress is updated for this visit but could not be saved in this browser.";
      }
    });
  });
}

function initCarousel() {
  const carousel = document.querySelector("#adventure-carousel");
  if (!carousel) return;
  const scroll = direction => carousel.scrollBy({ left: direction * carousel.clientWidth * 0.78, behavior: "smooth" });
  document.querySelector("[data-carousel-prev]")?.addEventListener("click", () => scroll(-1));
  document.querySelector("[data-carousel-next]")?.addEventListener("click", () => scroll(1));
}

function initReflectionForm() {
  const form = document.querySelector("#reflection-form");
  const input = document.querySelector("#reflection-input");
  const conversation = document.querySelector("#conversation");
  if (!form || !input || !conversation) return;

  form.addEventListener("submit", event => {
    event.preventDefault();
    const message = input.value.trim().slice(0, 180);
    if (!message) return;
    const row = document.createElement("div");
    row.className = "chat-row chat-right";
    const bubble = document.createElement("blockquote");
    bubble.className = "speech-bubble";
    bubble.textContent = message;
    const cite = document.createElement("cite");
    const savedName = readStored(STORAGE_KEYS.displayName, "");
    cite.textContent = typeof savedName === "string" && savedName.trim() ? savedName.trim() : "You";
    bubble.append(cite);
    const avatar = document.createElement("span");
    avatar.className = "chat-avatar avatar-teal";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = cite.textContent.charAt(0).toUpperCase();
    row.append(bubble, avatar);
    conversation.append(row);
    input.value = "";
    conversation.scrollTop = conversation.scrollHeight;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initSearch();
  initProfile();
  initRegionPicker();
  initQuestProgress();
  initCarousel();
  initReflectionForm();
  document.querySelectorAll(".current-year").forEach(element => {
    element.textContent = String(new Date().getFullYear());
  });
});
