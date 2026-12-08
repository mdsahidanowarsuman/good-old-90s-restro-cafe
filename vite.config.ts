import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

/**
 * Multi-page static site Vite config for preview & dist packaging.
 * The website itself is 100% pure HTML, CSS, and vanilla JS with relative paths
 * and deploys directly on GitHub Pages or Vercel with zero framework runtime.
 */
export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      {
        name: 'copy-static-site-folders',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          for (const folder of ['assets', 'css', 'js']) {
            const srcFolder = path.resolve(__dirname, folder);
            const destFolder = path.resolve(distDir, folder);
            if (fs.existsSync(distDir) && fs.existsSync(srcFolder)) {
              fs.cpSync(srcFolder, destFolder, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          story: path.resolve(__dirname, 'pages/story.html'),
          menu: path.resolve(__dirname, 'pages/menu.html'),
          gallery: path.resolve(__dirname, 'pages/gallery.html'),
          contact: path.resolve(__dirname, 'pages/contact.html'),
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
