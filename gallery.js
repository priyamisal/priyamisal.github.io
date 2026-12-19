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

  document.getElementById("year").textContent = new Date().getFullYear();
})();
(() => {
  const toolbar = document.querySelector(".gallery-toolbar");
  const stories = [...document.querySelectorAll(".gallery-story")];
  const filters = [...document.querySelectorAll(".gallery-filter")];
  const count = document.getElementById("gallery-count");
  toolbar.hidden = false;
  filters.forEach(filter => filter.addEventListener("click", () => {
    const selected = filter.dataset.filter;
    filters.forEach(button => button.setAttribute("aria-pressed", String(button === filter)));
    let visible = 0, photos = 0;
    stories.forEach(story => {
      story.hidden = !(selected === "all" || story.dataset.categories.split(" ").includes(selected));
      if (!story.hidden) { visible++; photos += story.querySelectorAll(".photo-link").length; }
    });
    count.textContent = `${visible} ${visible === 1 ? "experience" : "experiences"} · ${photos} ${photos === 1 ? "image" : "images"}`;
  }));

  const dialog = document.querySelector(".photo-dialog");
  if (typeof dialog.showModal !== "function") return; // ordinary image links are the fallback
  const photo = dialog.querySelector(".dialog-image");
  const title = dialog.querySelector("#photo-title");
  const caption = dialog.querySelector("#dialog-description");
  const position = dialog.querySelector(".dialog-position");
  const next = dialog.querySelector(".dialog-next");
  const prev = dialog.querySelector(".dialog-prev");
  const close = dialog.querySelector(".dialog-close");
  let links = [], active = 0, opener;
  function render() {
    const link = links[active];
    photo.src = link.href;
    photo.alt = link.dataset.caption;
    caption.textContent = link.dataset.caption;
    position.textContent = `${active + 1} / ${links.length}`;
    next.hidden = prev.hidden = links.length < 2;
  }
  function move(step) {
    if (links.length < 2) return;
    active = (active + step + links.length) % links.length;
    render();
  }
  stories.forEach(story => {
    const group = [...story.querySelectorAll(".photo-link")];
    group.forEach((link, index) => link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link; links = group; active = index;
      title.textContent = story.querySelector("h2").textContent;
      render();
      dialog.showModal();
      close.focus();
    }));
  });
  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
  });
  dialog.addEventListener("close", () => {
    if (opener) opener.focus({preventScroll:true});
    photo.removeAttribute("src");
  });
})();
