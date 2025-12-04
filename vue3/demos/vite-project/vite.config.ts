import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      // Use local Vue3 core build for the app bundle (browser),
      // while Node-side tooling (like @vitejs/plugin-vue) still uses
      // the normal dependency resolution.
      vue: fileURLToPath(
        new URL('../../packages/vue/dist/vue.runtime.esm-bundler.js', import.meta.url),
      ),
    },
  },
})
