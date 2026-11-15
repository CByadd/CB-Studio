const { spawn } = require('child_process');
const http = require('http');
const path = require('path');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.resolve(__dirname, '../public/audit-screenshots/after');

async function main() {
  const port = 9223;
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
          // Set viewport to 1440x900
          await send('Emulation.setDeviceMetricsOverride', {
            width: 1440,
            height: 900,
            deviceScaleFactor: 1,
            mobile: false,
          });

          // Wait 1.5s for load
          await new Promise((r) => setTimeout(r, 1500));

          // 1. Capture Top Screenshot
          const topShot = await send('Page.captureScreenshot', { format: 'png' });
          fs.writeFileSync(path.join(outDir, 'home-1440.png'), Buffer.from(topShot.data, 'base64'));
          console.log('✓ Captured home-1440.png (at top, new logo & framed model)');

          // 2. Scroll window down 350px to trigger liquid glass navbar
          await send('Runtime.evaluate', {
            expression: 'window.scrollTo(0, 350); window.dispatchEvent(new Event("scroll"));',
          });

          // Wait 500ms for smooth transition
          await new Promise((r) => setTimeout(r, 600));

          // 3. Capture Scrolled Screenshot
          const scrolledShot = await send('Page.captureScreenshot', { format: 'png' });
          fs.writeFileSync(path.join(outDir, 'navbar-liquid-glass-scrolled.png'), Buffer.from(scrolledShot.data, 'base64'));
          console.log('✓ Captured navbar-liquid-glass-scrolled.png (scrolled 350px)');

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
