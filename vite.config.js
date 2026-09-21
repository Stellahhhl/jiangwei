import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' 让打包产物既可部署到 GitHub Pages / Netlify 子路径，
// 也能直接打开 dist/index.html 做现场演示。
export default defineConfig({
  plugins: [react()],
  base: './',
})
