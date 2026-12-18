import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Embed the complete PDF rendering unchanged: no redrawing of plots or signatures.
const asset = (path) => readFileSync(new URL(path, import.meta.url));
const isSuvignya = process.argv[2] === 'suvignya';
const venture = isSuvignya ? 'suvignya' : 'maruthi';
const title = isSuvignya ? 'SUVIGNYA ENCLAVE' : 'MARUTHI TOWNSHIP';
const location = isSuvignya
  ? 'POTHEPALLE / ANKATPALLY GRAM PANCHAYAT / LUXETTIPET MANDAL'
  : 'LAXMIPUR GRAM PANCHAYAT / LUXETTIPET MANDAL / MANCHERIAL DISTRICT';
const reference = isSuvignya
  ? 'DRAFT TECHNICAL LAYOUT · T.L.P. NO. 07/2026/WRO/W'
  : 'FINAL TECHNICAL LAYOUT · T.L.P. NO. 249/2023/W';
const plan = asset(isSuvignya
  ? '../src/assets/images/venture-layouts/suvignya-original-signed-layout.png'
  : '../src/assets/images/venture-layouts/maruthi-supplied-layout.jpeg');
const mime = isSuvignya ? 'image/png' : 'image/jpeg';
const logo = asset('../src/assets/brand/sri-jaya-bhoomi-original.jpeg');
const planWidth = isSuvignya ? plan.readUInt32BE(16) : 1280;
const planHeight = isSuvignya ? plan.readUInt32BE(20) : 933;
const width = 2600;
const imageWidth = 2420;
const imageHeight = imageWidth * planHeight / planWidth;
const height = Math.ceil(460 + imageHeight);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#faf7eb"/>
  <path d="M36 520V36H690 M1910 ${height - 36}H2564V${height - 520}" fill="none" stroke="#d99b1c" stroke-width="24"/>
  <path d="M76 82V206" stroke="#b38a35" stroke-width="8"/>
  <text x="112" y="145" font-family="Arial, sans-serif" font-size="88" font-weight="700" fill="#a56b1b">${title}</text>
  <text x="114" y="215" font-family="Arial, sans-serif" font-size="27" font-weight="700" fill="#455c4b">${location}</text>
  <text x="114" y="260" font-family="Arial, sans-serif" font-size="25" font-weight="700" fill="#80612d">${reference}</text>
  <image x="2145" y="65" width="340" height="200" href="data:image/jpeg;base64,${logo.toString('base64')}"/>
  <path d="M90 295H2510" stroke="#b38a35" stroke-width="2"/>
  <text x="110" y="342" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="#234638">ORIGINAL SITE PLAN &amp; OFFICIAL SIGNATURES</text>
  <rect x="89" y="369" width="2422" height="${imageHeight + 2}" fill="white" stroke="#c4aa70" stroke-width="2"/>
  <image x="90" y="370" width="${imageWidth}" height="${imageHeight}" href="data:${mime};base64,${plan.toString('base64')}"/>
  <text x="110" y="${height - 35}" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="#455c4b">SRI JAYA BHOOMI INFRA DEVELOPERS</text>
</svg>`;
const output = new URL(`../src/assets/images/venture-layouts/${venture}-signed-presentation.svg`, import.meta.url);
writeFileSync(output, svg);
// Verify that the signed plan is embedded byte-for-byte, without altered labels.
const embedded = svg.match(/href="data:image\/(?:png|jpeg);base64,([^"]+)"/g).at(-1);
const decoded = Buffer.from(embedded.split(',')[1].slice(0, -1), 'base64');
if (!decoded.equals(plan)) throw new Error('Original layout preservation check failed');
console.log(`Created ${fileURLToPath(output)}; original layout bytes verified.`);
