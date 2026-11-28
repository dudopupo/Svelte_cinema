<script lang="ts">
	import { CatalogPage } from '$lib/modules/Films';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<CatalogPage {data} />
