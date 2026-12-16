/* ==========================================================================
   PLURIDIS — Cookie consent + Meta Pixel
   Loaded on every page (before the other scripts).

   The Meta (Facebook/Instagram) Pixel is a tracking tool, so under the GDPR
   it may only load AFTER the visitor accepts. This file:
   1. shows a small banner on the first visit ("Refuser" / "Accepter"),
   2. remembers the choice in the browser (localStorage, for 6 months),
   3. loads the Pixel only if the visitor accepted,
   4. lets visitors change their mind through any link with
      data-cookie-settings (the "Cookies" link in the footer).

   To change the Pixel ID: edit PIXEL_ID below.
   To change the banner text: edit the HTML in showBanner().
   ========================================================================== */

const PIXEL_ID = "1695142048787003";
const CONSENT_KEY = "pluridis-cookie-consent"; // where the choice is stored
const CONSENT_MONTHS = 6; // after this, the banner asks again

/* ---------- Remember the choice ---------- */

function readConsent() {
  try {
    const saved = JSON.parse(localStorage.getItem(CONSENT_KEY));
    if (!saved) return null;
    const ageInMonths = (Date.now() - saved.date) / (1000 * 60 * 60 * 24 * 30);
    return ageInMonths < CONSENT_MONTHS ? saved.choice : null;
  } catch {
    return null; // storage blocked or corrupted: ask again
  }
}

function saveConsent(choice) {
  try {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ choice, date: Date.now() }),
    );
  } catch {
    /* storage blocked: the choice still applies for this visit */
  }
}

/* ---------- The Meta Pixel (the client's code, unchanged) ---------- */

let pixelLoaded = false;

function loadMetaPixel() {
  if (pixelLoaded) return;
  pixelLoaded = true;

  /* eslint-disable */
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = "2.0";
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(
    window,
    document,
    "script",
    "https://connect.facebook.net/en_US/fbevents.js",
  );
  /* eslint-enable */

  fbq("init", PIXEL_ID);
  fbq("track", "PageView");
}

/* Delete the cookies the Pixel sets (_fbp, _fbc) when consent is refused */
function removeMetaCookies() {
  const host = window.location.hostname;
  const domains = [
    "",
    host,
    "." + host,
    "." + host.split(".").slice(-2).join("."),
  ];
  ["_fbp", "_fbc"].forEach((name) => {
    domains.forEach((domain) => {
      document.cookie =
        `${name}=; max-age=0; path=/` + (domain ? `; domain=${domain}` : "");
    });
  });
}

/* ---------- The banner ---------- */

function showBanner() {
  if (document.querySelector(".cookie-banner")) return;

  const banner = document.createElement("div");
  banner.className = "cookie-banner";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-label", "Cookies");
  banner.innerHTML = `
    <p class="cookie-banner__text">
      <strong>Un petit cookie ?</strong>
      Avec votre accord, nous utilisons le pixel de Meta (Facebook et
      Instagram) pour mesurer l’efficacité de nos publicités.
      <a href="mentions-legales.html#cookies">En savoir plus</a>
    </p>
    <div class="cookie-banner__buttons">
      <button class="cookie-banner__btn" type="button" data-choice="denied">
        Refuser
      </button>
      <button class="cookie-banner__btn" type="button" data-choice="granted">
        Accepter
      </button>
    </div>
  `;

  banner.querySelectorAll("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const choice = button.dataset.choice;
      saveConsent(choice);
      banner.remove();

      if (choice === "granted") {
        loadMetaPixel();
      } else {
        removeMetaCookies();
        // Changed their mind after accepting: reload so the Pixel is gone
        if (pixelLoaded) window.location.reload();
      }
    });
  });

  document.body.appendChild(banner);
}

/* ---------- Start ---------- */

document.addEventListener("DOMContentLoaded", () => {
  const choice = readConsent();

  if (choice === "granted") loadMetaPixel();
  if (choice === null) showBanner();

  // "Cookies" link in the footer: show the banner again
  document.querySelectorAll("[data-cookie-settings]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showBanner();
    });
  });
});
