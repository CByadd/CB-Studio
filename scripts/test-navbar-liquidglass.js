const { spawn } = require('child_process');
const http = require('http');
const path = require('path');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.resolve(__dirname, '../public/audit-screenshots/after');

async function main() {
  const port = 9225;
  const chromeProcess = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    `--remote-debugging-port=${port}`,
    'http://localhost:3000/',
  ]);

  // Wait for CDP port to be open
  await new Promise((r) => setTimeout(r, 2000));

  http.get(`http://127.0.0.1:${port}/json`, (res) => {
    let data = '';
    res.on('data', (c) => (data += c));
    res.on('end', async () => {
      try {
        const list = JSON.parse(data);
        const target = list.find((t) => t.type === 'page');
        if (!target || !target.webSocketDebuggerUrl) {
          console.error('No page target found');
          chromeProcess.kill();
          return;
        }

        const ws = new WebSocket(target.webSocketDebuggerUrl);

        let id = 1;
        const send = (method, params = {}) =>
          new Promise((resolve) => {
            const currentId = id++;
            const handler = (evt) => {
              const msg = JSON.parse(evt.data);
              if (msg.id === currentId) {
                ws.removeEventListener('message', handler);
                resolve(msg.result);
              }
            };
            ws.addEventListener('message', handler);
            ws.send(JSON.stringify({ id: currentId, method, params }));
          });

        ws.addEventListener('open', async () => {
          await send('Runtime.enable');
          await send('Emulation.setDeviceMetricsOverride', {
            width: 1440,
            height: 900,
            deviceScaleFactor: 1,
            mobile: false,
          });

          // Wait 2.5s for page and LiquidGlass to initialize
          await new Promise((r) => setTimeout(r, 2500));

          // 1. Top state
          const topShot = await send('Page.captureScreenshot', { format: 'png' });
          fs.writeFileSync(path.join(outDir, 'navbar-top.png'), Buffer.from(topShot.data, 'base64'));
          console.log('✓ Captured navbar-top.png');

          // 2. Scroll window down 350px (triggers floating pill morph)
          await send('Runtime.evaluate', {
            expression: 'window.scrollTo(0, 350); window.dispatchEvent(new Event("scroll"));',
          });

          // Wait 600ms for transition
          await new Promise((r) => setTimeout(r, 600));

          // Capture Scrolled Floating Pill
          const scrolledShot = await send('Page.captureScreenshot', { format: 'png' });
          fs.writeFileSync(path.join(outDir, 'navbar-floating-pill.png'), Buffer.from(scrolledShot.data, 'base64'));
          console.log('✓ Captured navbar-floating-pill.png');

          // 3. Scroll back to top 0px (triggers seamless morph back to docked top)
          await send('Runtime.evaluate', {
            expression: 'window.scrollTo(0, 0); window.dispatchEvent(new Event("scroll"));',
          });

          // Wait 600ms for transition
          await new Promise((r) => setTimeout(r, 600));

          const restoredShot = await send('Page.captureScreenshot', { format: 'png' });
          fs.writeFileSync(path.join(outDir, 'navbar-restored-top.png'), Buffer.from(restoredShot.data, 'base64'));
          console.log('✓ Captured navbar-restored-top.png');

          ws.close();
          chromeProcess.kill();
          process.exit(0);
        });
      } catch (err) {
        console.error('Error in CDP:', err);
        chromeProcess.kill();
        process.exit(1);
      }
    });
  }).on('error', (err) => {
    console.error('HTTP error connecting to CDP:', err);
    chromeProcess.kill();
    process.exit(1);
  });
}

main();
