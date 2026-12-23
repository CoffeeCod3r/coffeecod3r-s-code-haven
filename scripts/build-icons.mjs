// Generuje ikony marki (espresso + karmelowa filiżanka) do public/. Uruchom po zmianie ICON: node scripts/build-icons.mjs
import { Resvg } from "@resvg/resvg-js";
import { writeFileSync } from "node:fs";

const icon = (pad) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${pad ? 0 : 14}" fill="#14110f"/>
  <g transform="translate(32 32) scale(${pad ? 0.82 : 1}) translate(-32 -32)" fill="none" stroke="#c8773a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M25 19c-3-4 3-6 0-10M36 19c-3-4 3-6 0-10"/>
    <path d="M13 27h33v11a13 13 0 0 1-13 13h-7a13 13 0 0 1-13-13z" fill="#c8773a" fill-opacity=".25"/>
    <path d="M46 30h3a6 6 0 0 1 0 12h-4M11 57h38"/>
  </g>
</svg>`;
const png = (size, pad = false) => new Resvg(icon(pad), { fitTo: { mode: "width", value: size } }).render().asPng();

writeFileSync("public/favicon.svg", icon(false));
writeFileSync("public/apple-touch-icon.png", png(180, true));
writeFileSync("public/icon-192.png", png(192, true));
writeFileSync("public/icon-512.png", png(512, true));
// favicon.ico = kontener ICO z jednym PNG 32x32
const p = png(32);
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
head.writeUInt8(32, 6); head.writeUInt8(32, 7);
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
head.writeUInt32LE(p.length, 14); head.writeUInt32LE(22, 18);
writeFileSync("public/favicon.ico", Buffer.concat([head, p]));
console.log("ikony OK");
