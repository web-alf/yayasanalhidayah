// Standard Indonesian spelling for copy that comes from outside the code
// (WordPress campaigns, CMS articles). Applied on display; the source is unchanged.

/** Standard spelling: Ramadan, utang, Al-Qur'an, pegiat, and one form of jima'. */
export function ejaanBaku(text: string): string {
  return text
    .replace(/(ramad)h(an)/gi, '$1$2')
    .replace(/(?<!\p{L})hu(tang)/giu, (w, rest) => (w[0] === 'H' ? 'U' : 'u') + rest)
    .replace(/(p)eng(giat)/gi, (_, p, rest) => `${p}e${rest}`)
    .replace(/(?<!\p{L})(?:al[\s-]?)?qur['’]?an(?!\p{L})/giu, "Al-Qur'an")
    .replace(/(?<!\p{L})(jima)['’]?(?!\p{L})/giu, "$1'");
}

/**
 * ejaanBaku for sanitized HTML: only text between tags and image alt/title text
 * (not file names), so links and images keep working.
 */
export function ejaanBakuHtml(html: string): string {
  return html.replace(/ (alt|title)="([^"]*)"/g, (attr, name, text) =>
    /\.\w{3,4}$/.test(text) ? attr : ` ${name}="${ejaanBaku(text)}"`,
  ).replace(/(^|>)([^<]+)/g, (_, open, text) =>
    open + text.replaceAll('&#39;', "'").split(/(\S*\/\S*)/).map((part: string, i: number) =>
      i % 2 ? part : ejaanBaku(part)).join('')); // odd parts are URLs or paths written as text
}

// Words ending in -mu where it is not "your".
const NOT_YOUR = /^(ilmu|berilmu|temu|bertemu|ketemu|tamu|bertamu|jamu|semu|jemu|assalamu)$/i;

/** The site addresses the reader as "Anda", not "kamu". Checked on all public pages by a test. */
export function sapaanAnda(text: string): string {
  return text
    .replace(/(?<!\p{L})(kamu|kalian)(?!\p{L})/giu, 'Anda')
    .replace(/(?<!\p{L})(\p{L}{2,})mu(?!\p{L})/giu, (w, noun) => (NOT_YOUR.test(w) ? w : `${noun} Anda`));
}
