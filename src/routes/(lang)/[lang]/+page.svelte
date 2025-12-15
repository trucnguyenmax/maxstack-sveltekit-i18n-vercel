
<script lang="ts">
  import { t } from '$lib/i18n';
  import SeoHead from '$lib/components/SeoHead.svelte';
  export let data;
</script>

<SeoHead keyName="home" lang={data.lang} title={t(data.lang, 'home.title')} description={t(data.lang, 'home.description')} />

<h1>{t(data.lang, 'home.title')}</h1>
<p>{t(data.lang, 'home.description')}</p>
