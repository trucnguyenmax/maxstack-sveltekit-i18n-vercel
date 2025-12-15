
import type { LayoutLoad } from './$types';
import { slugMap } from '$lib/routes';
import { PUBLIC_BASE_URL } from '$env/static/public';

export const load: LayoutLoad = async ({ params }) => {
  const lang = params.lang === 'vi' ? 'vi' : params.lang === 'zh' ? 'zh' : 'en';
  return {
    lang,
    slugMap,
    baseUrl: PUBLIC_BASE_URL || 'https://example.com'
  };
};
