<script lang="ts">
	import { TicketsPage } from '$lib/modules/Tickets';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<TicketsPage {data} />
