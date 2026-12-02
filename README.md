# wernerherzog.org: Werner Herzog Foundation

A static rebuild of the Werner Herzog Foundation website with [Astro](https://astro.build).
It looks the same as the current site but is split into data, content and components
so new content is quick to add. The output is plain HTML/CSS, which can be hosted anywhere.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
```

## Where things live

| What | Where |
|---|---|
| Menu, homepage intro text, languages, footer | `src/data/site.ts` |
| Subpage content (Founder, Purpose, Award, Contact…) | `src/content/pages/<slug>.md` |
| Foundation news (one file each) | `src/content/news/*.md` |
| Film Award winners (one file per year) | `src/content/awards/<year>.md` |
| Award page intro text | `src/content/pages/werner-herzog-stiftung-filmpreis.md` |
| Governing Body (names, roles, photos, order) | `src/content/board.yaml`, photos in `public/images/board/` |
| Contact e-mail for the "Send E-Mail" button | `contactEmail` in `src/data/site.ts` |
| Donation page: text, card link, bank details, cash, crypto wallets | `src/content/pages/werner-herzog-stiftung-spenden.md` |
| Layout (header, background, menu, footer) | `src/layouts/Base.astro`, `src/components/` |
| Homepage | `src/pages/index.astro` |
| News page | `src/pages/werner-herzog-stiftung-news.astro` (automatic) |
| Original stylesheets (unchanged apart from the font path) | `public/styles/*.css` |
| Rebuild additions | `public/styles/site.css` |
| Images, font, favicon | `public/images/`, `public/fonts/`, `public/favicon.*` |

URLs match the current site without `.html`, so `werner-herzog-stiftung-zweck.html`
is now `/werner-herzog-stiftung-zweck/`. Set up redirects for the old URLs at launch.

## Fill a subpage

Create `src/content/pages/werner-herzog-stiftung-zweck.md`:

```md
---
title: Purpose   # optional, overrides the title in site.ts
---

Text in **Markdown** or HTML…
```

Optional frontmatter: `subtitle` (bold second heading), `topButton: true` (adds the
"Top" button), `hideTitle: true`, and `layout: sections` for pages made of full-width
bands (white and grey). With `layout: sections` the body contains its own
`<div class="container">` blocks; see the Founder and Purpose pages for examples.

To add a new subpage, add `{ slug, title }` to `subpages` in `src/data/site.ts`,
then link to `/<slug>/` from the menu (`nav`) or anywhere else.

## Add a news item

Create `src/content/news/2027-01-10-my-news.md` and put images in `public/images/news/`:

```md
---
label: "January 2027"                 # bold heading
subtitle: "Events of the Werner Herzog Foundation"   # optional line under it
date: 2027-01-10                      # only sets the order (newest first)
more: /werner-herzog-stiftung-filmpreis-2027/          # optional "more" button (path or URL)
# moreLabel: more                     # button text, default "more"
# draft: true                         # keeps it out of the build
---

<p><b>Friday, January 15, 2027, 7 pm</b><br>Screening of …</p>

<p><img src="/images/news/my-image.jpg" style="width:400px" alt=""></p>
```

Videos: paste the YouTube/Vimeo embed inside `<div class="video">…</div>`.

## Add an award year

Create `src/content/awards/2027.md` and put the photo in `public/images/award/`:

```md
---
year: 2027
summary: "The Werner Herzog Film Award 2027 goes to … for the film …"
images:
  - src: /images/award/winner-2027.jpg
  # two winners: add a second image with a caption each
  #  - src: /images/award/second.jpg
  #    caption: "NAME"
---

Text for the year's own page (/werner-herzog-stiftung-filmpreis-2027/), in Markdown or HTML.
```

The year then appears at the top of the Award page with its "more" button, and its
own page is generated automatically. A year without body text shows the summary and
a placeholder note.

## Donation page

Step-by-step guide for the Foundation: [DONATIONS.md](DONATIONS.md).

All options are set at the top of `src/content/pages/werner-herzog-stiftung-spenden.md`.
While details are missing, each option shows a "will be added soon" placeholder
(`showPlaceholders: false` hides them instead).

- **Credit card:** `cardUrl` is a link to a hosted payment page (Stripe Payment
  Link, PayPal, betterplace …). Card details never touch this site.
- **Bank transfer:** `iban`, `bic`, `bank`, `reference`.
- **Cash:** `cash` is a short text saying where cash donations are accepted.
- **Crypto:** one entry per wallet (`currency`, `network`, `address`). The page shows
  a QR code generated at build time. The address is not written into the HTML as
  text; visitors click "Show address" / "Copy address" to get it. This keeps it away
  from simple scrapers. It is not real protection, because the QR code can be decoded
  and the address is public on the blockchain anyway. The build fails if an address
  does not match the network's format, so typos cannot go live. Only use addresses
  the Foundation has confirmed in writing, and keep this repository private.

## Changes from the original

- The page now runs in standards mode (the original had no doctype). Layout
  differences are a few pixels at most.
- jQuery and Modernizr were removed; nothing on the page used them.
- Footer legal links open in the same tab (the original opened them in a new tab).
- Added favicons (`favicon.svg` turns white in dark mode, `favicon.ico`
  fallback, `apple-touch-icon.png`).

## Not migrated yet

Done: homepage, Founder, Purpose, Governing Body, Civil-law Foundation, News
(all 23 entries), Award (2016–2026), both Partner pages and Contact.

Still to do:
- Impressum and Datenschutz
- profile texts of the board members, text of the award-year pages and of the
  pages behind the News "more" buttons
- the contact e-mail address (`contactEmail` in `src/data/site.ts`)
- Donate page (`src/content/pages/werner-herzog-stiftung-spenden.md`): the
  Foundation's card payment link, bank details, cash location and crypto wallet
  addresses, and approval of the draft text
- the German version (`/de/`)

The board photos and the news images were cut from screenshots of the live site.
Replace them with the original files from the client when available, using the same
file names (`public/images/board/`, `public/images/news/`; the news images already
use the live site's file names).
