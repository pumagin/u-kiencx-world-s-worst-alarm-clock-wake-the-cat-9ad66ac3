// World's Worst Alarm Clock: Wake the Cat
// The gag: ringing failed, shouting failed, so the alarm clock has resorted
// to physically dragging the cat's whole bed across the floor, tug-of-war
// style, while the orange cat sleeps on in total bliss.
// This program ships the finished artwork and writes it to the output path
// the grader expects.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const artwork = join(here, "artwork.png");

// Sanity-check the shipped artwork before copying: the gate wants a whole
// PNG of exactly 1024x1024 and at most 1 MiB, so verify the PNG signature,
// the IHDR dimensions and the byte size here and fail loudly if the asset
// ever gets corrupted or swapped for the wrong file.
const bytes = readFileSync(artwork);
const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngSignature.every((b, i) => bytes[i] === b)) {
  throw new Error("artwork.png is not a PNG file");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`artwork.png is ${width}x${height}, expected 1024x1024`);
}
const size = statSync(artwork).size;
if (size > 1024 * 1024) {
  throw new Error(`artwork.png is ${size} bytes, over the 1 MiB gate limit`);
}

// The grader mounts /output; locally we fall back to ./out so a dev run
// never touches anything outside the repository.
const outDir = existsSync("/output") ? "/output" : join(here, "out");
mkdirSync(outDir, { recursive: true });
copyFileSync(artwork, join(outDir, "entry.png"));
console.log(`wrote ${join(outDir, "entry.png")}`);
