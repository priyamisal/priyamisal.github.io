(() => {
  "use strict";
  const earth = document.getElementById("cosmic-earth");
  const light = document.getElementById("cosmic-light");
  const elapsed = document.getElementById("cosmic-elapsed");
  const pause = document.getElementById("cosmic-pause");
  if (!earth || !light || !elapsed || !pause) return;

  // Distances in kilometers. Earth's orbit estimate assumes its mean speed.
  const EARTH_KM_PER_SECOND = 29.78;
  const LIGHT_KM_PER_SECOND = 299792.458;
  const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
  // performance.now() is elapsed time since the current document's time origin.
  // Deriving distances from elapsed time prevents drift from throttled timers.
  let timer = null;
  let paused = false;

  function duration(seconds) {
    const t = Math.floor(seconds);
    const hours = Math.floor(t / 3600);
    const minutes = Math.floor((t % 3600) / 60);
    const secs = t % 60;
    if (hours) return `${hours} h ${minutes} m ${secs} s`;
    if (minutes) return `${minutes} m ${secs} s`;
    return `${secs} s`;
  }

  function update() {
    const seconds = Math.max(0, performance.now() / 1000);
    earth.textContent = format.format(EARTH_KM_PER_SECOND * seconds);
    light.textContent = format.format(LIGHT_KM_PER_SECOND * seconds);
    elapsed.textContent = duration(seconds);
  }

  function stop() {
    if (timer !== null) clearInterval(timer);
    timer = null;
  }

  function start() {
    stop();
    update();
    if (!document.hidden) timer = setInterval(update, 1000);
  }

  pause.hidden = false;
  pause.addEventListener("click", () => {
    paused = !paused;
    if (paused) {
      stop();
      pause.textContent = "Resume counters";
    } else {
      start();
      pause.textContent = "Pause counters";
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else if (!paused) start();
  });
  window.addEventListener("pagehide", stop);
  window.addEventListener("pageshow", () => { if (!paused) start(); });

  start();
})();
