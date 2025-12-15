
import type { Handle } from '@sveltejs/kit';

const SUPPORTED = ['en', 'vi', 'zh'] as const;
type Locale = (typeof SUPPORTED)[number];

function detectFromHeader(header?: string): Locale {
  if (!header) return 'en';
  const h = header.toLowerCase();
  if (h.includes('vi')) return 'vi';
  if (h.includes('zh') || h.includes('cn') || h.includes('zh-cn') || h.includes('zh-hans')) return 'zh';
  return 'en';
}

export const handle: Handle = async ({ event, resolve }) => {
  let locale = (event.cookies.get('locale') as Locale | undefined) ?? detectFromHeader(event.request.headers.get('accept-language'));
  if (!SUPPORTED.includes(locale)) locale = 'en';

  // Respect explicit URL prefix
  const seg = event.url.pathname.split('/').filter(Boolean)[0];
  if (SUPPORTED.includes(seg as Locale)) {
    locale = seg as Locale;
    event.cookies.set('locale', locale, { path: '/', maxAge: 60 * 60 * 24 * 365 });
  }

  event.locals.locale = locale;
  return resolve(event);
};
