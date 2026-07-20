const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'out');
const assetsDest = path.join(outDir, 'assets');
const assetsChunksDir = path.join(assetsDest, 'chunks');

console.log('=== Patching JS assets for Apache-safe paths ===');

if (!fs.existsSync(assetsChunksDir)) {
  console.error('ERROR: assets/chunks/ not found. Run build:static first.');
  process.exit(1);
}

// Patch all JS files in assets/chunks/
const jsFiles = fs.readdirSync(assetsChunksDir).filter(f => f.endsWith('.js'));
for (const jsFile of jsFiles) {
  const jsPath = path.join(assetsChunksDir, jsFile);
  let content = fs.readFileSync(jsPath, 'utf8');
  let patched = false;

  // CRITICAL: Turbopack runtime has "/_next/" as base URL variable
  // It builds URLs like: base + "static/chunks/file.js" = "/_next/static/chunks/file.js"
  // We change base to "/" and fix chunk paths to "assets/chunks/"
  const hasTurbopackBase = content.includes('"/_next/"') || content.includes("'/_next/'");
  if (hasTurbopackBase) {
    // Change the base URL variable from "/_next/" to "/"
    content = content.split('"/_next/"').join('"/"');
    content = content.split("'/_next/'").join("'/'");
    // Change chunk path prefix from "static/chunks/" to "assets/chunks/"
    content = content.split('"static/chunks/').join('"assets/chunks/');
    content = content.split("'static/chunks/").join("'assets/chunks/");
    // Change media path prefix
    content = content.split('"static/media/').join('"assets/media/');
    content = content.split("'static/media/").join("'assets/media/");
    patched = true;
    console.log('  [TURBOPACK] Patched base URL + chunk paths:', jsFile);
  }

  // Patch any remaining full /_next/static/ references
  if (content.includes('/_next/static/')) {
    content = content.split('/_next/static/').join('/assets/');
    patched = true;
  }

  // Patch any remaining /_next/ references
  if (content.includes('/_next/')) {
    content = content.split('/_next/').join('/assets/');
    patched = true;
  }

  if (patched) {
    fs.writeFileSync(jsPath, content, 'utf8');
    console.log('  [SAVED]', jsFile);
  } else {
    console.log('  [SKIP] No patches needed:', jsFile);
  }
}

// Patch manifest files in assets/[hash]/ subdirectories
const subdirs = fs.readdirSync(assetsDest).filter(d => {
  try {
    const stat = fs.statSync(path.join(assetsDest, d));
    return stat.isDirectory() && d !== 'chunks' && d !== 'media';
  } catch(e) { return false; }
});

for (const subdir of subdirs) {
  const manifestDir = path.join(assetsDest, subdir);
  const manifestFiles = fs.readdirSync(manifestDir).filter(f => f.endsWith('.js'));
  for (const mf of manifestFiles) {
    const mfPath = path.join(manifestDir, mf);
    let content = fs.readFileSync(mfPath, 'utf8');
    let patched = false;
    if (content.includes('/_next/static/')) {
      content = content.split('/_next/static/').join('/assets/');
      patched = true;
    }
    if (content.includes('/_next/')) {
      content = content.split('/_next/').join('/assets/');
      patched = true;
    }
    if (patched) {
      fs.writeFileSync(mfPath, content, 'utf8');
      console.log('  [MANIFEST] Patched:', mf);
    }
  }
}

console.log('');
console.log('=== Patch complete! ===');
