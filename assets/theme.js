(() => {
  const labels = {
    de: { light: "Hell", dark: "Dunkel", toLight: "Zum hellen Design wechseln", toDark: "Zum dunklen Design wechseln" },
    en: { light: "Light", dark: "Dark", toLight: "Switch to light mode", toDark: "Switch to dark mode" },
    es: { light: "Claro", dark: "Oscuro", toLight: "Cambiar al modo claro", toDark: "Cambiar al modo oscuro" }
  };
  let theme = "dark";
  try {
    if (localStorage.getItem("rw_theme") === "light") theme = "light";
  } catch (error) {
    console.warn("Theme preference could not be read from local storage.", error);
  }
  document.documentElement.dataset.theme = theme;

  function updateButton() {
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    const text = labels[document.documentElement.lang] || labels.de;
    const isDark = theme === "dark";
    button.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
    button.querySelector(".theme-label").textContent = isDark ? text.light : text.dark;
    button.setAttribute("aria-label", isDark ? text.toLight : text.toDark);
    button.title = isDark ? text.toLight : text.toDark;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    updateButton();
    button.hidden = false;
    button.addEventListener("click", () => {
      theme = theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = theme;
      updateButton();
      try {
        localStorage.setItem("rw_theme", theme);
      } catch (error) {
        console.warn("Theme preference could not be saved to local storage.", error);
      }
    });
    new MutationObserver(updateButton).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  });
})();
