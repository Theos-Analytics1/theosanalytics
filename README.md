# Theos Analytics website

Business intelligence and strategic research consultancy. Static site for GitHub Pages: no framework, no dependencies.

Live at https://theos-analytics1.github.io/theosanalytics/

## Pages

| File | Content |
| --- | --- |
| `index.html` | Home: animated hero with a sample dashboard, services, portfolio preview, report anatomy, process, pricing, FAQ |
| `services.html` | Seven services with scope, price, turnaround and a sample output for each |
| `portfolio.html` | Eleven research analyses with sector and framework filters and a detail view for each |
| `about.html` | Founder profile, principles, sources and tools |
| `contact.html` | Enquiry form that opens an email to hello@theosanalytics.co |
| `404.html` | Not-found page |

## How to edit

**Portfolio entries:** edit `assets/js/data.js`. Add, change or remove an analysis there; the portfolio page and the home page both read it.

**Page text:** the pages in the repo root are generated from `src/`. Edit the file in `src/` (for example `src/services.html`), then run:

```
python3 tools/build.py
```

Commit the regenerated files. The shared header and footer live in `src/_layout.html`.

**Colours and type:** the tokens are at the top of `assets/css/site.css`. Light and dark themes are both defined there.

**Email address:** change `EMAIL` in `tools/build.py` and `EMAIL` in `assets/js/site.js`, then rebuild.

## Custom domain

The `CNAME` file was removed from this repository earlier, so the site serves from the `github.io` address. To use `theosanalytics.co`:

1. Add a file named `CNAME` in the repository root containing `theosanalytics.co`.
2. At your domain registrar, add four `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and a `CNAME` record for `www` pointing to `theos-analytics1.github.io`.
3. In the repository, open Settings, then Pages, and turn on Enforce HTTPS.
4. Change `SITE_URL` in `tools/build.py` to `https://theosanalytics.co`, rebuild and commit. This updates canonical links, the sitemap and the social preview image URL.

## Notes

- The contact form has no server. It opens the visitor's email app with the brief filled in. For form submissions that arrive without an email app, connect a form service such as Formspree and post to it from `assets/js/site.js`.
- The dashboard on the home page and the sample outputs on the services page use illustrative figures and are labelled as samples.
- Portfolio analyses are independent research based on published sources. Company names belong to their owners.
