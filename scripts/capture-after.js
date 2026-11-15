const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.resolve(__dirname, '../public/audit-screenshots/after');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const routes = [
  { name: 'home', path: '/' },
  { name: 'about', path: '/about' },
  { name: 'capabilities', path: '/capabilities' },
  { name: 'products', path: '/products' },
  { name: 'projects', path: '/projects' },
  { name: 'insights', path: '/insights' },
  { name: 'contact', path: '/contact' },
  { name: 'design-system', path: '/design-system' },
];

const viewports = [
  { name: '1440', width: 1440, height: 900 },
  { name: '390', width: 390, height: 844 },
];

for (const route of routes) {
  for (const vp of viewports) {
    const filename = `${route.name}-${vp.name}.png`;
    const outputPath = path.join(outDir, filename);
    const url = `http://localhost:3000${route.path}`;

    console.log(`Capturing ${route.name} at ${vp.name}px -> ${filename}`);

    const args = [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      `--window-size=${vp.width},${vp.height}`,
      '--virtual-time-budget=2000',
      `--screenshot=${outputPath}`,
      url,
    ];

    const result = spawnSync(chromePath, args);
    if (result.error) {
      console.error(`Error capturing ${filename}:`, result.error);
    } else {
      console.log(`✓ Saved ${filename}`);
    }
  }
}

console.log('All after screenshots captured!');
