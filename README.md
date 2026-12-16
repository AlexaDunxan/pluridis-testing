# Pluridis — site web

Plain HTML, CSS and JavaScript. No build step, no framework: open `index.html` in a browser to see it.

```
pluridis-site/
├── index.html            ← home page: texts, links, sponsors, news cards, form
├── a-propos.html         ← À propos page: history, team, missions, créations
├── tick-tick-boom.html   ← Shows page (for now: Tick, tick… BOOM!, the only show)
├── sponsors.html         ← Sponsors page: one card per sponsor + "Devenir partenaire"
├── mentions-legales.html ← Mentions légales + privacy policy (the form links to #donnees)
├── css/
│   ├── styles.css        ← shared styling (all pages). Colours & fonts at the top (section 1)
│   ├── nav-overlay.css   ← look & animation of the burger menu
│   ├── a-propos.css      ← styling for the À propos page only
│   ├── tick-tick-boom.css ← styling for the Tick, tick… BOOM! page only
│   ├── sponsors.css      ← styling for the Sponsors page only
│   └── mentions-legales.css ← styling for the Mentions légales page only
├── js/
│   ├── main.js           ← sticky navbar, contact form, entrance animations, sponsors loop
│   ├── nav-overlay.js    ← burger menu: its HTML (links, socials, team text) + open/close
│   ├── a-propos.js       ← À propos only: team hover, missions animation
│   └── tick-tick-boom.js ← Tick, tick… BOOM! only: live countdown to the première
└── images/
    ├── hero-repetition.jpg
    ├── logo.svg          ← black logo, shown white on the site with a CSS filter
    ├── logo-outline.svg  ← faint logo in the background of the burger menu
    ├── logo-symbol-red.svg  ← red logo symbol in the À propos hero
    ├── star.svg          ← the Pluridis star (À propos page; also built into a-propos.css)
    ├── affiche-tick-tick-boom.jpg ← official poster (À propos, "Notre histoire" card)
    ├── creations/        ← show photos behind the "Nos créations" cards (À propos)
    ├── arch.svg          ← red arch around the team photos (À propos)
    ├── team.png          ← team photo in the burger menu
    └── sponsors/         ← sponsor logos (red versions + "-original" colour versions)
```

Every file starts with a short table of contents, and the sections inside are numbered to match.

## Common edits

| What                                       | Where                                                                              |
| ------------------------------------------ | ---------------------------------------------------------------------------------- |
| Colours, fonts                             | the variables in `:root`, top of `css/styles.css`                                  |
| Hero photo position                        | `background-position` in `.hero` (higher % = photo sits higher)                    |
| Where the hero photo fades into red        | the `85vh` / `85%` stop in the `.hero` gradient                                    |
| How far the red section overlaps the photo | `--hero-overlap` in `.flow`                                                        |
| News photos                                | put `news-1.jpg` etc. in `images/` and uncomment the `<img>` line in each card     |
| Sponsors: add/remove a logo                | the `<li class="sponsor">` items in `index.html` (comment above the band explains) |
| Sponsors: scroll speed                     | `--sponsors-speed` in `.sponsors` (bigger = slower)                                |
| Entrance animations: what animates         | add/remove the `data-reveal` attribute on elements in `index.html`                 |
| Entrance animations: distance, speed       | `.js [data-reveal]` in `css/styles.css` (section 12)                               |
| News card hover lift                       | `.news-card:hover` in `css/styles.css`                                             |
| Navbar links hide after scrolling          | `SCROLL_THRESHOLD` in `js/main.js`                                                 |

### The red line

It's one SVG path inside `.flow` in `index.html`, stretched over the whole red area. It's hidden below
1000px wide, where the layout stacks. Its fade (transparent → red) is set by `y1` / `y2` on the
`<linearGradient>` just above the path: the line's height runs from 0 to 1560. For an exact match
with Figma, export the line as SVG and paste its `d="…"` into the `<path>`.

## À propos page

- **Team**: each person has a name button and a card in `a-propos.html`, linked by the same
  `data-member` value. Hovering (or clicking / tabbing to) a name shows the matching card.
  To add a photo, put it in `images/team/` and uncomment the `<img>` line in the card.
  Cards marked `⚠ À COMPLÉTER` still need their role, bio and links.
- **Timeline**: one `<li>` per event. `is-current` gives a red star, `is-future` a grey one.
- **Missions et valeurs**: its bigger entrance animation is in `css/a-propos.css` section 5.
  Each element's `--d` (in the HTML) is how long it waits before animating.
- On the home page the entrance animations wait for the first scroll because its `<body>` has
  `data-reveal-after-scroll`; other pages animate what's on screen straight away.

## Shows page (tick-tick-boom.html)

- Every "Shows", "Le spectacle" and "Tick, tick… BOOM" link points here.
- **Tickets**: every "Billetterie" / "Réserver vos places" button (all pages) opens the
  Utick ticket shop of the Comédie Claude Volter in a new tab. To change the link, search the
  project for `shop.utick.net` and replace it everywhere.
- **Colours & fonts**: the variables at the top of `css/tick-tick-boom.css` (from the project doc
  "ttb-page-couleurs-retenues"). This page also uses Unbounded, Fraunces and Archivo.
- **Countdown**: the première date is `PREMIERE` at the top of `js/tick-tick-boom.js`.
- **Booking panel**: its contents stick to the top of the screen while the right side scrolls
  (desktop only; on tablets and phones it sits between the hero and the content).
- **Placeholders**: actor photos, teaser video, coulisses photos, venue logo, ticketing link and
  the live musicians' names (all marked in the HTML).

## Sponsors page (sponsors.html)

- **Add a sponsor**: copy a whole `<article class="sponsor-card">` (with the comment above it),
  paste it where it should appear and change the logo, name, text and link. The grid places
  the cards itself, up to 3 per row, centred (2 on small tablets, 1 on phones).
- **Logos** go in `images/sponsors/`. Red (#f40000) versions look best in the white logo box.
  Sponsors without a logo yet use a red text stand-in (`sponsor-card__logo-text`).
- The sponsors here and in the home page band are two separate lists: update both.
  In the band, each logo is a link (`<a class="sponsor__link" href="...">`); the band repeats
  the logos by itself so it's always full, however few sponsors there are.
- The "Devenir partenaire" button goes to the contact form on the home page.

## Cookie banner + Meta Pixel (js/consent.js)

- The Meta Pixel (ID `1695142048787003`) only loads **after** the visitor clicks "Accepter"
  in the cookie banner (GDPR). Never paste the Pixel code directly into a page.
- The choice is remembered for 6 months in the browser (localStorage). The "Cookies" link in
  every footer (`data-cookie-settings`) shows the banner again.
- Change the Pixel ID or the banner text at the top of `js/consent.js`; the banner's look is
  in `css/styles.css` (search for "Cookie banner").
- To test the banner again in your browser: DevTools → Application → Local Storage → delete
  `pluridis-cookie-consent`.

## Burger menu (nav overlay)

The menu's HTML is written once, in `js/nav-overlay.js`, and added to every page that loads it.
To change a link, a social or the team text, edit it there.
On a new page, include the burger button, `css/nav-overlay.css` in the `<head>` and
`js/nav-overlay.js` before `</body>` (before `main.js`).
Slide speed: `--door-speed` at the top of `css/nav-overlay.css`.

## Contact form (Web3Forms)

1. Go to https://web3forms.com, enter `pluridisasbl@gmail.com`, and you'll get an access key by email.
2. In `index.html`, replace `YOUR_ACCESS_KEY_HERE` with that key.
3. Upload the site and send yourself a test message.

The free plan covers 250 messages a month and needs no account. The key is public by design, so it's
fine to have it in the HTML. Spam is filtered by the hidden `botcheck` field.
The success/error texts are in `js/main.js` (`MESSAGES`).

## Before going live

- **Sponsors**: remove every item marked `⚠ FILLER` in `index.html` and `sponsors.html` (they're for the client preview
  only), replace the SPOTT text with its logo, and fill in the sponsor texts and links.
- Fill in the `#` links: the Pluridis LinkedIn (burger menu, `js/nav-overlay.js`) and the
  sponsors' websites (`sponsors.html`). Instagram (`@pluridis.asbl`) and Facebook are already linked.
- **Mentions légales** (`mentions-legales.html`): a draft to be checked by the client. Fill in the
  `[à compléter]` bits (site address, publication manager, host, data retention time). Update section 6 (Cookies) if another tracking tool is
  added or the fonts are self-hosted.
- GDPR: Google Fonts loads from Google's servers. For a Belgian/EU site it's safer to self-host:
  download Bricolage Grotesque and Roboto Condensed (e.g. via https://gwfh.mranftl.com), put them in
  `/fonts`, and replace the `<link>` to Google with `@font-face` rules.
- Ask for a larger version of the hero photo (the current one is 1024px wide and goes slightly soft
  on big screens).
