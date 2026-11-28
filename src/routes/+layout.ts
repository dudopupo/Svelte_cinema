import type { LayoutLoad } from './$types';
import { getCurrentUser } from '$lib/modules/Auth';

// Full SPA: the static host (GitHub Pages) cannot run server-side rendering.
export const ssr = false;

export const load: LayoutLoad = async () => {
	const user = await getCurrentUser();
	return { user };
};
