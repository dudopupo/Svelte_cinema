import { paraglideVitePlugin } from '@inlang/paraglide-js';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Base path for GitHub Pages project sites (e.g. `https://user.github.io/repo/`).
// Set via `BASE_PATH=/repo/` at build time. Leave empty for user pages or a custom
// domain served from the root.
// SvelteKit `paths.base` must be empty or a root-relative path that starts with
// `/` but does NOT end with `/` (e.g. `/Svelte_cinema`).
const rawBase = (process.env.BASE_PATH ?? '').replace(/^\/+|\/+$/g, '');
const base: '' | `/${string}` = rawBase ? (`/${rawBase}` as `/${string}`) : '';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			paths: base ? { base } : undefined,

			// adapter-static emits a fully static SPA (see src/routes/+layout.ts `ssr = false`).
			// `404.html` is the SPA fallback so GitHub Pages serves the app on any route.
			adapter: adapter({ fallback: '404.html', strict: false })
		}),

		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide',
			emitTsDeclarations: true
		})
	]
});
