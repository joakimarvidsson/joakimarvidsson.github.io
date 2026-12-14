# Joakim Arvidsson

[Live portfolio](https://joakimarvidsson.github.io/) · [Research](https://joakimarvidsson.github.io/research/) · [RSS](https://joakimarvidsson.github.io/rss.xml)

Seven static Astro pages with local interactive examples. The site needs no credentials, analytics service or model endpoint. The operating system controls light and dark appearance. Motion is unnecessary to read the charts.

## Clean build

Use Node 22. The build reads only the small public aggregates committed here.

```sh
npm ci
npm run build
npm test
npm run preview
```

The checks validate internal links, fragment IDs, static assets, feeds and extract sizes. Pull requests build without deployment permissions. Main branch builds publish to GitHub Pages after checks pass.

## Refresh evidence

Run `npm run refresh` with Python 3 and the source repositories checked out next to this repository. The script uses Git to read only named public files at reviewed revisions and extracts selected fields. See [source revisions](public/data/sources.json). Update the pins, recheck captions against the corresponding reports and review the generated diff before committing. Never copy a private evaluation pack or loan-level source data into this repository. Public builds consume the reviewed snapshot, so they need no access to other repositories.

The franchise demonstration adapts published brand summaries and a screenshot from [Franchise Loan Stats](https://franchiseloanstats.com/). The 15-brand extract is derived from its [CC BY 4.0 data](https://creativecommons.org/licenses/by/4.0/). The recovery examples come from the synthetic [Lakehouse Reliability Lab](https://github.com/joakimarvidsson/lakehouse-reliability-lab).

## Release checks and domain changes

Check 390×844 dark and 1380×920 light layouts, keyboard navigation, reduced motion and every native selector. Run Chrome Lighthouse against the deployed homepage in a fresh profile using default mobile throttling and no extensions. Target 95 for each category and retain the raw reports privately. Scores require an actual audit.

For a domain migration, verify ownership, configure DNS and the Pages custom domain, then set `SITE_URL` in the build environment or update the default in `astro.config.mjs`. Rebuild, check HTTPS, canonical URLs, RSS, social previews, redirects and affected project Pages URLs before updating account links. Restore the original Pages setting and default URL to roll back.

## Published checks

A Lighthouse 13.8.0 audit of the deployed home page at commit 9577ffb on 13 December 2026 AEST reported 100 for performance, accessibility, best practices and SEO. Chrome ran headless with extensions disabled and default simulated mobile throttling. This single lab measurement varies with environment. Keyboard testing also exposed an indistinct focus ring that required a separate CSS fix.

## Project CV

The public profile contains project evidence and links to the professional profile for employment history. Edit `materials/profile.html`, then use an existing WeasyPrint installation to regenerate `public/Joakim-Arvidsson-CV.pdf`. Check the rendered page, its nine annotations, publication date and the linked research before committing. The site build uses the committed PDF.
