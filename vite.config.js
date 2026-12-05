import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const projectRoot = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(projectRoot, 'index.html'),
        websiteCommerce: resolve(projectRoot, 'services/websites-ecommerce/index.html'),
        businessAutomation: resolve(projectRoot, 'services/small-business-automation/index.html'),
      },
    },
  },
})
