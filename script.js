// Hudson & Paola: menu toggle and countdown. No frameworks.

(function () {
  // Menu
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") setOpen(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });

  // Countdown to August 21, 2027 (Pacific time).
  // TODO: change the time to the ceremony start once it's set.
  var weddingDay = new Date("2027-08-21T00:00:00-07:00").getTime();
  var grid = document.getElementById("countdown");
  var done = document.querySelector(".countdown-done");
  var cells = {
    days: grid.querySelector('[data-unit="days"]'),
    hours: grid.querySelector('[data-unit="hours"]'),
    minutes: grid.querySelector('[data-unit="minutes"]'),
    seconds: grid.querySelector('[data-unit="seconds"]')
  };

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  function tick() {
    var diff = weddingDay - Date.now();
    if (diff <= 0) {
      grid.hidden = true;
      done.hidden = false;
      clearInterval(timer);
      return;
    }
    var s = Math.floor(diff / 1000);
    cells.days.textContent = Math.floor(s / 86400);
    cells.hours.textContent = pad(Math.floor((s % 86400) / 3600));
    cells.minutes.textContent = pad(Math.floor((s % 3600) / 60));
    cells.seconds.textContent = pad(s % 60);
  }

  var timer = setInterval(tick, 1000);
  tick();

  // If a photo hasn't been added yet, hide the broken image instead of showing an icon.
  document.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function () { img.style.visibility = "hidden"; });
  });
})();
