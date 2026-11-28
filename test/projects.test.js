const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const indexPath = path.join(__dirname, "..", "index.html");
const html = fs.readFileSync(indexPath, "utf8");

test("Can I Eat This is listed before Battle Ship", () => {
  const canIEatThis = html.indexOf("Can I Eat This?");
  const battleShip = html.indexOf("Battle Ship");

  assert.ok(canIEatThis !== -1, "expected a Can I Eat This? project heading");
  assert.ok(battleShip !== -1, "expected the Battle Ship project to remain");
  assert.ok(
    canIEatThis < battleShip,
    "expected Can I Eat This? to appear before Battle Ship",
  );
});

test("Can I Eat This links to its screenshot and repository", () => {
  const firstCardStart = html.indexOf('<article class="project">');
  const firstCardEnd = html.indexOf("</article>", firstCardStart);
  const card = html.slice(firstCardStart, firstCardEnd);

  assert.match(card, /Can I Eat This\?/);

  assert.match(
    card.replace(/\s+/g, " "),
    /A simple web app that allows you to upload a photo of your meal and tells you how many calories are in it\./,
  );
  assert.match(card, /assets\/can-I-eat-this\.png/);
  assert.match(card, /https:\/\/github\.com\/SebCodesStuff\/CanIEatThis/);
  assert.ok(
    fs.existsSync(path.join(__dirname, "..", "assets", "can-I-eat-this.png")),
    "expected assets/can-I-eat-this.png to exist",
  );
});
