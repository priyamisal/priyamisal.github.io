(() => {
  "use strict";
  const facts = Array.from(document.querySelectorAll("#physics-facts-list .physics-fact"));
  const controls = document.querySelector(".facts-controls");
  const previous = document.getElementById("fact-prev");
  const next = document.getElementById("fact-next");
  const position = document.getElementById("fact-position");
  if (!facts.length || !controls || !previous || !next || !position) return;

  // Start with a different fact on page load. Navigation is visitor-controlled
  // so the explanation is never replaced in the middle of reading it.
  let active = Math.floor(Math.random() * facts.length);

  function show() {
    facts.forEach((fact, index) => {
      fact.hidden = index !== active;
      const details = fact.querySelector("details");
      if (details) details.open = false;
    });
    position.textContent = `${active + 1} / ${facts.length}`;
    position.setAttribute("aria-label", `Fact ${active + 1} of ${facts.length}: ${facts[active].querySelector("h3").textContent}`);
  }
  function change(offset) {
    active = (active + offset + facts.length) % facts.length;
    show();
  }
  previous.addEventListener("click", () => change(-1));
  next.addEventListener("click", () => change(1));
  show();
  controls.hidden = false;
})();
