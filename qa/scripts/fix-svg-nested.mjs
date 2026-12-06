import fs from 'node:fs';

const a = JSON.parse(fs.readFileSync('qa/artifacts/baseline-components.json', 'utf8')).components.components;
const b = JSON.parse(fs.readFileSync('qa/artifacts/baseline-components-extra.json', 'utf8')).components;
const all = [...a, ...b];
const nested = all.filter((c) => c.axeViolations.some((v) => v.id === 'nested-interactive'));
console.log('Total nested-interactive components:', nested.length);

let svgFixed = 0;
let testsUpdated = 0;
const nonSvg = [];

for (const c of nested) {
  const file = `packages/core/src/${c.exportName}/${c.exportName}.tsx`;
  const src = fs.readFileSync(file, 'utf8');
  const next = src.replace(/(<svg\b[^>]*?)\brole="img"/gs, '$1role="group"');
  if (next !== src) {
    fs.writeFileSync(file, next, 'utf8');
    svgFixed++;
    const testFile = `packages/core/src/${c.exportName}/${c.exportName}.test.tsx`;
    if (fs.existsSync(testFile)) {
      const tSrc = fs.readFileSync(testFile, 'utf8');
      const tNext = tSrc
        .replace(/((?:get|query|find)(?:All)?ByRole\s*\(\s*)'img'/g, "$1'group'")
        .replace(/((?:get|query|find)(?:All)?ByRole\s*\(\s*)"img"/g, '$1"group"')
        .replace(/toHaveAttribute\('role',\s*'img'\)/g, "toHaveAttribute('role', 'group')")
        .replace(/toHaveAttribute\("role",\s*"img"\)/g, 'toHaveAttribute("role", "group")');
      if (tNext !== tSrc) {
        fs.writeFileSync(testFile, tNext, 'utf8');
        testsUpdated++;
      }
    }
  } else {
    nonSvg.push(c.exportName);
  }
}

console.log('Fixed SVG role="img" -> role="group":', svgFixed, '| Tests updated:', testsUpdated);
console.log('Non-SVG nested-interactive remaining:', nonSvg);
