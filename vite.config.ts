import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
	server: {
		port: 6789,
	},
	plugins: [react()],
	build: {
		lib: {
			entry: "src/index.ts",
			name: "ReactTwHeadless",
			fileName: (format) => `react-tw-headless.${format}.js`,
		},
		rollupOptions: {
			external: ["react", "react-dom"],
			output: {
				globals: {
					react: "React",
					"react-dom": "ReactDOM",
				},
			},
		},
	},
});
