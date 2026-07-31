import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base relativo: garante que o build funcione em qualquer subcaminho
// (ex: GitHub Pages serve em /portfolio-projetos/, não na raiz do domínio)
export default defineConfig({
  base: './',
  plugins: [react()],
});
