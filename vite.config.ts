import { defineConfig } from 'vite'
import vitePluginUni from '@dcloudio/vite-plugin-uni'

const uni = (vitePluginUni as any).default || vitePluginUni

export default defineConfig({
  plugins: [uni()]
})
