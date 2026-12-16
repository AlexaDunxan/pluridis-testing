/* ==========================================================================
   PLURIDIS — Navigation overlay (the menu that opens from the burger)
   --------------------------------------------------------------------------
   The menu's HTML lives here, in one place, and is added to the page
   automatically. So every page that loads this file gets the same menu:
   to change a link or a text, edit it ONCE below.

   To use it on a new page, that page needs:
     - the burger button:  <button class="nav__burger" ...>
     - in <head>:          <link rel="stylesheet" href="css/nav-overlay.css">
     - before </body>:     <script src="js/nav-overlay.js"></script>

   Contents
     1. Menu HTML  ← edit links, texts, socials here
     2. Letter bounce (splits link text into letters)
     3. Open / close
   ========================================================================== */

/* 1. MENU HTML
   ========================================================================== */
const NAV_OVERLAY_HTML = `
<div class="nav-overlay" id="nav-overlay" role="dialog" aria-modal="true" aria-label="Menu">

  <!-- LEFT HALF: links (slides in from the left) -->
  <div class="nav-overlay__panel nav-overlay__panel--left">

    <button class="nav-overlay__close" type="button" aria-label="Fermer le menu">
      <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 8 L32 32 M32 8 L8 32"/></svg>
    </button>

    <nav aria-label="Menu principal">
      <ul class="nav-overlay__links">
        <li><a href="index.html">Accueil</a></li>
        <li><a href="tick-tick-boom.html">Shows</a></li>
        <li><a href="a-propos.html">À Propos</a></li>
        <li><a href="sponsors.html">Sponsors</a></li>
        <li><a href="index.html#contact">Contact</a></li>
      </ul>
    </nav>

    <div class="nav-overlay__bottom">
      <ul class="nav-overlay__socials">
        <!-- LinkedIn: URL still to come from the client (replace the #) -->
        <li>
          <a href="#" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="4" height="12"/><circle cx="5" cy="4.5" r="2"/><path d="M10 9h4v2c.8-1.4 2.2-2.3 4-2.3 2.6 0 4 1.7 4 4.8V21h-4v-6.6c0-1.6-.6-2.5-1.9-2.5-1.4 0-2.1 1-2.1 2.5V21h-4z"/></svg>
            Pluridis
          </a>
        </li>
        <li>
          <a href="https://www.instagram.com/pluridis.asbl/" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true" class="is-outline"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="0.6"/></svg>
            @pluridis.asbl
          </a>
        </li>
        <li>
          <a href="https://www.facebook.com/p/Pluridis-ASBL-61594764825704/" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4V14h2.7v8z"/></svg>
            Pluridis
          </a>
        </li>
        <li>
          <a href="mailto:pluridisasbl@gmail.com">
            <svg viewBox="0 0 24 24" aria-hidden="true" class="is-outline"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6l8.5 7 8.5-7"/></svg>
            pluridisasbl@gmail.com
          </a>
        </li>
      </ul>
      <a class="nav-overlay__legal" href="mentions-legales.html">Mentions légales</a>
    </div>
  </div>

  <!-- RIGHT HALF: team (slides in from the right) -->
  <div class="nav-overlay__panel nav-overlay__panel--right">

    <!-- Faint logo outline in the background (clipped to this half) -->
    <img class="nav-overlay__deco" src="images/logo-outline.svg" alt="">

    <div class="nav-overlay__team">
      <h2 class="nav-overlay__title">
        <svg class="nav-overlay__star" viewBox="0 0 60 60" aria-hidden="true"><path d="M30 4 L30 56 M8 17 L52 43 M8 43 L52 17"/></svg>
        La Team
        <svg class="nav-overlay__star" viewBox="0 0 60 60" aria-hidden="true"><path d="M30 4 L30 56 M8 17 L52 43 M8 43 L52 17"/></svg>
      </h2>
      <div class="nav-overlay__text">
        <p>Après plusieurs années à travailler ensemble sur différents projets, on se retrouve pour créer notre propre ASBL,</p>
        <p class="nav-overlay__name"><strong>PLURIDIS</strong>!</p>
        <a class="btn nav-overlay__btn" href="a-propos.html#equipe">Découvrir</a>
      </div>
    </div>

    <img class="nav-overlay__photo" src="images/team.webp" alt="L’équipe de Pluridis">
    <a class="nav-overlay__logo" href="index.html">
      <img src="images/logo.svg" alt="Pluridis — accueil">
    </a>
  </div>

</div>
`;

document.body.insertAdjacentHTML("beforeend", NAV_OVERLAY_HTML);

/* 2. LETTER BOUNCE
   Wraps every letter of the big links in a <span> so each letter can
   bounce on its own (the animation itself is in css/nav-overlay.css).
   The full word stays readable for screen readers via aria-label.
   ========================================================================== */
document.querySelectorAll(".nav-overlay__links a").forEach((link) => {
  const text = link.textContent.trim();
  link.setAttribute("aria-label", text);
  link.innerHTML = [...text]
    .map((letter, i) =>
      letter === " "
        ? " "
        : `<span class="letter" style="--i: ${i}" aria-hidden="true">${letter}</span>`,
    )
    .join("");
});

/* 3. OPEN / CLOSE
   ========================================================================== */
const navOverlay = document.getElementById("nav-overlay");
const navBurger = document.querySelector(".nav__burger");
const navClose = navOverlay.querySelector(".nav-overlay__close");

function openNavOverlay() {
  navOverlay.classList.add("is-open");
  navBurger.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden"; // the page behind stays where it was
  navClose.focus();
}

function closeNavOverlay() {
  navOverlay.classList.remove("is-open");
  navBurger.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  navBurger.focus();
}

navBurger.addEventListener("click", openNavOverlay);
navClose.addEventListener("click", closeNavOverlay);

// Close when a link is clicked (so #contact etc. scroll to the right place)
navOverlay.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavOverlay);
});

// Close with the Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navOverlay.classList.contains("is-open")) {
    closeNavOverlay();
  }
});
