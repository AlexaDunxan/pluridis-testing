/* ==========================================================================
   PLURIDIS — tick, tick… BOOM! page script
   1. Live countdown to the première (hero + booking panel)
   2. Booking panel slides in after the hero and out at the end
   3. Booking panel always fits the screen height (desktop)
   ========================================================================== */

/* 1. COUNTDOWN
   Every element with data-countdown gets updated; inside it, each
   data-unit ("days", "hours", "minutes", "seconds") shows that number.
   ========================================================================== */

// Première: Friday 12 February 2027 at 19:30, Brussels time (UTC+1 in winter)
const PREMIERE = new Date("2027-02-12T19:30:00+01:00");

const countdowns = document.querySelectorAll("[data-countdown]");

function pad(number) {
  return String(number).padStart(2, "0");
}

function updateCountdowns() {
  // Time left in seconds (never below zero: after the première it shows 00)
  const secondsLeft = Math.max(0, Math.floor((PREMIERE - Date.now()) / 1000));

  const values = {
    days: Math.floor(secondsLeft / 86400),
    hours: Math.floor((secondsLeft % 86400) / 3600),
    minutes: Math.floor((secondsLeft % 3600) / 60),
    seconds: secondsLeft % 60,
  };

  countdowns.forEach((countdown) => {
    countdown.querySelectorAll("[data-unit]").forEach((element) => {
      element.textContent = pad(values[element.dataset.unit]);
    });
  });
}

if (countdowns.length) {
  updateCountdowns();
  setInterval(updateCountdowns, 1000);
}

/* 2. BOOKING PANEL SLIDE (desktop)
   The panel is "in" while the content section (.ttb-body) covers the screen:
   - it slides in once the top of the content passes ENTER_LINE
     (a fraction of the screen height from the top: 0.4 = 40%;
     bigger = earlier, smaller = later)
   - it slides out once the bottom of the content rises above EXIT_LINE
     (1 = as soon as it appears at the bottom of the screen, 0.5 = when it
     reaches the middle: bigger = earlier, smaller = later)
   The slide itself is in css/tick-tick-boom.css (section 5).
   ========================================================================== */
const ENTER_LINE = 0.4;
const EXIT_LINE = 0.5;

const panel = document.querySelector(".ttb-panel");
const body = document.querySelector(".ttb-body");

function updatePanel() {
  const box = body.getBoundingClientRect();
  const screenHeight = window.innerHeight;
  const contentCoversScreen =
    box.top <= screenHeight * ENTER_LINE &&
    box.bottom >= screenHeight * EXIT_LINE;
  panel.classList.toggle("is-in", contentCoversScreen);
}

if (panel && body) {
  updatePanel();
  window.addEventListener("scroll", updatePanel, { passive: true });
  window.addEventListener("resize", updatePanel);
}

/* 3. PANEL FITS THE SCREEN (desktop)
   The CSS already tightens the panel on shorter screens. If the content is
   still taller than the screen, it gets shrunk (zoom) just enough to fit,
   so the panel never needs to scroll. Phones and tablets are left alone.
   ========================================================================== */
const panelInner = document.querySelector(".ttb-panel__inner");
const desktop = window.matchMedia("(min-width: 1001px)");

function fitPanel() {
  panelInner.style.zoom = ""; // measure at normal size first
  if (!desktop.matches) return;
  const roomForNavbar = parseFloat(getComputedStyle(panel).paddingTop);
  const ratio = (panel.clientHeight - roomForNavbar) / panelInner.scrollHeight;
  if (ratio < 1) panelInner.style.zoom = ratio;
}

if (panel && panelInner) {
  fitPanel();
  window.addEventListener("resize", fitPanel);
  window.addEventListener("load", fitPanel); // again once fonts and images are in
}
