const fs = require("fs");
const path = require("path");

const pngPath = path.join(__dirname, "../public/images/cb-emblem.png");
const pngBuffer = fs.readFileSync(pngPath);

// Create ICO buffer embedding the PNG
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // icon type
header.writeUInt16LE(1, 4); // 1 image

const dirEntry = Buffer.alloc(16);
dirEntry.writeUInt8(0, 0); // width: 0 means 256 or dynamic
dirEntry.writeUInt8(0, 1); // height: 0 means 256 or dynamic
dirEntry.writeUInt8(0, 2); // colors
dirEntry.writeUInt8(0, 3); // reserved
dirEntry.writeUInt16LE(1, 4); // planes
dirEntry.writeUInt16LE(32, 6); // bpp
dirEntry.writeUInt32LE(pngBuffer.length, 8); // size
dirEntry.writeUInt32LE(22, 12); // offset (6 + 16 = 22)

const icoBuffer = Buffer.concat([header, dirEntry, pngBuffer]);

fs.writeFileSync(path.join(__dirname, "../src/app/favicon.ico"), icoBuffer);
fs.writeFileSync(path.join(__dirname, "../public/favicon.ico"), icoBuffer);

console.log("Successfully created favicon.ico embedding cb-emblem.png!");
