<script lang="ts">
	import { AuthPage } from '$lib/modules/Auth';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<AuthPage {data} />
