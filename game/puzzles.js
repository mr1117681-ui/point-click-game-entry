// The puzzle state of Gull Rock: flags, inventory and the rules for
// using one thing on another. Five tasks make the win; each one is
// earned from the story, never by combining everything with everything.
"use strict";

// Inventory items: id, label, chip colour. The strip starts with two.
const START_ITEMS = [
  { id: "note", label: "Bram's note", color: "#e8d9b8" },
  { id: "tinderbox", label: "Tinderbox", color: "#c96a2e" },
];

const TAKE_ITEMS = {
  oil: { id: "oil", label: "Oil can", color: "#c9a227" },
  fish: { id: "fish", label: "Dried fish", color: "#e0ac69" },
  key: { id: "key", label: "Brass key", color: "#d4af37" },
  lens: { id: "lens", label: "Storm lens", color: "#7fb3d5" },
};

function freshState() {
  return {
    flags: {
      oilTaken: false,
      lampOiled: false,
      fishTaken: false,
      gullFed: false,
      keyTaken: false,
      chestOpen: false,
      lensTaken: false,
      lensFitted: false,
      lampLit: false,
    },
    items: START_ITEMS.map((i) => ({ ...i })),
    selected: null,
    tasksDone: 0,
  };
}

// Which item works on which hotspot, and what happens. Anything else
// gets the gentle "wrong item" line instead of a silent nothing.
const USE_RULES = {
  "oil|lamp": { flag: "lampOiled", task: true, line: "lampOiled", consume: "oil" },
  "fish|gull": { flag: "gullFed", task: true, line: "gullFed", consume: "fish", give: "key" },
  "key|chest": { flag: "chestOpen", task: true, line: "chestOpen", consume: "key", give: "lens" },
  "lens|lamp": { flag: "lensFitted", task: false, line: "lampLens", consume: "lens" },
  "tinderbox|lamp": { flag: "lampLit", task: true, line: "lampLit", needs: ["lampOiled", "lensFitted"] },
  "note|lamp": { flag: null, task: false, line: "noteRead" },
  "note|chest": { flag: null, task: false, line: "noteRead" },
  "note|gull": { flag: null, task: false, line: "noteRead" },
  "note|window": { flag: null, task: false, line: "noteRead" },
  "note|fire": { flag: null, task: false, line: "noteRead" },
};

function countTasks(flags) {
  let n = 0;
  if (flags.oilTaken) n++;
  if (flags.lampOiled) n++;
  if (flags.gullFed) n++;
  if (flags.chestOpen) n++;
  if (flags.lampLit) n++;
  return n;
}

// Try to use `itemId` on hotspot `target`. Returns the line key to say,
// or null when the pair is not a rule (caller then says "wrong item").
function tryUse(state, itemId, target) {
  if (state.flags.lampLit && target === "lamp") return "lampLit";
  const rule = USE_RULES[itemId + "|" + target];
  if (!rule && state.flags.chestOpen && target === "chest") {
    return "chestEmpty";
  }
  if (!rule) return null;
  if (rule.needs) {
    for (const need of rule.needs) {
      if (!state.flags[need]) {
        return need === "lampOiled" ? "lampDry" : "lampNoLens";
      }
    }
  }
  if (rule.flag) state.flags[rule.flag] = true;
  if (rule.consume) {
    state.items = state.items.filter((i) => i.id !== rule.consume);
  }
  if (rule.give) {
    state.items.push({ ...TAKE_ITEMS[rule.give] });
    if (rule.give === "key") state.flags.keyTaken = true;
    if (rule.give === "lens") state.flags.lensTaken = true;
  }
  state.selected = null;
  state.tasksDone = countTasks(state.flags);
  return rule.line;
}

// Take an item that sits in the scene. Returns the line key, or null
// when there is nothing left to take there.
function tryTake(state, spot) {
  if (spot === "oil" && !state.flags.oilTaken) {
    state.flags.oilTaken = true;
    state.items.push({ ...TAKE_ITEMS.oil });
    state.tasksDone = countTasks(state.flags);
    return "oilTaken";
  }
  if (spot === "fish" && !state.flags.fishTaken) {
    state.flags.fishTaken = true;
    state.items.push({ ...TAKE_ITEMS.fish });
    return "fishTaken";
  }
  if (spot === "oil") return "oilGone";
  if (spot === "fish") return "fishGone";
  return null;
}

function hintKey(state) {
  if (state.flags.lampLit) return "done";
  if (state.flags.lensTaken) return "lens";
  if (state.flags.gullFed) return "fed";
  if (state.flags.lampOiled) return "oiled";
  return "start";
}

window.GULL_ROCK = {
  freshState,
  tryUse,
  tryTake,
  countTasks,
  hintKey,
};
