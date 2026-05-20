// AIGC START
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import path from 'node:path'

const projectRoot = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  // 入口 index.html 位于 src/，与 Render/GitHub 上的结构一致
  root: path.resolve(projectRoot, 'src'),
  publicDir: path.resolve(projectRoot, 'public'),
  base: '/',
  plugins: [vue()],
  build: {
    outDir: path.resolve(projectRoot, 'dist'),
    emptyOutDir: true,
    assetsDir: 'assets',
  },
  resolve: {
    alias: {
      '@': path.resolve(projectRoot, 'src'),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
})
// AIGC END
