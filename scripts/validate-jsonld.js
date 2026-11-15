const http = require("http");

const routes = [
  "/",
  "/about",
  "/capabilities",
  "/products",
  "/projects",
  "/insights",
  "/knowledge",
  "/contact",
  "/services/ai-llm-engineering",
  "/products/cb-knowledge",
  "/projects/aegis-rag-system",
  "/insights/deterministic-eval-llm-pipelines",
];

function fetchRoute(path) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:3000${path}`, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => resolve(data));
    }).on("error", reject);
  });
}

async function run() {
  console.log("=== JSON-LD SCHEMA VALIDATION ===");
  let allValid = true;

  for (const r of routes) {
    const html = await fetchRoute(r);
    const regex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
    let match;
    let count = 0;

    console.log(`\nRoute: ${r}`);
    while ((match = regex.exec(html)) !== null) {
      count++;
      try {
        const parsed = JSON.parse(match[1]);
        const types = parsed["@graph"]
          ? parsed["@graph"].map((g) => g["@type"]).join(", ")
          : parsed["@type"];
        console.log(`  [Block ${count}] Valid JSON-LD: ${types}`);
      } catch (err) {
        console.error(`  [Block ${count}] FAILED JSON parse:`, err.message);
        allValid = false;
      }
    }

    if (count === 0) {
      console.warn(`  [WARN] No JSON-LD blocks found for ${r}`);
      allValid = false;
    }
  }

  console.log(`\nValidation complete. All valid: ${allValid}`);
  process.exit(allValid ? 0 : 1);
}

run();
