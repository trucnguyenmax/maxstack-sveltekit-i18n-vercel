
import en from './en.json';
import vi from './vi.json';
import zh from './zh.json';

export type Lang = 'en' | 'vi' | 'zh';

const dict = { en, vi, zh } as const;

export function t(lang: Lang, key: string): string {
  return key.split('.').reduce((acc: any, cur) => acc?.[cur], (dict as any)[lang]) ?? key;
}
