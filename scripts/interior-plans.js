/**
 * Floor plans for the Interior button, by the name on the building's place card.
 * Everything is in feet. See layOut() in interiors.js for what room, door, put, light and stairs do.
 */

// Which wall a piece of furniture has its back to
const N = 0, S = Math.PI, W = Math.PI / 2, E = -Math.PI / 2;

/** A table with chairs on the sides listed. */
function table(b, x, y, {sides = "nsew", variant = 0, gap = 3.4} = {}) {
  b.put("table", x, y, 0, 3.4, {variant});
  if ( sides.includes("n") ) b.put("chair", x, y - gap, N);
  if ( sides.includes("s") ) b.put("chair", x, y + gap, S);
  if ( sides.includes("w") ) b.put("stool", x - gap, y, W);
  if ( sides.includes("e") ) b.put("stool", x + gap, y, E);
}

/* ---------------------------------------- */

/** Ground floor on the left, upper floor on the right. */
const reevesHouse = {
  w: 168, h: 54,
  draw(b) {
    const turret = {x: 3, y: 37, r: 6.5};
    // Ground floor
    b.origin(8, 4);
    b.room("marble", 24, 14, 42, 39);           // hall
    b.room("stone", 1, 1, 22, 17);              // kitchen
    b.room("oak", 24, 1, 42, 12);               // old study
    b.room("oak", 1, 19, 22, 39, turret);       // front parlour
    b.room("oak", 44, 1, 61, 17);               // dining room
    b.room("oak", 44, 19, 61, 39);              // Isolde's study
    b.room("dw-cobble", 63, 3, 70, 13);         // woodshed
    b.door("marble", "h", 30, 40, {size: 6, out: "s"});
    b.door("stone", "h", 5, 0, {out: "n"});
    b.door("dw-cobble", "h", 65, 14, {out: "s"});
    b.door("marble", "v", 23, 14); b.door("marble", "v", 43, 14);
    b.door("marble", "v", 23, 29); b.door("marble", "v", 43, 29);
    b.door("oak", "h", 35, 13);

    // Hall
    b.put("stairStraightUp", 26.5, 23, N, 2);
    b.stairs("Main stairs", 24, 19, 6, 8);
    b.put("rug", 33, 33, W, 7); b.put("bench", 41.3, 24, E, 4.2); b.put("chest", 25.3, 37.5, W, 3.2);
    b.light(32, 14, N); b.light(27, 39, S); b.light(38, 39, S);
    // Front parlour: good chairs nobody sits in for long
    b.put("forgeHearth", 11, 20.8, N, 4); b.put("libraryRug", 11, 29, N, 3.4);
    b.put("chair", 7, 26, W, 3.8); b.put("chair", 15, 26, E, 3.8); b.put("chair", 8, 32.5, S, 3.8); b.put("chair", 14, 32.5, S, 3.8);
    b.put("table", 11, 29, 0, 2.6, {variant: 1}); b.put("table", 2, 38, 0, 3, {variant: 1}); b.put("chair", -1, 38, W); b.put("chair", 2, 41, S);
    b.put("bookshelf", 20, 19.6, N, 4); b.put("candelabrum", 20.5, 37.5, 0, 2.8);
    b.light(1, 24, W); b.light(16, 39, S);
    // Isolde's study: the desk faces the door, with the hall and the stairs in view
    b.put("libraryRug", 53, 29, N, 4); b.put("libraryScribeDesk", 54, 30.5, E, 3); b.put("chair", 58.2, 30.5, E, 3.8);
    b.put("chair", 49, 27.5, W); b.put("chair", 49, 34, W);
    for ( const y of [22, 26, 35] ) b.put("bookshelf", 60.7, y, E, 4);
    b.put("libraryCatalogCabinet", 47, 20, N, 3); b.put("chest", 46, 38, S, 3.2); b.put("candelabrum", 60, 38, 0, 2.8);
    b.light(54, 19, N); b.light(54, 39, S);
    // Old study: narrow, shelved to the ceiling, a big chest under the window
    for ( const x of [27, 32.5] ) b.put("libraryBookshelfFull", x, 1.5, N, 3.2);
    for ( const x of [27, 32.2] ) b.put("libraryBookshelfWorn", x, 11.8, S, 3.2);
    b.put("chest", 37.8, 1.9, N, 4.6); b.put("libraryBookPile", 37.8, 4.4, N, 2.6);
    b.put("libraryScribeDesk", 29.5, 6.5, N, 2.6); b.put("chair", 29.5, 4, N);
    b.put("bookshelf", 41.7, 7, E, 4); b.put("candelabrum", 25.2, 6.5, 0, 2.4);
    // Dining room
    b.put("banquetTable", 52.5, 5.5, 0, 3.6);
    for ( const y of [6, 9, 12] ) { b.put("chair", 49, y, W); b.put("chair", 56, y, E); }
    b.put("wallShelf", 60.3, 5, E, 4.2); b.put("bottleRack", 60.5, 10, E, 3.8);
    b.light(52, 1, N); b.light(53, 17, S); b.put("candelabrum", 46, 2.5, 0, 2.8);
    // Kitchen, with the back stairs
    b.put("stairUpNarrow", 20.5, 3.3, N, 3.6);
    b.stairs("Back stairs", 19, 1, 4, 8);
    b.put("forgeHearth", 2.6, 9, W, 4.2); b.put("cauldron", 5.6, 13.5, 0, 3.2); b.put("banquetTable", 11.5, 5.5, 0, 3.2);
    b.put("stool", 8.4, 9, W); b.put("stool", 14.6, 9, E);
    b.put("wallShelf", 12, 1.5, N, 4); b.put("wallShelf", 16, 1.5, N, 4); b.put("grainShelf", 10, 16.6, S, 3.2); b.put("cubbyShelf", 15.5, 16.8, S, 3.2);
    b.put("barrel", 2.5, 16); b.put("openSack", 21, 12.5); b.light(18, 17, S);
    // Woodshed, under Kleeia's window
    b.put("crate", 64.5, 5, 0, 3.6); b.put("crate", 64.5, 8.5, 0.1, 3.6, {variant: 1}); b.put("barrel", 69, 4.5); b.put("strawScatter", 67, 9, 0, 4);

    // Upper floor
    b.origin(98, 4);
    b.room("oak", 24, 14, 42, 39);              // landing
    b.room("oak", 1, 1, 22, 17);                // box room
    b.room("oak", 24, 1, 42, 12);               // sewing room
    b.room("oak", 1, 19, 22, 39, turret);       // Isolde and Thalion's room
    b.room("oak", 44, 1, 61, 17);               // Kleeia's bedchamber
    b.room("oak", 44, 19, 61, 39);              // guest room
    b.door("oak", "v", 23, 14); b.door("oak", "v", 43, 14); b.door("oak", "v", 23, 29); b.door("oak", "v", 43, 29);
    b.door("oak", "h", 35, 13);
    // Landing
    b.put("stairStraightDown", 26.5, 23, N, 2);
    b.stairs("Main stairs", 24, 19, 6, 8);
    b.put("rug", 33, 26, 0, 7); b.put("bench", 33, 38.3, S, 4.4); b.put("bookshelf", 39, 38.9, S, 4); b.put("table", 40.5, 23, 0, 2.6, {variant: 1});
    b.light(32, 14, N); b.light(27, 39, S);
    // Kleeia's bedchamber: bolts of cloth for the three gowns, dressing table, window seat with the hidden travel books
    b.put("bed", 56.5, 4.2, N, 4.8); b.put("crate", 53, 2.5, 0, 2.4); b.put("libraryRug", 52.5, 9.5, N, 3.4);
    [45.8, 48.4, 51].forEach(x => b.put("clothBolts", x, 2.6, W, 4));
    b.put("table", 52, 15.5, 0, 3, {variant: 1}); b.put("stool", 52, 12.9, S);
    b.put("bench", 61, 10.5, E, 4.6); b.put("libraryBookPile", 60.6, 13.4, E, 2.2); b.put("chest", 59, 16.3, S, 3);
    b.light(61, 5, E); b.put("candelabrum", 57, 16, 0, 2.4);
    // Isolde and Thalion
    b.put("bed", 9, 23, N, 5); b.put("bed", 13.2, 23, N, 5); b.put("crate", 5.5, 20.5, 0, 2.4); b.put("crate", 16.8, 20.5, 0, 2.4);
    b.put("libraryRug", 11, 31, N, 3.6); b.put("chest", 11, 38, S, 3.6); b.put("libraryScreen", 20, 24, E, 3.4); b.put("cubbyShelf", 18, 38.8, S, 3.4);
    table(b, 2, 38, {sides: "ws", variant: 1}); b.light(1, 27, W); b.light(21, 19, N);
    // Guest room
    b.put("bed", 57, 23, N, 4.6); b.put("crate", 53.5, 20.5, 0, 2.4); b.put("rug", 53, 30, 0, 6); b.put("chest", 58, 38, S, 3.4);
    table(b, 48, 36, {sides: "ne", variant: 1}); b.light(61, 30, E); b.light(50, 19, N);
    // Sewing room
    b.put("table", 30, 5.5, 0, 4); b.put("stool", 30, 8.6, S); b.put("clothBolts", 26, 2.4, N, 3); b.put("clothBolts", 38, 2.4, N, 3);
    b.put("cubbyShelf", 33, 1.6, N, 3.2); b.put("chair", 39, 9, S); b.light(42, 6, E);
    // Box room, with the back stairs
    b.put("stairDownNarrow", 20.5, 3.3, N, 3.6);
    b.stairs("Back stairs", 19, 1, 4, 8);
    b.put("bed", 3.5, 4.5, N, 4.2); b.put("chest", 8, 2.3, N, 3.2); b.put("crate", 3, 15.5, 0, 3.4); b.put("crate", 6.6, 15.8, 0.1, 3.4, {variant: 2});
    b.put("cubbyShelf", 12, 16.8, S, 3.2); b.put("sackPile", 10, 10, 0, 3); b.light(12, 1, N);
  }
};

/* ---------------------------------------- */

const muddyBoot = {
  w: 120, h: 95,
  draw(b) {
    b.origin(-2, -2);
    b.room("dw-cobble", 7, 7, 88, 55);          // yard
    b.room("oak", 7, 57, 62, 91);               // tap room
    b.room("stone", 64, 57, 88, 77);            // kitchen
    b.room("stone", 64, 79, 88, 91);            // pantry
    b.room("oak", 90, 57, 111, 91);             // Hilda's room
    b.room("oak", 90, 7, 111, 21); b.room("oak", 90, 23, 111, 37); b.room("oak", 90, 39, 111, 55);
    b.door("oak", "h", 32, 56, {size: 6}); b.door("dw-cobble", "h", 44, 6, {size: 8, out: "n"});
    b.door("stone", "h", 74, 56); b.door("oak", "v", 63, 66); b.door("stone", "h", 74, 78); b.door("oak", "v", 89, 62);
    for ( const y of [13, 29, 46] ) b.door("oak", "v", 89, y);

    // Tap room
    b.put("forgeHearth", 9, 74, W, 4.5); b.put("rug", 16, 74, W, 6); b.put("chair", 16, 70, N); b.put("chair", 16, 78, S);
    for ( const x of [24, 36] ) {
      b.put("banquetTable", x, 67, 0, 3.5);
      for ( const y of [69, 74] ) { b.put("bench", x - 4, y, W, 4.5); b.put("bench", x + 4, y, E, 4.5); }
    }
    [[14, 62], [14, 86], [27, 86], [40, 86]].forEach(([x, y], i) => table(b, x, y, {variant: i % 3}));
    for ( const y of [73, 79, 85] ) b.put("workbench", 52, y, E, 3.5);
    for ( const y of [74, 79, 84] ) b.put("stool", 47.5, y, W);
    for ( const y of [75, 79, 83] ) b.put("bottleRack", 61.5, y, E, 4);
    b.put("barrel", 60, 88); b.put("barrel", 56.5, 89.5, 0, 3.4, {variant: 1}); b.put("stairUpNarrow", 58, 58.5, N, 3.6); b.put("candelabrum", 30, 71, 0, 3);
    b.light(20, 57, N); b.light(46, 57, N); for ( const x of [20, 33, 46] ) b.light(x, 91, S);
    // Kitchen and pantry
    b.put("forgeHearth", 86, 70, E, 4.5); b.put("banquetTable", 75, 65, 0, 3.2); b.put("cauldron", 82, 75, 0, 3.6);
    b.put("wallShelf", 67, 57.6, N, 4); b.put("wallShelf", 71, 57.6, N, 4); b.put("cubbyShelf", 82, 57.8, N);
    b.put("openSack", 65.5, 75); b.put("sackPile", 69, 75.5); b.light(80, 77, S); b.light(80, 79, N);
    b.put("grainShelf", 66, 82, W); b.put("grainShelf", 66, 87.5, W); b.put("cargoShelf", 84, 90.5, S); b.put("cargoShelf", 78, 90.5, S);
    b.put("barrel", 86.5, 81); b.put("barrel", 86.5, 84); b.put("coveredBarrel", 83.5, 81); b.put("crate", 72, 90); b.put("crate", 75, 86);
    b.put("sackPile", 71, 83); b.put("bottleRack", 87, 87, E);
    // Hilda's room
    b.put("bed", 106, 87, N, 4.4); b.put("rug", 100, 80, 0, 7); b.put("libraryScribeDesk", 108, 68, E, 2.6); b.put("bookshelf", 98, 57.6, N, 4.4);
    b.put("bookshelf", 102, 57.6, N, 4.4); b.put("chest", 100, 90, S, 3.6); b.light(111, 75, E); b.put("candelabrum", 110, 90, 0, 2.6);
    // Guest rooms
    for ( const [top, bottom] of [[7, 21], [23, 37], [39, 55]] ) {
      for ( const x of [99, 107] ) { b.put("bed", x, top + 4, N, 4.2); b.put("crate", x + 3.7, top + 1.5, 0, 2.4); }
      b.put("chest", 108, bottom - 1, S); b.put("rug", 101, bottom - 5, 0, 5); b.put("stool", 95, bottom - 1.5, S); b.light(111, top + 9, E);
    }
    // Yard
    b.put("well", 20, 22, 0, 4.5); b.put("pushcart", 70, 18, 0.5, 4.5); b.put("strawScatter", 66, 26, 0, 5); b.put("strawScatter", 78, 12, 1, 5);
    b.put("barrel", 9, 52); b.put("barrel", 12, 53); b.put("crate", 9, 48); b.put("cargoShelf", 80, 53.5, S); b.put("sackPile", 72, 53);
    b.light(30, 55, S); b.light(40, 55, S); b.put("campfire", 44, 28, 0, 4); b.put("bench", 44, 34, S, 4.5); b.put("bench", 38, 28, W, 4.5);
  }
};

export const PLANS = {
  "The Reeve's House": reevesHouse,
  "The Muddy Boot": muddyBoot
};
