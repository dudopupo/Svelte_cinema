<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { signOut } from '$lib/modules/Auth';
	import type { User } from '$lib/modules/Auth';
	import { updateProfile } from '../api/profile';
	import type { UpdateProfilePayload } from '../types';
	import ProfileForm from '../components/profile-form.svelte';
	import { m } from '$lib/paraglide/messages';

	let { data }: { data: { user: User } } = $props();

	async function handleSave(payload: UpdateProfilePayload): Promise<void> {
		await updateProfile(payload, data.user.phone);
		await invalidateAll();
	}

	async function handleLogout(): Promise<void> {
		await signOut();
		await goto(resolve('/'), { invalidateAll: true });
	}
</script>

<svelte:head>
	<title>{m['profile.title']()} — {m['app.name']()}</title>
</svelte:head>

<ProfileForm user={data.user} onSave={handleSave} onLogout={handleLogout} />
