
import { PUBLIC_BASE_URL } from '$env/static/public';
import { slugMap } from './routes';

export function alternatesFor(key: keyof typeof slugMap) {
  const map = slugMap[key];
  const base = PUBLIC_BASE_URL?.replace(/\/$/, '') || 'https://example.com';
  return [
    { lang: 'en', href: base + map.en },
    { lang: 'vi', href: base + map.vi },
    { lang: 'zh', href: base + map.zh },
    { lang: 'x-default', href: base + map.en }
  ];
}

export function canonicalFor(key: keyof typeof slugMap, lang: 'en'|'vi'|'zh') {
  const map = slugMap[key];
  const base = PUBLIC_BASE_URL?.replace(/\/$/, '') || 'https://example.com';
  const href = lang === 'en' ? map.en : lang === 'vi' ? map.vi : map.zh;
  return base + href;
}
