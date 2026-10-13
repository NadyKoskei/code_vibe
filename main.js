const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");
const toggleLabel = document.getElementById("toggle-label");
const STORAGE_KEY = "theme";

const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  toggle.setAttribute("aria-pressed", String(theme === "dark"));
  toggleLabel.textContent = theme === "dark" ? "Light" : "Dark";
}

// Restore the saved choice, otherwise follow the OS preference
const stored = localStorage.getItem(STORAGE_KEY);
applyTheme(stored || (darkQuery.matches ? "dark" : "light"));

toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem(STORAGE_KEY, next);
});

// Track OS changes only while the user has not made an explicit choice
darkQuery.addEventListener("change", (event) => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    applyTheme(event.matches ? "dark" : "light");
  }
});
