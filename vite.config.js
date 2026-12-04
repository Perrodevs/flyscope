import { defineConfig } from 'vite'
export default defineConfig({base: '/flyscope/', build: {rollupOptions: {output: {manualChunks: {graphics: ['three']}}}}})
