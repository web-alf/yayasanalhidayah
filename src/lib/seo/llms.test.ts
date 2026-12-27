import { describe, expect, test } from 'bun:test';
import { homePrograms } from '../../data/home-programs';
import { LEGAL_ROWS } from '../../data/legal';
import { buildLlmsTxt } from './llms';
import { mergeSeoSettings } from './settings';

const txt = buildLlmsTxt(mergeSeoSettings(undefined));

describe('llms.txt', () => {
  test('has the profile and every legal number', () => {
    expect(txt.startsWith('# Yayasan Aksara Alhidayah Indonesia\n')).toBe(true);
    for (const r of LEGAL_ROWS) expect(txt).toContain(`${r.label}: ${r.value}`);
  });

  test('links only the pillar programs, not every campaign', () => {
    for (const p of homePrograms) expect(txt).toContain(`- [${p.tag}](${p.donasi_url})`);
    expect(txt.match(/\/campaign\//g)).toHaveLength(homePrograms.filter((p) => p.donasi_url.includes('/campaign/')).length);
    expect(txt).not.toContain('/program#');
  });

  test('intro from the SEO admin wins over the default', () => {
    const custom = buildLlmsTxt(mergeSeoSettings({ llms_txt_description: 'Teks dari admin' }));
    expect(custom).toContain('> Teks dari admin');
  });
});
