import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build: {
    rolldownOptions: {
      onLog(level, log, defaultHandler) {
        const isClientDirectiveNotice = log.code === 'MODULE_LEVEL_DIRECTIVE'
          && /node_modules[\\/](framer-motion|lucide-react|react-router|react-router-dom)[\\/]/.test(log.id ?? '')

        if (level === 'warn' && isClientDirectiveNotice) return
        defaultHandler(level, log)
      },
    },
  },
})
