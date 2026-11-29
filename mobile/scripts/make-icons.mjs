import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assets = path.join(root, "assets");

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i += 1) {
    c ^= buf[i];
    for (let k = 0; k < 8; k += 1) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function writePng(file, width, height, rgba) {
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  writeFileSync(file, png);
}

function ringCoverage(size, x, y) {
  const samples = 4;
  let hit = 0;
  const outer = size * 0.36;
  const inner = size * 0.27;
  for (let sy = 0; sy < samples; sy += 1) {
    for (let sx = 0; sx < samples; sx += 1) {
      const px = x + (sx + 0.5) / samples - size / 2;
      const py = y + (sy + 0.5) / samples - size / 2;
      const distance = Math.hypot(px, py);
      if (distance <= outer && distance >= inner) hit += 1;
    }
  }
  return hit / (samples * samples);
}

function mix(sand, gold, cover) {
  return [
    Math.round(sand[0] + (gold[0] - sand[0]) * cover),
    Math.round(sand[1] + (gold[1] - sand[1]) * cover),
    Math.round(sand[2] + (gold[2] - sand[2]) * cover),
    255,
  ];
}

const sand = [243, 236, 223];
const gold = [226, 162, 58];

function icon(size) {
  const rgba = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const pixel = mix(sand, gold, ringCoverage(size, x, y));
      const offset = (y * size + x) * 4;
      rgba[offset] = pixel[0];
      rgba[offset + 1] = pixel[1];
      rgba[offset + 2] = pixel[2];
      rgba[offset + 3] = 255;
    }
  }
  return rgba;
}

function splash(size) {
  const rgba = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const cover = ringCoverage(size, x, y);
      const offset = (y * size + x) * 4;
      rgba[offset] = gold[0];
      rgba[offset + 1] = gold[1];
      rgba[offset + 2] = gold[2];
      rgba[offset + 3] = Math.round(cover * 255);
    }
  }
  return rgba;
}

mkdirSync(assets, { recursive: true });
writePng(path.join(assets, "icon.png"), 1024, 1024, icon(1024));
writePng(path.join(assets, "splash-icon.png"), 512, 512, splash(512));
console.log("wrote assets/icon.png and assets/splash-icon.png");
