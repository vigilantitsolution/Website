// full_split.js
// Splits ALL render functions out of page.tsx into separate tab components.
// page.tsx becomes a thin kernel: state + handlers + tab router only.

const fs = require('fs');
const path = require('path');

const pagePath = path.join(__dirname, '../app/page.tsx');
const tabsDir  = path.join(__dirname, '../app/tabs');
if (!fs.existsSync(tabsDir)) fs.mkdirSync(tabsDir, { recursive: true });

let content = fs.readFileSync(pagePath, 'utf8');
let lines   = content.split('\n');
console.log('Starting page.tsx lines:', lines.length);

// ── Find bounds of a named render function ──────────────────────────────────
function findFunctionBounds(nameStr) {
  let startLine = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('const ' + nameStr + ' = ()')) { startLine = i; break; }
  }
  if (startLine === -1) { console.warn('  NOT FOUND:', nameStr); return null; }

  let depth = 0, started = false, endLine = -1;
  for (let i = startLine; i < lines.length; i++) {
    depth += (lines[i].match(/\{/g)||[]).length - (lines[i].match(/\}/g)||[]).length;
    if (!started && (lines[i].match(/\{/g)||[]).length > 0) started = true;
    if (started && depth <= 0) { endLine = i; break; }
  }
  if (endLine === -1) { console.warn('  No end found for:', nameStr); return null; }
  console.log(' ', nameStr + ': L' + (startLine+1) + '-L' + (endLine+1) + ' (' + (endLine-startLine) + ' lines)');
  return { startLine, endLine };
}

// ── Icon imports shared across tabs ────────────────────────────────────────
const ICON_IMPORTS = `import { ShieldAlert, Terminal, Check, X, Server, Cpu, Globe, Lock, Briefcase, Smartphone, ChevronRight, LogOut, Compass, CheckCircle2, Minus, Plus, CreditCard, Save } from 'lucide-react';`;

// ── Write a tab component file ──────────────────────────────────────────────
function writeTabFile(filename, componentName, extraImports, propsDestructure, bodyLines) {
  const fileLines = [
    "'use client';",
    "import React from 'react';",
    ICON_IMPORTS,
    ...extraImports,
    "",
    "// Auto-extracted from page.tsx — enterprise component split",
    "export default function " + componentName + "(p: any) {",
    "  const {",
    ...propsDestructure.map(l => '    ' + l),
    "  } = p;",
    "",
    "  return (",
    ...bodyLines,
    "  );",
    "}",
    "",
  ];
  const outPath = path.join(tabsDir, filename);
  fs.writeFileSync(outPath, fileLines.join('\n'), 'utf8');
  console.log('  Written:', filename, '(' + fileLines.length + ' lines)');
}

// ── Extract function body lines (between outer { and }) ─────────────────────
function extractBody(bounds) {
  return lines.slice(bounds.startLine + 1, bounds.endLine);
}

// ══════════════════════════════════════════════════════════════════════════════
// 1. Extract renderBlog (includes inner renderRichContent)
// ══════════════════════════════════════════════════════════════════════════════
console.log('\n[1] renderBlog');
const blogB = findFunctionBounds('renderBlog');
if (blogB) {
  writeTabFile('BlogTab.tsx', 'BlogTab',
    ["import { GeneratedLayout } from '@/lib/gemini';",
     "import { renderComponent, FuturisticImage } from '@/lib/templateEngine';"],
    ["layout, selectedBlogId, setSelectedBlogId,"],
    extractBody(blogB)
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// 2. Extract renderSolutions
// ══════════════════════════════════════════════════════════════════════════════
console.log('\n[2] renderSolutions');
const solB = findFunctionBounds('renderSolutions');
if (solB) {
  writeTabFile('SolutionsTab.tsx', 'SolutionsTab',
    ["import { ZONES_DATA, ZoneDefinition } from '@/lib/zonesData';"],
    ["solutionsCategory, setSolutionsCategory,",
     "selectedZoneDetail, setSelectedZoneDetail,"],
    extractBody(solB)
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// 3. Extract renderDemo
// ══════════════════════════════════════════════════════════════════════════════
console.log('\n[3] renderDemo');
const demoB = findFunctionBounds('renderDemo');
if (demoB) {
  writeTabFile('DemoTab.tsx', 'DemoTab',
    ["import { signInWithGoogle } from '@/lib/supabase';"],
    ["terminalUser, setTerminalUser,",
     "terminalPass, setTerminalPass,",
     "terminalError, setTerminalError,",
     "terminalSuccess, setTerminalSuccess,",
     "isRegistering, setIsRegistering,",
     "registerName, setRegisterName,",
     "registerCompany, setRegisterCompany,",
     "registerPhone, setRegisterPhone,",
     "handleTerminalLogin, handleTerminalRegister,"],
    extractBody(demoB)
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// 4. Extract renderAboutUs
// ══════════════════════════════════════════════════════════════════════════════
console.log('\n[4] renderAboutUs');
const aboutB = findFunctionBounds('renderAboutUs');
if (aboutB) {
  writeTabFile('AboutTab.tsx', 'AboutTab',
    ["import { GeneratedLayout } from '@/lib/gemini';",
     "import { renderComponent } from '@/lib/templateEngine';"],
    ["layout, authSession,"],
    extractBody(aboutB)
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// Replace extracted functions in page.tsx (bottom-up to preserve line numbers)
// ══════════════════════════════════════════════════════════════════════════════
console.log('\nReplacing in page.tsx (bottom-up)...');

const bounds = [
  { b: aboutB, funcName: 'renderAboutUs', compName: 'AboutTab' },
  { b: demoB,  funcName: 'renderDemo',    compName: 'DemoTab'  },
  { b: solB,   funcName: 'renderSolutions', compName: 'SolutionsTab' },
  { b: blogB,  funcName: 'renderBlog',    compName: 'BlogTab'  },
].filter(x => x.b).sort((a,b) => b.b.startLine - a.b.startLine); // bottom-up

for (const { b, funcName, compName } of bounds) {
  const stub = '  const ' + funcName + ' = () => <' + compName + ' p={appState} />;';
  lines.splice(b.startLine, b.endLine - b.startLine + 1, stub);
  console.log('  Replaced', funcName, '->', stub.trim());
}

// ══════════════════════════════════════════════════════════════════════════════
// Add new imports to page.tsx (after last existing import)
// ══════════════════════════════════════════════════════════════════════════════
let lastImport = 0;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].startsWith('import ')) lastImport = i;
}
const newImports = [
  "import BlogTab      from '@/app/tabs/BlogTab';",
  "import SolutionsTab from '@/app/tabs/SolutionsTab';",
  "import DemoTab      from '@/app/tabs/DemoTab';",
  "import AboutTab     from '@/app/tabs/AboutTab';",
];
lines.splice(lastImport + 1, 0, ...newImports);
console.log('\nAdded 4 new imports after line', lastImport + 1);

// ══════════════════════════════════════════════════════════════════════════════
// Update appState object to include handlers and additional state
// ══════════════════════════════════════════════════════════════════════════════
// Find the existing appState block and replace it with a comprehensive one
const appStateStart = lines.findIndex(l => l.includes('const appState = {'));
const appStateEnd   = lines.findIndex((l, i) => i > appStateStart && l.trim() === '};');

if (appStateStart > -1 && appStateEnd > -1) {
  const fullAppState = [
    '  // Kernel state object — passed to all tab components',
    '  const appState = {',
    '    // Layout',
    '    layout,',
    '    // Auth',
    '    authSession, setActiveTab,',
    '    // Demo/Auth tab',
    '    terminalUser, setTerminalUser, terminalPass, setTerminalPass,',
    '    terminalError, setTerminalError, terminalSuccess, setTerminalSuccess,',
    '    isRegistering, setIsRegistering,',
    '    registerName, setRegisterName, registerCompany, setRegisterCompany,',
    '    registerPhone, setRegisterPhone,',
    '    handleTerminalLogin, handleTerminalRegister,',
    '    // Solutions tab',
    '    solutionsCategory, setSolutionsCategory,',
    '    selectedZoneDetail, setSelectedZoneDetail,',
    '    // Blog tab',
    '    selectedBlogId, setSelectedBlogId,',
    '    // Client area tab',
    '    clientInvoices, clientSubscription,',
    '    adminSubscriptions, adminInvoices, adminAnalytics, tokenTransactions,',
    '    adminActiveTab, setAdminActiveTab,',
    '    manualInvEmail, setManualInvEmail, manualInvAmount, setManualInvAmount,',
    '    manualInvDesc, setManualInvDesc,',
    '    stripePub, setStripePub, stripeSecret, setStripeSecret,',
    '    stripeWebhook, setStripeWebhook,',
    '    crmLeads, clientCpu, clientRam, clientPing,',
    '    clientTickets, setClientTickets, clientFeatures, setClientFeatures,',
    '    featureRequestText, setFeatureRequestText,',
    '    ticketSubject, setTicketSubject, ticketPriority, setTicketPriority,',
    '    ticketDesc, setTicketDesc,',
    '    signOut, saveSystemSetting, saveCrmLead,',
    '    // Price plan tab',
    '    priceType, setPriceType, cloudCycle, setCloudCycle,',
    '    selectedZones, setSelectedZones, deviceTerminals, setDeviceTerminals,',
    '    deviceScanners, setDeviceScanners, deviceTablets, setDeviceTablets,',
    '    customTokens, setCustomTokens, checkoutModal, setCheckoutModal,',
    '    checkoutName, setCheckoutName, checkoutEmail, setCheckoutEmail,',
    '    checkoutCompany, setCheckoutCompany, checkoutPhone, setCheckoutPhone,',
    '    checkoutEmployees, setCheckoutEmployees, checkoutAddress, setCheckoutAddress,',
    '    calculatePrice, ZONES_DATA,',
    '  };',
  ];
  lines.splice(appStateStart, appStateEnd - appStateStart + 1, ...fullAppState);
  console.log('Updated appState block at line', appStateStart + 1);
}

// ══════════════════════════════════════════════════════════════════════════════
// Write final page.tsx
// ══════════════════════════════════════════════════════════════════════════════
fs.writeFileSync(pagePath, lines.join('\n'), 'utf8');
console.log('\nFinal page.tsx:', lines.length, 'lines');
console.log('Done! Tab files in app/tabs/:');
fs.readdirSync(tabsDir).forEach(f => {
  const size = fs.statSync(path.join(tabsDir, f)).size;
  console.log('  ', f, '-', Math.round(size/1024) + 'KB');
});
