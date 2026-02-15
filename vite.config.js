import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/a/',  // 👈 ★この1行を追加します（前後の / を忘れないように！）
})
