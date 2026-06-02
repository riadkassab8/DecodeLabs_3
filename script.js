const storageKeys = {
  theme: "pulse-theme",
  interactions: "pulse-interactions",
  projects: "pulse-projects",
  formName: "pulse-form-name"
};

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const themeToggle = document.querySelector(".theme-toggle");
const feedback = document.querySelector("#feedback");
const interactionCount = document.querySelector("#interaction-count");
const projectCount = document.querySelector("#project-count");
const welcomeMessage = document.querySelector("#welcome-message");
const modal = document.querySelector("#modal");
const modalOpen = document.querySelector(".modal-open");
const accordionTrigger = document.querySelector(".accordion-trigger");
const accordionPanel = document.querySelector("#accordion-panel");
const changeUpdate = document.querySelector("#change-update");
const addProject = document.querySelector("#add-project");
const dynamicTitle = document.querySelector("#dynamic-title");
const dynamicCopy = document.querySelector("#dynamic-copy");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

const updates = [
  {
    title: "Accessibility polish",
    copy: "Improving keyboard states, form errors, and responsive spacing before release."
  },
  {
    title: "Navigation refinement",
    copy: "Testing mobile menu behavior and desktop link alignment across target breakpoints."
  },
  {
    title: "Content refresh",
    copy: "Updating cards, project totals, and status feedback through DOM manipulation."
  }
];

let updateIndex = 0;
let interactions = Number(localStorage.getItem(storageKeys.interactions)) || 0;
let projects = Number(localStorage.getItem(storageKeys.projects)) || 3;

function saveItem(key, value) {
  localStorage.setItem(key, String(value));
}

function updateInteractionCount() {
  interactionCount.textContent = interactions;
  saveItem(storageKeys.interactions, interactions);
}

function registerInteraction(message) {
  interactions += 1;
  updateInteractionCount();

  if (message) {
    feedback.textContent = message;
  }
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "Dark" : "Light";
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
  saveItem(storageKeys.theme, theme);
}

function setWelcomeMessage() {
  const savedName = localStorage.getItem(storageKeys.formName);
  const hour = new Date().getHours();
  const period = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  welcomeMessage.textContent = savedName ? `${period}, ${savedName}.` : `${period}. Welcome to Pulse Studio.`;
}

function toggleMenu() {
  const isOpen = navMenu.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  registerInteraction(isOpen ? "Mobile navigation opened." : "Mobile navigation closed.");
}

function closeMenu() {
  navMenu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

function openModal() {
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  registerInteraction("Modal opened.");
  modal.querySelector("[data-close-modal]").focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  modalOpen.focus();
  registerInteraction("Modal closed.");
}

function toggleAccordion() {
  const expanded = accordionTrigger.getAttribute("aria-expanded") === "true";
  accordionTrigger.setAttribute("aria-expanded", String(!expanded));
  accordionPanel.hidden = expanded;
  registerInteraction(expanded ? "Section collapsed." : "Section expanded.");
}

function cycleUpdate() {
  updateIndex = (updateIndex + 1) % updates.length;
  dynamicTitle.textContent = updates[updateIndex].title;
  dynamicCopy.textContent = updates[updateIndex].copy;
  registerInteraction("Sprint update changed.");
}

function addProjectCount() {
  projects += 1;
  projectCount.textContent = projects;
  saveItem(storageKeys.projects, projects);
  registerInteraction("Project total updated.");
}

function setError(field, message) {
  document.querySelector(`#${field}-error`).textContent = message;
}

function validateForm(event) {
  event.preventDefault();

  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const message = contactForm.elements.message.value.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  let valid = true;

  setError("name", "");
  setError("email", "");
  setError("message", "");
  formStatus.textContent = "";

  if (name.length < 2) {
    setError("name", "Enter at least 2 characters.");
    valid = false;
  }

  if (!emailValid) {
    setError("email", "Enter a valid email address.");
    valid = false;
  }

  if (message.length < 10) {
    setError("message", "Enter at least 10 characters.");
    valid = false;
  }

  if (!valid) {
    registerInteraction("Please fix the highlighted form fields.");
    return;
  }

  saveItem(storageKeys.formName, name);
  setWelcomeMessage();
  formStatus.textContent = "Message validated successfully. Your name was saved locally.";
  contactForm.reset();
  registerInteraction("Form submitted successfully.");
}

function bindEvents() {
  menuToggle.addEventListener("click", toggleMenu);

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(nextTheme);
    registerInteraction(`${nextTheme === "dark" ? "Dark" : "Light"} theme applied.`);
  });

  document.querySelectorAll(".feedback-button").forEach((button) => {
    button.addEventListener("click", () => registerInteraction(button.dataset.feedback));
  });

  modalOpen.addEventListener("click", openModal);

  modal.querySelectorAll("[data-close-modal]").forEach((element) => {
    element.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  accordionTrigger.addEventListener("click", toggleAccordion);
  changeUpdate.addEventListener("click", cycleUpdate);
  addProject.addEventListener("click", addProjectCount);
  contactForm.addEventListener("submit", validateForm);
}

function init() {
  applyTheme(localStorage.getItem(storageKeys.theme) || "light");
  updateInteractionCount();
  projectCount.textContent = projects;
  setWelcomeMessage();
  bindEvents();
}

init();
