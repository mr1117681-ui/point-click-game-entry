// Every line anyone says in Gull Rock. Captain Beak the gull remembers
// what you did: his lines change after you feed him, and again after
// the lamp is lit. Marbles the cat narrates the rest.
"use strict";

const LINES = {
  intro: {
    speaker: "Marbles",
    text: "Bram\u2019s gone. The lamp is dark. And I\u2019m just a cat\u2026 right?",
  },
  lampDry: {
    speaker: "Marbles",
    text: "The brass lamp. Dry as a bone, cold as the sea. It needs oil first.",
  },
  lampOiled: {
    speaker: "Marbles",
    text: "Oil in. The wick drinks it up. Now it needs its lens — and a spark.",
  },
  lampNoLens: {
    speaker: "Marbles",
    text: "The lamp is oiled, but its lens is gone. No lens, no beam. Where would Bram keep it?",
  },
  lampLens: {
    speaker: "Marbles",
    text: "Lens fitted! One spark from the tinderbox and Gull Rock shines again.",
  },
  lampLit: {
    speaker: "Marbles",
    text: "Light! Oh, that\u2019s the stuff. The whole sea can see us now.",
  },
  chestLocked: {
    speaker: "Marbles",
    text: "Bram\u2019s sea-chest. Locked tight. The key is around here somewhere — the gull knows things.",
  },
  chestOpen: {
    speaker: "Marbles",
    text: "Open! The Storm Lens, wrapped in oilcloth. Bram hid it well.",
  },
  chestEmpty: {
    speaker: "Marbles",
    text: "Empty now, except for the smell of salt and old rope.",
  },
  oilTaken: {
    speaker: "Marbles",
    text: "Oil can, mine now. Heavy, sloshy, perfect. The lamp will drink well.",
  },
  oilGone: {
    speaker: "Marbles",
    text: "The shelf is bare where the oil can stood. Already put to good use.",
  },
  fishTaken: {
    speaker: "Marbles",
    text: "A dried fish! Salty, stiff, wonderful. Somebody on that windowsill would kill for this.",
  },
  fishGone: {
    speaker: "Marbles",
    text: "The bucket is empty. The fish did its job.",
  },
  gullHungry: {
    speaker: "Captain Beak",
    text: "CAW. You want the key, cat? I want a fish. The bucket. Chop chop.",
  },
  gullFed: {
    speaker: "Captain Beak",
    text: "CAW! A fish! A FISH! Here — the brass key. Bram dropped it; I kept it. I keep everything.",
  },
  gullThanks: {
    speaker: "Captain Beak",
    text: "CAW. Best fish in years. If the lamp gives you trouble, the chest holds the lens. I saw Bram hide it.",
  },
  gullLit: {
    speaker: "Captain Beak",
    text: "CAW! The light! You did it, cat. Bram would have cried. I will not. Gulls don\u2019t cry.",
  },
  windowStorm: {
    speaker: "Marbles",
    text: "Rain sideways, waves like fists. Somewhere out there a ship is looking for our light.",
  },
  windowLit: {
    speaker: "Marbles",
    text: "Through the glass: our beam, sweeping the storm. That\u2019s my doing. Mine!",
  },
  fireWarm: {
    speaker: "Marbles",
    text: "The fire pops and hisses. Warm paws, dry fur. Bram always said a cold cat is a slow cat.",
  },
  fireLit: {
    speaker: "Marbles",
    text: "The fire is still going strong. Good — the lamp is the job now, not the hearth.",
  },
  wrongItem: {
    speaker: "Marbles",
    text: "That won\u2019t work there. Think, paws. What does this actually need?",
  },
  noItem: {
    speaker: "Marbles",
    text: "Nothing selected. Click an item in the strip first, then click where to use it.",
  },
  noteRead: {
    speaker: "Bram\u2019s note",
    text: "\u201CMarbles — if I\u2019m not back: oil the lamp, find the lens in my chest, light it. The gull knows where the key is. Trust the cat.\u201D",
  },
};

// The hint bar under the dialogue: one short nudge per game stage.
const HINTS = {
  start: "Hint: the lamp needs oil. Something on the shelf smells of it.",
  oiled: "Hint: the lamp needs its lens. Ask the gull about the locked chest.",
  fed: "Hint: the brass key opens Bram\u2019s sea-chest.",
  lens: "Hint: fit the lens on the lamp, then strike the tinderbox.",
  done: "Hint: the light is lit. Gull Rock is safe tonight.",
};

window.GULL_ROCK_LINES = LINES;
window.GULL_ROCK_HINTS = HINTS;
