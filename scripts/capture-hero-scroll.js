const { spawnSync } = require('child_process');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.resolve(__dirname, '../public/audit-screenshots/after');

// 1. Capture home at top (1440px)
const homeTop = path.join(outDir, 'home-1440.png');
console.log('Capturing home at top ->', homeTop);
spawnSync(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--window-size=1440,900',
  '--virtual-time-budget=2000',
  `--screenshot=${homeTop}`,
  'http://localhost:3000/',
]);
console.log('✓ Captured home-1440.png');

// 2. Capture mobile (390px) to ensure model not cut off on mobile either
const homeMobile = path.join(outDir, 'home-390.png');
console.log('Capturing mobile ->', homeMobile);
spawnSync(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--window-size=390,844',
  '--virtual-time-budget=2000',
  `--screenshot=${homeMobile}`,
  'http://localhost:3000/',
]);
console.log('✓ Captured home-390.png');
