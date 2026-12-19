(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme-toggle");
  const themeIcon = themeButton.querySelector(".theme-icon");
  const themeLabel = themeButton.querySelector(".theme-label");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  let savedTheme;
  try { savedTheme = localStorage.getItem("priya-theme"); } catch {}
  function applyTheme(theme) {
    root.dataset.theme = theme;
    const next = theme === "dark" ? "light" : "dark";
    themeButton.setAttribute("aria-label", "Switch to " + next + " mode");
    themeIcon.textContent = next === "light" ? "☀" : "☾";
    themeLabel.textContent = next === "light" ? "Light" : "Dark";
    themeMeta.setAttribute("content", theme === "dark" ? "#0b1325" : "#f8f7f3");
  }
  applyTheme(savedTheme === "light" ? "light" : "dark");
  themeButton.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("priya-theme", next); } catch {}
  });

  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#nav");
  const setMenu = open => {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  };
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => { if (event.key === "Escape") setMenu(false); });

  // Upload an approved public CV named CV.pdf, then set this to true.
  const cvAvailable = false;
  if (cvAvailable) {
    document.getElementById("cv-download").hidden = false;
    document.getElementById("cv-status").textContent = "Download my academic curriculum vitae.";
  }
  document.getElementById("year").textContent = new Date().getFullYear();
})();
