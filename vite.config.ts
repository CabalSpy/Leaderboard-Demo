import { defineConfig } from 'vite';
export default defineConfig({ server: { open: true, port: 5174 }, build: { target: 'es2020' } });
