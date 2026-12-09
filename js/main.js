/* ==========================================================================
   PLURIDIS — small scripts
   1. Sticky navbar
   2. Contact form (sends without leaving the page)
   3. Entrance animations (elements fade up as you scroll to them)
   4. Sponsors band (duplicates the logos so the scroll loops)
   The burger menu has its own file: js/nav-overlay.js
   ========================================================================== */

/* 1. STICKY NAVBAR
   Adds the class "is-scrolled" to the header as soon as the page is
   scrolled down, and removes it when back at the very top.
   The look of both states is in css/styles.css (section 5).
   ========================================================================== */
const header = document.querySelector(".site-header");
const SCROLL_THRESHOLD = 10; // pixels scrolled before the links hide

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > SCROLL_THRESHOLD);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader(); // also check on page load (e.g. after a refresh mid-page)

/* 2. CONTACT FORM
   Without this script the form still works: the visitor is sent to a
   Web3Forms "thank you" page. With it, the message is sent in the
   background and a confirmation appears under the button.
   ========================================================================== */
const form = document.querySelector(".contact-form");

if (form) {
  // only on pages that have the contact form
  const statusText = form.querySelector(".contact-form__status");
  const submitButton = form.querySelector('button[type="submit"]');

  const MESSAGES = {
    sending: "Envoi en cours…",
    success:
      "Merci ! Votre message a bien été envoyé. Nous vous répondrons rapidement.",
    error:
      "Oups, le message n’a pas pu être envoyé. Réessayez ou écrivez-nous à pluridisasbl@gmail.com.",
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    statusText.classList.remove("is-error");
    statusText.textContent = MESSAGES.sending;
    submitButton.disabled = true;

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const result = await response.json();

      if (response.ok && result.success) {
        statusText.textContent = MESSAGES.success;
        form.reset();
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error("Contact form error:", error);
      statusText.textContent = MESSAGES.error;
      statusText.classList.add("is-error");
    } finally {
      submitButton.disabled = false;
    }
  });
}

/* 3. ENTRANCE ANIMATIONS
   Elements with the data-reveal attribute (in index.html) fade up into place
   the first time they scroll into view. Elements that share the same parent
   appear one after the other.
   On pages whose <body> has the attribute data-reveal-after-scroll (the home
   page), nothing appears until the visitor starts scrolling, so the first big
   sentence stays hidden on arrival even though it's already on screen.
   On other pages, elements already on screen fade in straight away.
   The look (distance, speed) is in css/styles.css, section 12.
   ========================================================================== */
const REVEAL_STAGGER = 0.12; // seconds between elements of the same group

const revealElements = document.querySelectorAll("[data-reveal]");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

function showRevealElement(element) {
  element.classList.add("is-visible");
}

if (!("IntersectionObserver" in window) || prefersReducedMotion) {
  // Old browser or reduced motion: just show everything
  revealElements.forEach(showRevealElement);
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          showRevealElement(entry.target);
          revealObserver.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
  );

  // Stagger: each element waits a little longer than the previous one
  // in the same group (same parent)
  const groupCounts = new Map();
  revealElements.forEach((element) => {
    const index = groupCounts.get(element.parentElement) || 0;
    groupCounts.set(element.parentElement, index + 1);
    element.style.setProperty("--reveal-delay", `${index * REVEAL_STAGGER}s`);
  });

  function startReveals() {
    revealElements.forEach((element) => revealObserver.observe(element));
  }

  const waitForScroll = document.body.hasAttribute("data-reveal-after-scroll");

  // Start watching straight away, or only once scrolling begins
  // (unless the page was opened already scrolled down)
  if (!waitForScroll || window.scrollY > 0) {
    startReveals();
  } else {
    window.addEventListener("scroll", startReveals, {
      once: true,
      passive: true,
    });
  }
}

/* 4. SPONSORS BAND
   Copies the list of logos once, so the band scrolls in an endless loop
   (the animation itself is in css/styles.css, section "Sponsors").
   The copy is hidden from screen readers so logos aren't read twice.
   ========================================================================== */
const sponsorsTrack = document.querySelector(".sponsors__track");

if (sponsorsTrack) {
  [...sponsorsTrack.children].forEach((item) => {
    const copy = item.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    sponsorsTrack.appendChild(copy);
  });
}
