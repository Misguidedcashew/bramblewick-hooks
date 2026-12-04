/**
 * Bramblewick's Finest: Calendaria weather drives Mortal Needs.
 *
 * Every whole in-game hour that passes, the current Calendaria weather adds to (or eases)
 * the Cold, Heat and Exposure ("environmental") needs of everyone Mortal Needs tracks.
 * Mortal Needs then applies its own consequences (Crucible conditions) at its thresholds.
 *
 * Weather only bites on scenes flagged as exposed (flag bramblewick-hooks.weatherExposed),
 * and not while the party is sheltered (world setting bramblewick-hooks.sheltered).
 * Only the active GM's client applies it, once per hour of world time.
 */
const MODULE_ID = "bramblewick-hooks";
const MN = "mortal-needs";
const HOUR = 3600;
/** Longest gap applied at once (a time jump of days uses at most this many hours). */
const MAX_HOURS = 24;

const WET = new Set(["drizzle", "rain", "sleet", "snow", "sunshower", "thunderstorm", "blizzard", "hail",
  "ice-storm", "monsoon", "acid-rain", "blood-rain"]);
const STORM = new Set(["thunderstorm", "blizzard", "hail", "tornado", "hurricane", "ice-storm", "monsoon",
  "sandstorm", "dust-devil", "wildfire-smoke", "ashfall", "plague-miasma"]);

/**
 * Hourly change per need for a Calendaria weather object (temperature in °C).
 * Positive stresses the need; negative eases it.
 * @returns {{cold: number, heat: number, environmental: number}}
 */
export function weatherRates(weather) {
  const t = Number(weather?.temperature ?? 15);
  const id = weather?.id ?? "clear";
  const kph = Number(weather?.wind?.kph ?? 0);
  const wet = WET.has(id) || (Number(weather?.precipitation?.intensity ?? 0) > 0);

  // Cold: freezing temperatures, made worse by being wet or wind-chilled.
  let cold = 0;
  if ( t <= -10 ) cold = 10;
  else if ( t <= 0 ) cold = 6;
  else if ( t <= 5 ) cold = 3;
  if ( wet && (t <= 15) ) cold += 2;
  if ( (kph >= 40) && (t <= 10) ) cold += 2;
  if ( (cold === 0) && (t >= 12) ) cold = -10;    // warming up

  // Heat: hot days, worse in a heat wave.
  let heat = 0;
  if ( t >= 35 ) heat = 6;
  else if ( t >= 30 ) heat = 3;
  if ( id === "heat-wave" ) heat += 3;
  if ( (heat === 0) && (t < 25) ) heat = -10;      // cooling off

  // Exposure: being out in storms and rain.
  let environmental = 0;
  if ( STORM.has(id) ) environmental = 6;
  else if ( wet ) environmental = 2;
  if ( kph >= 60 ) environmental += 2;
  if ( environmental === 0 ) environmental = -5;   // drying out

  return {cold, heat, environmental};
}

/** Is weather currently affecting the party? */
export function isExposed(scene = game.scenes?.active) {
  if ( game.settings.get(MODULE_ID, "sheltered") ) return false;
  return !!scene?.getFlag(MODULE_ID, "weatherExposed");
}

/**
 * Apply `hours` of weather to every tracked character. Uses Calendaria's current weather
 * unless a weather object ({id, temperature, wind: {kph}}) is given. Returns what was applied.
 */
export async function applyWeather(hours = 1, weather) {
  const mn = game.modules.get(MN)?.api;
  if ( !mn || !(hours > 0) ) return null;
  weather ??= globalThis.CALENDARIA?.api?.getCurrentWeather?.();
  if ( !weather ) return null;
  const rates = weatherRates(weather);
  const enabled = new Set(mn.config.getEnabledNeeds().map(n => n.id));
  const ids = mn.actors.getTracked().map(e => e.id);
  const applied = {};
  for ( const [needId, rate] of Object.entries(rates) ) {
    if ( !enabled.has(needId) || !rate ) continue;
    const amount = Math.round(Math.abs(rate) * hours);
    for ( const id of ids ) {
      if ( rate > 0 ) await mn.needs.stress(id, needId, amount);
      else await mn.needs.relieve(id, needId, amount);
    }
    applied[needId] = Math.sign(rate) * amount;
  }
  return {weather: weather.id, temperature: weather.temperature, hours, applied};
}

let carry = 0;

Hooks.once("init", () => {
  game.settings.register(MODULE_ID, "weatherNeeds", {
    name: "Weather drives Mortal Needs",
    hint: "Each in-game hour, Calendaria's weather adds to Cold, Heat and Exposure on scenes flagged as exposed (the Alderwyn travel map).",
    scope: "world", config: true, type: Boolean, default: true
  });
  game.settings.register(MODULE_ID, "sheltered", {
    name: "Party is sheltered", scope: "world", config: false, type: Boolean, default: false
  });
});

Hooks.once("ready", () => {
  const api = game.modules.get(MODULE_ID);
  if ( api ) api.api = {...(api.api ?? {}), weatherRates, isExposed, applyWeather};
});

Hooks.on("updateWorldTime", async (worldTime, dt) => {
  if ( !(dt > 0) || !game.users.activeGM?.isSelf ) return;
  if ( !game.settings.get(MODULE_ID, "weatherNeeds") ) return;
  if ( !game.modules.get(MN)?.active || !game.modules.get("calendaria")?.active ) return;
  if ( !isExposed() ) { carry = 0; return; }
  carry += dt;
  const hours = Math.floor(carry / HOUR);
  if ( hours < 1 ) return;
  carry -= hours * HOUR;
  // Let Calendaria roll the new day's weather first when the clock passes midnight.
  await new Promise(r => setTimeout(r, 250));
  try {
    await applyWeather(Math.min(hours, MAX_HOURS));
  } catch(err) {
    console.error("bramblewick-hooks | Weather needs failed:", err);
  }
});
