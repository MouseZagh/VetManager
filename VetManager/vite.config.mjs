import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
const proxy={'/api':{target:process.env.API_TARGET||'http://127.0.0.1:3000',changeOrigin:true}};
export default defineConfig({root:'frontend/react',plugins:[react()],server:{host:'127.0.0.1',port:5173,strictPort:true,proxy},preview:{host:'127.0.0.1',proxy},build:{outDir:'dist'}});
