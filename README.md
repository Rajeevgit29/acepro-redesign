# AcePro website (v2)

Astro and Lenis. Static output, no server needed.

    npm install
    npm run build && npm run preview    # http://localhost:4960

27 pages: home, about, founder, advisory board, PMS and its 6 strategies, Fund of Funds and its
6 strategies, AIF, investor's corner, market review, FAQs, grievance, awards, contact, privacy, 404.

- `src/data/site.js`: products, strategies, limits, people, offices, documents, menus
- `src/scripts/home.js`: dusk-to-morning opening, product photos, allocation chart
- `src/scripts/site.js`: menus, page-top photos, contact form
- `public/docs/`: PDFs. Update the complaints data here and in `src/pages/investors-corner.astro` each month

## GitHub Pages preview

    npm run pages    # builds into dist-pages, with addresses for /acepro-redesign/

The `gh-pages` branch holds the contents of `dist-pages`. Push a new build there to update
https://rajeevgit29.github.io/acepro-redesign/

Before launch: remove `noindex` in `src/layouts/Base.astro`, connect the contact form (it opens the
visitor's email app for now), confirm the UPI codes, and get compliance sign-off.

Photos are from Unsplash (free licence): @ishaanthephotoman, @samuelprevin, @samarth_shirke, @sidsaxena,
@dronemaster, @frequancytimespace, @mohitd33, @harsadh, @gerritvermeulen, @aniket940518, @zoshuacolah.
The first version of the site is in `../v1-src`.
