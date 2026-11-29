# bramblewick-hooks

Homebrew content and automation for the Bramblewick's Finest campaign (Foundry VTT, Crucible system).

## What's in it

- **Bramblewick Character Options** compendium (players can see it): the custom backgrounds (Wayward Noble, Shepherd, Humbled Physician, Exiled Firebrand), the Goblin taxonomy and The Wizard's Curse talent.
- **Bramblewick Items & Quest Items** compendium (GM only): campaign loot, gear and quest items.
- `scripts/hooks.js`: talent automation (currently The Wizard's Curse).

## Editing the compendiums

The item data lives as JSON in `src/packs/<pack>/`. After changing it, rebuild the LevelDB packs:

```
npm install
npm run build:packs
```

## Installing and updating

Manifest URL: `https://raw.githubusercontent.com/Misguidedcashew/bramblewick-hooks/main/module.json`

To ship a change: bump `version` in `module.json`, rebuild `module.zip` (it holds `module.json`, `scripts/` and `packs/`), and commit both to `main`. Foundry picks up the new version from the manifest.

```
zip -r module.zip module.json scripts packs -x 'packs/*/LOCK' 'packs/*/LOG*'
```
