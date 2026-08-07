import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import siteConfig from './src/data/site-config';
// https://astro.build/config
export default defineConfig({
    site: siteConfig.website,
    vite: {
        plugins: [tailwindcss()]
    },
    integrations: [mdx(), sitemap()],
    redirects: {
        '/feed/podcast': 'https://feeds.blubrry.com/feeds/ontheverge.xml',
        '/feed/podcast/': 'https://feeds.blubrry.com/feeds/ontheverge.xml',
    }
});
