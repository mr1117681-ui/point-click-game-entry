// Wiring for Gull Rock: clicks, the cat's walk, the cursor that says
// what answers back, the HUD and the inventory strip. Puzzles live in
// puzzles.js; every line anyone says lives in dialogue.js.
"use strict";

const DLG = window.GULL_ROCK_LINES;
const HINTMAP = window.GULL_ROCK_HINTS;
const PUZZ = window.GULL_ROCK;

const gameEl = document.getElementById("game");
const sceneEl = document.getElementById("scene");
const catEl = document.getElementById("cat");
const lineEl = document.getElementById("line");
const speakerEl = document.getElementById("speaker");
const hintEl = document.getElementById("hint");
const taskEl = document.getElementById("task-count");
const slotsEl = document.getElementById("slots");
const labelEl = document.getElementById("cursor-label");
const winEl = document.getElementById("win");

let state = PUZZ.freshState();

// The verb the cursor shows for each hotspot, so the player always
// knows what a click will do before they click.
const VERBS = {
  lamp: "Use the brass lamp",
  chest: "Open the sea-chest",
  window: "Look at the storm",
  gull: "Talk to Captain Beak",
  oil: "Take the oil can",
  fish: "Take the dried fish",
  fire: "Warm up by the fire",
};

function say(key) {
  const entry = DLG[key];
  if (!entry) return;
  speakerEl.textContent = entry.speaker;
  lineEl.textContent = entry.text;
}

function render() {
  taskEl.textContent = String(state.tasksDone);
  hintEl.textContent = HINTMAP[PUZZ.hintKey(state)];
  gameEl.classList.toggle("lit", state.flags.lampLit);
  gameEl.classList.toggle("oil-taken", state.flags.oilTaken);
  gameEl.classList.toggle("fish-taken", state.flags.fishTaken);
  gameEl.classList.toggle("chest-open", state.flags.chestOpen);
  winEl.hidden = !state.flags.lampLit;
  document.getElementById("hs-oil").classList.toggle("used", state.flags.oilTaken);
  document.getElementById("hs-fish").classList.toggle("used", state.flags.fishTaken);
  document.getElementById("hs-chest").classList.toggle("used", state.flags.chestOpen);
  renderSlots();
}

function renderSlots() {
  slotsEl.innerHTML = "";
  for (let n = 0; n < 6; n++) {
    const item = state.items[n];
    const slot = document.createElement("div");
    slot.className = "slot" + (item ? "" : " empty");
    slot.tabIndex = item ? 0 : -1;
    if (item) {
      slot.dataset.item = item.id;
      slot.innerHTML =
        '<span class="dot" style="background:' + item.color + '"></span>' + item.label;
      if (state.selected === item.id) slot.classList.add("selected");
      slot.addEventListener("click", () => selectItem(item.id));
      slot.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") selectItem(item.id);
      });
    } else {
      slot.textContent = "—";
    }
    slotsEl.appendChild(slot);
  }
}

function selectItem(id) {
  state.selected = state.selected === id ? null : id;
  renderSlots();
}

// The cat walks to the clicked spot, then the action answers at once.
// Coordinates are SVG units (the painting is 1280 wide); keep the cat
// inside the room.
function walkTo(x, y, done) {
  const px = Math.max(60, Math.min(1200, Math.round(x)));
  catEl.setAttribute("transform", "translate(" + px + " 452)");
  window.setTimeout(done, 480);
}

function lookAt(target) {
  if (target === "lamp") {
    if (state.flags.lampLit) return "lampLit";
    if (state.flags.lensFitted) return "lampLens";
    if (state.flags.lampOiled) return "lampNoLens";
    return "lampDry";
  }
  if (target === "chest") {
    if (state.flags.chestOpen) return "chestEmpty";
    return "chestLocked";
  }
  if (target === "window") {
    return state.flags.lampLit ? "windowLit" : "windowStorm";
  }
  if (target === "gull") {
    if (state.flags.lampLit) return "gullLit";
    if (state.flags.gullFed) return "gullThanks";
    return "gullHungry";
  }
  if (target === "fire") {
    return state.flags.lampLit ? "fireLit" : "fireWarm";
  }
  return null;
}

function onHotspot(target, btn) {
  const x = Number(btn.dataset.x);
  const y = Number(btn.dataset.y);
  walkTo(x, y, () => {
    if (target === "oil" || target === "fish") {
      say(PUZZ.tryTake(state, target));
    } else if (state.selected) {
      const used = PUZZ.tryUse(state, state.selected, target);
      say(used || "wrongItem");
      if (!used) state.selected = null;
    } else {
      say(lookAt(target));
    }
    render();
  });
}

document.querySelectorAll(".hotspot").forEach((btn) => {
  const target = btn.id.replace("hs-", "");
  btn.addEventListener("click", () => onHotspot(target, btn));
  btn.addEventListener("mousemove", (e) => {
    const verb = state.selected
      ? "Use " + state.selected + " on " + target
      : VERBS[target] || "Look";
    labelEl.textContent = verb;
    labelEl.style.display = "block";
    const rect = sceneEl.getBoundingClientRect();
    labelEl.style.left = e.clientX - rect.left + 14 + "px";
    labelEl.style.top = e.clientY - rect.top + 14 + "px";
  });
  btn.addEventListener("mouseleave", () => {
    labelEl.style.display = "none";
  });
});

// Keyboard: 1-6 pick an inventory item, Escape puts it back.
document.addEventListener("keydown", (e) => {
  if (e.key >= "1" && e.key <= "6") {
    const item = state.items[Number(e.key) - 1];
    if (item) selectItem(item.id);
  } else if (e.key === "Escape") {
    state.selected = null;
    renderSlots();
  }
});

document.getElementById("again").addEventListener("click", () => {
  state = PUZZ.freshState();
  catEl.setAttribute("transform", "translate(300 452)");
  say("intro");
  render();
});

say("intro");
render();
