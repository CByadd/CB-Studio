const http = require("http");

const visited = new Set();
const queue = ["/"];
const broken = [];

function fetchPage(urlPath) {
  return new Promise((resolve) => {
    http.get(`http://localhost:3000${urlPath}`, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        resolve({
          status: res.statusCode,
          body: data,
          contentType: res.headers["content-type"] || "",
        });
      });
    }).on("error", (err) => {
      resolve({ status: 500, error: err.message });
    });
  });
}

function extractLinks(html) {
  const links = new Set();
  const hrefRegex = /href="([^"#?]+)"/g;
  let match;
  while ((match = hrefRegex.exec(html)) !== null) {
    const href = match[1];
    if (href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/_next")) {
      links.add(href);
    }
  }
  return Array.from(links);
}

async function crawl() {
  console.log("=== CRAWLING INTERNAL SITE LINKS ===");

  while (queue.length > 0) {
    const current = queue.shift();
    if (visited.has(current)) continue;
    visited.add(current);

    const res = await fetchPage(current);
    if (res.status === 200) {
      console.log(`[OK 200] ${current}`);
      if (res.contentType.includes("text/html")) {
        const found = extractLinks(res.body);
        for (const link of found) {
          if (!visited.has(link) && !queue.includes(link)) {
            queue.push(link);
          }
        }
      }
    } else {
      console.error(`[BROKEN ${res.status}] ${current}`);
      broken.push({ url: current, status: res.status });
    }
  }

  console.log(`\nCrawl complete. Checked ${visited.size} internal URLs.`);
  if (broken.length === 0) {
    console.log("Zero broken links found!");
    process.exit(0);
  } else {
    console.error(`Found ${broken.length} broken links:`, broken);
    process.exit(1);
  }
}

crawl();
