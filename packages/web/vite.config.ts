import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import path from "path";
import runableAnalyticsPlugin from "./vite/plugins/runable-analytics-plugin";
import honoDevPlugin from "./vite/plugins/hono-dev-plugin";

const root = path.resolve(__dirname, "../..");

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, root, '');
	Object.assign(process.env, env);

	return {
		plugins: [
			mode === "development" && honoDevPlugin(),
			react(),
			runableAnalyticsPlugin(),
			tailwind(),
		].filter(Boolean),
		resolve: {
			alias: {
				"@": path.resolve(__dirname, "./src/web"),
			},
		},
		build: {
			chunkSizeWarningLimit: 1700,
			rollupOptions: {
				output: {
					manualChunks: {
						app: [
							"react",
							"react-dom",
							"wouter",
							"zustand",
							"three",
							"@react-three/fiber",
							"@react-three/drei",
						],
					},
				},
			},
		},
		server: {
			allowedHosts: true,
			hmr: { overlay: false, },
			cors: false
		}
	};
});
