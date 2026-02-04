import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit()],
	server: {
		proxy: {
			'/api/fred': {
				target: 'https://api.stlouisfed.org',
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/api\/fred/, '/fred')
			}
		}
	}
});
