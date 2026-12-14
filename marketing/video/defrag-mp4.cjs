// Converts the browser's fragmented MP4 (moov + moof/mdat pairs) into a
// standard MP4 with full sample tables and correct durations.
// Usage: node defrag-mp4.cjs in.mp4 out.mp4
const fs = require("fs");
const src = fs.readFileSync(process.argv[2]);

// ---- box parsing --------------------------------------------------------
const CONTAINERS = new Set(["moov", "trak", "mdia", "minf", "stbl", "mvex", "moof", "traf", "edts", "dinf", "udta"]);
function parse(buf, start, end) {
  const out = [];
  let p = start;
  while (p + 8 <= end) {
    let size = buf.readUInt32BE(p), hdr = 8;
    const type = buf.toString("latin1", p + 4, p + 8);
    if (size === 1) { size = Number(buf.readBigUInt64BE(p + 8)); hdr = 16; }
    if (size === 0) size = end - p;
    const box = { type, start: p, size, dataStart: p + hdr };
    if (CONTAINERS.has(type)) box.children = parse(buf, p + hdr, p + size);
    else box.payload = buf.subarray(p + hdr, p + size);
    out.push(box);
    p += size;
  }
  return out;
}
const find = (boxes, type) => boxes.find((b) => b.type === type);
const findAll = (boxes, type) => boxes.filter((b) => b.type === type);

function serialize(box) {
  const body = box.children ? Buffer.concat(box.children.map(serialize)) : box.payload;
  const head = Buffer.alloc(8);
  head.writeUInt32BE(body.length + 8, 0);
  head.write(box.type, 4, "latin1");
  return Buffer.concat([head, body]);
}
const leaf = (type, payload) => ({ type, payload });

// ---- read the fragments ------------------------------------------------
const top = parse(src, 0, src.length);
const moov = find(top, "moov");
const trex = {};
for (const t of findAll(find(moov.children, "mvex").children, "trex")) {
  const p = t.payload; // v/f, track_ID, desc idx, dur, size, flags
  trex[p.readUInt32BE(4)] = { dur: p.readUInt32BE(12), size: p.readUInt32BE(16), flags: p.readUInt32BE(20) };
}

const tracks = {}; // id -> { samples: [{size,dur,sync}], chunks: [{first, count, offset(src)}] }
const chunkOrder = []; // [{id, chunkIndex}] in source order, for interleaving
for (const moof of findAll(top, "moof")) {
  for (const traf of findAll(moof.children, "traf")) {
    const tf = find(traf.children, "tfhd").payload;
    const tfFlags = tf.readUIntBE(1, 3);
    const id = tf.readUInt32BE(4);
    let q = 8, baseOffset = moof.start;
    if (tfFlags & 0x1) { baseOffset = Number(tf.readBigUInt64BE(q)); q += 8; }
    if (tfFlags & 0x2) q += 4;
    const defDur = tfFlags & 0x8 ? tf.readUInt32BE((q += 4) - 4) : trex[id].dur;
    const defSize = tfFlags & 0x10 ? tf.readUInt32BE((q += 4) - 4) : trex[id].size;
    const defFlags = tfFlags & 0x20 ? tf.readUInt32BE((q += 4) - 4) : trex[id].flags;
    const track = (tracks[id] ||= { samples: [], chunks: [] });

    for (const trunBox of findAll(traf.children, "trun")) {
      const tr = trunBox.payload;
      const fl = tr.readUIntBE(1, 3);
      const count = tr.readUInt32BE(4);
      let r = 8, dataOffset = 0, firstFlags = null;
      if (fl & 0x1) { dataOffset = tr.readInt32BE(r); r += 4; }
      if (fl & 0x4) { firstFlags = tr.readUInt32BE(r); r += 4; }
      if (fl & 0x800) throw new Error("composition offsets not supported");
      const chunk = { first: track.samples.length, count, offset: baseOffset + dataOffset, bytes: 0 };
      for (let i = 0; i < count; i++) {
        const dur = fl & 0x100 ? tr.readUInt32BE((r += 4) - 4) : defDur;
        const size = fl & 0x200 ? tr.readUInt32BE((r += 4) - 4) : defSize;
        let flags = fl & 0x400 ? tr.readUInt32BE((r += 4) - 4) : defFlags;
        if (i === 0 && firstFlags !== null) flags = firstFlags;
        track.samples.push({ size, dur, sync: !(flags & 0x10000) });
        chunk.bytes += size;
      }
      chunkOrder.push({ id, chunk: track.chunks.length });
      track.chunks.push(chunk);
    }
  }
}

// ---- lay out the new mdat ---------------------------------------------
const pieces = [];
let mdatLen = 0;
for (const { id, chunk } of chunkOrder) {
  const c = tracks[id].chunks[chunk];
  c.newRel = mdatLen;
  pieces.push(src.subarray(c.offset, c.offset + c.bytes));
  mdatLen += c.bytes;
}

// ---- rebuild moov -------------------------------------------------------
function fullbox(version, flags, body) {
  const h = Buffer.alloc(4); h.writeUInt8(version, 0); h.writeUIntBE(flags, 1, 3);
  return Buffer.concat([h, body]);
}
function u32s(arr) { const b = Buffer.alloc(arr.length * 4); arr.forEach((v, i) => b.writeUInt32BE(v, i * 4)); return b; }
function setDuration(box, value) { // mvhd / tkhd / mdhd, v0 or v1
  const p = box.payload, v = p[0];
  const off = box.type === "tkhd" ? (v === 1 ? 28 : 20) : (v === 1 ? 24 : 16);
  if (v === 1) p.writeBigUInt64BE(BigInt(value), off); else p.writeUInt32BE(value, off);
}
const timescaleOf = (box) => (box.payload[0] === 1 ? box.payload.readUInt32BE(20) : box.payload.readUInt32BE(12));

const mvhd = find(moov.children, "mvhd");
const movieScale = timescaleOf(mvhd);
let movieDur = 0;
const ftyp = find(top, "ftyp");
const ftypBytes = serialize(ftyp);

function buildMoov(mdatDataStart) {
  for (const trak of findAll(moov.children, "trak")) {
    const tkhd = find(trak.children, "tkhd");
    const id = tkhd.payload[0] === 1 ? tkhd.payload.readUInt32BE(20) : tkhd.payload.readUInt32BE(12);
    const t = tracks[id];
    const mdia = find(trak.children, "mdia");
    const mdhd = find(mdia.children, "mdhd");
    const scale = timescaleOf(mdhd);
    const total = t.samples.reduce((a, s) => a + s.dur, 0);
    setDuration(mdhd, total);
    const md = Math.round((total / scale) * movieScale);
    setDuration(tkhd, md);
    movieDur = Math.max(movieDur, md);

    const stbl = find(find(mdia.children, "minf").children, "stbl");
    const stsd = find(stbl.children, "stsd");
    // stts (run-length durations)
    const stts = [];
    for (const s of t.samples) {
      const last = stts[stts.length - 1];
      if (last && last[1] === s.dur) last[0]++; else stts.push([1, s.dur]);
    }
    const children = [stsd, leaf("stts", fullbox(0, 0, u32s([stts.length, ...stts.flat()])))];
    const syncs = t.samples.map((s, i) => (s.sync ? i + 1 : 0)).filter(Boolean);
    if (syncs.length < t.samples.length) children.push(leaf("stss", fullbox(0, 0, u32s([syncs.length, ...syncs]))));
    // stsc: one entry per run of equal chunk sizes
    const stsc = [];
    t.chunks.forEach((c, i) => {
      const last = stsc[stsc.length - 1];
      if (!last || last[1] !== c.count) stsc.push([i + 1, c.count, 1]);
    });
    children.push(leaf("stsc", fullbox(0, 0, u32s([stsc.length, ...stsc.flat()]))));
    children.push(leaf("stsz", fullbox(0, 0, u32s([0, t.samples.length, ...t.samples.map((s) => s.size)]))));
    children.push(leaf("stco", fullbox(0, 0, u32s([t.chunks.length, ...t.chunks.map((c) => mdatDataStart + c.newRel)]))));
    stbl.children = children;
  }
  setDuration(mvhd, movieDur);
  moov.children = moov.children.filter((b) => b.type !== "mvex");
  return serialize(moov);
}

// moov size does not depend on offsets, so build twice: once to measure, once for real
const moovLen = buildMoov(0).length;
const mdatHeader = Buffer.alloc(8);
mdatHeader.writeUInt32BE(mdatLen + 8, 0);
mdatHeader.write("mdat", 4, "latin1");
const moovBytes = buildMoov(ftypBytes.length + moovLen + 8);
if (moovBytes.length !== moovLen) throw new Error("moov size changed");

fs.writeFileSync(process.argv[3], Buffer.concat([ftypBytes, moovBytes, mdatHeader, ...pieces]));
for (const [id, t] of Object.entries(tracks)) {
  console.log(`track ${id}: ${t.samples.length} samples in ${t.chunks.length} chunks, ${t.samples.filter((s) => s.sync).length} sync`);
}
console.log(`duration ${(movieDur / movieScale).toFixed(2)}s, ${((ftypBytes.length + moovLen + 8 + mdatLen) / 1e6).toFixed(1)} MB`);
