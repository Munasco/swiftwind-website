// @ts-check

import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://swiftwind.vercel.app",
	integrations: [sitemap()],
	vite: {
		plugins: [tailwindcss()],
	},
});
