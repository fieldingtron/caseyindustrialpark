// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tinaDirective from "./astro-tina-directive/register"

// https://astro.build/config
export default defineConfig({
	site: process.env.SITE_URL || `https://${process.env.VERCEL_URL}`,
	// Old addresses from before the site became Bay 3 and Bay 7 only.
	redirects: {
	  "/blog/building1": "/space/",
	  "/blog/building2": "/space/",
	  "/blog/building4": "/space/",
	  "/blog/building9": "/space/",
	  "/blog/building14": "/space/",
	  "/blog/building3": "/space/bay3/",
	  "/blog/bay7": "/space/bay7/",
	  "/blog": "/space/",
	  "/shop": "/space/",
	  "/utilities": "/space/",
	  "/news": "/",
	  "/about": "/",
	  "/links": "/",
	  "/directions": "/location/",
	  "/maps": "/location/",
	  "/areamap": "/location/",
	  "/localmap": "/location/",
	  "/streetmap": "/location/"
	},
	integrations: [mdx(), sitemap(), react(), tinaDirective()],
});
