const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

console.log("=== STARTING STATIC COMPILATION PROCESS ===");

// Step 1: Run Next.js production build
console.log("> Running Next.js build...");
try {
  execSync("npm run build", { stdio: "inherit" });
} catch (err) {
  console.error("Next.js build failed:", err);
  process.exit(1);
}

// Step 2: Set up output directory
const outDir = path.join(__dirname, "..", "out");
console.log(`> Cleaning and creating output directory: ${outDir}`);
if (fs.existsSync(outDir)) {
  fs.rmSync(outDir, { recursive: true, force: true });
}
fs.mkdirSync(outDir, { recursive: true });

// Helper to recursively copy directories
function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    try {
      const stat = fs.statSync(srcPath);
      if (entry.isDirectory() || stat.isDirectory()) {
        copyDir(srcPath, destPath);
      } else {
        fs.copyFileSync(srcPath, destPath);
      }
    } catch (e) {
      console.warn(`Skipping ${srcPath}: ${e.message}`);
    }
  }
}

// Step 3: Copy pre-rendered index.html
const preRenderedHtml = path.join(__dirname, "..", ".next", "server", "app", "index.html");
if (!fs.existsSync(preRenderedHtml)) {
  console.error("Error: Could not find pre-rendered index.html at:", preRenderedHtml);
  process.exit(1);
}
console.log("> Processing index.html...");
let htmlContent = fs.readFileSync(preRenderedHtml, "utf8");

// Step 4: Copy Next.js static chunks to /assets/ (no underscore — works on all Apache servers)
const nextStaticSrc = path.join(__dirname, "..", ".next", "static");
const assetsDest = path.join(outDir, "assets");
console.log("> Copying _next/static chunks to /assets/ (Apache-safe path)...");
copyDir(nextStaticSrc, assetsDest);
console.log("✓ Chunks copied to /assets/");

// Step 5: Inline the CSS directly into <head> (eliminates the CSS 404 entirely)
console.log("> Looking for compiled CSS to inline...");
const chunksDir = path.join(nextStaticSrc, "chunks");
let inlinedCss = "";
if (fs.existsSync(chunksDir)) {
  const cssFiles = fs.readdirSync(chunksDir).filter(f => f.endsWith(".css"));
  for (const cssFile of cssFiles) {
    const cssPath = path.join(chunksDir, cssFile);
    const cssContent = fs.readFileSync(cssPath, "utf8");
    inlinedCss += cssContent;
    console.log(`  ✓ Inlined: ${cssFile} (${(cssContent.length / 1024).toFixed(1)} KB)`);
  }
}

// Remove external CSS <link> tags for _next/static (we're inlining them)
htmlContent = htmlContent.replace(/<link rel="stylesheet" href="\/_next\/static\/[^"]*\.css"[^>]*>/g, "");
// Remove preload links for _next chunks
htmlContent = htmlContent.replace(/<link rel="preload" as="script"[^>]*href="\/_next\/[^"]*"[^>]*>/g, "");

// Inject inlined CSS into <head>
if (inlinedCss) {
  htmlContent = htmlContent.replace("</head>", `<style id="app-styles">${inlinedCss}</style></head>`);
  console.log(`✓ CSS inlined into <head> (total: ${(inlinedCss.length / 1024).toFixed(1)} KB)`);
}

// Step 6: Rewrite all /_next/static/ references to /assets/ in HTML + JS
console.log("> Rewriting /_next/static/ paths to /assets/ in HTML...");
htmlContent = htmlContent.replace(/\/_next\/static\//g, "/assets/");

// Also remove webpack runtime chunks (not needed for static)
htmlContent = htmlContent.replace(/<script[^>]*src="[^"]*\/assets\/chunks\/webpack[^"]*"[^>]*><\/script>/g, "");

fs.writeFileSync(path.join(outDir, "index.html"), htmlContent, "utf8");
console.log("✓ index.html saved.");

// Step 7: Copy public assets
console.log("> Copying public assets...");
const publicSrc = path.join(__dirname, "..", "public");
copyDir(publicSrc, outDir);
console.log("✓ Public assets copied.");

// Step 8: Patch ALL JS chunk files — two-pass strategy
console.log("> Patching JS chunk files for Apache-safe paths...");
const assetsChunksDir = path.join(assetsDest, "chunks");
if (fs.existsSync(assetsChunksDir)) {
  const jsFiles = fs.readdirSync(assetsChunksDir).filter(f => f.endsWith(".js"));
  for (const jsFile of jsFiles) {
    const jsPath = path.join(assetsChunksDir, jsFile);
    let jsContent = fs.readFileSync(jsPath, "utf8");
    let patched = false;

    // PASS 1: Turbopack runtime — has "/_next/" as base URL + "static/chunks/" as chunk paths
    // We change base to "/" and chunk prefix to "assets/chunks/"
    if (jsContent.includes('"/_next/"') || jsContent.includes("'/_next/'")) {
      jsContent = jsContent.replace(/"\/\_next\/"/g, '"/"');
      jsContent = jsContent.replace(/'\/\_next\/'/g, "'/'");
      jsContent = jsContent.replace(/"static\/chunks\//g, '"assets/chunks/');
      jsContent = jsContent.replace(/'static\/chunks\//g, "'assets/chunks/");
      jsContent = jsContent.replace(/"static\/media\//g, '"assets/media/');
      patched = true;
      console.log(`  ✓ Patched turbopack runtime: ${jsFile}`);
    }

    // PASS 2: Any remaining /_next/static/ full path references
    if (jsContent.includes("/_next/static/")) {
      jsContent = jsContent.replace(/\/_next\/static\//g, "/assets/");
      patched = true;
    }

    // PASS 3: Any /_next/ references still remaining
    if (jsContent.includes("/_next/")) {
      jsContent = jsContent.replace(/\/_next\//g, "/assets/");
      patched = true;
    }

    if (patched) {
      fs.writeFileSync(jsPath, jsContent, "utf8");
      if (!jsFile.startsWith("turbopack")) console.log(`  ✓ Patched: ${jsFile}`);
    }
  }
}

// Also patch the manifest files in assets/[hash]/ folder
const assetsHashDirs = fs.readdirSync(assetsDest).filter(d => {
  try { return fs.statSync(path.join(assetsDest, d)).isDirectory() && d !== "chunks" && d !== "media"; }
  catch(e) { return false; }
});
for (const hashDir of assetsHashDirs) {
  const manifestDir = path.join(assetsDest, hashDir);
  const manifestFiles = fs.readdirSync(manifestDir).filter(f => f.endsWith(".js"));
  for (const mf of manifestFiles) {
    const mfPath = path.join(manifestDir, mf);
    let content = fs.readFileSync(mfPath, "utf8");
    if (content.includes("/_next/") || content.includes('"static/')) {
      content = content.replace(/\/_next\/static\//g, "/assets/");
      content = content.replace(/\/_next\//g, "/assets/");
      fs.writeFileSync(mfPath, content, "utf8");
      console.log(`  ✓ Patched manifest: ${mf}`);
    }
  }
}

// Step 9: Write .htaccess for Apache
const htaccess = `Options -Indexes
RewriteEngine On
RewriteBase /

# Serve static assets with long cache
<IfModule mod_headers.c>
  <FilesMatch "\\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|otf|eot|webp)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>

# SPA fallback: serve index.html for any missing route
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ /index.html [L]
`;
fs.writeFileSync(path.join(outDir, ".htaccess"), htaccess, "utf8");
console.log("✓ .htaccess written.");

console.log("=================================================");
console.log("✓ STATIC SITE COMPILED SUCCESSFULLY!");
console.log(`✓ Files are in: ${outDir}`);
console.log("✓ CSS is inlined — no /_next/ folder needed on server!");
console.log("=================================================");
