import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// One in-place pass over the bytes. Only space (32) and tab (9) are
// blanks and only LF (10) ends a line; every other byte (including the
// bytes of multi-byte UTF-8 characters, VT, FF and a BOM) is ordinary
// text and is copied unchanged. A blank run inside a line is deferred
// as `pending`: it becomes one space only if a non-blank byte follows
// on the same line, so runs at a line's start or end, and blank-only
// lines, vanish while every LF is kept exactly as read. The output is
// never longer than the input, so it is compacted into the same buffer.
function squeeze(buf: Buffer): number {
  const n = buf.length;
  let i = 0;
  let o = 0;
  let pending = 0;
  let lineHas = 0;
  while (i < n) {
    const b = buf[i];
    if (b === 32 || b === 9) {
      if (lineHas) pending = 1;
      i++;
      while (i < n && (buf[i] === 32 || buf[i] === 9)) i++;
    } else if (b === 10) {
      pending = 0;
      lineHas = 0;
      buf[o++] = 10;
      i++;
    } else {
      if (pending) {
        buf[o++] = 32;
        pending = 0;
      }
      lineHas = 1;
      do {
        buf[o++] = buf[i++];
      } while (i < n && buf[i] !== 32 && buf[i] !== 9 && buf[i] !== 10);
    }
  }
  return o;
}

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir)[0];
const buf = readFileSync(inDir + "/" + name);
const o = squeeze(buf);
writeFileSync(outDir + "/" + name.slice(0, -3) + ".out", buf.subarray(0, o));
