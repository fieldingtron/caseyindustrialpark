// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tinaDirective from "./astro-tina-directive/register"

// https://astro.build/config
export default defineConfig({
	site: process.env.SITE_URL || 'https://www.caseyindustrialpark.com',
	// Old addresses from before the site became Bay 3 and Bay 7 only.
	redirects: {
	  "/home": "/",
	  "/space": "/",
	  "/blog/building1": "/",
	  "/blog/building2": "/",
	  "/blog/building4": "/",
	  "/blog/building9": "/",
	  "/blog/building14": "/",
	  "/blog/building3": "/space/bay3/",
	  "/blog/bay7": "/space/bay7/",
	  "/blog": "/",
	  "/shop": "/",
	  "/utilities": "/",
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
