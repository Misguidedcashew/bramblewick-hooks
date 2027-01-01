/**
 * Floor plans made up on the spot, for buildings that have none in interior-plans.js.
 *
 * generatePlan() picks a recipe from the kind of building (Land & City Weave's asset id, or a word in
 * its name), splits the building into rooms, joins them with doors, and furnishes each room. Furniture
 * keeps clear of walls and doors, and there is always a way for a 4 ft token from every door to every other.
 *
 * Nothing in here touches Foundry. Everything is in feet, one cell per foot.
 */

/* ---------------------------------------- */
/*  Kinds of building                       */
/* ---------------------------------------- */

/**
 * rooms: [kind, share of the floor, options]. The first one is where the front door opens.
 *   `wing` puts a room in a side wing, `min` leaves it out of buildings under that many square feet.
 * up: kinds of room upstairs, first come first served, the last one repeating.
 * fit: how much of the plot on the map is building. min and max: limits in feet, [across, deep].
 */
export const RECIPES = {
  cottage: {label: "Cottage", fit: 0.78, min: [22, 20], max: [36, 32], rooms: [
    ["living", 5], ["bedroom", 3], ["pantry", 1.6, {min: 480}], ["bedroom", 2.4, {min: 780}]]},
  farmhouse: {label: "Farmhouse", fit: 0.95, min: [32, 26], max: [46, 38], rooms: [
    ["living", 5], ["bedroom", 2.8], ["bedroom", 2.4], ["pantry", 1.6], ["store", 1.8, {wing: true}]]},
  house: {label: "Town house, two floors", fit: 0.9, min: [28, 26], max: [44, 38], rooms: [
    ["living", 4], ["kitchen", 2.6], ["pantry", 1.2, {min: 900}]], up: ["bedroom", "bedroom", "study", "bedroom"]},
  courtyard: {label: "Courtyard house", fit: 0.9, min: [50, 50], max: [80, 76], rooms: [
    ["hall", 3], ["yard", 4], ["parlour", 2.4], ["dining", 2.4], ["kitchen", 2.2], ["pantry", 1], ["study", 1.6], ["fineBedroom", 2.4], ["bedroom", 1.8], ["bedroom", 1.8]]},
  manor: {label: "Manor", fit: 0.62, min: [58, 46], max: [88, 62], rooms: [
    ["hall", 3.4], ["parlour", 2.4], ["dining", 2.6], ["kitchen", 2.2], ["pantry", 1], ["study", 1.6], ["library", 2]],
    up: ["fineBedroom", "bedroom", "fineBedroom", "study", "bedroom"]},
  castle: {label: "Castle keep", fit: 0.6, min: [76, 60], max: [110, 80], rooms: [
    ["throne", 5], ["guardroom", 2.2], ["armoury", 1.4], ["dining", 2.6], ["kitchen", 2], ["pantry", 1], ["chapel", 2], ["study", 1.5]],
    up: ["fineBedroom", "library", "bedroom", "study", "fineBedroom", "bedroom"]},
  inn: {label: "Inn", fit: 0.72, min: [46, 40], max: [84, 60], rooms: [
    ["taproom", 5.5], ["kitchen", 2], ["pantry", 1.2], ["bedroom", 1.5], ["yard", 3, {wing: true, min: 2000}], ["stable", 2, {wing: true, min: 2000}]],
    up: ["guestroom"]},
  tavern: {label: "Tavern", fit: 0.9, min: [34, 32], max: [56, 50], rooms: [
    ["taproom", 5], ["kitchen", 1.8], ["pantry", 1.1]], up: ["guestroom", "guestroom", "bedroom"]},
  teahouse: {label: "Teahouse", fit: 0.85, min: [34, 30], max: [50, 46], rooms: [["tearoom", 5], ["kitchen", 2], ["pantry", 1]]},
  shop: {label: "Shop", fit: 0.72, min: [28, 28], max: [46, 42], rooms: [
    ["shop", 4], ["store", 2], ["living", 2.6]], up: ["bedroom", "study", "bedroom"]},
  bakery: {label: "Bakery", fit: 0.72, min: [32, 28], max: [46, 40], rooms: [["shop", 3], ["bakehouse", 4], ["flourStore", 1.6], ["bedroom", 2]]},
  smithy: {label: "Smithy", fit: 0.72, min: [36, 28], max: [58, 44], rooms: [
    ["forge", 5], ["store", 1.5], ["living", 2.6], ["bedroom", 1.8], ["yard", 3, {wing: true, min: 1000}]]},
  workshop: {label: "Workshop", fit: 0.8, min: [28, 24], max: [56, 44], rooms: [["workshop", 5], ["store", 2], ["office", 1.4, {min: 800}], ["workshop", 3, {min: 1500}]]},
  alchemist: {label: "Alchemist or apothecary", fit: 0.75, min: [34, 30], max: [62, 52], rooms: [
    ["shop", 2.6], ["laboratory", 3.6], ["herbs", 1.6], ["study", 1.6], ["bedroom", 1.8, {min: 1300}]]},
  witch: {label: "Witch's hut", fit: 0.72, min: [24, 22], max: [34, 30], rooms: [["hut", 5], ["herbs", 1.6], ["bedroom", 2, {min: 700}]]},
  healer: {label: "Healer's house", fit: 0.8, min: [42, 34], max: [74, 46], rooms: [["ward", 5], ["herbs", 1.6], ["office", 1.4], ["kitchen", 1.8], ["bedroom", 1.8]]},
  chapel: {label: "Chapel", fit: 0.72, min: [30, 34], max: [46, 56], rooms: [["nave", 6], ["vestry", 1.2], ["bedroom", 1.5]]},
  temple: {label: "Temple or cathedral", fit: 0.55, min: [66, 60], max: [110, 84], rooms: [
    ["nave", 8], ["chapel", 1.6], ["chapel", 1.6], ["vestry", 1.2], ["library", 1.8], ["office", 1.1]]},
  friary: {label: "Friary", fit: 0.62, min: [70, 58], max: [104, 78], rooms: [
    ["nave", 4], ["yard", 3.4], ["dining", 2.6], ["dormitory", 2.8], ["library", 2], ["kitchen", 1.8], ["pantry", 1], ["office", 1.2]]},
  crypt: {label: "Mausoleum or crypt", fit: 0.6, min: [32, 30], max: [70, 60], rooms: [["tomb", 4], ["tomb", 2], ["tomb", 2], ["vestry", 1.2]]},
  mill: {label: "Mill", fit: 0.5, min: [36, 30], max: [56, 44], rooms: [["millroom", 4.5], ["flourStore", 2], ["grainStore", 2], ["living", 2.4]]},
  warehouse: {label: "Warehouse", fit: 0.7, min: [40, 26], max: [84, 56], rooms: [["warehouse", 7], ["office", 1], ["store", 1.6]]},
  granary: {label: "Granary", fit: 0.7, min: [40, 26], max: [84, 56], rooms: [["grainStore", 6], ["flourStore", 1.8], ["office", 1]]},
  barn: {label: "Barn", fit: 0.72, min: [34, 28], max: [66, 46], rooms: [["barn", 6], ["stable", 2.6], ["store", 1.4]]},
  stable: {label: "Stable", fit: 0.8, min: [34, 24], max: [60, 40], rooms: [["stable", 6], ["store", 1.4], ["barn", 2]]},
  shed: {label: "Shed", fit: 1, min: [12, 12], max: [24, 20], rooms: [["store", 1]]},
  guard: {label: "Guard house or toll house", fit: 0.85, min: [38, 30], max: [56, 44], rooms: [
    ["guardroom", 3.6], ["armoury", 1.4], ["barracks", 2.6], ["cell", 1.1], ["cell", 1.1], ["office", 1.3]]},
  prison: {label: "Prison", fit: 0.45, min: [60, 46], max: [84, 64], rooms: [
    ["guardroom", 3.6], ["cell", 1.1], ["cell", 1.1], ["cell", 1.1], ["cell", 1.1], ["cell", 1.1], ["armoury", 1.2], ["office", 1.2], ["barracks", 2]]},
  bank: {label: "Counting house or bank", fit: 0.85, min: [34, 28], max: [54, 42], rooms: [["counting", 3.4], ["office", 1.8], ["records", 1.6], ["vault", 1.3]]},
  guildhall: {label: "Town hall or guildhall", fit: 0.85, min: [54, 40], max: [92, 62], rooms: [
    ["greatHall", 5], ["records", 1.8], ["office", 1.4], ["office", 1.3], ["meeting", 2], ["kitchen", 1.7]]},
  questhall: {label: "Adventurers' guild", fit: 0.66, min: [60, 48], max: [90, 66], rooms: [
    ["taproom", 5], ["meeting", 1.8], ["armoury", 1.6], ["office", 1.2], ["kitchen", 1.7], ["pantry", 1]], up: ["guestroom", "dormitory", "guestroom"]},
  library: {label: "Library or academy", fit: 0.5, min: [56, 46], max: [100, 76], rooms: [["library", 5], ["library", 3], ["study", 1.6], ["records", 1.8], ["office", 1.2], ["laboratory", 2, {min: 4200}]]},
  tower: {label: "Mage's tower", fit: 0.42, min: [40, 38], max: [56, 54], rooms: [["hall", 2.6], ["library", 3], ["laboratory", 3], ["summoning", 3]],
    up: ["study", "fineBedroom", "library", "bedroom"]},
  keeper: {label: "Lighthouse or bell tower", fit: 0.4, min: [28, 28], max: [40, 38], rooms: [["living", 4], ["store", 1.8], ["bedroom", 2]]},
  tannery: {label: "Tannery or dyeworks", fit: 0.7, min: [44, 34], max: [68, 48], rooms: [["vats", 5], ["drying", 2.6], ["store", 1.6], ["office", 1.2]]},
  baths: {label: "Washhouse or baths", fit: 0.62, min: [32, 28], max: [88, 66], rooms: [["bath", 5], ["boiler", 1.6], ["store", 1.3], ["bath", 2.6, {min: 2400}]]},
  theatre: {label: "Theatre", fit: 0.72, min: [60, 50], max: [90, 70], rooms: [["theatre", 7], ["wardrobe", 1.8], ["store", 1.4], ["office", 1]]},
  winery: {label: "Winery or brewery", fit: 0.5, min: [46, 36], max: [84, 60], rooms: [["brewhouse", 4.5], ["cellar", 2.6], ["tearoom", 2.4], ["office", 1.1]]}
};

/** Land & City Weave's asset ids. Anything left out (squares, bridges, statues, circuses) gets no button. */
const ASSETS = {
  cottage: "cottage", stiltHut: "cottage", tallcottage: "house", courthaus: "courtyard", loggiavilla: "manor", orchardmanor: "manor", hollowmanor: "manor",
  crowncourt: "castle", castle: "castle", citadel: "castle", ravenkeep: "castle", inn: "inn", laneinn: "tavern",
  clothcourt: "shop", market: "guildhall", arcadebazaar: "shop", bakecourt: "bakery", smithy: "smithy", forgecourt: "smithy",
  wheelwright: "workshop", woodyard: "workshop", netcourt: "workshop", sailcourt: "workshop", apiary: "workshop",
  glassherb: "alchemist", alchemy: "alchemist", witchHut: "witch", hospital: "healer", almshouse: "healer", asylum: "healer",
  bellchapel: "chapel", churchyard: "chapel", ossuary: "chapel", cathedral: "temple", basilica: "temple", mosque: "temple", ruinedabbey: "friary", friary: "friary",
  mausoleum: "crypt", necropolis: "crypt", barrow: "crypt", mill: "mill", windmill: "mill", warehouse: "warehouse", quaystore: "warehouse", drydock: "warehouse", weighhall: "warehouse",
  watchhouse: "guard", tollhouse: "guard", ferrycourt: "guard", roundgaol: "prison", townhall: "guildhall", guildhall: "guildhall", assizehall: "guildhall", clockexchange: "bank",
  questhall: "questhall", hunterhall: "questhall", dragonhall: "guildhall", greatlibrary: "library", academy: "library", magetower: "tower", lighthouse: "keeper", knellspire: "keeper",
  tannery: "tannery", washcourt: "baths", watercourt: "baths", baths: "baths", playhouse: "theatre", winery: "winery"
};

/** Plain houses are `basic-house-<style>-<form>`. */
const HOUSE_FORMS = {home: "house", shed: "shed", "lean-to": "shed", workshop: "workshop", warehouse: "warehouse", almshouse: "cottage", mansion: "manor", "court-wing": "house", courtyard: "courtyard"};

/** Models people put down for all sorts of things. For these, a telling word in the name decides first. */
const PLAIN = new Set(["cottage", "house", "shed", "warehouse", "workshop", "courtyard", "guard", "tower", "guildhall", "manor", "shop", "crypt", "alchemist"]);
const WORDS = [
  [/\btea|coffee|saucer/, "teahouse"], [/\btavern|ale ?house|\bpub\b/, "tavern"], [/\binn\b/, "inn"],
  [/baker|bakehouse|\bpies?\b/, "bakery"], [/smith|\bforge\b/, "smithy"], [/granary/, "granary"], [/\bbarn\b/, "barn"], [/stables?\b/, "stable"],
  [/\bfarm(house)?\b/, "farmhouse"], [/\bmill\b/, "mill"], [/apothecar|alchem|potion/, "alchemist"], [/witch|\bhag\b/, "witch"], [/healer|infirmary|hospital/, "healer"],
  [/chapel|shrine|church/, "chapel"], [/temple|cathedral/, "temple"], [/crypt|mausoleum|\btombs?\b/, "crypt"], [/counting|\bbank\b/, "bank"],
  [/gaol|jail|prison/, "prison"], [/guard|watch ?house|toll|barracks/, "guard"], [/guild|league|town hall|village hall|moot/, "guildhall"], [/library|academy/, "library"],
  [/tanner(y|ies)|dye ?works/, "tannery"], [/brewery|winery/, "winery"], [/theatre|playhouse/, "theatre"], [/workshops?\b/, "workshop"], [/warehouse|storehouse/, "warehouse"],
  [/\bshop\b|\bstores?\b|emporium|\btailor|outfitter/, "shop"], [/\bmanor\b|\blodge\b/, "manor"], [/cottage/, "cottage"]
];

/** The recipe for a building on the map, or null if it isn't something with an inside. */
export function recipeFor(asset, name = "") {
  const house = /^basic-house-[a-z]+-(.+)$/.exec(asset ?? "");
  const kind = house ? HOUSE_FORMS[house[1]] : Object.hasOwn(ASSETS, asset ?? "") ? ASSETS[asset] : null;
  if ( !kind || !PLAIN.has(kind) ) return kind ?? null;
  const text = String(name).toLowerCase();
  return WORDS.find(([pattern]) => pattern.test(text))?.[1] ?? kind;
}

/* ---------------------------------------- */
/*  Helpers                                 */
/* ---------------------------------------- */

function random(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (lo, hi) => lo + Math.floor(next() * (hi - lo + 1));
  const shuffle = list => {
    const out = [...list];
    for ( let i = out.length - 1; i > 0; i-- ) { const j = int(0, i); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  };
  return {next, int, shuffle, chance: p => next() < p, pick: list => list[int(0, list.length - 1)]};
}

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const N = 0, S = Math.PI, W = Math.PI / 2, E = -Math.PI / 2;
const DOOR = 4, WIDE = 6;

// Rooms are {x0, y0, x1, y1} in cells, both ends included. Rectangles for furniture are [left, top, right, bottom]
// in the same coordinates as props, where a cell's middle is a whole number.
const edges = r => [r.x0 - 0.5, r.y0 - 0.5, r.x1 + 0.5, r.y1 + 0.5];
const width = r => r.x1 - r.x0 + 1, depth = r => r.y1 - r.y0 + 1;
const overlap = (a, b) => (a[0] < b[2] - 0.01) && (b[0] < a[2] - 0.01) && (a[1] < b[3] - 0.01) && (b[1] < a[3] - 0.01);
const inside = (a, b) => (a[0] >= b[0] - 0.01) && (a[1] >= b[1] - 0.01) && (a[2] <= b[2] + 0.01) && (a[3] <= b[3] + 0.01);

/* ---------------------------------------- */
/*  Rooms and doors                         */
/* ---------------------------------------- */

const SMALL = new Set(["pantry", "store", "vestry", "cell", "office", "vault", "armoury", "herbs", "records", "boiler"]);
const FLOORS = {
  kitchen: "stone", bakehouse: "stone", pantry: "stone", forge: "dw-slab", yard: "dw-cobble", stable: "dw-cobble", nave: "marble", chapel: "marble", throne: "marble", vestry: "stone",
  tomb: "dw-slab", cell: "dw-worn", guardroom: "stone", armoury: "stone", vats: "dw-cobble", bath: "marble", boiler: "stone", laboratory: "stone", summoning: "dw-slate", vault: "dw-square",
  cellar: "stone", brewhouse: "stone", ward: "stone", greatHall: "marble"
};
const NO_THROUGH = new Set(["bedroom", "fineBedroom", "guestroom", "cell", "vault", "pantry", "store", "herbs", "office", "study", "dormitory", "barracks", "armoury", "flourStore", "boiler"]);

/** Cut a rectangle into one room for each entry, sized by their shares. Null if they don't fit. */
function split(rect, list, rng) {
  if ( list.length === 1 ) {
    const need = SMALL.has(list[0].kind) ? 7 : 9;
    return (width(rect) < need) || (depth(rect) < need) ? null : [{...rect, ...list[0]}];
  }
  const sum = items => items.reduce((n, r) => n + r.share, 0);
  const cut = rng.int(1, list.length - 1), a = list.slice(0, cut), b = list.slice(cut);
  const across = rng.chance(0.15) ? rng.chance(0.5) : width(rect) >= depth(rect);
  const length = (across ? width(rect) : depth(rect)) - 1;
  const first = Math.round(length * sum(a) / (sum(a) + sum(b)));
  if ( (first < 7) || (length - first < 7) ) return null;
  const one = across ? {...rect, x1: rect.x0 + first - 1} : {...rect, y1: rect.y0 + first - 1};
  const two = across ? {...rect, x0: rect.x0 + first + 1} : {...rect, y0: rect.y0 + first + 1};
  const left = split(one, a, rng), right = left && split(two, b, rng);
  return right ? [...left, ...right] : null;
}

/** The wall two rooms share, as the run of cells a door may use. `blocked` are rectangles no door may touch. */
function sharedWall(a, b, blocked = []) {
  for ( const [p, q] of [[a, b], [b, a]] ) {
    const vertical = p.x1 + 2 === q.x0, flat = p.y1 + 2 === q.y0;
    if ( !vertical && !flat ) continue;
    const lo = vertical ? Math.max(p.y0, q.y0) + 1 : Math.max(p.x0, q.x0) + 1, hi = vertical ? Math.min(p.y1, q.y1) - 1 : Math.min(p.x1, q.x1) - 1;
    const at = vertical ? p.x1 + 1 : p.y1 + 1, starts = [];
    for ( let s = lo; s + DOOR - 1 <= hi; s++ ) {
      const near = vertical ? [at - DOOR, s - 0.5, at + DOOR, s + DOOR - 0.5] : [s - 0.5, at - DOOR, s + DOOR - 0.5, at + DOOR];
      if ( !blocked.some(r => overlap(r, near)) ) starts.push(s);
    }
    if ( starts.length ) return {dir: vertical ? "v" : "h", at, starts};
  }
  return null;
}

/** Join all rooms to the first with as few doors through private rooms as possible. Null if one can't be reached. */
function connect(rooms, blocked) {
  const joined = [0], links = [];
  let cost = 0;
  while ( joined.length < rooms.length ) {
    let best = null;
    for ( const i of joined ) for ( let j = 0; j < rooms.length; j++ ) {
      if ( joined.includes(j) ) continue;
      const wall = sharedWall(rooms[i], rooms[j], blocked);
      if ( !wall ) continue;
      const pair = `${rooms[i].kind} ${rooms[j].kind}`;
      let c = NO_THROUGH.has(rooms[i].kind) ? 30 : i ? 3 : 2;
      if ( /^(kitchen|bakehouse|forge|shop|taproom|laboratory|nave|vats|brewhouse) (pantry|flourStore|store|herbs|vestry|cellar|dining)$/.test(pair) ) c = 1;
      if ( (rooms[j].kind === "cell") && (rooms[i].kind !== "guardroom") ) c += 25;
      if ( !best || (c < best.c) ) best = {c, i, j, wall};
    }
    if ( !best ) return null;
    cost += best.c;
    joined.push(best.j);
    links.push(best);
  }
  return {links, cost};
}

/** The ground floor: many attempts, best one kept. */
function groundFloor(recipe, across, deep, rng) {
  const area = across * deep;
  const list = recipe.rooms.filter(([, , o]) => !o?.min || (area >= o.min)).map(([kind, share, o]) => ({kind, share, wing: !!o?.wing}));
  const main = list[0], rest = list.slice(1).filter(r => !r.wing), wing = list.filter(r => r.wing);
  let best = null, found = 0;
  for ( let attempt = 0; (attempt < 3000) && (found < 60); attempt++ ) {
    const house = {x0: 0, y0: 0, x1: across - 1, y1: deep - 1};
    const order = rng.shuffle(rest);
    order.splice(rng.int(0, order.length), 0, main);
    const rooms = split(house, order, rng);
    if ( !rooms ) continue;
    rooms.sort((a, b) => (b.kind === main.kind && b.share === main.share) - (a.kind === main.kind && a.share === main.share));
    const front = rooms[0];
    // The front door is in the south wall
    if ( (front.y1 !== house.y1) || (width(front) < WIDE + 2) ) continue;
    if ( wing.length ) {
      const total = wing.reduce((n, r) => n + r.share, 0) / rest.concat(main).reduce((n, r) => n + r.share, 0);
      const d = Math.round(deep * (0.6 + (rng.next() * 0.4))), w = Math.round(clamp(across * deep * total / d, 12, across * 0.7));
      const east = rng.chance(0.5), low = rng.chance(0.5), x0 = east ? across + 1 : -w - 1, y0 = low ? deep - d : 0;
      const extra = split({x0, y0, x1: x0 + w - 1, y1: y0 + d - 1}, rng.shuffle(wing), rng);
      if ( !extra ) continue;
      rooms.push(...extra);
    }
    let stairs = null, upper = null;
    if ( recipe.up ) {
      // Stairs along the back wall of the front room. Upstairs, a passage runs the width of the house above them.
      const top = front.y0, back = top - 1, south = deep - (top + 10);
      if ( ((top > 0) && (back < 9)) || ((south > 0) && (south < 9)) || (width(front) < 16) || (depth(front) < 12) ) continue;
      const x = rng.chance(0.5) ? front.x0 : front.x1 - 7;
      stairs = {rect: [x - 0.5, top - 0.5, x + 7.5, top + 3.5], foot: x === front.x0 ? 1 : -1};
      upper = {passage: {x0: 0, y0: top, x1: across - 1, y1: Math.min(top + 8, deep - 1), kind: "passage"}, back, south};
    }
    const joined = connect(rooms, stairs ? [stairs.rect] : []);
    if ( !joined ) continue;
    const shape = rooms.reduce((n, r) => {
      const ratio = Math.max(width(r), depth(r)) / Math.min(width(r), depth(r));
      return n + Math.max(0, ratio - 1.7) * 6;
    }, 0);
    found++;
    const score = joined.cost + shape + (rng.next() * 6);
    if ( !best || (score < best.score) ) best = {score, rooms, links: joined.links, stairs, upper};
  }
  return best;
}

/** The floor above: a passage over the stairs with rooms on one or both sides. */
function upperFloor(ground, recipe, across, deep, rng) {
  const {passage, back, south} = ground.upper, rooms = [passage];
  const strips = [];
  // Rooms up here are never deeper than 20 ft. In a deep house the rest is eaves.
  if ( south > 0 ) strips.push([deep - south, deep - south + Math.min(south, 20) - 1]);
  if ( back > 0 ) strips.push([back - Math.min(back, 20), back - 1]);
  let n = 0;
  for ( const [y0, y1] of strips ) {
    const count = Math.max(1, Math.round((across + 1) / clamp((y1 - y0 + 1) * 0.95, 12, 20))), size = (across + 1) / count;
    for ( let i = 0; i < count; i++ ) {
      rooms.push({x0: Math.round(i * size), y0, x1: Math.round((i + 1) * size) - 2, y1, kind: recipe.up[Math.min(n++, recipe.up.length - 1)]});
    }
  }
  const links = rooms.slice(1).map((room, i) => ({i: 0, j: i + 1, wall: sharedWall(passage, room, [ground.stairs.rect])}));
  return links.every(l => l.wall) ? {rooms, links, stairs: ground.stairs} : null;
}

/* ---------------------------------------- */
/*  Furnishing                              */
/* ---------------------------------------- */

/** One room being furnished. Keeps track of what stands where. */
class Room {
  constructor(room, tools) {
    Object.assign(this, tools);
    this.room = room;
    this.box = edges(room);
    this.area = width(room) * depth(room);
    this.middle = [(this.box[0] + this.box[2]) / 2, (this.box[1] + this.box[3]) / 2];
    this.solid = [];  // furniture
    this.clear = [];  // floor that has to stay open: inside doors, in front of stairs and cupboards
    this.goals = [];  // places a token has to be able to get to
    this.lamps = [];
  }

  bounds(kind, x, y, rot, scale, variant = 0) {
    const [l, t, r, b] = this.boundsOf(kind, variant), c = Math.round(Math.cos(rot)), s = Math.round(Math.sin(rot));
    const xs = [], ys = [];
    for ( const [px, py] of [[l, t], [r, t], [r, b], [l, b]] ) { xs.push(x + ((px * c + py * s) * scale)); ys.push(y + ((py * c - px * s) * scale)); }
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  }

  /** Can a 4 ft token still get between all the goals? */
  passable(extra) {
    const {x0, y0} = this.room, w = width(this.room), h = depth(this.room), free = new Uint8Array(w * h).fill(1);
    for ( const r of [...this.solid, ...extra] ) {
      for ( let y = Math.max(0, Math.ceil(r[1] + 0.25 - y0)); y <= Math.min(h - 1, Math.floor(r[3] - 0.25 - y0)); y++ ) {
        for ( let x = Math.max(0, Math.ceil(r[0] + 0.25 - x0)); x <= Math.min(w - 1, Math.floor(r[2] - 0.25 - x0)); x++ ) free[(y * w) + x] = 0;
      }
    }
    const fits = (x, y) => {
      if ( (x < 0) || (y < 0) || (x > w - DOOR) || (y > h - DOOR) ) return false;
      for ( let j = 0; j < DOOR; j++ ) for ( let i = 0; i < DOOR; i++ ) if ( !free[((y + j) * w) + x + i] ) return false;
      return true;
    };
    if ( !this.goals.length ) return true;
    const spot = ([x, y]) => [clamp(x - x0, 0, w - DOOR), clamp(y - y0, 0, h - DOOR)];
    const start = spot(this.goals[0]), seen = new Uint8Array(w * h), queue = [start];
    if ( !fits(...start) ) return false;
    seen[(start[1] * w) + start[0]] = 1;
    while ( queue.length ) {
      const [x, y] = queue.pop();
      for ( const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]] ) {
        if ( (nx < 0) || (ny < 0) || seen[(ny * w) + nx] || !fits(nx, ny) ) continue;
        seen[(ny * w) + nx] = 1;
        queue.push([nx, ny]);
      }
    }
    return this.goals.every(g => { const [x, y] = spot(g); return seen[(y * w) + x]; });
  }

  free(rect, {overClear = false} = {}) {
    return inside(rect, this.box) && !this.solid.some(r => overlap(r, rect)) && (overClear || !this.clear.some(r => overlap(r, rect)));
  }

  /** Furniture with its back to a wall. `front` is how much floor to keep open before it. */
  wall(kind, scale, {n = 1, sides = "nsew", variant = 0, front = 1.5, middle = false, chance = 1, extra = {}} = {}) {
    const placed = [];
    for ( let k = 0; k < n; k++ ) {
      if ( (chance < 1) && !this.rng.chance(chance) ) continue;
      const options = [];
      for ( const side of sides ) {
        const rot = {n: N, s: S, w: W, e: E}[side], [l, t, r, b] = this.bounds(kind, 0, 0, rot, scale, variant), flat = (side === "n") || (side === "s");
        const from = flat ? this.box[0] - l + 0.1 : this.box[1] - t + 0.1, to = flat ? this.box[2] - r - 0.1 : this.box[3] - b - 0.1;
        for ( let a = from; a <= to; a += 0.5 ) {
          const [x, y] = flat ? [a, side === "n" ? this.box[1] - t + 0.1 : this.box[3] - b - 0.1] : [side === "w" ? this.box[0] - l + 0.1 : this.box[2] - r - 0.1, a];
          const off = Math.abs(a - ((from + to) / 2)) / Math.max(1, to - from);
          options.push({x, y, rot, side, order: (middle ? off * 4 : this.rng.next()) + (this.rng.next() * 0.3)});
        }
      }
      options.sort((a, b) => a.order - b.order);
      const fit = options.find(o => {
        const rect = this.bounds(kind, o.x, o.y, o.rot, scale, variant);
        if ( !this.free(rect) ) return false;
        const [l, t, r, b] = rect, f = front;
        const open = {n: [l, b, r, b + f], s: [l, t - f, r, t], w: [r, t, r + f, b], e: [l - f, t, l, b]}[o.side];
        if ( !inside(open, this.box) || this.solid.some(s => overlap(s, open)) || !this.passable([rect]) ) return false;
        Object.assign(o, {rect, open});
        return true;
      });
      if ( !fit ) break;
      this.solid.push(fit.rect);
      if ( front ) this.clear.push(fit.open);
      this.b.put(kind, fit.x, fit.y, fit.rot, scale, {variant, ...extra});
      placed.push(fit);
    }
    return placed;
  }

  /**
   * A group of furniture out on the floor. `items` are [kind, dx, dy, rot, scale, variant] from the middle of the group.
   * As many as fit, up to `n`, with `gap` ft between and around them.
   */
  group(items, {n = 1, gap = 2, near = null, solid = true} = {}) {
    // One on its own can make do with less room around it
    if ( (n === 1) && !near && (gap > 0.5) ) return this.group(items, {n, gap, near: this.middle, solid}) || this.group(items, {n, gap: 0.5, near: this.middle, solid});
    const rects = items.map(([kind, dx, dy, rot, scale, variant]) => this.bounds(kind, dx, dy, rot, scale, variant ?? 0));
    const hull = [Math.min(...rects.map(r => r[0])), Math.min(...rects.map(r => r[1])), Math.max(...rects.map(r => r[2])), Math.max(...rects.map(r => r[3]))];
    const [cx, cy] = near ?? this.middle, spots = [];
    for ( let y = this.box[1] - hull[1]; y <= this.box[3] - hull[3]; y++ ) for ( let x = this.box[0] - hull[0]; x <= this.box[2] - hull[2]; x++ ) {
      spots.push({x, y, d: Math.hypot(x + ((hull[0] + hull[2]) / 2) - cx, y + ((hull[1] + hull[3]) / 2) - cy)});
    }
    spots.sort((a, b) => a.d - b.d);
    let placed = 0;
    const at = (r, {x, y}, grow = 0) => [r[0] + x - grow, r[1] + y - grow, r[2] + x + grow, r[3] + y + grow];
    for ( const spot of spots ) {
      if ( placed >= n ) break;
      const whole = at(hull, spot);
      if ( !this.free(whole) || this.solid.some(r => overlap(r, at(hull, spot, gap))) ) continue;
      if ( solid && !this.passable([whole]) ) continue;
      if ( solid ) this.solid.push(whole);
      for ( const [kind, dx, dy, rot, scale, variant] of items ) this.b.put(kind, spot.x + dx, spot.y + dy, rot, scale, {variant: variant ?? 0});
      placed++;
    }
    return placed;
  }

  /** Something flat, which furniture may stand on. */
  rug(kind, scale) {
    const turn = depth(this.room) > width(this.room) ? W : N, x = (this.box[0] + this.box[2]) / 2, y = (this.box[1] + this.box[3]) / 2;
    if ( inside(this.bounds(kind, x, y, turn, scale), this.box) ) this.b.put(kind, x, y, turn, scale);
  }

  /** Loose bits on the floor. */
  scatter(kind, scale, n) {
    for ( let i = 0; i < n; i++ ) {
      const x = this.room.x0 + 2 + (this.rng.next() * (width(this.room) - 5)), y = this.room.y0 + 2 + (this.rng.next() * (depth(this.room) - 5)), rect = this.bounds(kind, x, y, 0, scale);
      if ( inside(rect, this.box) ) this.b.put(kind, x, y, 0, scale);
    }
  }

  /** Wall lights, spread out, about one for every 200 square feet. */
  light() {
    const {x0, y0, x1, y1} = this.room, want = clamp(Math.round(this.area / 200), 1, 6), spots = [];
    for ( let x = x0 + 1; x < x1; x++ ) spots.push([x, y0, N, [x - 0.5, y0 - 0.5, x + 0.5, y0 + 0.5]], [x, y1, S, [x - 0.5, y1 - 0.5, x + 0.5, y1 + 0.5]]);
    for ( let y = y0 + 1; y < y1; y++ ) spots.push([x0, y, W, [x0 - 0.5, y - 0.5, x0 + 0.5, y + 0.5]], [x1, y, E, [x1 - 0.5, y - 0.5, x1 + 0.5, y + 0.5]]);
    const open = spots.filter(s => !this.doors.some(d => overlap(d, s[3])) && !this.stairRects.some(r => overlap(r, s[3])));
    const bare = open.filter(s => !this.solid.some(r => overlap(r, s[3])));
    const pool = this.rng.shuffle(bare.length ? bare : open);
    for ( let i = 0; (i < want) && pool.length; i++ ) {
      const far = s => Math.min(...this.lamps.map(l => Math.hypot(l[0] - s[0], l[1] - s[1])), 99);
      const spot = pool.reduce((a, b) => far(b) > far(a) ? b : a);
      this.lamps.push(spot);
      this.b.light(spot[0], spot[1], spot[2]);
    }
  }
}

/** A table with seats round it. */
const dining = (variant = 0, seat = "chair") => [["table", 0, 0, N, 3.4, variant], [seat, 0, -3.1, N, 3.4], [seat, 0, 3.1, S, 3.4], ["stool", -3.1, 0, W, 3.4], ["stool", 3.1, 0, E, 3.4]];
/** A long table with benches. Banquet tables are anchored near their top end. */
const feast = [["banquetTable", 0, -3.4, N, 3.4], ["bench", -3.1, -2.6, W, 4.4], ["bench", -3.1, 2.6, W, 4.4], ["bench", 3.1, -2.6, E, 4.4], ["bench", 3.1, 2.6, E, 4.4]];
const armchairs = [["table", 0, 0, N, 2.4, 1], ["chair", -2.8, 0, W, 3.8], ["chair", 2.8, 0, E, 3.8]];
const desk = [["libraryScribeDesk", 0, 0, N, 2.8], ["chair", 0, -2.3, N, 3.4]];

/** What goes in each kind of room. Things that matter most come first, since they get the best places. */
const FURNISH = {
  living(r) {
    r.wall("forgeHearth", 4, {middle: true, front: 3}); r.group(dining(r.rng.int(0, 2)));
    r.wall("bench", 4.4, {chance: 0.7}); r.wall("cubbyShelf", 3.2); r.wall("wallShelf", 4, {n: 2}); r.wall("chair", 3.8, {n: 2, chance: 0.7}); r.wall("barrel", 3.2, {front: 0, chance: 0.7});
    r.wall("bookshelf", 4, {chance: 0.4}); r.wall("chest", 3.2, {chance: 0.5}); if ( r.area > 260 ) r.group(armchairs);
  },
  hut(r) {
    r.wall("forgeHearth", 4, {middle: true, front: 3}); r.group([["cauldron", 0, 0, N, 4.2]]); r.wall("alchemyWorkbench", 3.2, {front: 3}); r.wall("dryingRack", 3.8, {n: 2});
    r.wall("bed", 4.2, {front: 0, chance: r.area < 500 ? 1 : 0}); r.wall("bottleRack", 4, {n: 2}); r.wall("cubbyShelf", 3.2); r.wall("chair", 3.8); r.wall("libraryBookPile", 2.6, {front: 0}); r.scatter("strawScatter", 4, 2);
  },
  kitchen(r) {
    r.wall("forgeHearth", 4.2, {middle: true, front: 3}); r.group([["banquetTable", 0, -3, N, 3], ["stool", -2.8, -1.5, W, 3.4], ["stool", 2.8, 1.5, E, 3.4]]) || r.group([["table", 0, 0, N, 3.4], ["stool", 0, 3.1, S, 3.4]]);
    r.wall("cauldron", 3.2, {front: 0}); r.wall("wallShelf", 4, {n: 2}); r.wall("cubbyShelf", 3.2); r.wall("grainShelf", 3.2); r.wall("barrel", 3.2, {front: 0, n: 2}); r.wall("openSack", 3.2, {front: 0, n: 2});
  },
  pantry(r) {
    r.wall("grainShelf", 3.2, {n: 2}); r.wall("cargoShelf", 3.2); r.wall("barrel", 3.2, {n: 3, front: 0}); r.wall("coveredBarrel", 3.2, {front: 0}); r.wall("sackPile", 3, {front: 0}); r.wall("crate", 3.4, {n: 2, front: 0}); r.wall("grainBasket", 3, {front: 0});
  },
  store(r) {
    r.wall("cargoShelf", 3.4, {n: 2}); r.wall("crate", 3.6, {n: 2, front: 0}); r.wall("crate", 3.4, {n: 2, front: 0, variant: 1}); r.wall("barrel", 3.2, {n: 2, front: 0}); r.wall("taggedStack", 3.2, {front: 0}); r.wall("ropeCoil", 3, {front: 0}); r.wall("sackPile", 3, {front: 0});
  },
  bedroom(r) {
    r.wall("bed", 4.4, {front: 0}); r.wall("chest", 3.3); r.wall("crate", 2.4, {front: 0}); if ( r.area > 150 ) r.rug("rug", 5);
    r.wall("cubbyShelf", 3.2, {chance: 0.7}); r.wall("bed", 4.2, {front: 0, chance: r.area > 200 ? 0.5 : 0}); r.wall("stool", 3.4, {front: 0}); r.wall("bookshelf", 4, {chance: 0.35}); if ( r.area > 300 ) r.group(armchairs);
  },
  fineBedroom(r) {
    r.rug("libraryRug", 3.6); r.wall("bed", 5, {middle: true, front: 0}); r.wall("libraryScreen", 3.2, {front: 0}); r.wall("chest", 3.8); r.wall("bookshelf", 4.2, {n: 2}); r.wall("candelabrum", 2.6, {front: 0});
    r.wall("cubbyShelf", 3.3); r.group(armchairs); r.wall("table", 2.6, {variant: 1, front: 2.5}); r.wall("bench", 4.2, {chance: 0.6});
  },
  guestroom(r) {
    r.wall("bed", 4.2, {front: 0}); r.wall("crate", 2.4, {front: 0}); r.wall("chest", 3.2); r.wall("bed", 4.2, {front: 0, chance: r.area > 150 ? 0.7 : 0}); if ( r.area > 140 ) r.rug("rug", 5); r.wall("stool", 3.4, {front: 0}); r.wall("table", 2.6, {variant: 1, front: 2});
  },
  dormitory(r) { r.wall("bed", 4, {n: 8, front: 0}); r.wall("chest", 3, {n: 4}); r.wall("candelabrum", 2.6, {front: 0}); r.group(dining(1, "stool")); },
  barracks(r) { r.wall("bed", 4, {n: 6, front: 0}); r.wall("chest", 3, {n: 3}); r.wall("weaponRack", 3.6); r.group(dining(0, "stool")); },
  ward(r) { r.wall("bed", 4.2, {n: 10, front: 0}); r.wall("bottleRack", 4, {n: 2}); r.group([["table", 0, 0, N, 3.4], ["stool", 0, 3.1, S, 3.4]], {n: 2, gap: 4}); r.wall("libraryScreen", 3, {n: 2, front: 0}); r.wall("candelabrum", 2.6, {n: 2, front: 0}); },
  hall(r) {
    r.rug("rug", clamp(Math.min(width(r.room), depth(r.room)) * 0.6, 6, 12)); r.wall("bench", 4.4, {n: 2}); r.wall("forgeHearth", 4, {middle: true, front: 3, chance: r.area > 350 ? 1 : 0.4}); r.wall("chest", 3.4); r.wall("statue", 3.4, {n: 2, front: 0, chance: 0.6}); r.wall("candelabrum", 2.8, {n: 2, front: 0}); r.wall("table", 2.6, {variant: 1});
  },
  passage(r) { r.wall("table", 2.4, {variant: 1, front: 0, chance: 0.6}); r.wall("chest", 3, {front: 0, chance: 0.5}); r.wall("bookshelf", 4, {front: 0, chance: 0.6}); r.wall("candelabrum", 2.4, {front: 0}); },
  parlour(r) { r.wall("forgeHearth", 4, {middle: true, front: 3}); r.rug("libraryRug", 3.6); r.group(armchairs, {n: 2}); r.wall("bookshelf", 4.2, {n: 2}); r.wall("bench", 4.4); r.wall("candelabrum", 2.8, {n: 2, front: 0}); r.wall("table", 2.8, {variant: 1}); },
  dining(r) { r.group(feast, {n: r.area > 500 ? 3 : 1, gap: 4}) || r.group(dining()); r.wall("forgeHearth", 4, {middle: true, front: 3, chance: 0.6}); r.wall("wallShelf", 4, {n: 2}); r.wall("bottleRack", 3.8); r.wall("candelabrum", 2.8, {n: 2, front: 0}); r.wall("cubbyShelf", 3.2); },
  study(r) { r.rug("libraryRug", 3); r.group(desk); r.wall("libraryBookshelfFull", 3.2, {n: 2}); r.wall("bookshelf", 4, {n: 2}); r.wall("chest", 3.2); r.wall("chair", 3.8); r.wall("candelabrum", 2.6, {front: 0}); r.wall("libraryBookPile", 2.6, {front: 0}); },
  office(r) { r.group(desk); r.wall("libraryCatalogCabinet", 3); r.wall("bookshelf", 4, {n: 2}); r.wall("chest", 3.2); r.wall("chair", 3.6); },
  library(r) {
    r.wall("libraryBookshelfFull", 3.4, {n: Math.round(r.area / 90)}); r.group([["libraryReadingTable", 0, 0, N, 3], ["chair", -1.8, -2.6, N, 3.4], ["chair", 1.8, 2.6, S, 3.4]], {n: clamp(Math.round(r.area / 260), 1, 4), gap: 4});
    r.wall("libraryBookshelfWorn", 3.4, {n: 2}); r.wall("libraryLadder", 3.2, {front: 0}); r.wall("libraryLectern", 3); r.wall("libraryCatalogCabinet", 3); r.wall("libraryBookPile", 2.8, {n: 2, front: 0}); r.wall("candelabrum", 2.6, {n: 2, front: 0});
  },
  records(r) { r.wall("libraryCatalogCabinet", 3.2, {n: Math.round(r.area / 50)}); r.wall("libraryLadder", 3.2, {front: 0}); r.group(desk); r.wall("librarySealedDossiers", 3, {n: 3, front: 0}); r.wall("bookshelf", 4, {n: 2}); },
  taproom(r) {
    r.wall("forgeHearth", 4.5, {middle: true, front: 4});
    // The bar: two counters end to end with a bottle rack on the wall behind, and room to stand between
    bar(r, 2); r.group(feast, {n: clamp(Math.floor(r.area / 700), 1, 3), gap: 4}); for ( let i = 0; i < 8; i++ ) if ( !r.group(dining(i % 3), {gap: 3.5, near: r.somewhere()}) ) break;
    r.wall("barrel", 3.4, {n: 3, front: 0}); r.wall("bench", 4.4, {n: 2}); r.wall("candelabrum", 2.8, {front: 0});
  },
  tearoom(r) { r.wall("forgeHearth", 4, {middle: true, front: 3}); bar(r, 1); for ( let i = 0; i < 9; i++ ) if ( !r.group(dining(i % 3), {gap: 3, near: r.somewhere()}) ) break; r.wall("cubbyShelf", 3.2, {n: 2}); r.wall("wallShelf", 4); },
  shop(r) { bar(r, r.area > 300 ? 2 : 1); r.wall("cubbyShelf", 3.4, {n: 2}); r.wall("wallShelf", 4, {n: 3}); r.wall("cargoShelf", 3.2); r.wall("barrel", 3.2, {n: 2, front: 0}); r.group([["table", 0, 0, N, 3.4]], {n: 1, gap: 4}); r.wall("dividedBin", 3.2, {n: 2, front: 0}); },
  counting(r) { bar(r, 2); r.wall("bench", 4.4, {n: 2}); r.wall("libraryCatalogCabinet", 3, {n: 2}); r.wall("libraryWritingKit", 3, {front: 0}); r.wall("candelabrum", 2.6, {front: 0}); },
  vault(r) { r.wall("chest", 4, {n: 3, variant: 3}); r.wall("coinPile", 3, {n: 2, front: 0}); r.wall("libraryBookshelfLocked", 3); r.wall("silverPile", 3, {front: 0}); },
  bakehouse(r) { r.wall("forgeHearth", 4.6, {n: 2, middle: true, front: 4}); r.group([["banquetTable", 0, -3, N, 3.2]], {n: 2, gap: 4}); r.wall("grainShelf", 3.2, {n: 2}); r.wall("openSack", 3.2, {n: 3, front: 0}); r.wall("cubbyShelf", 3.3); r.wall("barrel", 3.2, {front: 0}); },
  flourStore(r) { r.wall("sackPile", 3.4, {n: 4, front: 0}); r.wall("openSack", 3.2, {n: 3, front: 0}); r.wall("grainShelf", 3.2); r.wall("grainBasket", 3, {n: 2, front: 0}); },
  grainStore(r) { r.wall("sackPile", 3.6, {n: Math.round(r.area / 60), front: 0}); r.group([["sackPile", 0, 0, N, 3.6], ["sackPile", 0, 3.6, N, 3.6, 2]], {n: clamp(Math.floor(r.area / 260), 1, 6), gap: 4.5}); r.wall("dividedBin", 3.6, {n: 3, front: 0}); r.wall("grainBasket", 3, {n: 2, front: 0}); r.wall("pushcart", 3.6, {front: 0}); },
  millroom(r) { r.group([["cisternBasin", 0, 0, N, 3.6], ["grindingWheel", 0, 0, N, 5]], {gap: 4}); r.wall("sackPile", 3.4, {n: 3, front: 0}); r.wall("openSack", 3.2, {n: 3, front: 0}); r.wall("workbench", 3.2, {front: 3}); r.wall("dividedBin", 3.4, {n: 2, front: 0}); r.wall("grainShelf", 3.2); r.wall("ropeCoil", 3, {front: 0}); },
  forge(r) {
    r.wall("greatForge", 3.4, {middle: true, front: 4}); r.group([["anvil", -0.4, 0, N, 3.6]], {gap: 3.5}); r.wall("quenchTrough", 3.6, {front: 2}); r.wall("workbench", 3.3, {front: 3}); r.wall("smithToolStand", 3.6, {n: 2}); r.wall("grindingWheel", 3.6); r.wall("weaponRack", 3.6); r.wall("ingotCradle", 3.4, {front: 0}); r.wall("barrel", 3.2, {front: 0}); r.scatter("scorchMark", 4, 2);
  },
  workshop(r) { r.wall("workbench", 3.3, {n: 3, front: 3}); r.group([["table", 0, 0, N, 4]], {n: r.area > 450 ? 2 : 1, gap: 4}); r.wall("smithToolStand", 3.4); r.wall("cargoShelf", 3.3, {n: 2}); r.wall("crate", 3.4, {n: 2, front: 0}); r.wall("grindingWheel", 3.4, {chance: 0.6}); r.wall("ropeCoil", 3, {front: 0}); r.wall("stool", 3.4, {n: 2, front: 0}); },
  laboratory(r) { r.wall("alchemyWorkbench", 3.4, {n: 2, front: 3}); r.group([["alembic", -0.4, 0, N, 3.6]], {gap: 3}); r.wall("bottleRack", 4, {n: 3}); r.wall("cauldron", 3.6, {front: 0}); r.wall("bookshelf", 4); r.wall("libraryOpenManuscripts", 3, {front: 0}); r.wall("crystal", 3.4, {front: 0}); },
  herbs(r) { r.wall("dryingRack", 3.8, {n: 2}); r.wall("bottleRack", 4, {n: 2}); r.wall("cubbyShelf", 3.3); r.wall("grainBasket", 3, {n: 2, front: 0}); r.wall("openSack", 3, {front: 0}); },
  summoning(r) { r.group([["summonCircle", 0, 0, N, 3.6]], {gap: 1, solid: false}); r.wall("candelabrum", 2.8, {n: 4, front: 0}); r.wall("libraryLectern", 3.2); r.wall("bookshelf", 4, {n: 2}); r.wall("crystal", 3.6, {n: 2, front: 0}); },
  nave(r) { pews(r, "altar"); r.wall("candelabrum", 3, {n: 4, front: 0}); r.wall("statue", 3.6, {n: 2, front: 0}); r.wall("offeringBowl", 3, {front: 0}); },
  chapel(r) { pews(r, "altar"); r.wall("candelabrum", 2.8, {n: 2, front: 0}); },
  vestry(r) { r.wall("chest", 3.4); r.wall("cubbyShelf", 3.2); r.wall("libraryLectern", 2.8); r.wall("candelabrum", 2.6, {front: 0}); r.wall("bookshelf", 4); },
  tomb(r) { r.group([["sarcophagus", 0, 0, N, 5]], {n: clamp(Math.floor(r.area / 160), 1, 4), gap: 4}); r.wall("statue", 3.6, {n: 2, front: 0}); r.wall("candelabrum", 2.8, {n: 2, front: 0}); r.wall("offeringBowl", 3, {front: 0}); },
  warehouse(r) {
    r.wall("cargoShelf", 3.6, {n: Math.round(r.area / 180)}); r.wall("crate", 3.8, {n: 3, front: 0});
    r.group([["crate", -1.6, 0, N, 3.8, 1], ["crate", 1.8, 0, N, 3.6, 0], ["barrel", -1.6, 2.6, N, 3.4], ["coveredBarrel", 1.6, 2.8, N, 3.4]], {n: clamp(Math.floor(r.area / 300), 1, 6), gap: 4.5});
    r.wall("taggedStack", 3.4, {n: 3, front: 0}); r.wall("ropeCoil", 3, {n: 2, front: 0}); r.wall("pushcart", 4, {front: 0});
  },
  barn(r) { r.scatter("strawScatter", 6, Math.round(r.area / 60)); r.wall("pushcart", 4.6, {front: 0}); r.wall("sackPile", 3.4, {n: 3, front: 0}); r.wall("crate", 3.6, {n: 2, front: 0}); r.wall("barrel", 3.4, {n: 2, front: 0}); r.wall("libraryLadder", 4, {front: 0}); r.wall("ropeCoil", 3.2, {front: 0}); r.wall("smithToolStand", 3.4); r.wall("grainBasket", 3.2, {n: 2, front: 0}); },
  stable(r) { r.scatter("strawScatter", 5, Math.round(r.area / 45)); r.wall("quenchTrough", 3.8, {n: 2}); r.wall("dividedBin", 3.4, {n: 2, front: 0}); r.wall("sackPile", 3, {front: 0}); r.wall("ropeCoil", 3, {n: 2, front: 0}); r.wall("barrel", 3.2, {front: 0}); },
  yard(r) { r.group([["well", 0, 0, N, 4.5]], {gap: 4}); r.wall("pushcart", 4.4, {front: 0}); r.wall("crate", 3.6, {n: 2, front: 0}); r.wall("barrel", 3.4, {n: 3, front: 0}); r.wall("bench", 4.4, {n: 2}); r.scatter("strawScatter", 5, 3); r.wall("sackPile", 3, {front: 0}); },
  guardroom(r) { r.group(dining(0, "stool"), {n: r.area > 500 ? 2 : 1, gap: 4}); r.wall("forgeHearth", 4, {middle: true, front: 3}); r.wall("weaponRack", 3.8, {n: 2}); r.wall("armorStand", 3.6, {n: 2, front: 0}); r.wall("bench", 4.4, {n: 2}); r.wall("barrel", 3.2, {front: 0}); },
  armoury(r) { r.wall("weaponRack", 3.8, {n: 4}); r.wall("armorStand", 3.6, {n: 3, front: 0}); r.wall("chest", 3.6); r.wall("crate", 3.4, {front: 0}); },
  cell(r) { r.scatter("strawScatter", 4.5, 2); r.wall("bench", 4.4, {front: 0}); r.wall("chainRack", 3.6, {front: 0}); },
  greatHall(r) { r.rug("rug", 12); r.group(feast, {n: clamp(Math.floor(r.area / 380), 1, 6), gap: 4}); r.wall("forgeHearth", 4.6, {middle: true, front: 4}); r.wall("statue", 3.6, {n: 2, front: 0}); r.wall("candelabrum", 3, {n: 4, front: 0}); r.wall("bench", 4.4, {n: 2}); },
  meeting(r) { r.group(feast) || r.group(dining()); r.wall("bookshelf", 4, {n: 2}); r.wall("libraryCatalogCabinet", 3); r.wall("candelabrum", 2.6, {n: 2, front: 0}); },
  throne(r) { const seat = r.wall("throne", 5, {sides: "n", middle: true, front: 4}); if ( !seat.length ) r.wall("throne", 5, {middle: true, front: 4}); r.rug("rug", 14); r.wall("statue", 3.8, {n: 4, front: 0}); r.wall("candelabrum", 3, {n: 4, front: 0}); r.wall("bench", 4.4, {n: 6}); r.wall("armorStand", 3.6, {n: 2, front: 0}); },
  vats(r) { r.group([["cisternBasin", 0, 0, N, 3.2]], {n: clamp(Math.floor(r.area / 220), 2, 5), gap: 4}); r.wall("dryingRack", 4, {n: 2}); r.wall("barrel", 3.4, {n: 4, front: 0}); r.wall("workbench", 3.2, {front: 3}); },
  drying(r) { r.wall("dryingRack", 4.2, {n: 4}); r.group([["dryingRack", 0, 0, N, 4.2]], {n: 3, gap: 4}); r.wall("clothBolts", 3.6, {n: 3, front: 0}); },
  bath(r) { r.group([["cisternBasin", 0, 0, N, clamp(Math.min(width(r.room), depth(r.room)) / 4, 3, 6)]], {n: r.area > 700 ? 2 : 1, gap: 4}); r.wall("bench", 4.4, {n: 4}); r.wall("cubbyShelf", 3.3, {n: 2}); r.wall("barrel", 3.2, {n: 2, front: 0}); },
  boiler(r) { r.wall("forgeHearth", 4.2, {middle: true, front: 3}); r.wall("cauldron", 3.8, {n: 2, front: 0}); r.wall("barrel", 3.2, {n: 2, front: 0}); r.wall("crate", 3.4, {front: 0}); },
  theatre(r) { pews(r, "daisPlatform"); r.wall("candelabrum", 3, {n: 4, front: 0}); },
  wardrobe(r) { r.wall("clothBolts", 3.8, {n: 3, front: 0}); r.wall("cubbyShelf", 3.3, {n: 2}); r.wall("armorStand", 3.6, {n: 2, front: 0}); r.wall("libraryScreen", 3.2, {front: 0}); r.wall("table", 2.8, {variant: 1, front: 3}); r.wall("chest", 3.8, {n: 2}); },
  brewhouse(r) { r.group([["cisternBasin", 0, 0, N, 3]], {n: 2, gap: 4}); r.wall("cauldron", 4.4, {n: 2, front: 0}); r.wall("barrel", 4, {n: 8, front: 0}); r.wall("workbench", 3.3, {front: 3}); r.wall("sackPile", 3.2, {n: 2, front: 0}); },
  cellar(r) { r.wall("barrel", 4.4, {n: 10, front: 0}); r.wall("bottleRack", 4.2, {n: 4}); r.wall("coveredBarrel", 3.8, {n: 3, front: 0}); }
};

/** A counter parallel to a wall, with shelves of stock behind it and room for someone to serve. */
function bar(r, counters) {
  for ( const side of r.rng.shuffle([..."nsew"]) ) {
    const flat = (side === "n") || (side === "s"), sign = (side === "n") || (side === "w") ? 1 : -1, scale = 3.2, length = 5.4 * counters;
    const along = flat ? [r.box[0], r.box[2]] : [r.box[1], r.box[3]], edge = {n: r.box[1], s: r.box[3], w: r.box[0], e: r.box[2]}[side];
    const turn = (a, d1, d2) => { const near = edge + (sign * Math.min(d1, d2)), far = edge + (sign * Math.max(d1, d2)), [lo, hi] = near < far ? [near, far] : [far, near]; return flat ? [a, lo, a + length, hi] : [lo, a, hi, a + length]; };
    const starts = [];
    for ( let a = along[0] + 4.5; a + length <= along[1] - 4.5; a++ ) starts.push(a);
    for ( const a of r.rng.shuffle(starts) ) {
      const whole = turn(a, 0, 11), counter = turn(a, 5.8, 8.6), shelves = turn(a, 0, 1.5);
      if ( !r.free(whole) ) continue;
      const rot = {n: S, s: N, w: E, e: W}[side], back = {n: N, s: S, w: W, e: E}[side], at = (t, d) => flat ? [t, edge + (sign * d)] : [edge + (sign * d), t];
      const middles = Array.from({length: counters}, (_, i) => a + (5.4 * (i + 0.5))), stools = middles.map(m => r.bounds("stool", ...at(m, 9.9), rot, 3.4));
      // Whoever serves has to be able to get behind the counter
      const [gx, gy] = at(a + (length / 2), 3.6);
      r.goals.push([Math.round(gx - 1.5), Math.round(gy - 1.5)]);
      if ( !r.passable([counter, shelves, ...stools]) ) { r.goals.pop(); continue; }
      middles.forEach((mid, i) => {
        r.b.put("workbench", ...at(mid, 7.2), rot, scale);
        r.b.put(i % 2 ? "wallShelf" : "bottleRack", ...at(mid, 0.75), back, 4);
        r.b.put("stool", ...at(mid, 9.9), rot, 3.4);
      });
      r.solid.push(counter, shelves, ...stools);
      r.clear.push(turn(a, 8.6, 11), turn(a, 1.5, 5.8));
      return true;
    }
  }
  return false;
}

/** Rows of benches either side of an aisle, facing an altar or stage at the end away from the door. */
function pews(r, focus) {
  const scale = focus === "altar" ? 4.6 : clamp(Math.min(width(r.room), depth(r.room)) / 5, 4, 7);
  const long = r.area > 300 ? 4 : 2, [a] = r.wall(focus, scale, {sides: {n: "s", s: "n", e: "w", w: "e"}[r.entry] ?? "n", middle: true, front: long}) ?? [];
  if ( !a ) return;
  const flat = (a.side === "n") || (a.side === "s"), sign = (a.side === "n") || (a.side === "w") ? 1 : -1, rot = {n: S, s: N, w: E, e: W}[a.side];
  const centre = flat ? (r.box[0] + r.box[2]) / 2 : (r.box[1] + r.box[3]) / 2, half = (flat ? width(r.room) : depth(r.room)) / 2;
  const first = flat ? (sign > 0 ? a.rect[3] : a.rect[1]) : (sign > 0 ? a.rect[2] : a.rect[0]), last = flat ? (sign > 0 ? r.box[3] : r.box[1]) : (sign > 0 ? r.box[2] : r.box[0]);
  for ( let d = long + 2; d < Math.abs(last - first) - 4; d += 4 ) for ( const way of [-1, 1] ) for ( let out = 2.4 + 2.5; out + 2.5 <= half - 4; out += 5.1 ) {
    const along = centre + (way * out), deep = first + (sign * d), [x, y] = flat ? [along, deep] : [deep, along], rect = r.bounds("bench", x, y, rot, 4.5);
    if ( !r.free(rect) || !r.passable([rect]) ) continue;
    r.solid.push(rect);
    r.b.put("bench", x, y, rot, 4.5);
  }
}

/* ---------------------------------------- */
/*  Putting it together                     */
/* ---------------------------------------- */

/** Draw one floor: rooms, doors between them, doors out, stairs, then furniture and lights. */
function drawFloor(b, floor, {rng, boundsOf, front, size}) {
  const {rooms, links, stairs} = floor, state = rooms.map(room => new Room(room, {b, rng, boundsOf, doors: [], stairRects: [], entry: null, somewhere: null}));
  for ( const r of state ) {
    r.somewhere = () => [r.box[0] + (rng.next() * (r.box[2] - r.box[0])), r.box[1] + (rng.next() * (r.box[3] - r.box[1]))];
    b.room(FLOORS[r.room.kind] ?? "oak", r.room.x0, r.room.y0, r.room.x1, r.room.y1);
  }
  /** Keep the floor inside a door clear. `side` is the wall of the room the door is in. */
  const opening = (r, side, at, length) => {
    const [l, t, rt, bt] = r.box, a = at - 0.5, z = a + length, d = DOOR;
    r.clear.push({n: [a, t, z, t + d], s: [a, bt - d, z, bt], w: [l, a, l + d, z], e: [rt - d, a, rt, z]}[side]);
    r.doors.push({n: [a, t, z, t + 1], s: [a, bt - 1, z, bt], w: [l, a, l + 1, z], e: [rt - 1, a, rt, z]}[side]);
    const mid = at + Math.floor((length - DOOR) / 2);
    r.goals.push({n: [mid, r.room.y0], s: [mid, r.room.y1 - 3], w: [r.room.x0, mid], e: [r.room.x1 - 3, mid]}[side]);
    r.entry ??= side;
  };
  const taken = [];
  const outside = (r, side, length) => {
    // A door to the open air has to have nothing built on the other side
    const {x0, y0, x1, y1} = r.room, flat = (side === "n") || (side === "s"), [lo, hi] = flat ? [x0 + 1, x1 - length] : [y0 + 1, y1 - length], spots = [];
    const at = {n: y0 - 1, s: y1 + 1, w: x0 - 1, e: x1 + 1}[side];
    for ( let s = lo; s <= hi; s++ ) {
      const beyond = {n: [s - 1.5, at - 4, s + length + 0.5, at], s: [s - 1.5, at, s + length + 0.5, at + 4], w: [at - 4, s - 1.5, at, s + length + 0.5], e: [at, s - 1.5, at + 4, s + length + 0.5]}[side];
      const within = {n: [s - 0.5, y0, s + length - 0.5, y0 + 4], s: [s - 0.5, y1 - 4, s + length - 0.5, y1], w: [x0, s - 0.5, x0 + 4, s + length - 0.5], e: [x1 - 4, s - 0.5, x1, s + length - 0.5]}[side];
      if ( rooms.some(o => overlap(edges(o), beyond)) || (stairs && overlap(stairs.rect, within)) || taken.some(t => overlap(t, within)) ) continue;
      spots.push({s, within});
    }
    if ( !spots.length ) return false;
    const middle = spots[Math.floor(spots.length / 2)], spot = front && (r === state[0]) && (side === "s") ? middle : rng.pick(spots);
    taken.push(spot.within);
    b.door(FLOORS[r.room.kind] ?? "oak", flat ? "h" : "v", flat ? spot.s : at, flat ? at : spot.s, {size: length, out: side});
    opening(r, side, spot.s, length);
    return true;
  };
  if ( front ) outside(state[0], "s", size > 1500 ? WIDE : DOOR);
  for ( const {i, j, wall} of links ) {
    const a = state[i], c = state[j], flat = wall.dir === "h", cell = [a, c].some(r => ["cell", "vault"].includes(r.room.kind));
    const free = wall.starts.filter(s => !taken.some(t => overlap(t, flat ? [s - 0.5, wall.at - 4, s + 3.5, wall.at + 4] : [wall.at - 4, s - 0.5, wall.at + 4, s + 3.5])));
    const s = rng.pick(free.length ? free : wall.starts), first = flat ? a.room.y1 < wall.at : a.room.x1 < wall.at;
    b.door(FLOORS[c.room.kind] ?? "oak", wall.dir, flat ? s : wall.at, flat ? wall.at : s, {kind: cell ? "doorIron" : "doorWood"});
    taken.push(flat ? [s - 0.5, wall.at - 4, s + 3.5, wall.at + 4] : [wall.at - 4, s - 0.5, wall.at + 4, s + 3.5]);
    opening(a, flat ? (first ? "s" : "n") : (first ? "e" : "w"), s, DOOR);
    opening(c, flat ? (first ? "n" : "s") : (first ? "w" : "e"), s, DOOR);
  }
  if ( front ) {
    // Gates for yards and barns, and a back door for the first kitchen or workroom that has an outside wall
    for ( const r of state.slice(1) ) if ( ["yard", "stable"].includes(r.room.kind) ) [..."swen"].some(side => outside(r, side, Math.min(WIDE + 2, Math.max(DOOR, (Math.min(width(r.room), depth(r.room)) - 4) & ~1))));
    const back = state.slice(1).find(r => ["kitchen", "bakehouse", "workshop", "store", "flourStore", "living", "barn"].includes(r.room.kind));
    if ( back ) [..."new"].some(side => outside(back, side, DOOR));
  }
  if ( stairs ) {
    const r = state[0], [l, t, right, bottom] = stairs.rect, up = front;
    r.solid.push(stairs.rect);
    r.stairRects.push(stairs.rect);
    r.clear.push(stairs.foot > 0 ? [right, t, right + DOOR, bottom] : [l - DOOR, t, l, bottom]);
    r.goals.push(stairs.foot > 0 ? [right + 0.5, t + 0.5] : [l - 3.5, t + 0.5]);
    // Steps run along the wall, their open end towards the middle of the room
    const kind = up ? "stairUpNarrow" : "stairDownNarrow", rot = (stairs.foot > 0) === up ? E : W, box = r.bounds(kind, 0, 0, rot, 4);
    b.put(kind, ((l + right) / 2) - ((box[0] + box[2]) / 2), ((t + bottom) / 2) - ((box[1] + box[3]) / 2), rot, 4);
    b.stairs("Stairs", l + 0.5, t + 0.5, 8, 4);
  }
  for ( const r of state ) {
    FURNISH[r.room.kind](r);
    r.light();
  }
  return state;
}

/**
 * Make up a floor plan.
 * @param {string} kind       a key of RECIPES
 * @param {object} options
 * @param {number} [options.w] [options.d]  size of the building's plot on the map, in metres
 * @param {number} [options.size]           0 (small) to 1 (large), for buildings that aren't on a map
 * @param {number} options.seed             the same seed draws the same building
 * @param {function} options.boundsOf       (prop kind, variant) -> [left, top, right, bottom] at scale 1
 * @returns a plan like the ones in interior-plans.js
 */
export function generatePlan(kind, {w, d, size = 0.5, seed = 1, boundsOf}) {
  const recipe = RECIPES[kind];
  if ( !recipe ) throw new Error(`there is no "${kind}" building.`);
  const feet = (metres, i) => Math.round(clamp(metres ? metres * 3.28 * recipe.fit : recipe.min[i] + ((recipe.max[i] - recipe.min[i]) * size), recipe.min[i], recipe.max[i]));
  let across = feet(w, 0), deep = feet(d, 1);
  for ( let attempt = 0; attempt < 12; attempt++ ) {
    const rng = random(seed + (attempt * 7919)), ground = groundFloor(recipe, across, deep, rng);
    const upper = ground?.upper ? upperFloor(ground, recipe, across, deep, rng) : null;
    if ( !ground || (ground.upper && !upper) ) {
      // Too tight for this many rooms: give it a little more space
      if ( attempt > 1 ) { across += 2; deep += 2; }
      continue;
    }
    const margin = 6, left = Math.min(...ground.rooms.map(r => r.x0)), right = Math.max(...ground.rooms.map(r => r.x1)), total = right - left + 1;
    return {
      w: total + (upper ? across + 8 : 0) + (margin * 2), h: deep + (margin * 2), rooms: ground.rooms, upper: upper?.rooms ?? [],
      draw(b) {
        const options = {rng: random(seed ^ 0x5bd1e995), boundsOf, size: across * deep};
        b.origin(margin - left, margin);
        const floors = [drawFloor(b, ground, {...options, front: true})];
        if ( upper ) {
          b.origin(margin + total + 8, margin);
          floors.push(drawFloor(b, upper, {...options, front: false}));
        }
        return floors;
      }
    };
  }
  throw new Error(`couldn't fit a ${recipe.label.toLowerCase()} in this space.`);
}
