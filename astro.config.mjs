import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://whotrain.com',
  trailingSlash: 'never',
  vite: {
    server: {
      proxy: {
        '^/tutos/playlist\\.xml$': {
          target: 'https://www.youtube.com',
          changeOrigin: true,
          rewrite: () => '/feeds/videos.xml?playlist_id=PLHBr9TBqvZXm0M__LFPPKashfCJGFZPqE',
        },
      },
    },
  },
});
