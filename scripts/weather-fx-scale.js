/**
 * Bramblewick's Finest: make Calendaria's weather effects readable on battle maps.
 *
 * FXMaster sizes particles relative to the scene's grid (its numbers assume a 100px grid).
 * Our battle maps use a 1 ft grid of 20-50px, so rain and snow come out 2-5x too small.
 * When Calendaria writes a weather effect (flags.fxmaster.effects.apiPreset_*) onto a scene
 * with a grid under 100px, scale the particles up by 100 / grid size.
 */
const MODULE_ID = "bramblewick-hooks";
const BASE_GRID = 100;
const MAX_SCALE = 5;

Hooks.once("init", () => {
  game.settings.register(MODULE_ID, "weatherFxScale", {
    name: "Scale weather effects to the grid",
    hint: "Enlarges Calendaria's FXMaster weather particles on scenes with a small grid (battle maps), so rain and snow are visible.",
    scope: "world", config: true, type: Boolean, default: true
  });
});

Hooks.on("preUpdateScene", (scene, changes) => {
  if ( !game.settings.get(MODULE_ID, "weatherFxScale") ) return;
  const gridSize = scene.grid?.size ?? BASE_GRID;
  if ( gridSize >= BASE_GRID ) return;
  const factor = BASE_GRID / gridSize;
  const flat = foundry.utils.flattenObject(changes);
  for ( const [path, value] of Object.entries(flat) ) {
    const m = path.match(/^flags\.fxmaster\.effects\.(apiPreset_[^.]+)\.options\.scale$/);
    if ( !m || (typeof value !== "number") ) continue;
    if ( flat[`flags.fxmaster.effects.${m[1]}.options.bwScaled`] ) continue;
    foundry.utils.setProperty(changes, path, Math.min(MAX_SCALE, Math.round(value * factor * 100) / 100));
    foundry.utils.setProperty(changes, `flags.fxmaster.effects.${m[1]}.options.bwScaled`, true);
  }
});
