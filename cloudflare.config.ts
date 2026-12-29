import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "my-astro-app",
		compatibilityDate: "2026-09-23",
		compatibilityFlags: [
			"nodejs_compat",
			"global_fetch_strictly_public",
		],
		// entrypoint: "dist/_worker.js/index.js",
		observability: {
			enabled: true,
		},
		env: {
			SESSION: bindings.kv({
				id: "b003042f3b1f4ce39b435cc2c21889f9",
			}),
			ASSETS: 
			bindings.assets(),		
		},
	},
});
