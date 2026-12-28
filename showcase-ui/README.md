# The other versions of the showcase page

sigmakayachat.pt has its original page (`src/chat/static/landing.html`) and three more versions a
visitor can pick from the switcher at the top, in English and Portuguese:

| Version | Address | What it is |
|---|---|---|
| Portrait | `/portrait`, `/pt/portrait` | who built it, three projects in depth, all of them in a list |
| Metro | `/metro`, `/pt/metro` | the projects as a transit map |
| House | `/house`, `/pt/house` | a 3D dollhouse, one object per project (Three.js) |

They are written with Astro here and served by the Pi gateway from `src/chat/static/ui`, which is
**built and committed**: the Pi has no Node. The gateway adds the week's numbers, the form's token
and the security policy when it serves a page, the same as for the original.

```bash
npm ci                   # once
python3 build_data.py    # project texts, from landing.html and showcase_metrics.FLOWS
npm run build            # astro build, then pack.mjs writes ../src/chat/static/ui
```

`tests/test_site_versions.py` fails when the committed build does not match these sources, or when a
project on the original page is missing here.

**A new project** needs, besides its card on the original page: a line in `EXTRA` (`build_data.py`), a
station in `src/lib/map.js` (WIDE and TALL) and an object in `src/lib/house.js`. Then rebuild.
All other sentences are in `src/i18n.js`. No inline `style` attributes: the page's policy refuses them.
