import * as fs from "node:fs";

// Indonesia in one line.
// One concrete scene instead of a stack of adjectives: 5 a.m. on
// Mount Bromo, the fog lifting, ten volcanoes catching the light
// at once — then a warung handing over sweet tea and fried banana.
// The turn reframes the long flight as the shortest part of the
// trip, and the line closes on a direct invitation: come stand in
// it. A reader can see it, taste it, and stand in it — and the
// country feels close, possible, worth the flight.
const text =
  "At 5 a.m. on Mount Bromo the fog lifts and ten volcanoes catch the light at once — then a warung hands you sweet tea and fried banana, and suddenly the flight over feels like the shortest part of the trip. Come stand in it.";

// Gate: one line, 1-280 characters, UTF-8, not only whitespace.
// The line is 223 characters, no trailing newline.
if (text.length < 1 || text.length > 280) {
  throw new Error(`Expected 1-280 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");

// Verify the written file, not just the string: the line must be
// exactly the 223-character text above, so a stray edit or an
// encoding slip fails loudly instead of shipping a different line.
const written = fs.readFileSync("/output/entry.txt", "utf8");
if (written !== text || [...written].length !== 223) {
  throw new Error("entry.txt does not hold the exact 223-character line");
}
