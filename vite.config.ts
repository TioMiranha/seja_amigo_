import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit()],
	server: {
		watch: {
			ignored: ['**/.git/**', '**/.svelte-kit/**', '**/build/**', '**/node_modules/**'],
			interval: 300,
			usePolling: true
		}
	}
});
