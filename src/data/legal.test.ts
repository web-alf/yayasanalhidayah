// Guards that legal numbers stay uniform: every NPWP/AHU on the site must come
// from src/data/legal.ts. Fails if someone hardcodes an old or differently
// formatted number anywhere under src/.
import { describe, expect, test } from 'bun:test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LEGAL } from './legal';
import { mergeSeoSettings } from '../lib/seo/settings';

const SRC = join(import.meta.dir, '..');
const LEGAL_FILE = join(import.meta.dir, 'legal.ts');

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return files(p);
    return /\.(astro|ts|tsx|mjs)$/.test(name) && !name.endsWith('.test.ts') ? [p] : [];
  });
}

// Any NPWP-shaped number: 15-digit (old, dotted/dashed) or 16-digit (new).
const NPWP_LIKE = /\b\d{2}\.\d{3}\.\d{3}\.\d[-.]?\d{3}\.\d{3}\b|\b\d{4}\.\d{4}\.\d{4}\.\d{4}\b/g;
const AHU_LIKE = /AHU-\d{7}/g;

describe('legal data', () => {
  test('NPWP is the 16-digit format', () => {
    expect(LEGAL.npwp).toBe('0317.1430.1442.1000');
  });

  test('no NPWP/AHU hardcoded outside src/data/legal.ts', () => {
    const offenders: string[] = [];
    for (const f of files(SRC)) {
      if (f === LEGAL_FILE) continue;
      const text = readFileSync(f, 'utf8');
      for (const m of [...(text.match(NPWP_LIKE) ?? []), ...(text.match(AHU_LIKE) ?? [])]) {
        offenders.push(`${f.slice(SRC.length + 1)}: ${m}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  test('JSON-LD taxID defaults to LEGAL.npwp', () => {
    expect(mergeSeoSettings(undefined).org_tax_id).toBe(LEGAL.npwp);
  });

  test('founding year follows the SK, and 2025 appears nowhere in src', () => {
    expect(mergeSeoSettings(undefined).org_founding_date).toBe(String(LEGAL.sk.year));
    const offenders = files(SRC).filter((f) => /\b2025\b/.test(readFileSync(f, 'utf8')));
    expect(offenders).toEqual([]);
  });
});
