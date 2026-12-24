export const prerender = false;
import type { APIRoute } from 'astro';
import { getSeoSettings } from '@/lib/seo';
import { buildLlmsTxt } from '@/lib/seo/llms';

// llms.txt: plain-text profile for LLM crawlers. Toggle + intro text live in
// the SEO admin; the rest is built in src/lib/seo/llms.ts.
export const GET: APIRoute = async ({ locals }) => {
  const settings = await getSeoSettings(locals.supabase);
  if (!settings.llms_txt_enabled) return new Response('Not Found', { status: 404 });

  return new Response(buildLlmsTxt(settings), {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=300',
    },
  });
};
