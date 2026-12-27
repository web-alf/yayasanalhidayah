/**
 * Heading levels of an article body, which sits under the page's own H1: empty
 * headings are dropped, an H1 from the editor becomes H2, and no level is
 * skipped (H1 → H3 becomes H1 → H2). Sibling headings stay siblings.
 */
export function normalizeHeadings(html: string): string {
  const open: { from: number; to: number }[] = [];
  return html.replace(/<h([1-6])(\b[^>]*)>([\s\S]*?)<\/h\1>/gi, (_, level, attrs, inner) => {
    if (!/<img\b/i.test(inner) && !inner.replace(/<[^>]*>|&nbsp;|\s/gi, '')) return '';
    const from = Number(level);
    while (open.length && open[open.length - 1].from >= from) open.pop();
    const to = (open.at(-1)?.to ?? 1) + 1;
    open.push({ from, to });
    return `<h${to}${attrs}>${inner}</h${to}>`;
  });
}
