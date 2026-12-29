# Recipe Box

An offline recipe app used in a real kitchen, on Pixel 9 phones, often with messy hands. It's a personal app for one household, so match effort to that. The owner isn't a professional developer: explain tradeoffs in plain English, verdict first.

## How it works

- `recipes.md` holds every recipe. It's the only recipe file.
- `index.html` is the whole app: styles, markup, and script. It reads `recipes.md` when it opens.
- `sw.js` makes it work offline. It tries the network first and falls back to the saved copy.
- No build step, no dependencies, no server. Keep it that way unless the owner agrees to change it.

## Design taste

- Calm, minimal, clarity over looks. No gimmicks, badges, or decorative animation.
- Readable from the counter, usable with messy hands, big tap targets.
- Check the simplest option first. Often it's a wording change in `recipes.md`, not a feature.

## Ask before

- Adding a feature, a dependency, or a large rewrite
- Changing how the app is used day to day
- Deleting anything
- Changing Sourdough Bread or Chocolate Chip Cookies

## Editing recipes

- If something on a card looks wrong or missing, flag it and ask. Never fix it silently.
- Plain ingredient names: butter, flour, eggs, salt, chocolate chips. Butter is always unsalted and flour is all-purpose, without saying so.
- Yeast is always instant.
- No sources, links, or credits on cards. No `~` marks.
- The full house style, `recipe-style.md`, lives in the owner's Baking project, not here. Ask for it before writing a new card.
- Other copies of `recipes.md` exist outside this repo. If you're handed one, compare it with this one first so newer changes don't get overwritten.

The app depends on this format:

- `# Category`, `## Recipe name`, then `**Ingredients**` and `**Directions**`
- Ingredients start with `- `. Steps are numbered. Sub-steps are numbered and indented three spaces.
- Add new recipes to the Contents list at the top too. The app ignores that list, so nothing warns you if it's wrong.

## Traps

- The live branch is whichever one GitHub shows as the default. Check it before you start, and open pull requests against it. As of December 2026 that's `claude/project-thread-ymwppe`. It looks like a leftover, but the app runs from it, so never delete it.
- A branch called `main` also exists, but the app doesn't publish from it unless it has become the default.
- Never rename the live branch on GitHub. That takes the site down until its publishing branch is set again under Settings > Pages.
- Edits to `recipes.md` or `index.html` reach phones the next time the app opens online. You don't need to change `CACHE` in `sw.js` for them.
- If you add, rename, or remove an app file, update `FILES` in `sw.js` and raise the `CACHE` version. One missing file in that list stops new versions from installing.
- The Cups/Grams switch uses the `CUP` table in `index.html`, and the first match wins. Anything not in the table stays in cups. Butter is skipped on purpose. Only add weights from a published source, and leave out things that vary by brand.
- The bar at the bottom of the phone gets its color from `manifest.webmanifest`, not the page. Changes there can take a day or two to reach an installed phone.
- This repo is public. No passwords, tokens, signing keys, or personal details.

## Before opening a pull request

1. Run `python3 -m http.server` in this folder and open the page at phone width (412 x 915).
2. Check that the recipe count is right, then open the recipes you changed in both Cups and Grams.
3. If you touched `sw.js` or the file list, load it once, stop the server, and confirm it still opens.
4. One change per pull request. Say what changed, why, what you tested, and what you didn't. The owner merges.
