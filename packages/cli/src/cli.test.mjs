import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_REPO_ROOT,
  listComponentDirectories,
  loadComponentDoc,
  rewriteSwizzledImports,
  runCli,
  validateSafeOutputDir,
} from './cli.mjs';

const tempDirs = [];

function createTempDir() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'refractor-cli-test-'));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir && fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

describe('@refractor-ui/cli', () => {
  it('prints usage help for empty args, help, and --help', async () => {
    for (const args of [[], ['help'], ['--help'], ['-h']]) {
      const res = await runCli(args);
      expect(res.exitCode).toBe(0);
      expect(res.stdout).toContain('Refractor Optical Glass UI Kit CLI');
      expect(res.stdout).toContain('refractor swizzle <Name> --out <dir>');
    }
  });

  it('serves docs topics in standard, dense, and list modes and rejects unknown topics', async () => {
    const listRes = await runCli(['docs', '--list']);
    expect(listRes.exitCode).toBe(0);
    expect(listRes.stdout).toContain('principles');
    expect(listRes.stdout).toContain('tokens');
    expect(listRes.stdout).toContain('theme');
    expect(listRes.stdout).toContain('architecture');

    const defaultRes = await runCli(['docs']);
    expect(defaultRes.exitCode).toBe(0);
    expect(defaultRes.stdout).toContain('Open-Internals Architectural Parity');

    const denseRes = await runCli(['docs', 'theme', '--dense']);
    expect(denseRes.exitCode).toBe(0);
    expect(denseRes.stdout).toContain('createPrismTheme');

    const fullRes = await runCli(['docs', 'tokens']);
    expect(fullRes.exitCode).toBe(0);
    expect(fullRes.stdout).toContain('--prism-caustic-opacity');

    const badRes = await runCli(['docs', 'nonexistent']);
    expect(badRes.exitCode).toBe(1);
    expect(badRes.stderr).toContain('Unknown docs topic');
  });

  it('lists all components grouped across canonical categories', async () => {
    const totalCount = listComponentDirectories(DEFAULT_REPO_ROOT).length;
    expect(totalCount).toBeGreaterThanOrEqual(270);
    const res = await runCli(['component', '--list']);
    expect(res.exitCode).toBe(0);
    expect(res.stdout).toContain(`${totalCount} Components across`);
    expect(res.stdout).toContain('Buttons & Actions (6):');
    expect(res.stdout).toContain('Layout & Workspace Controls (6):');
    expect(res.stdout).toContain('Advanced Data & Visualization (6):');
    expect(res.stdout).toContain('Advanced Search & Filtering (4):');
    expect(res.stdout).toContain('Rich Input & Content Creation (6):');
    expect(res.stdout).toContain('Interactive & Drag-and-Drop (3):');
    expect(res.stdout).toContain('Collaboration & Guidance (4):');
    expect(res.stdout).toContain('AI & Conversational Interfaces (6):');
    expect(res.stdout).toContain('Media, Audio & Spatial Controls (6):');
    expect(res.stdout).toContain('Security, Auth & Account Management (5):');
    expect(res.stdout).toContain('Commerce, Billing & Conversion (5):');
    expect(res.stdout).toContain('Mobile, Touch & System Utilities (5):');
    expect(res.stdout).toContain('CLI & Terminal Surfaces (7):');
    expect(res.stdout).toContain('AI Agent Execution & Control (7):');
    expect(res.stdout).toContain('AI Context, Memory & Configuration (6):');
    expect(res.stdout).toContain('Multi-Agent & Orchestration (4):');
    expect(res.stdout).toContain('Date, Time & Scheduling Fields (6):');
    expect(res.stdout).toContain('Number, Currency & Formatted Type Fields (6):');
    expect(res.stdout).toContain('Complex Button & Action Variations (5):');
    expect(res.stdout).toContain('Complex Variations of Common Controls (7):');
    expect(res.stdout).toContain('Core & Trend Charts (5):');
    expect(res.stdout).toContain('Part-to-Whole & Hierarchical Visuals (5):');
    expect(res.stdout).toContain('Statistical & Distribution Visuals (5):');
    expect(res.stdout).toContain('Relational & Flow Visuals (3):');
    expect(res.stdout).toContain('KPI, Progress & Telemetry Visuals (4):');
    expect(res.stdout).toContain('Geospatial & Map Visuals (3):');
    expect(res.stdout).toContain('Chart Chrome & Interactive Controls (4):');
    expect(res.stdout).toContain('Transport & Playback Controls (4):');
    expect(res.stdout).toContain('Timeline & Sequencing (6):');
    expect(res.stdout).toContain('Photo & Color Grading Controls (8):');
    expect(res.stdout).toContain('Audio Mixing & Signal Processing (6):');
    expect(res.stdout).toContain('Viewport & Export Utilities (2):');
    expect(res.stdout).toContain('Financial & Market Visualizations (5):');
    expect(res.stdout).toContain('Scientific, Statistical & High-Dimensional Visuals (7):');
    expect(res.stdout).toContain('System, DevOps & Observability Widgets (6):');
    expect(res.stdout).toContain('Comparison, Ranking & Storytelling Visuals (7):');
    expect(res.stdout).toContain('Foundational Primitives & Micro-Utilities (8):');
    expect(res.stdout).toContain('Desktop OS & Windowing Metaphors (7):');
    expect(res.stdout).toContain('Document, Knowledge & Spreadsheet Tools (7):');
    expect(res.stdout).toContain('Design, 3D & Shader Inspector Controls (7):');
    expect(res.stdout).toContain('Enterprise Workflows, Data Ops & API Tooling (6):');
    expect(res.stdout).toContain('Hardware, IoT & Tactile Surfaces (5):');
    expect(res.stdout).toContain('PrimaryButton');
    expect(res.stdout).toContain('ProductTour');
    expect(res.stdout).toContain('ChatMessageStream');
    expect(res.stdout).toContain('ParallelComparisonView');
    expect(res.stdout).toContain('DateRangePicker');
    expect(res.stdout).toContain('SankeyDiagram');
    expect(res.stdout).toContain('ChartThresholdMarker');
    expect(res.stdout).toContain('TransportControlBar');
    expect(res.stdout).toContain('MultiTrackTimeline');
    expect(res.stdout).toContain('ToneCurveEditor');
    expect(res.stdout).toContain('ChannelStripFader');
    expect(res.stdout).toContain('ExportRenderQueue');
    expect(res.stdout).toContain('CandlestickOhlcChart');
    expect(res.stdout).toContain('SurfaceMesh3DPlot');
    expect(res.stdout).toContain('FlameGraphChart');
    expect(res.stdout).toContain('SmallMultiplesGrid');
    expect(res.stdout).toContain('OpticalDivider');
    expect(res.stdout).toContain('MillerColumnsBrowser');
    expect(res.stdout).toContain('FormulaSpreadsheetGrid');
    expect(res.stdout).toContain('OpticalMaterialInspector');
    expect(res.stdout).toContain('CsvColumnMapper');
    expect(res.stdout).toContain('VirtualJoystickPad');
  }, 15_000);

  it('inspects individual components in standard, dense, and full modes and handles unknown components', async () => {
    const standard = await runCli(['component', 'PrimaryButton']);
    expect(standard.exitCode).toBe(0);
    expect(standard.stdout).toContain("import { PrimaryButton } from '@refractor-ui/core/PrimaryButton';");
    expect(standard.stdout).toContain('Example:');

    const dense = await runCli(['component', 'primarybutton', '--dense']);
    expect(dense.exitCode).toBe(0);
    expect(dense.stdout).toContain('Props (');
    expect(dense.stdout).not.toContain('Best Practices:');

    const full = await runCli(['component', 'TransferList', '--detail', 'full']);
    expect(full.exitCode).toBe(0);
    expect(full.stdout).toContain('Keywords:');
    expect(full.stdout).toContain('Best Practices:');
    expect(full.stdout).toContain('Accessibility:');

    const missingArg = await runCli(['component']);
    expect(missingArg.exitCode).toBe(1);
    expect(missingArg.stderr).toContain('Missing component name');

    const unknownWithSuggestion = await runCli(['component', 'Button']);
    expect(unknownWithSuggestion.exitCode).toBe(1);
    expect(unknownWithSuggestion.stderr).toContain('Did you mean:');

    const unknownTotal = await runCli(['component', 'ZzzQuantumFlux']);
    expect(unknownTotal.exitCode).toBe(1);
    expect(unknownTotal.stderr).toContain('Unknown component');
  });

  it('lists and inspects all 5 official optical theme presets plus all 62 Multi-Material collection themes and rejects invalid theme queries', async () => {
    const listRes = await runCli(['theme', 'list']);
    expect(listRes.exitCode).toBe(0);
    expect(listRes.stdout).toContain('Refractor Official Optical Theme Presets (5):');
    expect(listRes.stdout).toContain('alabaster');
    expect(listRes.stdout).toContain('obsidian');
    expect(listRes.stdout).toContain('amethyst');
    expect(listRes.stdout).toContain('emerald-tide');
    expect(listRes.stdout).toContain('solar-prism');
    expect(listRes.stdout).toContain('62 themes, 67 total');
    expect(listRes.stdout).toContain('windows95');
    expect(listRes.stdout).toContain('cyberpunk');
    expect(listRes.stdout).toContain('gameboy-classic');

    const inspectRes = await runCli(['theme', 'inspect', 'amethyst']);
    expect(inspectRes.exitCode).toBe(0);
    expect(inspectRes.stdout).toContain('@refractor-ui/theme-amethyst');
    expect(inspectRes.stdout).toContain('defineTheme');

    const inspectWin95 = await runCli(['theme', 'inspect', 'windows95']);
    expect(inspectWin95.exitCode).toBe(0);
    expect(inspectWin95.stdout).toContain('Windows 95 (windows95)');
    expect(inspectWin95.stdout).toContain('Material: bevel');

    const badInspect = await runCli(['theme', 'inspect', 'invalid-theme']);
    expect(badInspect.exitCode).toBe(1);
    expect(badInspect.stderr).toContain('Unknown theme preset');

    const badSub = await runCli(['theme', 'delete']);
    expect(badSub.exitCode).toBe(1);
    expect(badSub.stderr).toContain('Unknown theme subcommand');
  });

  it('swizzles a component cleanly and rewrites relative imports to @refractor-ui/core', async () => {
    const tmp = createTempDir();
    const res = await runCli(['swizzle', 'PrimaryButton', '--out', 'ejected'], {
      cwd: tmp,
      repoRoot: DEFAULT_REPO_ROOT,
    });
    expect(res.exitCode).toBe(0);
    expect(res.stdout).toContain('Swizzled PrimaryButton');

    const tsxPath = path.join(tmp, 'ejected', 'PrimaryButton', 'PrimaryButton.tsx');
    const indexPath = path.join(tmp, 'ejected', 'PrimaryButton', 'index.ts');
    expect(fs.existsSync(tsxPath)).toBe(true);
    expect(fs.existsSync(indexPath)).toBe(true);

    const tsxContent = fs.readFileSync(tsxPath, 'utf8');
    expect(tsxContent).toContain("from '@refractor-ui/core'");
    expect(tsxContent).not.toContain("from '../BaseProps'");
    expect(tsxContent).not.toContain("from '../utils/mergeProps'");

    const rewrittenSibling = rewriteSwizzledImports(
      "import { PrimaryButton } from '../PrimaryButton';\nimport { cx } from '../utils/mergeProps';"
    );
    expect(rewrittenSibling).toContain("from '@refractor-ui/core/PrimaryButton'");
    expect(rewrittenSibling).toContain("from '@refractor-ui/core'");
  });

  it('blocks adversarial path traversal, null bytes, missing args, and unknown names in swizzle', async () => {
    const tmp = createTempDir();

    const traversalName = await runCli(['swizzle', '../../etc/passwd', '--out', 'out'], { cwd: tmp });
    expect(traversalName.exitCode).toBe(1);
    expect(traversalName.stderr).toContain('Invalid component name');

    const traversalOut = await runCli(['swizzle', 'PrimaryButton', '--out', '../../escape'], {
      cwd: tmp,
    });
    expect(traversalOut.exitCode).toBe(1);
    expect(traversalOut.stderr).toContain('Rejected path traversal');

    const nullByteOut = validateSafeOutputDir('safe\0evil', tmp);
    expect(nullByteOut.ok).toBe(false);

    const missingOut = await runCli(['swizzle', 'PrimaryButton'], { cwd: tmp });
    expect(missingOut.exitCode).toBe(1);
    expect(missingOut.stderr).toContain('Missing required --out');

    const missingName = await runCli(['swizzle'], { cwd: tmp });
    expect(missingName.exitCode).toBe(1);
    expect(missingName.stderr).toContain('Usage:');

    const unknownComp = await runCli(['swizzle', 'NonExistentWidget', '--out', 'out'], { cwd: tmp });
    expect(unknownComp.exitCode).toBe(1);
    expect(unknownComp.stderr).toContain('not found');

    // SEC-002: Reject absolute POSIX/Windows paths, UNC shares, and symlink escapes
    expect(validateSafeOutputDir('C:/Users/Public/escape', tmp).ok).toBe(false);
    expect(validateSafeOutputDir('/tmp/outside', tmp).ok).toBe(false);
    expect(validateSafeOutputDir('//localhost/share/out', tmp).ok).toBe(false);
    expect(validateSafeOutputDir('\\\\localhost\\share\\out', tmp).ok).toBe(false);

    const outsideDir = createTempDir();
    const symlinkDir = path.join(tmp, 'linked-out');
    fs.symlinkSync(outsideDir, symlinkDir, process.platform === 'win32' ? 'junction' : 'dir');
    expect(validateSafeOutputDir('linked-out/components', tmp).ok).toBe(false);

    // SEC-002: Enforce VALID_COMPONENT_NAME_RE in loadComponentDoc()
    await expect(loadComponentDoc('../evil', DEFAULT_REPO_ROOT)).rejects.toThrow(/Invalid component name/);
    await expect(loadComponentDoc('lowercaseWidget', DEFAULT_REPO_ROOT)).rejects.toThrow(
      /Invalid component name/
    );
  });

  it('runs check --strict and rejects unknown top-level commands', async () => {
    const checkRes = await runCli(['check', '--strict']);
    expect(checkRes.exitCode).toBe(0);
    expect(checkRes.stdout).toContain('[check:repo] PASSED');
    expect(checkRes.stdout).toContain('Strict verification passed');

    const checkMissing = await runCli(['check'], { repoRoot: createTempDir() });
    expect(checkMissing.exitCode).toBe(1);
    expect(checkMissing.stderr).toContain('Missing repository check script');

    const badCmd = await runCli(['unknown-subcommand']);
    expect(badCmd.exitCode).toBe(1);
    expect(badCmd.stderr).toContain('Unknown command');
  }, 20_000);
});
