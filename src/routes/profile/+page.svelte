<script lang="ts">
	import { ProfilePage } from '$lib/modules/Profile';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<ProfilePage {data} />
