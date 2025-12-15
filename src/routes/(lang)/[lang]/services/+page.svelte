
<script lang="ts">
  import { t } from '$lib/i18n';
  import SeoHead from '$lib/components/SeoHead.svelte';
  export let data;
</script>

<SeoHead keyName="services" lang={data.lang} title={t(data.lang, 'services.title')} description={t(data.lang, 'services.description')} />

<h1>{t(data.lang, 'services.title')}</h1>
<p>{t(data.lang, 'services.description')}</p>
