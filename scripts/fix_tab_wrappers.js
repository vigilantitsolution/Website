// fix_tab_wrappers.js
// The extraction script incorrectly wrapped function bodies in "return (...)"
// This removes those spurious wrappers from all tab files.

const fs = require('fs');
const path = require('path');

const tabsDir = path.join(__dirname, '../app/tabs');
const files = fs.readdirSync(tabsDir).filter(f => f.endsWith('.tsx'));

for (const fileName of files) {
  const filePath = path.join(tabsDir, fileName);
  const lines = fs.readFileSync(filePath, 'utf8').split('\n');

  // Step 1: Find "  } = p;" — end of the props destructure block
  const destructureEnd = lines.findIndex(l => l.trim() === '} = p;');
  if (destructureEnd === -1) { console.log('SKIP (no destructure):', fileName); continue; }

  // Step 2: Find the spurious "  return (" within 3 lines of the destructure end
  let spuriousReturnIdx = -1;
  for (let i = destructureEnd + 1; i <= destructureEnd + 4 && i < lines.length; i++) {
    if (lines[i].trim() === 'return (') { spuriousReturnIdx = i; break; }
  }
  if (spuriousReturnIdx === -1) { console.log('SKIP (no spurious return):', fileName); continue; }

  // Step 3: Remove the spurious return( line
  const fixed = [...lines];
  fixed.splice(spuriousReturnIdx, 1);

  // Step 4: Remove the spurious closing ");" — it's the LAST ");" in the file
  // (The original function body's own closing ); comes before this one)
  let lastClosingIdx = -1;
  for (let i = fixed.length - 1; i >= 0; i--) {
    if (fixed[i].trim() === ');') { lastClosingIdx = i; break; }
  }

  // Verify a closing "}" exists after the ); we found (proves it's the outer spurious wrapper)
  if (lastClosingIdx !== -1) {
    const hasClosingBrace = fixed.slice(lastClosingIdx + 1).some(l => l.trim() === '}');
    if (hasClosingBrace) {
      fixed.splice(lastClosingIdx, 1);
      console.log('✓ Fixed:', fileName,
        '  (removed spurious return at line', spuriousReturnIdx + 1, ')');
    } else {
      console.log('WARNING: No } found after last ); in', fileName);
    }
  }

  fs.writeFileSync(filePath, fixed.join('\n'), 'utf8');
}

console.log('\nDone. All tab files corrected.');
