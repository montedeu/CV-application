import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // On WSL or when editing files on mounted Windows drives (e.g. /mnt/c),
    // inotify events may not fire. Enable polling so Vite notices changes.
    watch: {
      usePolling: true,
      // Polling interval in milliseconds (tune if CPU is high)
      interval: 100
    }
  },
})
