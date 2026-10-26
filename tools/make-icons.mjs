/**
 * 生成扩展图标（16/32/48/128 PNG，零依赖，只用 node:zlib）。
 *
 * 为什么要自己画：`chrome.contextMenus` 的菜单项图标**取自 manifest 的 `icons`**——
 * 没有 icons 时，右键菜单里那一项就是通用拼图块，用户根本认不出是哪个扩展。
 *
 * 设计沿用站点封面的「叠页」意象：深色背板 + 两页错位书页，配色取站点的
 * #272733（背板）/ #cc9999（标题色带）/ #ffffff。
 *
 * 用法：node tools/make-icons.mjs
 */
import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(here, '..', 'public', 'icons');
mkdirSync(outDir, { recursive: true });

const NAVY = [39, 39, 51];
const PINK = [204, 153, 153];
const WHITE = [255, 255, 255];

/** 超采样：每个逻辑像素取 ss×ss 个子样本求平均，边缘不会有锯齿 */
const SS = 4;

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function encodePng(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0; // filter: none
    rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

/** 圆角矩形的内外判定（坐标用 0..1 归一化） */
function inRoundRect(x, y, x0, y0, x1, y1, r) {
  if (x < x0 || x > x1 || y < y0 || y > y1) return false;
  const cx = Math.min(Math.max(x, x0 + r), x1 - r);
  const cy = Math.min(Math.max(y, y0 + r), y1 - r);
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= r * r;
}

/** 画一张 size×size 的图标：深色背板 + 两页错位书页 + 一条粉色标题带 */
function drawIcon(size) {
  const w = size;
  const h = size;
  const px = Buffer.alloc(w * h * 4);
  const s = 1 / size;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const u = (x + (sx + 0.5) / SS) * s;
          const v = (y + (sy + 0.5) / SS) * s;
          let col = null;
          // 背板：整块圆角深色
          if (inRoundRect(u, v, 0.06, 0.06, 0.94, 0.94, 0.16)) col = NAVY;
          // 后页（粉色，略偏右上）
          if (inRoundRect(u, v, 0.30, 0.18, 0.86, 0.78, 0.06)) col = PINK;
          // 前页（白色，偏左下）
          if (inRoundRect(u, v, 0.14, 0.24, 0.70, 0.84, 0.06)) col = WHITE;
          // 前页顶部的粉色标题带
          if (inRoundRect(u, v, 0.14, 0.24, 0.70, 0.40, 0.06)) col = PINK;
          if (col) {
            r += col[0];
            g += col[1];
            b += col[2];
            a += 255;
          }
        }
      }
      const n = SS * SS;
      const i = (y * w + x) * 4;
      const cov = a / n;
      // 预乘还原：颜色按「有覆盖的子样本」平均，alpha 用覆盖率
      const cnt = cov > 0 ? a / 255 : 0;
      px[i] = cnt ? Math.round(r / cnt) : 0;
      px[i + 1] = cnt ? Math.round(g / cnt) : 0;
      px[i + 2] = cnt ? Math.round(b / cnt) : 0;
      px[i + 3] = Math.round(cov);
    }
  }
  return encodePng(w, h, px);
}

for (const size of [16, 32, 48, 128]) {
  const file = path.join(outDir, `icon-${size}.png`);
  writeFileSync(file, drawIcon(size));
  console.log('wrote', path.relative(path.join(here, '..'), file));
}
