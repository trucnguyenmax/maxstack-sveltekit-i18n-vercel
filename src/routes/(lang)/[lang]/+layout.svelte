
<script lang="ts">
  import LanguageSwitcher from '$lib/components/LanguageSwitcher.svelte';
  export let data;
</script>

<header>
  <nav>
    <a href={data.slugMap.home[data.lang]}>Home</a>
    <a href={data.slugMap.services[data.lang]}>Services</a>
  </nav>
  <LanguageSwitcher currentLang={data.lang} slugMap={data.slugMap} />
</header>

<main>
  <slot />
</main>

<style>
  header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem; border-bottom: 1px solid #eee; }
  nav { display: flex; gap: 1rem; }
  main { padding: 1rem; }
</style>
