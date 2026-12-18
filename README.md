# Polly Creative Studios — website

Static site: open `index.html` in a browser, or upload the whole folder to any
static host (Netlify, Vercel, GitHub Pages, Squarespace developer mode…).

## Pages

`#home` (one image), `#what` (work), `#who` (about), `#how` (services),
`#when` (contact). Old links (`#work`, `#about`, `#services`, `#info`,
`#what-events` …) still land on the right page.

White background only, one typeface (Work Sans) in two sizes. Every photo is
shown in the same 2:3 frame; the full uncropped image opens when clicked.

## Editing

| What | Where |
|---|---|
| Work images + titles | `assets/js/work.js` — one line per photo |
| Home image | `index.html`, the `home__image` block |
| Email, Instagram, form endpoint | top of `assets/js/main.js` (`CONFIG`) |
| Copy (Who, How) | `index.html` |
| Colours / sizes / image ratio | top of `assets/css/style.css` (`:root`) |

### Adding photos
1. Export a JPG around 1400px on the long side into `assets/img/`.
2. Add a line in `assets/js/work.js`. The grid shows them in that order with
   the `project` as title and the `client` beside it.

### Contact form
Enquiries are sent to pollycreativestudios@gmail.com through FormSubmit
(`formEndpoint` in `assets/js/main.js`, no account needed). The first
submission triggers an activation email to that inbox: click the link once.
If sending fails, or `formEndpoint` is empty, "Send" opens the visitor's
email app with the enquiry filled in, addressed to the same email.
