/* ==========================================================================
   PLURIDIS — À propos page scripts
   1. Team: hovering a name shows that person's card (arrows on phones)
   2. Missions et valeurs: plays the entrance animation when scrolled to
   3. Nos créations: "Lire les infos" button on the show cards
   (Simple fade-ins and the timeline hover are handled by main.js and CSS.)
   ========================================================================== */

/* 1. TEAM
   Each name button has a data-member (e.g. "theo") that matches the
   data-member of one card. Hover, click/tap or Tab to a name to show its card.
   ========================================================================== */
const teamNames = document.querySelectorAll(".team__name");
const memberCards = document.querySelectorAll(".member-card");

function showMember(memberId) {
  teamNames.forEach((name) => {
    const isSelected = name.dataset.member === memberId;
    name.classList.toggle("is-active", isSelected);
    name.setAttribute("aria-pressed", isSelected);
  });

  memberCards.forEach((card) => {
    card.classList.toggle("is-active", card.dataset.member === memberId);
  });

  fitActiveCard();
}

/* Every card fits inside the screen: if the shown card is taller than the
   screen (minus ROOM_ABOVE for the navbar), its photo shrinks step by step
   (and the text a little) until it fits. Sizes are in css/a-propos.css
   (--fit on .member-card__photo and .member-card__bio). */
const ROOM_ABOVE = 110; // px kept free for the navbar

function fitActiveCard() {
  const card = document.querySelector(".member-card.is-active");
  if (!card) return;
  const maxHeight = window.innerHeight - ROOM_ABOVE;
  let fit = 1;
  card.style.setProperty("--fit", fit);
  while (card.offsetHeight > maxHeight && fit > 0.3) {
    fit -= 0.05;
    card.style.setProperty("--fit", fit.toFixed(2));
  }
}

window.addEventListener("resize", fitActiveCard);

/* On phones the names are a sideways row of pills: this scrolls the row
   (never the page) so the chosen pill sits on the left edge, and the next
   names stay visible to its right. Does nothing on desktop. */
const namesRow = document.querySelector(".team__names");

function scrollPillToLeft(memberId) {
  const pill = namesRow?.querySelector(`[data-member="${memberId}"]`);
  if (!pill) return;
  const padding = parseFloat(getComputedStyle(namesRow).paddingLeft) || 0;
  const offset =
    pill.getBoundingClientRect().left -
    namesRow.getBoundingClientRect().left -
    padding;
  namesRow.scrollBy({ left: offset, behavior: "smooth" });
}

// Hovering a name only switches cards on devices with a real mouse
// (on phones the row scrolls under the finger, which must not switch cards)
const canHover = window.matchMedia("(hover: hover)").matches;

teamNames.forEach((name) => {
  const memberId = name.dataset.member;
  if (canHover) {
    name.addEventListener("mouseenter", () => showMember(memberId));
  }
  name.addEventListener("focus", () => showMember(memberId));
  name.addEventListener("click", () => {
    showMember(memberId); // phones & tablets
    scrollPillToLeft(memberId);
  });
});

// When the page opens, show the first person of the list
if (teamNames.length) showMember(teamNames[0].dataset.member);

/* Arrows on phones: go to the previous / next person (loops around) */
function stepMember(step) {
  const cards = [...memberCards];
  const current = cards.findIndex((card) =>
    card.classList.contains("is-active"),
  );
  const next = cards[(current + step + cards.length) % cards.length];
  showMember(next.dataset.member);

  scrollPillToLeft(next.dataset.member);
}

document
  .querySelector(".team__arrow--prev")
  ?.addEventListener("click", () => stepMember(-1));
document
  .querySelector(".team__arrow--next")
  ?.addEventListener("click", () => stepMember(1));

/* 2. MISSIONS ET VALEURS
   Adds the class "is-in" to the section when it scrolls into view.
   All the animations themselves are in css/a-propos.css (section 5).
   ========================================================================== */
const missions = document.querySelector(".missions");
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (missions) {
  if (!("IntersectionObserver" in window) || reduceMotion) {
    missions.classList.add("is-in"); // just show everything
  } else {
    const missionsObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          missions.classList.add("is-in");
          missionsObserver.disconnect(); // play only once
        }
      },
      { threshold: 0.25 },
    );
    missionsObserver.observe(missions);
  }
}

/* 3. NOS CRÉATIONS — "Lire les infos"
   Hovering a card shows its photo and fades the text. The button brings the
   text back (and its label switches to "Voir la photo" to undo).
   Moving the cursor off the card puts everything back as it was.
   ========================================================================== */
const READ_LABEL = "Lire les infos";
const PHOTO_LABEL = "Voir la photo";

document.querySelectorAll(".creation-card").forEach((card) => {
  const button = card.querySelector(".creation-card__read");
  if (!button) return;

  function setReading(isReading) {
    card.classList.toggle("is-reading", isReading);
    button.setAttribute("aria-pressed", isReading);
    button.textContent = isReading ? PHOTO_LABEL : READ_LABEL;
  }

  button.addEventListener("click", () => {
    setReading(!card.classList.contains("is-reading"));
  });

  card.addEventListener("mouseleave", () => setReading(false));
});
