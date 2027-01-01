/**
 * Bramblewick's Finest: "Build map here" on random encounter messages.
 *
 * When World Weave rolls one of the tables in ENCOUNTER_MAPS, the GM's chat message gets a button.
 * It reads the hex the party is standing on (woods, hills, road, river and the directions they run)
 * and has Land & City Weave draw a battle map of it, saved as a new scene the GM is switched to.
 * Nothing is activated, so players stay where they are.
 *
 * Land & City Weave has no public API for this. The code leans on internals of worldsmith 0.1.3 and
 * world-quill 1.1.1, all of them reached through loadWeave() and worldOf(); every step fails with a
 * notification rather than half a map.
 */
const MODULE_ID = "bramblewick-hooks";
const WEAVE = "world-quill";
const CITY = "worldsmith";
const SETTING = "encounterMaps";
const FOLDER = "Encounter Maps";

const FOOT = 0.3048;
const SQUARE = 5 * FOOT;        // Land & City Weave counts in metres on a 5 ft grid
const SQUARES = [40, 30];       // 200 x 150 ft
const ROAD_WIDTH = 3;
const RIVER_WIDTH = 7;

/**
 * Tables that get the button: table id -> result number -> what the map needs beyond the terrain.
 *  - road / river: the encounter happens on one, so add it if the hex has none
 *  - site: a Land & City Weave landmark {asset, name, r} (r = radius in metres)
 *  - props: small objects [asset, x, z, angle] placed around the clearing
 *  - field: a crop field style (wheat, fallow or pasture); pool: standing water
 * Results left out (set inside the village) get no button.
 */
export const ENCOUNTER_MAPS = {
  // Bramblewick Encounters (d30)
  i3Bh6BmNuJudMpGr: {
    1: {road: true},
    2: {props: [["cookfire", 0, 0, 0], ["bedroll", -3, 1, 0.4], ["bedroll", 3, 1.5, -0.5], ["bedroll", 0.5, -3.2, 1.6]]},
    3: {field: "fallow"},
    4: {road: true, river: true},
    6: {field: "wheat", props: [["scarecrow", 0, 0, 0]]},
    7: {road: true, site: {asset: "overturnedWagon", name: "Webbed Cart", r: 6}},
    8: {pool: true},
    9: {site: {asset: "barrow", name: "Old Barrow", r: 9.6}},
    10: {road: true},
    15: {river: true},
    17: {road: true},
    18: {road: true},
    20: {road: true},
    22: {road: true, site: {asset: "overturnedWagon", name: "Overturned Cart", r: 6}},
    26: {road: true},
    27: {river: true},
    28: {road: true}
  }
};

/* ---------------------------------------- */
/*  Planning: hex terrain -> map records    */
/* ---------------------------------------- */

/** Small seeded generator, so the same message always gives the same map. */
function seeded(text) {
  let a = 2166136261;
  for ( const c of text ) a = Math.imul(a ^ c.charCodeAt(0), 16777619);
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = n => Math.round(n * 100) / 100;
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

function nearestOnSegment(p, a, b) {
  const dx = b[0] - a[0], dz = b[1] - a[1], len = (dx * dx) + (dz * dz);
  const t = len ? Math.max(0, Math.min(1, (((p[0] - a[0]) * dx) + ((p[1] - a[1]) * dz)) / len)) : 0;
  return [a[0] + (t * dx), a[1] + (t * dz)];
}

/** The closest point to p on any of the lines, as {at, distance}, or null without lines. */
export function nearestOn(lines, p) {
  let best = null;
  for ( const line of lines ) for ( let i = 1; i < line.length; i++ ) {
    const at = nearestOnSegment(p, line[i - 1], line[i]), distance = gap(at, p);
    if ( !best || (distance < best.distance) ) best = {at, distance};
  }
  return best;
}

/** Evenly spaced points along a line, at most `step` apart. */
function along(line, step) {
  const out = [line[0]];
  for ( let i = 1; i < line.length; i++ ) {
    const a = line[i - 1], b = line[i], n = Math.max(1, Math.ceil(gap(a, b) / step));
    for ( let k = 1; k <= n; k++ ) out.push([a[0] + (((b[0] - a[0]) * k) / n), a[1] + (((b[1] - a[1]) * k) / n)]);
  }
  return out;
}

/**
 * The world map's roads or rivers through a hex, in metres around the centre of the battle map.
 * One hex is shrunk to the width of the map, which keeps every bend and direction. A line that only
 * clips the edge of the hex is slid in far enough to be on the map.
 */
export function linesThroughHex(hex, features, frame) {
  const step = Math.min(...(hex.nb ?? []).map(n => Math.hypot(n.x - hex.x, n.y - hex.y)));
  if ( !Number.isFinite(step) ) return [];
  const k = frame.w / step, runs = [];
  for ( const feature of features ?? [] ) {
    let run = [];
    for ( const [x, y] of along(feature.pts ?? feature, step / 8) ) {
      const p = [(x - hex.x) * k, (y - hex.y) * k];
      if ( (Math.abs(p[0]) < frame.w * 1.3) && (Math.abs(p[1]) < frame.h * 1.6) ) run.push(p);
      else { if ( run.length > 1 ) runs.push(run); run = []; }
    }
    if ( run.length > 1 ) runs.push(run);
  }
  const near = nearestOn(runs, [0, 0]);
  if ( !near || (near.distance > frame.w * 0.75) ) return [];
  const reach = frame.h * 0.3, slide = near.distance > reach ? 1 - (reach / near.distance) : 0;
  const shifted = runs.map(run => run.map(p => [round(p[0] - (near.at[0] * slide)), round(p[1] - (near.at[1] * slide))]));
  return shifted.filter(run => along(run, 2).some(p => (Math.abs(p[0]) <= frame.w / 2) && (Math.abs(p[1]) <= frame.h / 2)));
}

/** A gently winding line across the whole map, for an encounter that needs a road or river the hex lacks. */
function windingLine(frame, random, offset) {
  const phase = random() * Math.PI * 2, bend = frame.h * 0.1, line = [];
  for ( let x = -frame.w * 0.6; x <= frame.w * 0.6; x += frame.w / 16 ) {
    line.push([round(x), round(offset + (bend * Math.sin((x / frame.w * 5) + phase)))]);
  }
  return line;
}

/** Where roads cross rivers: the crossing point and the unit direction of the road there. */
export function crossings(roads, rivers) {
  const out = [];
  for ( const road of roads ) for ( const river of rivers ) {
    for ( let i = 1; i < road.length; i++ ) for ( let j = 1; j < river.length; j++ ) {
      const [a, b] = [road[i - 1], road[i]], [c, d] = [river[j - 1], river[j]];
      const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], den = (r[0] * s[1]) - (r[1] * s[0]);
      if ( Math.abs(den) < 1e-9 ) continue;
      const t = (((c[0] - a[0]) * s[1]) - ((c[1] - a[1]) * s[0])) / den;
      const u = (((c[0] - a[0]) * r[1]) - ((c[1] - a[1]) * r[0])) / den;
      if ( (t < 0) || (t > 1) || (u < 0) || (u > 1) ) continue;
      const at = [a[0] + (t * r[0]), a[1] + (t * r[1])];
      if ( out.some(o => gap(o.at, at) < RIVER_WIDTH * 2) ) continue;
      const len = Math.hypot(...r), sin = Math.abs(den) / (len * Math.hypot(...s));
      out.push({at, dir: [r[0] / len, r[1] / len], sin});
    }
  }
  return out;
}

/** The free spot nearest the middle for something of radius r, clear of roads, rivers and the map edge. */
export function freeSpot(frame, r, roads, rivers) {
  let best = null;
  const limitX = (frame.w / 2) - r - 1, limitZ = (frame.h / 2) - r - 1;
  for ( let x = -limitX; x <= limitX; x += 1.5 ) for ( let z = -limitZ; z <= limitZ; z += 1.5 ) {
    const p = [round(x), round(z)], centre = Math.hypot(x, z);
    if ( best && (centre >= best.centre) ) continue;
    if ( (nearestOn(roads, p)?.distance ?? Infinity) < r + (ROAD_WIDTH / 2) + 0.5 ) continue;
    if ( (nearestOn(rivers, p)?.distance ?? Infinity) < r + (RIVER_WIDTH / 2) + 2 ) continue;
    best = {p, centre};
  }
  return best?.p ?? null;
}

/**
 * Turn a hex and an encounter's needs into Land & City Weave map records.
 * @returns {{regionPreset: string, frame: {w: number, h: number}, edits: object}}
 */
export function planMap(hex, transport, needs = {}, seed = "map") {
  const frame = {w: round(SQUARES[0] * SQUARE), h: round(SQUARES[1] * SQUARE)};
  const random = seeded(seed), terrain = hex.terrain ?? {}, edits = {};
  let order = 1, serial = 0;
  const add = (prefix, record) => {
    const id = `${prefix}-bw-${++serial}`;
    edits[id] = {id, ...record};
  };
  const paint = (layer, record) => add("paint", {layer, ...record, order: order++});

  const rivers = terrain.river ? linesThroughHex(hex, transport?.river, frame) : [];
  const roads = terrain.road ? linesThroughHex(hex, transport?.road, frame) : [];
  if ( needs.river && !rivers.length ) rivers.push(windingLine(frame, random, -frame.h * 0.2));
  if ( needs.road && !roads.length ) roads.push(windingLine(frame, random, frame.h * 0.15));

  // High ground along the edges, so the middle stays playable
  const high = {hills: {kind: "foldedHills", look: "knoll", radius: 60}, mountain: {kind: "rockMountain", look: "peak", radius: 60}}[terrain.landform];
  if ( high ) for ( const side of [-1, 1] ) {
    const x = (random() - 0.5) * frame.w * 0.7, z = side * frame.h * (0.5 + (random() * 0.1));
    paint("mountain", {...high, turn: Math.round(random() * 40) - 20, points: [[round(x), round(z)]]});
  }

  // The stock woodland is broadleaf. Pine hexes start open and are replanted around a clearing.
  const pine = terrain.vegetation === "pine" || ((terrain.vegetation != null) && (hex.forestKind === "pine"));
  if ( pine ) {
    paint("wood", {kind: "erase", radius: 12, points: [[-frame.w / 2, -frame.h / 2], [frame.w / 2, frame.h / 2]], shape: "box"});
    const centre = [(random() - 0.5) * frame.w * 0.25, (random() - 0.5) * frame.h * 0.2], points = [];
    for ( let x = -frame.w / 2; x <= frame.w / 2; x += 5 ) for ( let z = -frame.h / 2; z <= frame.h / 2; z += 5 ) {
      const open = Math.hypot((x - centre[0]) / (frame.w * 0.22), (z - centre[1]) / (frame.h * 0.26));
      if ( (open > 1.15) && (random() < 0.85) ) points.push([round(x), round(z)]);
    }
    paint("wood", {kind: "pine", look: "pine", density: 75, radius: 4.5, points});
  }

  for ( const line of rivers ) add("river", {line, width: RIVER_WIDTH, order: order++});
  for ( const line of roads ) {
    add("pave-path", {line, width: ROAD_WIDTH, manual: true, rank: "lane", texture: "track", order: order++});
  }
  // Keep tree trunks off the road and out of the water
  const clear = (lines, radius) => {
    for ( const line of lines ) paint("wood", {kind: "erase", radius, points: along(line, 1.5).slice(0, 512).map(p => p.map(round))});
  };
  clear(roads, (ROAD_WIDTH / 2) + 1.6);
  clear(rivers, (RIVER_WIDTH / 2) + 1.5);

  for ( const {at, dir, sin} of crossings(roads, rivers) ) {
    if ( (Math.abs(at[0]) > frame.w / 2) || (Math.abs(at[1]) > frame.h / 2) ) continue;
    const half = Math.min(RIVER_WIDTH * 1.4, (RIVER_WIDTH / 2) / Math.max(sin, 0.4)) + 2.5;
    const end = s => [round(at[0] + (s * half * dir[0])), round(at[1] + (s * half * dir[1]))];
    add("obj-bridge", {kind: "bridge", fresh: true, at: at.map(round), angle: 0, scale: 1, shape: [end(-1), end(1)], style: "timber"});
  }

  // What the encounter itself brings, each on its own cleared patch
  const patch = (r, keep = 1) => {
    for ( const size of [r, r * 0.8, r * 0.6] ) {
      const p = freeSpot(frame, size, roads, rivers);
      if ( !p ) continue;
      paint("wood", {kind: "erase", radius: round(Math.max(size + keep, 1)), points: [p]});
      return {p, scale: size / r};
    }
    return null;
  };
  const outline = (p, rx, rz, n, wobble) => Array.from({length: n}, (_, i) => {
    const a = (i / n) * Math.PI * 2, k = 1 - (random() * wobble);
    return [round(p[0] + (Math.cos(a) * rx * k)), round(p[1] + (Math.sin(a) * rz * k))];
  });
  let spot = null;
  if ( needs.field ) {
    spot = patch(10);
    if ( spot ) {
      const [x, z] = spot.p, w = 9 * spot.scale, h = 6.5 * spot.scale;
      add("obj-field", {kind: "field", fresh: true, at: spot.p, angle: 0, scale: 1, style: needs.field,
        shape: [[x - w, z - h], [x + w, z - h + 1], [x + w - 1, z + h], [x - w + 1, z + h - 1]].map(p => p.map(round))});
    }
  }
  if ( needs.pool ) {
    spot = patch(11);
    if ( spot ) add("water", {kind: "lake", outline: outline(spot.p, 10 * spot.scale, 7.5 * spot.scale, 14, 0.3)});
  }
  if ( needs.site ) {
    const {asset, name, r} = needs.site;
    spot = patch(r);
    if ( spot ) add("gm", {asset, name, x: spot.p[0], z: spot.p[1], angle: 0, scale: round(spot.scale), manualOverlap: true, clear: true});
  }
  if ( needs.props ) {
    spot ??= patch(5);
    if ( spot ) for ( const [asset, x, z, angle] of needs.props ) {
      add("furn", {asset, name: asset, x: round(spot.p[0] + x), z: round(spot.p[1] + z), angle, scale: 1, manualOverlap: true});
    }
  }
  return {regionPreset: terrain.vegetation && !pine ? "woodland" : "openCountry", frame, edits};
}

/* ---------------------------------------- */
/*  Foundry side                            */
/* ---------------------------------------- */

const api = () => game.modules.get(WEAVE)?.api;
const isWorldMap = scene => !!scene?.flags?.[WEAVE];
const enabled = () => game.user.isGM && game.settings.get(MODULE_ID, SETTING)
  && !!api() && !!game.modules.get(CITY)?.active;
const say = (type, text) => ui.notifications[type](`Build map here: ${text}`);

/** The party's token on a world map: the Crucible party group, or the only token there. */
function partyToken(scene) {
  const party = game.actors.get(game.settings.settings.has("crucible.party") ? game.settings.get("crucible", "party")?.id
    ?? game.settings.get("crucible", "party") : null);
  const tokens = scene.tokens.contents;
  return tokens.find(t => party && (t.actorId === party.id)) ?? tokens.find(t => t.actor?.type === "group")
    ?? (tokens.length === 1 ? tokens[0] : null);
}

/** Where the party stands, in scene pixels. Kept on the message, since they may move on before the click. */
function partySpot(scene) {
  const token = isWorldMap(scene) ? partyToken(scene) : null;
  if ( !token ) return null;
  const {x, y} = token.getCenterPoint();
  return {scene: scene.id, x, y};
}

/** World Weave's world for a scene, switching this GM's view there if need be. */
async function worldOf(scene) {
  if ( canvas.scene !== scene ) await scene.view();
  for ( let i = 0; i < 60; i++ ) {
    const layer = api().layer, world = layer?.gameWorld;
    if ( (canvas.scene === scene) && canvas.ready && world && layer.frame ) return {world: world.sourceWorld ?? world, frame: layer.frame};
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  throw new Error("the World Weave map did not load.");
}

async function loadWeave() {
  const route = path => foundry.utils.getRoute(`modules/${CITY}/${path}`);
  const [{openCityWorkbench, cityWorkbenchOpen}, {terrainRecipe}, {OPEN_STYLES}] = await Promise.all([
    import(route("fvtt/city-window.mjs")), import(route("fvtt/city-site.mjs")), import(route("demo/papercity/kits.mjs"))
  ]);
  if ( !openCityWorkbench || !terrainRecipe || !OPEN_STYLES ) throw new Error("this version of Land & City Weave works differently.");
  return {openCityWorkbench, cityWorkbenchOpen, terrainRecipe, culture: OPEN_STYLES[0]};
}

/** Wait for the workbench to finish drawing. Its save button unlocks at that moment. */
async function drawn() {
  for ( let i = 0; i < 240; i++ ) {
    const shell = document.querySelector(".worldsmith-city");
    const ready = shell?.querySelector("iframe")?.contentDocument?.body?.dataset.ready;
    if ( (ready === "1") && !shell.querySelector(".worldsmith-primary")?.disabled ) return;
    if ( !shell || (ready === "error") || (ready === "no-graphics") ) break;
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  throw new Error("Land & City Weave could not draw the map.");
}

/** Draw the hex under `spot` for an encounter and save it as a scene. */
export async function buildEncounterMap({spot, needs, name, seed}) {
  const weave = await loadWeave();
  if ( weave.cityWorkbenchOpen() ) throw new Error("close the Land & City Weave workbench first.");
  const source = game.scenes.get(spot.scene);
  if ( !source ) throw new Error("the world map scene is gone.");
  const {world, frame} = await worldOf(source);
  const hex = world.hexAt((spot.x - frame.tx) / frame.S, (spot.y - frame.ty) / frame.S);
  if ( !hex?.land || hex.terrain?.lake ) throw new Error("the party is on open water, which has no battle map.");

  const plan = planMap(hex, world.transport, needs, seed);
  const launch = {project: `bw-${foundry.utils.randomID()}`, name, seed, water: "none", relief: "flat",
    env: weave.terrainRecipe(hex, world).env, culture: weave.culture, mapKind: "region", ...plan};
  // Name and file the scene as it is created. A second update would set off Land & City Weave's
  // journal sync twice at once, and the two collide.
  let created = null;
  const label = scene => {
    if ( scene.flags?.[CITY]?.city?.id !== launch.project ) return;
    scene.updateSource({name, navigation: false, folder: folder.id,
      [`flags.${MODULE_ID}.encounterMap`]: {scene: spot.scene, col: hex.col, row: hex.row}});
  };
  const note = scene => { if ( scene.flags?.[CITY]?.city?.id === launch.project ) created = scene; };
  let folder;
  const workbench = weave.openCityWorkbench({launch});
  Hooks.on("preCreateScene", label);
  Hooks.on("createScene", note);
  try {
    await drawn();
    folder = game.folders.find(f => (f.type === "Scene") && (f.name === FOLDER))
      ?? await Folder.implementation.create({name: FOLDER, type: "Scene"});
    if ( !await workbench.save() ) throw new Error("Land & City Weave could not save the map.");
  } finally {
    Hooks.off("preCreateScene", label);
    Hooks.off("createScene", note);
    workbench.close();
  }
  if ( !created ) throw new Error("the map was saved but its scene could not be found.");
  return created;
}

/** The encounter a message rolled: {needs, name}, or null if it gets no button. */
function encounterOf(message) {
  const id = message.flags?.core?.RollTable, entries = ENCOUNTER_MAPS[id];
  const total = message.rolls?.[0]?.total, needs = entries?.[total];
  if ( !needs ) return null;
  const result = game.tables.get(id)?.results.find(r => (total >= r.range[0]) && (total <= r.range[1]));
  return {needs, name: result?.name || "Encounter"};
}

Hooks.once("init", () => {
  game.settings.register(MODULE_ID, SETTING, {
    name: "Build map here button",
    hint: "Adds a GM-only button to Bramblewick encounter rolls that has Land & City Weave draw a battle map from the terrain under the party.",
    scope: "world", config: true, type: Boolean, default: true, requiresReload: false
  });
});

Hooks.on("preCreateChatMessage", message => {
  if ( !enabled() || !encounterOf(message) ) return;
  const spot = partySpot(canvas.scene);
  if ( spot ) message.updateSource({[`flags.${MODULE_ID}.spot`]: spot});
});

Hooks.on("renderChatMessageHTML", (message, html) => {
  if ( !enabled() ) return;
  const encounter = encounterOf(message);
  if ( !encounter ) return;
  const built = game.scenes.get(message.getFlag(MODULE_ID, "map"));
  const button = document.createElement("button");
  button.type = "button";
  button.className = "bw-build-map";
  button.innerHTML = `<i class="fa-solid ${built ? "fa-map" : "fa-mountain-sun"}" inert></i> ${built ? "Open map" : "Build map here"}`;
  button.addEventListener("click", async () => {
    const map = game.scenes.get(message.getFlag(MODULE_ID, "map"));
    if ( map ) return void map.view();
    const spot = message.getFlag(MODULE_ID, "spot") ?? partySpot(canvas.scene);
    if ( !spot ) return void say("warn", "open the Alderwyn map first, with the party token on it.");
    button.disabled = true;
    try {
      const scene = await buildEncounterMap({spot, needs: encounter.needs, name: encounter.name, seed: `bw-${message.id}`});
      await message.setFlag(MODULE_ID, "map", scene.id);
    } catch ( error ) {
      console.error(`${MODULE_ID} | encounter map`, error);
      say("error", error.message);
    } finally {
      button.disabled = false;
    }
  });
  (html.querySelector(".message-content") ?? html).append(button);
});
