import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],

  build: {
    // Build as a regular app, not a library
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      input: {
        button: './src/components/button/index.ts',
      },
      output: {
        entryFileNames: '[name].js',
      },
      external: [],
    },
  },
})
