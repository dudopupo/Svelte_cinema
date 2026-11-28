<script lang="ts">
	import { FilmPage } from '$lib/modules/Films';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<FilmPage {data} />
