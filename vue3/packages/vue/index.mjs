// ESM entry used by tools like Vite and @vitejs/plugin-vue.
// For local core development we want named exports to come from the
// esm-bundler runtime build instead of the CommonJS `index.js`.
// This mirrors what the published `vue` package does.
export * from './dist/vue.runtime.esm-bundler.js'
export { default } from './dist/vue.runtime.esm-bundler.js'
