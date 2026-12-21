# Siłownia

Mobile-friendly gym cheat sheets with weight logging. Plain HTML/CSS/JS, no build step, hosted on GitHub Pages.

## URLs

| Who | URL |
|---|---|
| Tomek | https://kightsonsanom.github.io/silownia/tomek/ |
| Asia | https://kightsonsanom.github.io/silownia/asia/ |
| Root | https://kightsonsanom.github.io/silownia/ → redirects to `tomek/` (keeps old bookmarks working) |

Each site has a **full plan** page at `<site>/plan.html` (link at the bottom of the cheat sheet).

## Structure

```
index.html            redirect to tomek/
common/               shared engine — used by every person
  css/style.css       layout and components (no colours)
  js/utils.js         DOM helper, number/date formatting
  js/storage.js       localStorage wrapper (+ optional one-time migration)
  js/render.js        builds tabs and exercise rows from PLAN
  js/widgets.js       completion counter, weight input, variant chips
  js/app.js           wires everything: tabs, "next workout", export, reset
  js/plan-page.js     generates tables on plan.html from PLAN
tomek/ , asia/        per person
  index.html          page shell + legend
  plan.html           long-form plan text (tables are generated)
  css/theme.css       colours (CSS variables)
  js/plan.js          Gym.PLAN — the single source of truth for exercises
  js/migrate.js       (tomek only) converts data from the old single-file version
```

Script order matters: person's `plan.js` (and `migrate.js`) first, then `common/js/*`. Everything is attached to the global `Gym` object, so no ES modules or server are needed.

## Run locally

localStorage doesn't work reliably over `file://`, so use a local server:

```sh
python3 -m http.server 8000
# open http://localhost:8000/tomek/ or http://localhost:8000/asia/
```

## Updating

**Change exercises, sets, rest, cues** — edit only `<person>/js/plan.js`. The cheat sheet and the tables on `plan.html` both update.
Field reference is in the comment at the top of `tomek/js/plan.js` (`id`, `name`, `meta`, `sets`, `per`, `rest`, `tempo`, `tag`, `variants`, `link`, `log`, `step`, `superset`, `num`, `video`).
`video` adds „▶” instruction links under the exercise: a URL string, or a list of `{ url, label, variant }` (with `variant` the link shows only when that variant chip is selected). `intro` can be a string or a list of lines.

> ⚠️ Never rename an existing exercise `id` (or `link`) — saved weights are keyed by it. To replace an exercise, give it a new `id`. Reordering exercises is safe.

**Change the long-form text** — edit `<person>/plan.html` (only the prose; tables come from `plan.js`).

**Change colours** — edit `<person>/css/theme.css` (`--num` and `--num-rgb` must match).

**Change behaviour or layout for everyone** — edit `common/`. Afterwards check both `tomek/` and `asia/`. Person-specific features should be opt-in via a field in `plan.js`, so one person's change doesn't affect the other.

**Add a new person**
1. Copy `asia/` to `<name>/`.
2. In `<name>/js/plan.js` set a **unique `storageKey`** (e.g. `gymlog_<name>_v1`) — all sites on `kightsonsanom.github.io` share one localStorage.
3. Edit the plan, `plan.html` and `theme.css`; add the URL to this README.

**Deploy** — commit and push to `main`; GitHub Pages (Settings → Pages → Deploy from branch `main`, `/ (root)`) publishes in ~1 min. Hard-refresh on the phone if you still see the old version.

## Data

Weights and counters are stored in the browser's localStorage (per device, per browser). "Kopiuj postępy" copies a text backup to the clipboard; "Wyczyść" clears that person's data only.
Storage keys: `gymlog_tomek_v2`, `gymlog_asia_v1`. `gymlog_v1` is the old single-file version's data — kept untouched as a fallback and migrated automatically on first open of `tomek/`.
