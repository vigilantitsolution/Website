// extract_client_area.js
// Splits the two largest render functions out of page.tsx into separate
// component files so Turbopack can compile each file individually,
// fixing the "memory allocation of 7340032 bytes failed" crash.

const fs = require('fs');
const path = require('path');

const pagePath = path.join(__dirname, '../app/page.tsx');
const tabsDir = path.join(__dirname, '../app/tabs');

if (!fs.existsSync(tabsDir)) fs.mkdirSync(tabsDir, { recursive: true });

const content = fs.readFileSync(pagePath, 'utf8');
const lines = content.split('\n');
console.log('Total lines in page.tsx:', lines.length);

// ── Helper: find start/end of a named render function ──────────────────────
function findFunctionBounds(name) {
  let startLine = -1, endLine = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('const ' + name + ' = ()')) { startLine = i; break; }
  }
  if (startLine === -1) { console.error('Not found:', name); return null; }

  let depth = 0, started = false;
  for (let i = startLine; i < lines.length; i++) {
    const opens  = (lines[i].match(/\{/g) || []).length;
    const closes = (lines[i].match(/\}/g) || []).length;
    depth += opens - closes;
    if (!started && opens > 0) started = true;
    if (started && depth <= 0) { endLine = i; break; }
  }
  return { startLine, endLine };
}

// ── Extract a function and write to a tab file ──────────────────────────────
function extractFunction(funcName, outputFileName, componentName) {
  const bounds = findFunctionBounds(funcName);
  if (!bounds) return null;

  const { startLine, endLine } = bounds;
  console.log(funcName + ': lines ' + (startLine+1) + '-' + (endLine+1) + ' = ' + (endLine-startLine) + ' lines');

  // Get function body (exclude the opening "const X = () => {" and closing "};")
  const bodyLines = lines.slice(startLine + 1, endLine);

  const iconImports = `import { ShieldAlert, Terminal, Check, X, Server, Cpu, Globe, Lock, Briefcase, Smartphone, ChevronRight, LogOut, Compass, CheckCircle2, Minus, Plus, CreditCard, Save } from 'lucide-react';`;

  const fileContent = [
    "'use client';",
    "import React from 'react';",
    iconImports,
    "",
    "// Auto-extracted from page.tsx to reduce file size (Turbopack memory fix)",
    "export default function " + componentName + "(p: any) {",
    "  // All state is passed in as a single props object",
    "  const {",
    "    authSession, setActiveTab, clientInvoices, clientSubscription,",
    "    adminSubscriptions, adminInvoices, adminAnalytics, tokenTransactions,",
    "    adminActiveTab, setAdminActiveTab, isRegistering, setIsRegistering,",
    "    manualInvEmail, setManualInvEmail, manualInvAmount, setManualInvAmount,",
    "    manualInvDesc, setManualInvDesc,",
    "    stripePub, setStripePub, stripeSecret, setStripeSecret,",
    "    stripeWebhook, setStripeWebhook,",
    "    crmLeads, clientCpu, clientRam, clientPing,",
    "    clientTickets, setClientTickets, clientFeatures, setClientFeatures,",
    "    featureRequestText, setFeatureRequestText,",
    "    ticketSubject, setTicketSubject, ticketPriority, setTicketPriority,",
    "    ticketDesc, setTicketDesc,",
    "    signOut, saveSystemSetting, saveCrmLead,",
    "    // PricePlan state",
    "    priceType, setPriceType, cloudCycle, setCloudCycle,",
    "    selectedZones, setSelectedZones, deviceTerminals, setDeviceTerminals,",
    "    deviceScanners, setDeviceScanners, deviceTablets, setDeviceTablets,",
    "    customTokens, setCustomTokens, checkoutModal, setCheckoutModal,",
    "    checkoutName, setCheckoutName, checkoutEmail, setCheckoutEmail,",
    "    checkoutCompany, setCheckoutCompany, checkoutPhone, setCheckoutPhone,",
    "    checkoutEmployees, setCheckoutEmployees, checkoutAddress, setCheckoutAddress,",
    "    calculatePrice, ZONES_DATA,",
    "  } = p;",
    "",
    "  return (",
    ...bodyLines,
    "  );",
    "}",
    "",
  ].join('\n');

  const outPath = path.join(tabsDir, outputFileName);
  fs.writeFileSync(outPath, fileContent, 'utf8');
  console.log('Written:', outPath, '(' + fileContent.split('\n').length + ' lines)');

  return { startLine, endLine };
}

// ── Extract both large functions ────────────────────────────────────────────
const caB = extractFunction('renderClientArea', 'ClientAreaTab.tsx', 'ClientAreaTab');
const ppB = extractFunction('renderPricePlan',  'PricePlanTab.tsx',  'PricePlanTab');

// ── Now replace in page.tsx ─────────────────────────────────────────────────
// We need to replace function bodies with import + thin wrapper calls.
// Process from BOTTOM to TOP so line numbers don't shift.

const newLines = [...lines];

function replaceFunctionBody(bounds, funcName, importedName) {
  if (!bounds) return;
  const { startLine, endLine } = bounds;
  // Replace entire function with a thin call wrapper
  const replacement = [
    '  const ' + funcName + ' = () => <' + importedName + ' p={appState} />;',
  ];
  newLines.splice(startLine, endLine - startLine + 1, ...replacement);
  console.log('Replaced ' + funcName + ' in page.tsx (' + (endLine - startLine + 1) + ' lines → 1 line)');
}

// Must replace bottom-up (renderClientArea is below renderPricePlan)
replaceFunctionBody(caB, 'renderClientArea', 'ClientAreaTab');
replaceFunctionBody(ppB, 'renderPricePlan', 'PricePlanTab');

// ── Add imports at the top (after "use client") ─────────────────────────────
const importLines = [
  "import ClientAreaTab from '@/app/tabs/ClientAreaTab';",
  "import PricePlanTab from '@/app/tabs/PricePlanTab';",
];
// Find the last existing import line
let lastImport = 0;
for (let i = 0; i < newLines.length; i++) {
  if (newLines[i].startsWith('import ')) lastImport = i;
}
newLines.splice(lastImport + 1, 0, ...importLines);
console.log('Added imports after line', lastImport + 1);

// ── Add appState object before the first renderXxx call ─────────────────────
// Find where state declarations end (before first "const render")
let appStateInsertLine = -1;
for (let i = 0; i < newLines.length; i++) {
  if (newLines[i].includes('const renderBlog = ()')) {
    appStateInsertLine = i;
    break;
  }
}

if (appStateInsertLine > 0) {
  const appStateBlock = [
    '  // Aggregated state object passed to extracted tab components',
    '  const appState = {',
    '    authSession, setActiveTab, clientInvoices, clientSubscription,',
    '    adminSubscriptions, adminInvoices, adminAnalytics, tokenTransactions,',
    '    adminActiveTab, setAdminActiveTab, isRegistering, setIsRegistering,',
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
    '    priceType, setPriceType, cloudCycle, setCloudCycle,',
    '    selectedZones, setSelectedZones, deviceTerminals, setDeviceTerminals,',
    '    deviceScanners, setDeviceScanners, deviceTablets, setDeviceTablets,',
    '    customTokens, setCustomTokens, checkoutModal, setCheckoutModal,',
    '    checkoutName, setCheckoutName, checkoutEmail, setCheckoutEmail,',
    '    checkoutCompany, setCheckoutCompany, checkoutPhone, setCheckoutPhone,',
    '    checkoutEmployees, setCheckoutEmployees, checkoutAddress, setCheckoutAddress,',
    '    calculatePrice, ZONES_DATA,',
    '  };',
    '',
  ];
  newLines.splice(appStateInsertLine, 0, ...appStateBlock);
  console.log('Inserted appState object before line', appStateInsertLine + 1);
}

// ── Write updated page.tsx ──────────────────────────────────────────────────
fs.writeFileSync(pagePath, newLines.join('\n'), 'utf8');
console.log('Updated page.tsx:', newLines.length, 'lines (was ' + lines.length + ')');
