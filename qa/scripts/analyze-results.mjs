import fs from 'node:fs';

const file = process.argv[2] ?? 'qa/artifacts/baseline-components.json';
const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
const data = raw.components;

console.log('=== SUMMARY ===');
console.log(JSON.stringify(data.summary, null, 2));

const byRule = {};
for (const c of data.components) {
  for (const v of c.axeViolations) {
    if (!byRule[v.id]) byRule[v.id] = { impact: v.impact, count: 0, components: [] };
    byRule[v.id].count++;
    byRule[v.id].components.push({
      id: c.id,
      exportName: c.exportName,
      nodes: v.nodes,
      sample: v.sampleTarget,
    });
  }
}

console.log('\n=== AXE RULES BREAKDOWN ===');
for (const [rule, info] of Object.entries(byRule).sort((a, b) => b[1].count - a[1].count)) {
  console.log(`\n[${rule}] (${info.impact}) — ${info.count} components:`);
  for (const c of info.components) {
    console.log(`  - ${c.exportName} (${c.nodes} nodes): ${JSON.stringify(c.sample)}`);
  }
}
