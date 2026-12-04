/**
 * Bramblewick's Finest: make Calendaria's weather effects readable on our maps.
 *
 * Calendaria writes its weather as FXMaster scene effects (flags.fxmaster.effects.apiPreset_*).
 * FXMaster sizes particles for a 100px grid, and our maps don't fit that:
 *  - Battle maps use a 1 ft grid of 20-50px, so rain and snow came out 2-5x too small.
 *    By default, effects on scenes with a grid under 100px get scale x (100 / grid size).
 *  - The Alderwyn hex map is pale parchment viewed zoomed out, so default rain is invisible.
 *    A scene can carry its own tuning in flag bramblewick-hooks.weatherFx:
 *    {scale, lifetime, density} multipliers and an optional tint colour, plus optional
 *    per-effect-type overrides under `types`, e.g.
 *    {scale: 5.5, lifetime: 4, tint: "#2b3a4a", types: {snow: {scale: 2.5, lifetime: 1}}}.
 * Each effect is adjusted once (marked options.bwScaled).
 */
const MODULE_ID = "bramblewick-hooks";
const BASE_GRID = 100;
const LIMITS = {scale: 5, lifetime: 5, density: 5};

Hooks.once("init", () => {
  game.settings.register(MODULE_ID, "weatherFxScale", {
    name: "Scale weather effects to the map",
    hint: "Enlarges Calendaria's FXMaster weather on small-grid battle maps, and applies per-scene tuning (flag bramblewick-hooks.weatherFx), so rain and snow are visible.",
    scope: "world", config: true, type: Boolean, default: true
  });
});

/** The multipliers and tint to use for a scene, or null to leave its effects alone. */
export function weatherFxTuning(scene, type) {
  const custom = scene.getFlag(MODULE_ID, "weatherFx");
  if ( custom ) {
    const {types, ...base} = custom;
    return {scale: 1, lifetime: 1, density: 1, tint: null, ...base, ...(types?.[type] ?? {})};
  }
  const gridSize = scene.grid?.size ?? BASE_GRID;
  if ( gridSize >= BASE_GRID ) return null;
  return {scale: BASE_GRID / gridSize, lifetime: 1, density: 1, tint: null};
}

const round = n => Math.round(n * 100) / 100;

Hooks.on("preUpdateScene", (scene, changes) => {
  if ( !game.settings.get(MODULE_ID, "weatherFxScale") ) return;
  const effects = changes.flags?.fxmaster?.effects
    ?? foundry.utils.getProperty(foundry.utils.expandObject(changes), "flags.fxmaster.effects");
  if ( !effects || (typeof effects !== "object") ) return;
  const flat = foundry.utils.flattenObject(changes);
  for ( const key of Object.keys(effects) ) {
    if ( !key.startsWith("apiPreset_") ) continue;
    const type = flat[`flags.fxmaster.effects.${key}.type`] ?? scene.flags?.fxmaster?.effects?.[key]?.type;
    const tuning = weatherFxTuning(scene, type);
    if ( !tuning ) return;
    const base = `flags.fxmaster.effects.${key}.options`;
    if ( flat[`${base}.bwScaled`] ) continue;
    let touched = false;
    for ( const opt of ["scale", "lifetime", "density"] ) {
      const value = flat[`${base}.${opt}`];
      if ( (typeof value !== "number") || (tuning[opt] === 1) ) continue;
      foundry.utils.setProperty(changes, `${base}.${opt}`, Math.min(LIMITS[opt], round(value * tuning[opt])));
      touched = true;
    }
    if ( tuning.tint ) {
      foundry.utils.setProperty(changes, `${base}.tint`, {apply: true, value: tuning.tint});
      touched = true;
    }
    if ( touched ) foundry.utils.setProperty(changes, `${base}.bwScaled`, true);
  }
});
