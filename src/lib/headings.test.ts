import { expect, test } from 'bun:test';
import { normalizeHeadings } from './headings';

test('empty headings go, a filled H1 becomes H2', () => {
  expect(normalizeHeadings('<h1 style="text-align:justify"></h1><p>a</p>')).toBe('<p>a</p>');
  expect(normalizeHeadings('<h2><strong> </strong>&nbsp;</h2>')).toBe('');
  expect(normalizeHeadings('<h1>A</h1><h2>B</h2><h1>C</h1>')).toBe('<h2>A</h2><h3>B</h3><h2>C</h2>');
});

test('no level is skipped and siblings keep the same level', () => {
  expect(normalizeHeadings('<h3>A</h3><h3>B</h3><h2>C</h2><h4 id="x">D</h4>')).toBe('<h2>A</h2><h2>B</h2><h2>C</h2><h3 id="x">D</h3>');
  const ok = '<h2>A</h2><h3>B</h3><p>x</p><h3>C</h3><h2>D</h2>';
  expect(normalizeHeadings(ok)).toBe(ok);
});
