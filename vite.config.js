import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  build: { target: 'es2020', manifest: true },
  ssr: { noExternal: ['gsap', '@gsap/react', 'lenis', '@fontsource-variable/archivo'] },
});
