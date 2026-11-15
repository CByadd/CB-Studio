const http = require('http');

http.get('http://localhost:3000', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const match = data.match(/href="(\/_next\/static\/chunks\/[^"]+\.css)"/);
    if (match) {
      http.get('http://localhost:3000' + match[1], (cres) => {
        let css = '';
        cres.on('data', c => css += c);
        cres.on('end', () => {
          console.log('Contains tokens.css:', css.includes('tokens.css'));
          console.log('Contains --primitive-ink:', css.includes('--primitive-ink'));
          console.log('Contains :root:', css.includes(':root'));
          
          const rootIdx = css.indexOf(':root');
          if (rootIdx !== -1) {
            console.log(':root slice:', css.slice(rootIdx, rootIdx + 400));
          } else {
            console.log('No :root in CSS!');
          }
        });
      });
    }
  });
});
