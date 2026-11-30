(() => {
  const storageKey = "juan-portfolio-theme";
  const root = document.documentElement;
  let theme = "dark";

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") theme = saved;
  } catch {
    // The theme still works when browser storage is unavailable.
  }

  function applyTheme(value) {
    theme = value;
    root.dataset.theme = value;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content", value === "light" ? "#f3f2ee" : "#0b0b0b"
    );
  }

  applyTheme(theme);

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) return;

    function updateLabel() {
      const light = theme === "light";
      toggle.textContent = light ? "Dark" : "Light";
      toggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    }

    updateLabel();
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      applyTheme(theme === "light" ? "dark" : "light");
      updateLabel();
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // Keep the selected appearance for the current page.
      }
    });
  }, { once: true });
})();
