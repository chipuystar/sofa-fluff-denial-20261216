// Sofa Fluff Denial — entry program.
// Copies the finished 1024x1024 picture beside this file to the
// grader's output path, creating the output directory if needed.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outDir, "entry.png");

// Fail loudly rather than ship a picture the gate would refuse:
// the file must be a PNG, exactly 1024x1024, and at most 1 MiB.
const bytes = readFileSync(source);
const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngSignature.every((byte, i) => bytes[i] === byte);
if (!isPng) {
  console.error("entry.png is not a PNG file");
  process.exit(1);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  console.error(`entry.png is ${width}x${height}, expected 1024x1024`);
  process.exit(1);
}
if (bytes.length > 1_048_576) {
  console.error(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, destination);
console.log(`wrote ${destination}`);
