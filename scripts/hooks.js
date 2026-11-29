/**
 * Bramblewick's Finest: homebrew talent hooks for Crucible.
 * Crucible looks up talent automation in crucible.api.hooks.talent, keyed by the talent's identifier or id.
 */
const TALENT_HOOKS = {

  /** The Wizard's Curse (Krip): Bird's Eye and Perfect Mimicry. */
  wizardsCurse0000: {
    prepareSkillCheck(item, skill, rollData) {
      // Bird's Eye: +1 boon on Awareness checks
      if ( rollData.type === "awareness" ) {
        rollData.boons.birdsEye = {label: "Bird's Eye", number: 1};
      }
      // Perfect Mimicry: +1 boon on Deception while the "Mimicking" effect is active
      if ( (rollData.type === "deception") && this.effects.some(e => (e.name === "Mimicking") && !e.disabled) ) {
        rollData.boons.mimicry = {label: "Perfect Mimicry", number: 1};
      }
    }
  }
};

function registerHooks() {
  if ( !globalThis.crucible?.api?.hooks?.talent ) return false;
  Object.assign(crucible.api.hooks.talent, TALENT_HOOKS);
  return true;
}

// Register as early as possible, before Actor data is prepared.
Hooks.once("init", () => {
  if ( registerHooks() ) console.log("bramblewick-hooks | Registered homebrew talent hooks:", Object.keys(TALENT_HOOKS).join(", "));
});

// Safety net: re-register and re-prepare any Actor that owns one of these talents.
Hooks.once("ready", () => {
  if ( !registerHooks() ) {
    console.warn("bramblewick-hooks | Crucible hook registry not found; homebrew talents not registered.");
    return;
  }
  const ids = Object.keys(TALENT_HOOKS);
  const actors = new Set(game.actors.filter(a => ids.some(id => a.items.has(id))));
  for ( const scene of game.scenes ) {
    for ( const token of scene.tokens ) {
      if ( token.actor && ids.some(id => token.actor.items.has(id)) ) actors.add(token.actor);
    }
  }
  for ( const actor of actors ) actor.reset();
  if ( actors.size ) console.log(`bramblewick-hooks | Refreshed ${actors.size} actor(s) with homebrew talents.`);
});
