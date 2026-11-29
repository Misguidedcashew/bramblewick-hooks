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

## Releasing

Bump `version` and `download` in `module.json`, then attach `module.json` and `module.zip` (containing `module.json`, `scripts/` and `packs/`) to a GitHub release tagged `v<version>`.
