import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** Adds canonical + absolute social-image URLs when VITE_SITE_URL (or a Vercel domain) is known. */
function seo(siteUrl: string): Plugin {
  return {
    name: 'seo-urls',
    transformIndexHtml(html) {
      const out = html.replaceAll('%OG_IMAGE%', `${siteUrl}/og.png`);
      if (!siteUrl) return out;
      return out.replace(
        '</head>',
        `    <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />\n  </head>`,
      );
    },
  };
}

/** Preloads the two fonts above the fold so the headline does not reflow when they arrive. */
function preloadFonts(): Plugin {
  return {
    name: 'preload-fonts',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        return Object.keys(ctx.bundle ?? {})
          .filter((file) => /(bricolage-grotesque-latin-wdth|manrope-latin-wght)-normal.*\.woff2$/.test(file))
          .map((file) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${file}`, crossorigin: '' },
            injectTo: 'head' as const,
          }));
      },
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL;
  const siteUrl = (env.VITE_SITE_URL || (vercel ? `https://${vercel}` : '')).replace(/\/$/, '');
  return { plugins: [react(), tailwindcss(), seo(siteUrl), preloadFonts()] };
});
