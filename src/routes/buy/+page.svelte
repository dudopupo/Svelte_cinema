<script lang="ts">
	import { BookingPage } from '$lib/modules/Booking';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<BookingPage {data} />
