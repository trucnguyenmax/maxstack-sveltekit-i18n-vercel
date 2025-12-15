
// See https://kit.svelte.dev/docs/types#app
declare global {
  namespace App {
    interface Locals {
      locale: 'en' | 'vi' | 'zh';
    }
    interface PageData {
      lang?: 'en' | 'vi' | 'zh';
      slugMap?: Record<string, { en: string; vi: string; zh: string }>;
      baseUrl?: string;
    }
    // interface Platform {}
    // interface PrivateState {}
  }
}

export {};
