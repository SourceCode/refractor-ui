const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

const RASTER_DATA_URI_RE = /^data:image\/(?:png|jpeg|jpg|webp|gif);base64,[a-z0-9+/=]+$/i;
const HREF_ATTR_RE = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i;
const SRC_ATTR_RE = /\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i;
const ALT_ATTR_RE = /\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i;
const CSV_NEEDS_QUOTE_RE = /[",\r\n]/;

const DANGEROUS_BLOCK_TAGS = new Set([
  'script',
  'style',
  'iframe',
  'object',
  'embed',
  'svg',
  'math',
  'form',
]);

const NAMED_HTML_ENTITIES: Readonly<Record<string, string>> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  colon: ':',
  tab: '\t',
  newline: '\n',
};

const ALLOWED_HTML_TAGS = new Set([
  'p',
  'br',
  'strong',
  'b',
  'em',
  'i',
  'u',
  'h1',
  'h2',
  'h3',
  'ul',
  'ol',
  'li',
  'blockquote',
  'code',
  'pre',
  'a',
  'img',
  'span',
]);

/**
 * Returns false for prototype-polluting object property keys.
 */
export function isSafeObjectKey(key: string): boolean {
  return !FORBIDDEN_KEYS.has(key);
}

/**
 * Clamps numeric inputs while defending against NaN and Infinity.
 */
export function clampNumber(value: number, min: number, max: number, fallback = min): number {
  if (!Number.isFinite(value)) return fallback;
  const safeMin = min < max ? min : max;
  const safeMax = min < max ? max : min;
  return value < safeMin ? safeMin : value > safeMax ? safeMax : value;
}

/**
 * Removes ASCII control characters with a zero-allocation fast path when none are present.
 */
function stripControlChars(input: string): string {
  const len = input.length;
  let firstControl = -1;
  for (let i = 0; i < len; i += 1) {
    const code = input.charCodeAt(i);
    if (code < 32 || code === 127) {
      firstControl = i;
      break;
    }
  }
  if (firstControl === -1) {
    return input;
  }

  let result = input.slice(0, firstControl);
  for (let i = firstControl + 1; i < len; i += 1) {
    const code = input.charCodeAt(i);
    if (code >= 32 && code !== 127) {
      result += input[i] ?? '';
    }
  }
  return result;
}

/**
 * Validates and sanitizes user-provided URLs against XSS/protocol injection.
 * Allows http:, https:, mailto:, hash fragments, and relative paths.
 * Optionally permits safe raster data:image/(png|jpeg|webp|gif) URIs when explicitly enabled.
 */
export function sanitizeUrl(rawUrl: string, allowRasterDataUri = false): string {
  const cleaned = stripControlChars(rawUrl).trim();

  if (!cleaned) return '';

  if (cleaned.startsWith('/') && !cleaned.startsWith('//')) {
    return cleaned;
  }
  if (cleaned.startsWith('#') || cleaned.startsWith('./') || cleaned.startsWith('../')) {
    return cleaned;
  }

  const lower = cleaned.toLowerCase();
  if (lower.startsWith('http://') || lower.startsWith('https://') || lower.startsWith('mailto:')) {
    return cleaned;
  }

  if (allowRasterDataUri && RASTER_DATA_URI_RE.test(cleaned)) {
    return cleaned;
  }

  return '';
}

export interface SanitizedRichBlock {
  id: string;
  tag: 'p' | 'h1' | 'h2' | 'blockquote' | 'li' | 'img';
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  href?: string;
  src?: string;
  alt?: string;
  listType?: 'ul' | 'ol';
}

function decodeHtmlEntitiesForUrl(raw: string): string {
  return raw.replace(/&(?:#(\d+)|#x([0-9a-f]+)|([a-z]+));?/gi, (match, dec: string | undefined, hex: string | undefined, named: string | undefined) => {
    if (dec !== undefined) {
      const code = Number.parseInt(dec, 10);
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : '';
    }
    if (hex !== undefined) {
      const code = Number.parseInt(hex, 16);
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : '';
    }
    if (named !== undefined) {
      const lower = named.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(NAMED_HTML_ENTITIES, lower)) {
        return NAMED_HTML_ENTITIES[lower] ?? match;
      }
    }
    return match;
  });
}

function findQuoteAwareTagEnd(input: string, startLt: number): { endGt: number; nestedLt: number } {
  let quote: '"' | "'" | null = null;
  for (let j = startLt + 1; j < input.length; j += 1) {
    const ch = input[j];
    if (quote === null) {
      if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === '<') {
        return { endGt: -1, nestedLt: j };
      } else if (ch === '>') {
        return { endGt: j, nestedLt: -1 };
      }
    } else if (ch === quote) {
      quote = null;
    }
  }
  return { endGt: -1, nestedLt: -1 };
}

function findClosingBlockTagEnd(
  lowerInput: string,
  input: string,
  tag: string,
  fromIdx: number,
  missingCloseSet: Set<string>
): number {
  if (missingCloseSet.has(tag)) {
    return -1;
  }
  let searchFrom = fromIdx;
  while (searchFrom < lowerInput.length) {
    const candidate = lowerInput.indexOf('<', searchFrom);
    if (candidate === -1) {
      missingCloseSet.add(tag);
      return -1;
    }
    let k = candidate + 1;
    while (k < lowerInput.length && lowerInput.charCodeAt(k) <= 32) k += 1;
    if (lowerInput[k] === '/') {
      k += 1;
      while (k < lowerInput.length && lowerInput.charCodeAt(k) <= 32) k += 1;
      if (lowerInput.startsWith(tag, k)) {
        const afterName = k + tag.length;
        const nextCh = lowerInput[afterName];
        if (nextCh === '>' || nextCh === undefined || nextCh <= ' ' || nextCh === '/') {
          const closeGt = input.indexOf('>', afterName);
          if (closeGt !== -1) {
            return closeGt;
          }
        }
      }
    }
    searchFrom = candidate + 1;
  }
  missingCloseSet.add(tag);
  return -1;
}

function stripHtmlCommentsLinear(input: string): string {
  let firstComment = input.indexOf('<!--');
  if (firstComment === -1) return input;
  let result = '';
  let cursor = 0;
  while (firstComment !== -1) {
    result += input.slice(cursor, firstComment);
    const closeComment = input.indexOf('-->', firstComment + 4);
    if (closeComment === -1) {
      return result;
    }
    cursor = closeComment + 3;
    firstComment = input.indexOf('<!--', cursor);
  }
  result += input.slice(cursor);
  return result;
}

function sanitizeHtmlSinglePass(rawInput: string): string {
  const input = stripHtmlCommentsLinear(rawInput);
  const lowerInput = input.toLowerCase();
  const missingCloseSet = new Set<string>();
  let out = '';
  let i = 0;

  while (i < input.length) {
    const ltIdx = input.indexOf('<', i);
    if (ltIdx === -1) {
      out += input.slice(i);
      break;
    }
    if (ltIdx > i) {
      out += input.slice(i, ltIdx);
    }

    const { endGt, nestedLt } = findQuoteAwareTagEnd(input, ltIdx);
    if (nestedLt !== -1) {
      out += input.slice(ltIdx, nestedLt);
      i = nestedLt;
      continue;
    }
    if (endGt === -1) {
      out += '&lt;';
      i = ltIdx + 1;
      continue;
    }

    const inside = input.slice(ltIdx + 1, endGt);
    const headerMatch = /^\s*(\/?)\s*([a-zA-Z][a-zA-Z0-9]*)([\s\S]*)$/.exec(inside);
    if (!headerMatch) {
      out += '&lt;';
      i = ltIdx + 1;
      continue;
    }

    const closing = headerMatch[1] ?? '';
    const tag = (headerMatch[2] ?? '').toLowerCase();
    const rawAttrs = headerMatch[3] ?? '';
    const selfClosing = /\/\s*$/.test(rawAttrs);

    if (DANGEROUS_BLOCK_TAGS.has(tag)) {
      if (closing !== '/' && !selfClosing) {
        const closeBlockGt = findClosingBlockTagEnd(lowerInput, input, tag, endGt + 1, missingCloseSet);
        if (closeBlockGt !== -1) {
          i = closeBlockGt + 1;
          continue;
        }
      }
      i = endGt + 1;
      continue;
    }

    if (!ALLOWED_HTML_TAGS.has(tag)) {
      i = endGt + 1;
      continue;
    }

    if (closing === '/') {
      if (tag !== 'br' && tag !== 'img') {
        out += `</${tag}>`;
      }
      i = endGt + 1;
      continue;
    }

    if (tag === 'a') {
      const hrefMatch = HREF_ATTR_RE.exec(rawAttrs);
      const rawHref = hrefMatch ? (hrefMatch[1] ?? hrefMatch[2] ?? hrefMatch[3] ?? '') : '';
      const safeHref = sanitizeUrl(decodeHtmlEntitiesForUrl(rawHref), false);
      if (!safeHref) {
        out += '<a>';
      } else {
        const escapedHref = safeHref.replace(/"/g, '&quot;');
        out += `<a href="${escapedHref}" rel="noopener noreferrer">`;
      }
      i = endGt + 1;
      continue;
    }

    if (tag === 'img') {
      const srcMatch = SRC_ATTR_RE.exec(rawAttrs);
      const altMatch = ALT_ATTR_RE.exec(rawAttrs);
      const rawSrc = srcMatch ? (srcMatch[1] ?? srcMatch[2] ?? srcMatch[3] ?? '') : '';
      const safeSrc = sanitizeUrl(decodeHtmlEntitiesForUrl(rawSrc), true);
      if (safeSrc) {
        const safeAlt = (altMatch ? (altMatch[1] ?? altMatch[2] ?? '') : '').replace(/[<>"']/g, '');
        out += `<img src="${safeSrc.replace(/"/g, '&quot;')}" alt="${safeAlt}" />`;
      }
      i = endGt + 1;
      continue;
    }

    out += tag === 'br' ? '<br />' : `<${tag}>`;
    i = endGt + 1;
  }

  return out;
}

/**
 * Strict allowlist HTML sanitizer removing <script>, <iframe>, <object>, <embed>,
 * <style>, inline on* event handlers, and unsafe javascript:/vbscript:/data:text/html URIs.
 */
export function sanitizeHtml(rawHtml: string): string {
  let prev = '';
  let out = rawHtml;
  let passes = 0;
  while (out !== prev && passes < 8) {
    prev = out;
    out = sanitizeHtmlSinglePass(out);
    passes += 1;
  }
  return out;
}

function hasCsvFormulaTrigger(text: string): boolean {
  if (text.length === 0) return false;
  const firstCode = text.charCodeAt(0);
  if (firstCode < 32 || firstCode === 127) {
    return true;
  }
  let idx = 0;
  while (idx < text.length) {
    const code = text.charCodeAt(idx);
    if (code <= 32 || code === 127 || code === 0xfeff || code === 0x00a0) {
      idx += 1;
    } else {
      break;
    }
  }
  if (idx >= text.length) return false;
  const ch = text[idx];
  return ch === '=' || ch === '+' || ch === '-' || ch === '@' || ch === '|' || ch === '%';
}

/**
 * Neutralizes CSV / Excel formula injection (OWASP CSV Injection defense)
 * and applies strict RFC 4180 quoting.
 */
export function sanitizeCsvCell(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) return '';
  let text = String(value);
  if (hasCsvFormulaTrigger(text)) {
    text = `'${text}`;
  }
  if (CSV_NEEDS_QUOTE_RE.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

/**
 * Builds an RFC 4180 compliant, formula-safe CSV string from typed headers and rows.
 */
export function buildSafeCsv(
  headers: ReadonlyArray<string>,
  rows: ReadonlyArray<ReadonlyArray<string | number | boolean | null | undefined>>
): string {
  const lines = new Array<string>(rows.length + 1);
  lines[0] = headers.map((h) => sanitizeCsvCell(h)).join(',');
  for (let i = 0; i < rows.length; i += 1) {
    lines[i + 1] = rows[i]!.map((cell) => sanitizeCsvCell(cell)).join(',');
  }
  return lines.join('\r\n');
}

/**
 * Safely splits text into highlighted literal fragments without constructing regexes from user input.
 */
export interface HighlightSegment {
  text: string;
  highlighted: boolean;
}

export function splitLiteralHighlight(source: string, query: string): HighlightSegment[] {
  const q = query.trim();
  if (!q) return [{ text: source, highlighted: false }];

  const lowerSource = source.toLowerCase();
  const lowerQuery = q.toLowerCase();
  const segments: HighlightSegment[] = [];
  let cursor = 0;

  while (cursor < source.length) {
    const idx = lowerSource.indexOf(lowerQuery, cursor);
    if (idx === -1) {
      segments.push({ text: source.slice(cursor), highlighted: false });
      break;
    }
    if (idx > cursor) {
      segments.push({ text: source.slice(cursor, idx), highlighted: false });
    }
    segments.push({ text: source.slice(idx, idx + q.length), highlighted: true });
    cursor = idx + q.length;
  }

  return segments.length > 0 ? segments : [{ text: source, highlighted: false }];
}
