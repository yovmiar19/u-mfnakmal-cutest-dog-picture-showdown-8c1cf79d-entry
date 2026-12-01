// Cutest Dog Picture Showdown — deterministic entry writer.
//
// ENTRY CONCEPT — "The Dandelion Wish" (Opus gate-1 pick #1):
// A 9-week-old golden retriever puppy, fluffy pale-cream fur, shiny black
// button nose, large glossy dark-brown eyes with clear catchlights. One
// fluffy dandelion seed has just landed on the tip of its nose; the puppy
// has gone slightly cross-eyed staring at it, head tilted ~15 degrees to
// the left, mouth closed in a soft puzzled pout, one floppy ear a little
// lifted. It sits upright in a meadow, head, chest and both oversized
// front paws in frame. Background: creamy out-of-focus bokeh in warm gold
// and soft sage green, one blurred dandelion puffball in the lower-left
// corner. Golden-hour sun from behind and to the right, glowing rim light
// around fur and ear edges, soft warm fill on the face. Palette: honey
// gold, cream, pale sage, soft white. Square 1024x1024, centred portrait
// at eye level, nose and seed near the exact centre; eyes, nose and seed
// tack-sharp, everything else falls away. Mood: gentle wonder.
//
// The entry picture is committed next to this file as entry.jpg. This program
// does no generation and no re-encoding: it reads those exact bytes and writes
// them unchanged to <output>/entry.png, so every run produces identical output.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.jpg");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.png");

function fail(message: string): never {
  console.error(`entry writer: ${message}`);
  process.exit(1);
}

// Read the width/height out of a JPEG (SOF marker) or PNG (IHDR) header
// using only the file bytes — no external tools, no network.
function readDimensions(bytes: Buffer): { width: number; height: number } {
  if (bytes.length >= 24 && bytes[0] === 0x89 && bytes[1] === 0x50) {
    // PNG signature: IHDR width/height are big-endian u32 at offsets 16/20.
    return {
      width: bytes.readUInt32BE(16),
      height: bytes.readUInt32BE(20),
    };
  }
  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xd8) {
    // JPEG: walk the marker segments until a Start Of Frame marker.
    let pos = 2;
    while (pos + 9 < bytes.length) {
      if (bytes[pos] !== 0xff) pos += 1;
      else {
        const marker = bytes[pos + 1];
        if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
          return {
            height: bytes.readUInt16BE(pos + 5),
            width: bytes.readUInt16BE(pos + 7),
          };
        }
        const segLen = bytes.readUInt16BE(pos + 2);
        if (segLen < 2) break;
        pos += 2 + segLen;
      }
    }
    fail("could not find a JPEG Start Of Frame marker");
  }
  fail("entry.jpg is neither a JPEG nor a PNG");
}

const bytes = readFileSync(sourcePath);

if (bytes.length === 0) fail("entry.jpg is empty");
if (bytes.length > MAX_BYTES) {
  fail(`entry.jpg is ${bytes.length} bytes, over the 1 MiB gate limit`);
}

const dims = readDimensions(bytes);
if (dims.width !== WANT_WIDTH || dims.height !== WANT_HEIGHT) {
  fail(`entry.jpg is ${dims.width}x${dims.height}, gate needs 1024x1024`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, bytes);

const digest = createHash("sha256").update(bytes).digest("hex");
console.log(`wrote ${outPath}: ${bytes.length} bytes, ${dims.width}x${dims.height}, sha256 ${digest}`);
