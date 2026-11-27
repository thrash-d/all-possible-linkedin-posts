import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const src = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "linkedin-posts.html"), "utf8");
const block = src.match(/\/\/ link-hash:start\r?\n([\s\S]*?)\/\/ link-hash:end/);
if (!block) throw new Error("link-hash block missing from linkedin-posts.html");
const { encodePostLink, decodePostLink } = new Function(block[1] + "\nreturn { encodePostLink, decodePostLink };")();

const dials = { coh: 0, brag: 3, dash: 1, tags: 8 };
const hash = encodePostLink("ab12", dials);
assert.equal(hash, "#pab12.c0b3d1t8");
assert.deepEqual(decodePostLink(hash), { seed: "ab12", dials });
assert.deepEqual(decodePostLink("#pab12"), { seed: "ab12", dials: null });
assert.deepEqual(decodePostLink("#pab12.c2b1d3t4h1").dials, { coh: 2, brag: 1, dash: 3, tags: 4 });
assert.equal(decodePostLink("#pab12.c9b1d1t1"), null);
assert.equal(decodePostLink("#nope"), null);
console.log("link hash ok");
