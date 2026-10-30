
// 零依赖 ZIP 打包（deflate）。本机没有 zip CLI，也不能用 PowerShell 5.1，
// 所以直接用 Node 的 zlib 手写 local header + central directory。
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// 用法：node tools/make-zip.cjs <源目录> <输出.zip>
// 本机没有 zip CLI，且用户禁用 PowerShell 5.1（Compress-Archive 走不了），
// 所以用 Node 的 zlib 手写 local header + central directory。
// 注意：walk 从源目录内部开始，所以 zip 里是平铺的 —— Chrome 装 zip 时要求 manifest.json 在根。
const [, , srcDir, outFile] = process.argv;
const entries = [];
function walk(dir, rel) {
  for (const name of fs.readdirSync(dir).sort()) {
    const abs = path.join(dir, name);
    const r = rel ? rel + '/' + name : name;
    const st = fs.statSync(abs);
    if (st.isDirectory()) walk(abs, r);
    else entries.push({ abs, name: r, mtime: st.mtime });
  }
}
walk(srcDir, '');

function dosTime(d) {
  const t = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)) & 0xffff;
  const dt = (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xffff;
  return { t, dt };
}

const locals = [];
const central = [];
let offset = 0;
for (const e of entries) {
  const data = fs.readFileSync(e.abs);
  const crc = zlib.crc32 ? zlib.crc32(data) : crc32(data);
  const comp = zlib.deflateRawSync(data, { level: 9 });
  // 压缩反而更大时按 store 存（dict.json 已经是高压缩，deflate 仍然有效，但保险起见）
  const useDeflate = comp.length < data.length;
  const payload = useDeflate ? comp : data;
  const method = useDeflate ? 8 : 0;
  const nameBuf = Buffer.from(e.name, 'utf8');
  const { t, dt } = dosTime(e.mtime);

  const lh = Buffer.alloc(30);
  lh.writeUInt32LE(0x04034b50, 0);
  lh.writeUInt16LE(20, 4);
  lh.writeUInt16LE(0x0800, 6); // UTF-8 名字
  lh.writeUInt16LE(method, 8);
  lh.writeUInt16LE(t, 10);
  lh.writeUInt16LE(dt, 12);
  lh.writeUInt32LE(crc, 14);
  lh.writeUInt32LE(payload.length, 18);
  lh.writeUInt32LE(data.length, 22);
  lh.writeUInt16LE(nameBuf.length, 26);
  lh.writeUInt16LE(0, 28);
  locals.push(lh, nameBuf, payload);

  const ch = Buffer.alloc(46);
  ch.writeUInt32LE(0x02014b50, 0);
  ch.writeUInt16LE(20, 4);
  ch.writeUInt16LE(20, 6);
  ch.writeUInt16LE(0x0800, 8);
  ch.writeUInt16LE(method, 10);
  ch.writeUInt16LE(t, 12);
  ch.writeUInt16LE(dt, 14);
  ch.writeUInt32LE(crc, 16);
  ch.writeUInt32LE(payload.length, 20);
  ch.writeUInt32LE(data.length, 24);
  ch.writeUInt16LE(nameBuf.length, 28);
  ch.writeUInt16LE(0, 30);
  ch.writeUInt16LE(0, 32);
  ch.writeUInt16LE(0, 34);
  ch.writeUInt16LE(0, 36);
  ch.writeUInt32LE(0, 38);
  ch.writeUInt32LE(offset, 42);
  central.push(ch, nameBuf);

  offset += lh.length + nameBuf.length + payload.length;
}

const centralBuf = Buffer.concat(central);
const eocd = Buffer.alloc(22);
eocd.writeUInt32LE(0x06054b50, 0);
eocd.writeUInt16LE(0, 4);
eocd.writeUInt16LE(0, 6);
eocd.writeUInt16LE(entries.length, 8);
eocd.writeUInt16LE(entries.length, 10);
eocd.writeUInt32LE(centralBuf.length, 12);
eocd.writeUInt32LE(offset, 16);
eocd.writeUInt16LE(0, 20);

fs.writeFileSync(outFile, Buffer.concat([...locals, centralBuf, eocd]));

// crc32 兜底（Node 22 的 zlib.crc32 可能不存在）
function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = (crc ^ buf[i]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
console.log('entries', entries.length, 'bytes', fs.statSync(outFile).size);