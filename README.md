# bramblewick-hooks

Homebrew content and automation for the Bramblewick's Finest campaign (Foundry VTT, Crucible system).

## What's in it

- **Bramblewick Character Options** compendium (players can see it): the custom backgrounds (Wayward Noble, Shepherd, Humbled Physician, Exiled Firebrand) and the Goblin taxonomy.
- **Bramblewick Items & Quest Items** compendium (GM only): campaign loot, gear and quest items.
- **Bramblewick Encounters** compendium (GM only): the *Fairy Mischief — Random Encounters* journal, 20 non-combat fairy encounters with read-aloud text and dialogue.
- **Bramblewick Roll Tables** compendium (GM only): *Fairy Mischief (d20)*, whose results open the matching journal page. Point one slot of a region's encounter table at it.
- `scripts/hooks.js`: talent automation for homebrew talents (none at the moment).
- `scripts/weather-needs.js`: lets Calendaria's weather drive the Mortal Needs Cold, Heat and Exposure (`environmental`) needs. Each in-game hour on a scene flagged `bramblewick-hooks.weatherExposed` (the Alderwyn travel map), the active GM's client stresses or eases those needs for every tracked character:
  - Cold: +3/h at 5 °C or below, +6 at 0 °C, +10 at -10 °C; +2 if wet and 15 °C or below; +2 if wind is 40 km/h or more and 10 °C or below. Eases 10/h at 12 °C or warmer.
  - Heat: +3/h at 30 °C, +6 at 35 °C, +3 more in a heat wave. Eases 10/h below 25 °C.
  - Exposure: +6/h in storms, +2 in rain or snow, +2 more in 60 km/h wind. Eases 5/h in calm weather.
  - The world setting `bramblewick-hooks.sheltered` pauses it (the *Needs: Shelter (toggle)* macro flips it). The module setting *Weather drives Mortal Needs* turns it off.
- `scripts/weather-fx-scale.js`: makes Calendaria's FXMaster weather readable. FXMaster sizes particles for a 100px grid; on scenes with a smaller grid (our 1 ft battle maps, 20-50px) it scales particles up by 100 / grid size. A scene can carry its own tuning in flag `bramblewick-hooks.weatherFx` (`{scale, lifetime, density}` multipliers plus an optional `tint`); the Alderwyn hex map uses `{scale: 5.5, lifetime: 4, tint: "#2b3a4a", types: {snow: {scale: 2.5, lifetime: 1}}}` (a `types` entry overrides the tuning for one effect type) so rain shows on the pale parchment. Setting: *Scale weather effects to the map*.
- **Journal layout** (`styles/journal.css`): coloured boxes for journal text pages. Wrap text in `<section class="bw-block bw-readaloud">`, `bw-gm`, `bw-social`, `bw-exploration`, `bw-hazard`, `bw-combat`, `bw-reward` or `bw-qna` (questions as `<p class="bw-question">`, answers in `<div class="bw-answer">`). Start a box with an `<h4>` title to get its label. Headings with `class="bw-divider"` sit between two rules, and `<ul class="bw-outcomes">` lists check results with `bw-crit`, `bw-success`, `bw-boon` and `bw-failure` items.

## Editing the compendiums

The item data lives as JSON in `src/packs/<pack>/`. After changing it, rebuild the LevelDB packs:

```
npm install
npm run build:packs
```

The Fairy Mischief text lives in `tools/fairy-mischief/content.py`. After editing it, regenerate its pack JSON with `python3 tools/fairy-mischief/build.py .` and then rebuild the packs.

## Installing and updating

Manifest URL: `https://raw.githubusercontent.com/Misguidedcashew/bramblewick-hooks/main/module.json`

To ship a change: bump `version` in `module.json`, rebuild `module.zip` (it holds `module.json`, `scripts/` and `packs/`), and commit both to `main`. Foundry picks up the new version from the manifest.

```
zip -r module.zip module.json scripts packs -x 'packs/*/LOCK' 'packs/*/LOG*'
```
