import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { SECURITY_HEADERS } from './security-headers';

// public/_headers covers static files, SECURITY_HEADERS covers SSR responses.
const file = readFileSync(new URL('../../public/_headers', import.meta.url), 'utf8').replace(/\r/g, '');
const globalBlock = file.split(/\n\s*\n/)[0];

describe('security headers', () => {
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    test(`${name} sama di SSR dan public/_headers`, () => {
      const line = globalBlock.split('\n').find((l) => l.trim().startsWith(`${name}:`));
      expect(line?.trim()).toBe(`${name}: ${value}`);
    });
  }
});
