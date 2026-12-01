import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

interface ComponentSource {
  name: string;
  filePath: string;
  content: string;
}

const CORE_SRC_DIR = path.resolve(__dirname, '..');

function collectComponentSources(): ComponentSource[] {
  const entries = fs.readdirSync(CORE_SRC_DIR, { withFileTypes: true });
  const sources: ComponentSource[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }
    const candidate = path.join(CORE_SRC_DIR, entry.name, `${entry.name}.tsx`);
    if (fs.existsSync(candidate)) {
      sources.push({
        name: entry.name,
        filePath: candidate,
        content: fs.readFileSync(candidate, 'utf8'),
      });
    }
  }

  return sources.sort((a, b) => a.name.localeCompare(b.name));
}

describe('Text & Field Alignment Audit Guardrails (491 components)', () => {
  const components = collectComponentSources();

  it('audits all 491 core components', () => {
    expect(components.length).toBeGreaterThanOrEqual(491);
  });

  it('uses vector icons instead of raw Unicode dismiss glyphs (\\u00d7, \\u2715, \\u2716) inside span/button elements', () => {
    const violations: string[] = [];
    const rawGlyphPattern = /<(?:span|button)\b[^>]*>\s*[\u00d7\u2715\u2716]\s*<\/(?:span|button)>/g;

    for (const component of components) {
      if (rawGlyphPattern.test(component.content)) {
        violations.push(component.name);
      }
      rawGlyphPattern.lastIndex = 0;
    }

    expect(violations).toEqual([]);
  });

  it('pairs flex-1 text inputs with min-w-* to prevent narrow-viewport flex overflow', () => {
    const violations: string[] = [];
    const inputPattern = /<input\b[\s\S]*?\/>/g;

    for (const component of components) {
      let match: RegExpExecArray | null = inputPattern.exec(component.content);
      while (match !== null) {
        const tag = match[0];
        const isFlexOne = /\bflex-1\b/.test(tag);
        const hasMinWidth = /\bmin-w-/.test(tag);
        const isNonTextInput = /type=["'](?:checkbox|radio|range|color|file|hidden)["']/.test(tag);
        if (isFlexOne && !hasMinWidth && !isNonTextInput) {
          violations.push(component.name);
          break;
        }
        match = inputPattern.exec(component.content);
      }
      inputPattern.lastIndex = 0;
    }

    expect(violations).toEqual([]);
  });

  it('centers icon-only Remove/Dismiss/Delete/Clear buttons wrapping <X /> with items-center and justify-center', () => {
    const violations: string[] = [];
    const dismissButtonPattern =
      /<button\b([^>]*)aria-label=(?:["'`{][^"'`}]+(?:Remove|Dismiss|Delete|Clear)[^"'`}]*["'`}])([\s\S]*?)<\/button>/gi;

    for (const component of components) {
      let match: RegExpExecArray | null = dismissButtonPattern.exec(component.content);
      while (match !== null) {
        const fullButton = match[0];
        if (/<X\b/.test(fullButton)) {
          const openTagEnd = fullButton.indexOf('>');
          const openTag = openTagEnd === -1 ? fullButton : fullButton.slice(0, openTagEnd + 1);
          const hasCenter = /\bitems-center\b/.test(openTag) && /\bjustify-center\b/.test(openTag);
          if (!hasCenter) {
            violations.push(component.name);
            break;
          }
        }
        match = dismissButtonPattern.exec(component.content);
      }
      dismissButtonPattern.lastIndex = 0;
    }

    expect(violations).toEqual([]);
  });

  it('applies explicit vertical alignment on horizontal flex <label> elements', () => {
    const violations: string[] = [];
    const labelPattern = /<label\b[^>]*className=["'][^"']*\bflex\b[^"']*["'][^>]*>/g;

    for (const component of components) {
      let match: RegExpExecArray | null = labelPattern.exec(component.content);
      while (match !== null) {
        const tag = match[0];
        const isColumn = /\bflex-col\b/.test(tag);
        const hasAlign = /\bitems-(?:center|start|end|baseline|stretch)\b/.test(tag);
        if (!isColumn && !hasAlign) {
          violations.push(component.name);
          break;
        }
        match = labelPattern.exec(component.content);
      }
      labelPattern.lastIndex = 0;
    }

    expect(violations).toEqual([]);
  });

  it('normalizes native <select> elements and defines .prism-chip and .prism-input in refractor.css', () => {
    const cssPath = path.join(CORE_SRC_DIR, 'refractor.css');
    const css = fs.readFileSync(cssPath, 'utf8');

    expect(css).toContain('[class*="refractor-"] select:not([multiple]):not([size])');
    expect(css).toContain('appearance: none;');
    expect(css).toContain('display: inline-flex;');
    expect(css).toContain('::picker-icon');
    expect(css).toContain('--prism-select-chevron:');
    expect(css).toContain('.prism-chip {');
    expect(css).toContain('.prism-input {');
  });
});
