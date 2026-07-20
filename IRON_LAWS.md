# ⚔️ MIRACLE WEB BUILDER — IRON LAWS v1.0
*Immutable rules for any developer or AI agent working on this system*

---

## LAW 1 — NEVER DEPLOY THE BUILDER ITSELF
The Miracle Web Builder (`D:\Miracle Web Builder\`) is a **tool**.
The client website (`D:\Miracle Web Builder\vigilantitsolution.com\`) is the **product**.

✅ CORRECT: Build and deploy from `vigilantitsolution.com/`
❌ WRONG: Running `npm run build:static` from the builder root directory

---

## LAW 2 — ALWAYS INLINE CSS FOR SHARED HOSTING
Apache on cPanel/shared hosts blocks folders starting with `_` (underscore).
Next.js puts all CSS in `/_next/static/chunks/*.css` → Apache returns 404.

**Fix**: Always read the compiled CSS file and inject it as `<style>` directly into `<head>` of `index.html`.

```js
// In export-static.js — after build:
const cssContent = fs.readFileSync('out/_next/static/chunks/app.css', 'utf8');
htmlContent = htmlContent.replace('</head>', `<style>${cssContent}</style></head>`);
```

---

## LAW 3 — ALWAYS PATCH THE TURBOPACK RUNTIME
Next.js Turbopack builds a runtime JS file that contains `"/_next/"` hardcoded as the base URL for loading ALL JavaScript modules at runtime. Even if you rename the folder, the runtime fails.

**Critical patch** (must be applied to `turbopack-*.js` AFTER building):
```js
// Change the base URL from "/_next/" to "/"
content = content.split('"/_next/"').join('"/"');
// Change chunk paths from "static/chunks/" to "assets/chunks/"
content = content.split('"static/chunks/').join('"assets/chunks/');
```

**Also applies to**: `0v2ymsro3-w28.js` and any file containing `"/_next/"`.

---

## LAW 4 — NEVER USE PASV/EPSV FTP ON SHARED HOSTING
Most cPanel servers on shared hosting use a firewall that blocks high-numbered passive ports (49152-65535). `basic-ftp` uses PASV by default → connection hangs → timeout.

**Fix**: Use FTP PORT (active) mode, or use the ZIP download method instead.

**Working alternatives in order of reliability**:
1. ZIP download → manual cPanel File Manager upload ← **MOST RELIABLE**
2. FTP with PORT/active mode
3. Direct SFTP via cPanel File Manager API (if available)

---

## LAW 5 — RENAME `_next/` TO `assets/` IN ALL OUTPUTS
Apache blocks directories starting with `_`. The `_next/` folder must NEVER appear in the upload.

**Correct folder structure in `out/`**:
```
out/
  index.html       ← CSS inlined, all paths rewritten
  assets/          ← was _next/static/
    chunks/        ← JS bundles
    media/         ← fonts, images
    [hash]/        ← build manifests
  .htaccess        ← Apache SPA routing
  logo.png
  web images/
```

---

## LAW 6 — ALWAYS WRITE `.htaccess` IN THE OUTPUT
Without `.htaccess`, Apache serves 404 for all routes except the root.

**Minimum `.htaccess` for static SPA on cPanel**:
```apache
Options -Indexes
RewriteEngine On
RewriteBase /

<IfModule mod_headers.c>
  <FilesMatch "\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>

RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ /index.html [L]
```

---

## LAW 7 — NEVER STORE CREDENTIALS IN SOURCE CODE
All server credentials go in `.env.local` ONLY. Never commit to git.

```
FTP_HOST=advance.balancedserver.com
FTP_USER=builder@vigilantitsolution.com
FTP_PASSWORD=...
FTP_REMOTE_PATH=/home/vigilan1/public_html
```


### Supabase Credentials
```
NEXT_PUBLIC_SUPABASE_URL=https://ikdgdefpnvbwlqtkhzhc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=[REDACTED - store in .env.local]
SUPABASE_SERVICE_ROLE_KEY=[REDACTED - store in .env.local]
```

---

## LAW 8 — THE DEPLOY PIPELINE ORDER IS SACRED
This exact sequence MUST be followed every time:

```
1. Save layout.json → vigilantitsolution.com/lib/layout.json
2. npm run build (in vigilantitsolution.com/)
3. Copy .next/server/app/index.html → out/index.html
4. Inline CSS from _next/static/chunks/*.css into index.html
5. Copy _next/static/ → out/assets/
6. Rewrite all /_next/static/ → /assets/ in index.html
7. PATCH turbopack runtime: "/_next/" → "/" + "static/chunks/" → "assets/chunks/"
8. PATCH all JS: any remaining /_next/ → /assets/
9. Copy public/ → out/
10. Write .htaccess → out/.htaccess
11. ZIP out/* → vigilant-site.zip
12. Upload / provide for download
13. Verify: fetch domain → check HTTP 200
```

---

## LAW 9 — VPS DEPLOYS USE rsync + PM2
For VPS/private server deployments, NEVER upload file-by-file via SFTP.

```bash
# Build locally, then:
rsync -avz --delete ./out/ root@VPS_IP:/var/www/html/
ssh root@VPS_IP "pm2 restart all && pm2 save"
```

---

## LAW 10 — ALWAYS HARD-VERIFY AFTER DEPLOY
After every deployment:
1. Open the domain in Incognito browser
2. Open DevTools → Network tab
3. Verify: no red (failed) requests in `/assets/chunks/`
4. Verify: 3D canvas renders (Three.js working)
5. Verify: Navigation buttons respond (React hydrated)
6. Verify: Images load

**If ANY step fails → the deployment is NOT complete.**

---

## LAW 11  FRONT END AND BACK END ARE ALWAYS SHIPPED TOGETHER
*The CDO Law  Added after the deploy panel incident*

A feature that exists only in the backend does NOT exist.
A button that only appears in a scrollable side panel WILL be missed.

**Rules:**
- Every API change MUST have a corresponding visible UI change in the same commit
- Critical actions (SAVE, DEPLOY) must ALWAYS be visible in the **top bar**  never buried in scrollable panels
- If you fix a backend pipeline, also update the frontend to reflect the new capability
- If you add a state variable, also render it somewhere the user can see
- Never ship half a feature

**What was wrong:**
- Fixed the deploy API (backend) ?
- Left the deploy button buried at the top of a scrollable left panel ?
- User scrolled to ThemeMarketplace at bottom, deploy button was invisible ?

**The fix:**
- DEPLOY button is now permanently in the TOP BAR next to SAVE ?
- Always visible regardless of left panel scroll position ?
- Shows live build progress % right on the button ✅

---

## LAW 12 — React Context NEVER Directly in Server Components
`app/layout.tsx` is a Server Component. `SessionProvider`, `ThemeProvider`, Redux `<Provider>` all use `React.createContext()` internally → they CANNOT be imported directly into layout.tsx.

**Fix:** Create `app/providers.tsx` with `"use client"` at top. Import and use that wrapper in layout.tsx instead.

```tsx
// ✅ app/providers.tsx
"use client";
import { SessionProvider } from "next-auth/react";
export default function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}

// ✅ app/layout.tsx — stays Server Component
import Providers from "./providers";
// Use: <Providers>{children}</Providers>
// Never: <SessionProvider>... in layout.tsx
```

---

## LAW 13 — `<script>` Tags NEVER Inside React Component JSX
React ignores raw `<script>` and `<script dangerouslySetInnerHTML=...>` tags during client rendering.

**Fix:** Always use `import Script from "next/script"` with a strategy prop.
- `beforeInteractive` → consent init, critical config
- `afterInteractive` → Analytics, GTM, FB Pixel
- `lazyOnload` → non-critical third party widgets

---

## LAW 14 — Three.js / Canvas Libs Must Use `dynamic()` with `ssr: false`
`@react-three/fiber`, `three`, and anything touching `window`/`document` at import time crashes Next.js SSR.

```tsx
// ✅ Correct
import dynamic from "next/dynamic";
const GlbModelViewer = dynamic(() => import("@/components/GlbModelViewer"), { ssr: false });

// ❌ Wrong — crashes on server
import GlbModelViewer from "@/components/GlbModelViewer";
```

---

## LAW 15 — Python Packages: Always Use Project `.venv` Full Path
The `Miracle_Os_Master` venv is at `D:\Vigilant IT Solutions\Miracle_Os_Master\.venv` (path with spaces). Bare `pip install` hits the wrong Python.

```powershell
# ✅ Always
& "D:\Vigilant IT Solutions\Miracle_Os_Master\.venv\Scripts\pip.exe" install <package>
& "D:\Vigilant IT Solutions\Miracle_Os_Master\.venv\Scripts\python.exe" -c "import x; print('OK')"
```

---

## LAW 16 — Stripe Webhook Route Must Be in Firewall Whitelist
The backend VISITOR role firewall blocks all POST mutations without a JWT. Stripe webhooks arrive with no JWT → blocked by default.

Always add to `safe_paths` in `main.py`:
```python
"/api/wb/payments/webhook",  # Stripe calls this — no user token
```

---

Apache blocks directories starting with `_`. The `_next/` folder must NEVER appear in the upload.

**Correct folder structure in `out/`**:
```
out/
  index.html       ← CSS inlined, all paths rewritten
  assets/          ← was _next/static/
    chunks/        ← JS bundles
    media/         ← fonts, images
    [hash]/        ← build manifests
  .htaccess        ← Apache SPA routing
  logo.png
  web images/
```

---

## LAW 6 — ALWAYS WRITE `.htaccess` IN THE OUTPUT
Without `.htaccess`, Apache serves 404 for all routes except the root.

**Minimum `.htaccess` for static SPA on cPanel**:
```apache
Options -Indexes
RewriteEngine On
RewriteBase /

<IfModule mod_headers.c>
  <FilesMatch "\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>

RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ /index.html [L]
```

---

## LAW 7 — NEVER STORE CREDENTIALS IN SOURCE CODE
All server credentials go in `.env.local` ONLY. Never commit to git.

```
FTP_HOST=advance.balancedserver.com
FTP_USER=builder@vigilantitsolution.com
FTP_PASSWORD=...
FTP_REMOTE_PATH=/home/vigilan1/public_html
```


### Supabase Credentials
```
NEXT_PUBLIC_SUPABASE_URL=https://ikdgdefpnvbwlqtkhzhc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=[REDACTED - store in .env.local]
SUPABASE_SERVICE_ROLE_KEY=[REDACTED - store in .env.local]
```

---

## LAW 8 — THE DEPLOY PIPELINE ORDER IS SACRED
This exact sequence MUST be followed every time:

```
1. Save layout.json → vigilantitsolution.com/lib/layout.json
2. npm run build (in vigilantitsolution.com/)
3. Copy .next/server/app/index.html → out/index.html
4. Inline CSS from _next/static/chunks/*.css into index.html
5. Copy _next/static/ → out/assets/
6. Rewrite all /_next/static/ → /assets/ in index.html
7. PATCH turbopack runtime: "/_next/" → "/" + "static/chunks/" → "assets/chunks/"
8. PATCH all JS: any remaining /_next/ → /assets/
9. Copy public/ → out/
10. Write .htaccess → out/.htaccess
11. ZIP out/* → vigilant-site.zip
12. Upload / provide for download
13. Verify: fetch domain → check HTTP 200
```

---

## LAW 9 — VPS DEPLOYS USE rsync + PM2
For VPS/private server deployments, NEVER upload file-by-file via SFTP.

```bash
# Build locally, then:
rsync -avz --delete ./out/ root@VPS_IP:/var/www/html/
ssh root@VPS_IP "pm2 restart all && pm2 save"
```

---

## LAW 10 — ALWAYS HARD-VERIFY AFTER DEPLOY
After every deployment:
1. Open the domain in Incognito browser
2. Open DevTools → Network tab
3. Verify: no red (failed) requests in `/assets/chunks/`
4. Verify: 3D canvas renders (Three.js working)
5. Verify: Navigation buttons respond (React hydrated)
6. Verify: Images load

**If ANY step fails → the deployment is NOT complete.**

---

## LAW 11  FRONT END AND BACK END ARE ALWAYS SHIPPED TOGETHER
*The CDO Law  Added after the deploy panel incident*

A feature that exists only in the backend does NOT exist.
A button that only appears in a scrollable side panel WILL be missed.

**Rules:**
- Every API change MUST have a corresponding visible UI change in the same commit
- Critical actions (SAVE, DEPLOY) must ALWAYS be visible in the **top bar**  never buried in scrollable panels
- If you fix a backend pipeline, also update the frontend to reflect the new capability
- If you add a state variable, also render it somewhere the user can see
- Never ship half a feature

**What was wrong:**
- Fixed the deploy API (backend) ?
- Left the deploy button buried at the top of a scrollable left panel ?
- User scrolled to ThemeMarketplace at bottom, deploy button was invisible ?

**The fix:**
- DEPLOY button is now permanently in the TOP BAR next to SAVE ?
- Always visible regardless of left panel scroll position ?
- Shows live build progress % right on the button ✅

---

## LAW 12 — React Context NEVER Directly in Server Components
`app/layout.tsx` is a Server Component. `SessionProvider`, `ThemeProvider`, Redux `<Provider>` all use `React.createContext()` internally → they CANNOT be imported directly into layout.tsx.

**Fix:** Create `app/providers.tsx` with `"use client"` at top. Import and use that wrapper in layout.tsx instead.

```tsx
// ✅ app/providers.tsx
"use client";
import { SessionProvider } from "next-auth/react";
export default function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}

// ✅ app/layout.tsx — stays Server Component
import Providers from "./providers";
// Use: <Providers>{children}</Providers>
// Never: <SessionProvider>... in layout.tsx
```

---

## LAW 13 — `<script>` Tags NEVER Inside React Component JSX
React ignores raw `<script>` and `<script dangerouslySetInnerHTML=...>` tags during client rendering.

**Fix:** Always use `import Script from "next/script"` with a strategy prop.
- `beforeInteractive` → consent init, critical config
- `afterInteractive` → Analytics, GTM, FB Pixel
- `lazyOnload` → non-critical third party widgets

---

## LAW 14 — Three.js / Canvas Libs Must Use `dynamic()` with `ssr: false`
`@react-three/fiber`, `three`, and anything touching `window`/`document` at import time crashes Next.js SSR.

```tsx
// ✅ Correct
import dynamic from "next/dynamic";
const GlbModelViewer = dynamic(() => import("@/components/GlbModelViewer"), { ssr: false });

// ❌ Wrong — crashes on server
import GlbModelViewer from "@/components/GlbModelViewer";
```

---

## LAW 15 — Python Packages: Always Use Project `.venv` Full Path
The `Miracle_Os_Master` venv is at `D:\Vigilant IT Solutions\Miracle_Os_Master\.venv` (path with spaces). Bare `pip install` hits the wrong Python.

```powershell
# ✅ Always
& "D:\Vigilant IT Solutions\Miracle_Os_Master\.venv\Scripts\pip.exe" install <package>
& "D:\Vigilant IT Solutions\Miracle_Os_Master\.venv\Scripts\python.exe" -c "import x; print('OK')"
```

---

## LAW 16 — Stripe Webhook Route Must Be in Firewall Whitelist
The backend VISITOR role firewall blocks all POST mutations without a JWT. Stripe webhooks arrive with no JWT → blocked by default.

Always add to `safe_paths` in `main.py`:
```python
"/api/wb/payments/webhook",  # Stripe calls this — no user token
```

---

## LAW 17 — Atomic SQL for Credits, Never ORM Read-Modify-Write
Never `user.credits -= 1; db.commit()` under concurrent requests — race condition.

```python
# ✅ Atomic and safe
db.execute(text("UPDATE wb_users SET ai_credits_remaining = ai_credits_remaining - 1 WHERE id = :uid AND ai_credits_remaining > 0"), {"uid": user.id})
db.commit()
```

---

## LAW 18 — NEVER WRITE JSON WITH PowerShell `Set-Content -Encoding UTF8`

PowerShell's `Set-Content -Encoding UTF8` silently prepends a UTF-8 BOM (bytes `EF BB BF`).
This makes Next.js/Turbopack throw `Unable to make a module from invalid JSON` and kills the build.

**FORBIDDEN:**
```powershell
$obj | ConvertTo-Json | Set-Content $path -Encoding UTF8   # ❌ adds BOM
```

**CORRECT — always use .NET WriteAllText with explicit no-BOM encoding:**
```powershell
$json = $obj | ConvertTo-Json -Depth 20
[System.IO.File]::WriteAllText($path, $json, [System.Text.UTF8Encoding]::new($false))  # ✅
```

**Recovery if BOM was already written:**
```powershell
$bytes = [System.IO.File]::ReadAllBytes($path)
if ($bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) {
    [System.IO.File]::WriteAllBytes($path, $bytes[3..($bytes.Length-1)])
}
```

---

## LAW 19 — SYSTEM TABS ALWAYS WIN — NEVER OVERRIDE WITH layout.pages

The tabs `solutions`, `demo`, `pricing`, `about`, `client-area`, `blog` have dedicated
React components (`SolutionsTab`, `PricePlanTab`, etc.). These are the single source of truth.

**FORBIDDEN:** Storing page data in `layout.pages.pricing` (or any system tab key) — it will
block the real React component and render old inline UI.

**RULE in `page.tsx`:** The `SYSTEM_TAB_IDS` switch must come **BEFORE** any `hasCustomComponents`
check. System tabs are never overridable by layout data.

**RULE in `getHydratedLayout`:** Always wipe system-tab entries at init:
```ts
SYSTEM_TAB_IDS.forEach((tab) => { pages[tab] = null; });
```

This was Iron Law'd after discovering all 5 system tabs were silently blocked by old
`{type:"pricing_plans"}` etc. objects left in `layout.json` by the builder.
