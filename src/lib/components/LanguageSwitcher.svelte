
<script lang="ts">
  import { page } from '$app/stores';
  import { get } from 'svelte/store';

  export let slugMap: Record<string, { en: string; vi: string; zh: string }>;
  export let currentLang: 'en' | 'vi' | 'zh';

  function resolveKey(pathname: string) {
    for (const [key, pair] of Object.entries(slugMap)) {
      if (pair.en === pathname || pair.vi === pathname || pair.zh === pathname) return key;
    }
    return null;
  }

  function switchTo(lang: 'en' | 'vi' | 'zh') {
    const pathname = get(page).url.pathname;
    const key = resolveKey(pathname);
    if (key) {
      const target = slugMap[key][lang];
      window.location.href = target;
    } else {
      const segs = pathname.split('/').filter(Boolean);
      if (segs[0] === 'en' || segs[0] === 'vi' || segs[0] === 'zh') {
        segs[0] = lang;
        window.location.href = '/' + segs.join('/');
      } else {
        window.location.href = '/' + lang;
      }
    }
    document.cookie = `locale=${lang}; path=/; max-age=${60 * 60 * 24 * 365}`;
  }
</script>

<div class="lang-switcher" aria-label="Language switcher">
  <button class:active={currentLang === 'vi'} on:click={() => switchTo('vi')}>VI</button>
  <button class:active={currentLang === 'en'} on:click={() => switchTo('en')}>EN</button>
  <button class:active={currentLang === 'zh'} on:click={() => switchTo('zh')}>中文</button>
</div>

<style>
  .lang-switcher { display: flex; gap: .5rem; }
  .active { font-weight: 700; }
</style>
