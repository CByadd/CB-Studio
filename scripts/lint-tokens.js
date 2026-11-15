#!/usr/bin/env node

/**
 * CB STUDIO Token Linter
 * Ensures ZERO hardcoded hex/rgb/hsl color literals exist outside src/styles/tokens.css.
 */

const fs = require('fs');
const path = require('path');

const allowedFiles = [
  path.normalize('src/styles/tokens.css'),
  path.normalize('tokens.json'),
];

// Regex for hex, rgb, rgba, hsl literals
const hexRegex = /#([0-9a-fA-F]{3,8})\b/g;
const rgbRegex = /rgba?\([^)]+\)/g;
const hslRegex = /hsla?\([^)]+\)/g;

function walk(dir, filelist = []) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) {
      if (!p.includes('.next') && !p.includes('node_modules')) walk(p, filelist);
    } else if (p.endsWith('.tsx') || p.endsWith('.ts') || p.endsWith('.css')) {
      filelist.push(p);
    }
  }
  return filelist;
}

const targetFiles = walk('src').filter((f) => {
  const norm = path.normalize(f);
  return !allowedFiles.some((allowed) => norm.endsWith(allowed));
});

let violations = [];

for (const file of targetFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');

  lines.forEach((line, lineIdx) => {
    // Ignore pure comments or data URLs if any
    if (line.trim().startsWith('//') || line.trim().startsWith('/*')) return;

    let match;
    while ((match = hexRegex.exec(line)) !== null) {
      violations.push({
        file,
        line: lineIdx + 1,
        match: match[0],
        context: line.trim(),
      });
    }

    while ((match = rgbRegex.exec(line)) !== null) {
      violations.push({
        file,
        line: lineIdx + 1,
        match: match[0],
        context: line.trim(),
      });
    }

    while ((match = hslRegex.exec(line)) !== null) {
      violations.push({
        file,
        line: lineIdx + 1,
        match: match[0],
        context: line.trim(),
      });
    }
  });
}

if (violations.length > 0) {
  console.error(`\n❌ TOKEN LINT FAILURE: Found ${violations.length} hardcoded color literal(s) outside tokens.css:`);
  violations.forEach((v) => {
    console.error(`  ${v.file}:${v.line} -> "${v.match}" in: ${v.context}`);
  });
  console.error('\nEvery color must be referenced via CSS tokens or semantic Tailwind classes.\n');
  process.exit(1);
} else {
  console.log('\n✅ TOKEN LINT PASSED: Zero hardcoded color literals found outside tokens.css!\n');
  process.exit(0);
}
