const http = require("http");

const routesToTest = [
  { path: "/", expectStatus: 200, checks: ["<title>", "schema.org", "cb-studio-one.vercel.app"] },
  { path: "/robots.txt", expectStatus: 200, checks: ["User-Agent: *", "Googlebot", "sitemap.xml"] },
  { path: "/sitemap.xml", expectStatus: 200, checks: ["<urlset", "<loc>https://cb-studio-one.vercel.app/services/ai-llm-engineering</loc>"] },
  { path: "/feed.xml", expectStatus: 200, checks: ["<rss", "<channel>", "deterministic-eval-llm-pipelines"] },
  { path: "/llms.txt", expectStatus: 200, checks: ["CB STUDIO", "deterministic RAG", "/services/"] },
  { path: "/llms-full.txt", expectStatus: 200, checks: ["CB STUDIO", "Canonical Host"] },
  { path: "/about", expectStatus: 200, checks: ["AboutPage", "BreadcrumbList"] },
  { path: "/capabilities", expectStatus: 200, checks: ["Capabilities", "Service", "BreadcrumbList"] },
  { path: "/products", expectStatus: 200, checks: ["SoftwareApplication", "cb-knowledge"] },
  { path: "/projects", expectStatus: 200, checks: ["Projects", "CreativeWork"] },
  { path: "/insights", expectStatus: 200, checks: ["Insights", "Blog"] },
  { path: "/knowledge", expectStatus: 200, checks: ["FAQPage", "INVARIANT // 01"] },
  { path: "/contact", expectStatus: 200, checks: ["ContactPage", "Contact &amp; Engineering Inquiries"] },
  { path: "/services/ai-llm-engineering", expectStatus: 200, checks: ["AI &amp; LLM Application Engineering", "Grammar-Guided Decoding", "DISCIPLINE"] },
  { path: "/services/rag-development", expectStatus: 200, checks: ["Enterprise Retrieval-Augmented Generation", "Reciprocal Rank Fusion", "DISCIPLINE"] },
  { path: "/products/cb-knowledge", expectStatus: 200, checks: ["CB Knowledge", "Hierarchical Hybrid Search", "SoftwareApplication"] },
  { path: "/products/cb-automate", expectStatus: 200, checks: ["CB Automate", "Durable Async State Machines", "SoftwareApplication"] },
  { path: "/projects/aegis-rag-system", expectStatus: 200, checks: ["High-Throughput Hybrid RAG Engine", "CreativeWork", "ARCHITECTURAL RETROSPECTIVE"] },
  { path: "/insights/deterministic-eval-llm-pipelines", expectStatus: 200, checks: ["Deterministic Evaluation", "TechArticle", "Pydantic schemas"] },
  { path: "/some-fake-url-for-404-testing", expectStatus: 404, checks: ["HTTP 404 // ROUTE DISCONNECTED", "RETURN TO ROOT"] },
];

function fetchRoute(path) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:3000${path}`, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data,
        });
      });
    }).on("error", (err) => reject(err));
  });
}

async function runTests() {
  console.log("=== CB STUDIO TECHNICAL SEO & ROUTE VALIDATION ===");
  let passed = 0;
  let failed = 0;

  for (const test of routesToTest) {
    try {
      const res = await fetchRoute(test.path);
      const statusOk = res.statusCode === test.expectStatus;
      const missingChecks = test.checks.filter((c) => !res.body.includes(c));

      if (statusOk && missingChecks.length === 0) {
        console.log(`[PASS] ${test.path} -> ${res.statusCode} (${res.headers["content-type"] || "unknown"})`);
        passed++;
      } else {
        console.error(`[FAIL] ${test.path}`);
        if (!statusOk) console.error(`  Expected status ${test.expectStatus}, got ${res.statusCode}`);
        if (missingChecks.length > 0) console.error(`  Missing strings: ${JSON.stringify(missingChecks)}`);
        failed++;
      }
    } catch (err) {
      console.error(`[ERROR] ${test.path}: ${err.message}`);
      failed++;
    }
  }

  console.log(`\nResults: ${passed} passed, ${failed} failed out of ${routesToTest.length} tests.`);
  process.exit(failed > 0 ? 1 : 0);
}

runTests();
