/**
 * Bramblewick's Finest: "Interior" button on Land & City Weave place cards.
 *
 * Buildings with a floor plan in interior-plans.js get a GM-only button on their place card. The
 * first click has Dungeon Weave draw the plan as a new scene, with its walls, doors and lights, and
 * shows it to the GM. Later clicks open that scene again. Nothing is activated, so players stay put.
 *
 * The button goes through World Weave's own place action registry. Drawing leans on internals of
 * dungeon-quill 1.1.3, all reached through loadDungeonWeave().
 */
import { PLANS } from "./interior-plans.js";

const MODULE_ID = "bramblewick-hooks";
const DUNGEON = "dungeon-quill";
const CITY_MAP = "city-weave";
const SETTING = "interiors";
const FOLDER = "Building Interiors";
const GARDEN = "#4c5a33";

/* ---------------------------------------- */
/*  Planning: floor plan -> Dungeon Weave   */
/* ---------------------------------------- */

const key = name => String(name ?? "").normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "");
const plansByName = new Map(Object.entries(PLANS).map(([name, plan]) => [key(name), plan]));

/** The floor plan for a building's name, whatever its apostrophes and capitals look like. */
export const planFor = name => plansByName.get(key(name)) ?? null;

/**
 * Work a floor plan out into cells and furniture. One cell is one foot, which is a Crucible grid square.
 * @returns Dungeon Weave's own layout record, without the walls
 */
export function layOut(plan, name, flameFor = () => null) {
  const {w: W, h: H} = plan, grid = new Uint8Array(W * H);
  const rooms = [], doorways = [], props = [], floorStyles = {}, outside = [], stairs = [];
  let ox = 0, oy = 0;
  const cell = (x, y) => {
    const cx = x + ox, cy = y + oy;
    if ( (cx < 1) || (cy < 1) || (cx >= W - 1) || (cy >= H - 1) ) throw new Error(`${name}: ${x},${y} is off the plan.`);
    return (cy * W) + cx;
  };
  const floor = (index, style) => { grid[index] = 1; floorStyles[index] = style; };
  const addRoom = (style, indices) => {
    const cells = [...new Set(indices)].sort((a, b) => a - b);
    for ( const index of cells ) floor(index, style);
    const xs = cells.map(c => c % W), ys = cells.map(c => Math.floor(c / W));
    const x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x + 1, h = Math.max(...ys) - y + 1;
    rooms.push({id: rooms.length, island: 0, shape: "rect", x, y, w, h, cx: x + (w / 2), cy: y + (h / 2), cells,
      type: rooms.length ? "normal" : "entrance", depth: 0, difficulty: 0, degree: 1, isCritical: false});
  };
  const b = {
    /** Move the origin, for a second floor or an outbuilding. */
    origin(x, y) { ox = x; oy = y; },
    /** A room from corner to corner, both included. `turret` adds a round bay {x, y, r}. */
    room(style, x1, y1, x2, y2, turret = null) {
      const cells = [];
      for ( let y = y1; y <= y2; y++ ) for ( let x = x1; x <= x2; x++ ) cells.push(cell(x, y));
      if ( turret ) for ( let y = Math.floor(turret.y - turret.r); y <= turret.y + turret.r; y++ ) {
        for ( let x = Math.floor(turret.x - turret.r); x <= turret.x + turret.r; x++ ) {
          if ( Math.hypot(x - turret.x, y - turret.y) <= turret.r ) cells.push(cell(x, y));
        }
      }
      addRoom(style, cells);
    },
    /**
     * A door whose opening starts at x,y and runs east ("h") or south ("v").
     * `out` ("n", "s", "e" or "w") marks a door to the outside, so the ground beyond it is left open.
     */
    door(style, dir, x, y, {size = 4, out = null} = {}) {
      const step = dir === "h" ? [1, 0] : [0, 1], double = size > 4;
      for ( let i = 0; i < size; i++ ) {
        const [cx, cy] = [x + (step[0] * i), y + (step[1] * i)], index = cell(cx, cy);
        floor(index, style);
        doorways.push({x: index % W, y: Math.floor(index / W)});
      }
      if ( out ) {
        const [dx, dy] = {n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0]}[out];
        for ( let i = -1; i <= size; i++ ) outside.push(cell(x + (step[0] * i) + dx, y + (step[1] * i) + dy));
      }
      // The door has to fill its opening exactly, or sight leaks past its edges
      const scale = double ? size / 2 : size, mid = (size - 1) / 2, offset = double ? scale / 2 : 0;
      // A double door is anchored on its first leaf, which for a turned one is the southern leaf
      if ( dir === "h" ) b.put(double ? "doorDoubleWood" : "doorWood", x + mid - offset, y, 0, scale);
      else b.put(double ? "doorDoubleWood" : "doorWood", x, y + mid + offset, Math.PI / 2, scale);
    },
    /** Furniture. `rot` 0 has its back to the north wall; use N, S, E and W from interior-plans.js. */
    put(kind, x, y, rot = 0, scale = 3.4, extra = {}) {
      const prop = {kind, x: x + ox, y: y + oy, rot, scale, variant: 0, roomId: -1, ...extra};
      props.push(prop);
      const flame = flameFor(prop);
      if ( flame ) props.push(flame);
    },
    /** A wall light. */
    light(x, y, rot) { b.put("wallSconce", x, y, rot, 2.6, {mount: "wall"}); },
    /** The foot or head of a staircase: two with the same `link` take a token from one to the other. */
    stairs(link, x, y, w, h) { cell(x, y); stairs.push({link, x: x + ox, y: y + oy, w, h}); }
  };
  plan.draw(b);
  return {W, H, grid, rooms, doorways, props, floorStyles, outside, stairs};
}

/* ---------------------------------------- */
/*  Foundry side                            */
/* ---------------------------------------- */

async function loadDungeonWeave() {
  const [meta, generator, terrain] = await Promise.all(["asset-meta", "generator", "terrain-core"]
    .map(file => import(foundry.utils.getRoute(`modules/${DUNGEON}/scripts/${file}.mjs`))));
  if ( !meta.flameCompanionOf || !generator.deriveWalls || !terrain.snapshotDungeonToTerrainFlag || !terrain.prepareTerrainFlagWrite ) {
    throw new Error("this version of Dungeon Weave works differently.");
  }
  return {meta, generator, terrain};
}

/** The layout as the scene flag Dungeon Weave reads its maps from. */
function terrainFlag({meta, generator, terrain}, layout, name) {
  const {W, H, grid, rooms, doorways, props, floorStyles, outside} = layout;
  const unknown = props.find(p => !meta.ASSET_META[p.kind]);
  if ( unknown ) throw new Error(`Dungeon Weave has no "${unknown.kind}".`);
  generator.deriveWalls(W, H, grid);
  for ( const index of outside ) if ( grid[index] === generator.CELL.WALL ) grid[index] = generator.CELL.VOID;
  return terrain.prepareTerrainFlagWrite(null, terrain.snapshotDungeonToTerrainFlag({
    params: {seed: `bw-${key(name)}`, theme: "crypt", decay: 0, hazardLevel: 0, decorDensity: 0, loopChance: 0, cramped: 0.5, minRoom: 3},
    name, W, H, ox: 0, oy: 0, grid, rooms, edges: [], delaunayEdges: [], entranceId: 0, bossId: -1,
    doorways, corridorCells: [], props, spawns: [], floorStyles, stats: {}
  }));
}

/** Staircases as pairs of regions that offer to take a token up or down. */
async function addStairs(scene, stairs) {
  const size = scene.grid.size, pairs = Map.groupBy(stairs, s => s.link);
  const regions = [];
  for ( const [link, ends] of pairs ) ends.forEach((s, i) => regions.push({
    _id: foundry.utils.randomID(), name: `${link} (${i ? "up" : "down"})`, color: "#8a6d3b",
    shapes: [{type: "rectangle", x: s.x * size, y: s.y * size, width: s.w * size, height: s.h * size}],
    flags: {[MODULE_ID]: {stairs: link}}
  }));
  const other = region => regions.find(r => (r !== region) && (r.flags[MODULE_ID].stairs === region.flags[MODULE_ID].stairs));
  const field = CONFIG.RegionBehavior.dataModels.teleportToken.schema.fields;
  for ( const region of regions ) {
    const target = `${scene.uuid}.Region.${other(region)._id}`;
    region.behaviors = [{name: "Stairs", type: "teleportToken",
      system: {...(field.destinations ? {destinations: [target]} : {destination: target}), choice: true}}];
  }
  await scene.createEmbeddedDocuments("Region", regions, {keepId: true});
}

/** Draw a building's floor plan as a new scene. */
export async function buildInterior({name, plan, town = null, place = null}) {
  const weave = await loadDungeonWeave();
  const layout = layOut(plan, name, weave.meta.flameCompanionOf);
  const flag = terrainFlag(weave, layout, name);
  const folder = game.folders.find(f => (f.type === "Scene") && (f.name === FOLDER))
    ?? await Folder.implementation.create({name: FOLDER, type: "Scene"});
  // 100 px per 5 ft square. Crucible turns that into 20 px per foot, the size of one cell.
  const scene = await Scene.implementation.create({
    name, folder: folder.id, navigation: false, width: layout.W * 20, height: layout.H * 20, padding: 0,
    grid: {type: CONST.GRID_TYPES.SQUARE, size: 100, distance: 5, units: "ft"},
    // Daylight indoors. After dark the lamps and fires take over.
    environment: {globalLight: {enabled: true, darkness: {min: 0, max: 0.5}}},
    levels: [{_id: "defaultLevel0000", name, background: {color: GARDEN}}],
    flags: {[DUNGEON]: {dungeon: flag}, [MODULE_ID]: {interior: {town, place, version: plan.version ?? 1}}}
  });
  if ( layout.stairs.length ) await addStairs(scene, layout.stairs);
  return scene;
}

const interiorOf = (town, place) => game.scenes.find(s => {
  const link = s.flags?.[MODULE_ID]?.interior;
  return link && (link.town === town) && (link.place === place);
});

const enabled = () => game.user.isGM && game.settings.get(MODULE_ID, SETTING) && !!game.modules.get(DUNGEON)?.active;
const nameOf = (place, ctx) => ctx?.summary?.name ?? place?.name;
let busy = false;

async function openInterior(scene, place, ctx) {
  const id = ctx?.summary?.id ?? place.id, built = interiorOf(scene.uuid, id);
  if ( built ) return void await built.view();
  if ( busy ) return;
  busy = true;
  try {
    const name = nameOf(place, ctx);
    const interior = await buildInterior({name, plan: planFor(name), town: scene.uuid, place: id});
    await interior.view();
  } catch ( error ) {
    console.error(`${MODULE_ID} | interior`, error);
    ui.notifications.error(`Interior: ${error.message}`);
  } finally {
    busy = false;
  }
}

function register(weave) {
  weave?.registerPlaceAction?.({
    id: `${MODULE_ID}.interior`, label: "Interior", icon: "fa-solid fa-door-open", order: 20,
    when: (scene, place, ctx) => enabled() && (ctx?.source === CITY_MAP) && !!planFor(nameOf(place, ctx)),
    run: openInterior
  });
}

Hooks.once("worldWeave.register", register);
Hooks.once("init", () => {
  game.settings.register(MODULE_ID, SETTING, {
    name: "Interior button",
    hint: "Adds a GM-only Interior button to the place cards of town buildings that have a floor plan. Dungeon Weave draws the inside as a new scene the first time.",
    scope: "world", config: true, type: Boolean, default: true, requiresReload: false
  });
});
