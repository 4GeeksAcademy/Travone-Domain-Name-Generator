// app.js

let pronoun = ["my", "the", "our", "A"];
let adj = [
  "bright",
  "giant",
  "mystic",
  "solar",
  "lunar",
  "cosmic",
  "stellar",
  "celestial",
  "galactic",
];
let noun = [
  "mars",
  "venus",
  "jupiter",
  "saturn",
  "mercury",
  "neptune",
  "pluto",
  "earth",
  "Rahu",
  "Ketu",
];
let extensions = [".com", ".net", ".io", ".space", ".xyz"];

// List of real hacks (planet + space words mapped to real TLDs)
let hacks = {
  venus: "ven.us", // .us exists
  earth: "ear.th", // .th exists
  mars: "ma.rs", // .rs exists
  pluto: "plu.to", // .to exists
  neptune: "neptu.ne", // .ne exists
  cosmos: "cos.mo", // .mo exists
  orbit: "orb.it", // .it exists
};

// Utility: pick a random item from an array
function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Utility: generate one random domain (normal or hack)
function generateRandomDomain() {
  let p = randomChoice(pronoun);
  let a = randomChoice(adj);
  let n = randomChoice(noun);

  // 50% chance to try a hack if available
  if (hacks[n] && Math.random() > 0.5) {
    return p + a + hacks[n];
  } else {
    let ext = randomChoice(extensions);
    return p + a + n + ext;
  }
}

// Generate 10 random domains
console.log("🚀 Planet-Themed Domain Suggestions (with hacks) 🚀\n");
for (let i = 0; i < 10; i++) {
  console.log(generateRandomDomain());
}
