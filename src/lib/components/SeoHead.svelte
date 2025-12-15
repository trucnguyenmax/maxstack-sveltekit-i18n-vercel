
<script lang="ts">
  import { alternatesFor, canonicalFor } from '$lib/seo';
  import type { RouteKey } from '$lib/routes';
  export let keyName: RouteKey;
  export let lang: 'en' | 'vi' | 'zh';
  export let title: string = '';
  export let description: string = '';
  const alternates = alternatesFor(keyName);
  const canonical = canonicalFor(keyName, lang);
</script>

<svelte:head>
  {#if title}<title>{title}</title>{/if}
  {#if description}<meta name="description" content={description} />{/if}
  <link rel="canonical" href={canonical} />
  {#each alternates as a}
    <link rel="alternate" hreflang={a.lang} href={a.href} />
  {/each}
</svelte:head>
