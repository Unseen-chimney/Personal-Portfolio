import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss({
      theme: {
        screens: {
          extend: {
            ssm: '375px',
            sm: '640px',
            md: '768px',
            lg: '1024px',
          },
        },
      },
    }
    ),
  ],
})
