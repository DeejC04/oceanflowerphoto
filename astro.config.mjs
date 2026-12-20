// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    fonts: [{
        name: 'Cormorant Garamond',
        cssVariable: '--font-cormorant-garamond',
        provider: fontProviders.google(),
    },
    {
        name: 'Inter',
        cssVariable: '--font-inter',
        provider: fontProviders.google(),
    }]
});
