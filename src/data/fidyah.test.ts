import { expect, test } from 'bun:test';
import { faqPlainText, faqSections } from './faq';
import { FIDYAH_NOMINAL, FIDYAH_WAJIB } from './fidyah';
import { homePrograms } from './home-programs';

const faq = faqSections.find((s) => s.id === 'fidyah')!.items.map((i) => faqPlainText(i.answer)).join('\n');
const card = homePrograms.find((p) => p.tag === 'Fidyah')!;

test('the fidyah card and the FAQ say the same', () => {
  const text = [...card.body.flat(), ...(card.note?.body ?? [])];
  for (const line of [...FIDYAH_WAJIB, ...FIDYAH_NOMINAL]) {
    expect(text).toContain(line);
    expect(faq).toContain(line);
  }
});
