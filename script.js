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

  // Countdown to the ceremony: August 21, 2027 at 4:00 PM Pacific.
  var weddingDay = new Date("2027-08-21T16:00:00-07:00").getTime();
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

// RSVP form: sends each RSVP straight to Supabase.
// The public key can only add RSVPs, never read them (see supabase/setup.sql).
(function () {
  var form = document.getElementById("rsvp-form");
  if (!form) return;
  var errorBox = form.querySelector(".rsvp-error");
  var button = form.querySelector('button[type="submit"]');
  var thanks = document.querySelector(".rsvp-thanks");

  function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    errorBox.hidden = true;

    var name = form.full_name.value.trim();
    var choice = form.querySelector('input[name="attending"]:checked');
    var song = form.song_request.value.trim();

    if (!name) {
      showError("Please enter your full name.");
      form.full_name.focus();
      return;
    }
    if (!choice) {
      showError("Please let us know if you'll be attending.");
      return;
    }

    var attending = choice.value === "yes";
    button.disabled = true;
    button.textContent = "Sending…";

    fetch(window.SUPABASE_URL + "/rest/v1/rsvps", {
      method: "POST",
      headers: {
        apikey: window.SUPABASE_PUBLISHABLE_KEY,
        "Content-Type": "application/json",
        // Don't ask for the saved row back: guests aren't allowed to read RSVPs.
        Prefer: "return=minimal"
      },
      body: JSON.stringify({
        full_name: name.slice(0, 100),
        attending: attending,
        song_request: song ? song.slice(0, 200) : null,
        website: form.website.value
      })
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.hidden = true;
        thanks.querySelector(".thanks-message").textContent = attending
          ? "We can't wait to celebrate with you on August 21!"
          : "We'll miss you, and we're so grateful you let us know.";
        thanks.hidden = false;
        thanks.focus();
      })
      .catch(function () {
        showError("Sorry, something went wrong sending your RSVP. Please try again in a moment.");
        button.disabled = false;
        button.textContent = "Send RSVP";
      });
  });
})();

// Registry QR code: drawn from the "View our registry" link, so changing
// that one link in index.html updates the QR code too. Generated locally (qr.js).
(function () {
  var link = document.querySelector(".registry-link");
  var box = document.querySelector(".registry-qr");
  if (!link || !box || !window.QR) return;
  box.innerHTML = window.QR.toSvg(link.href, { dark: "#3b2a20" });
})();
