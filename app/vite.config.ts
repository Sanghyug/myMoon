import {defineConfig,loadEnv} from 'vite';
import react from '@vitejs/plugin-react';
import {adSenseConfig} from './src/ads';
export default defineConfig(({mode})=>{
 const config=adSenseConfig(loadEnv(mode,process.cwd(),'VITE_'));
 return {plugins:[react(),{
  name:'adsense-publisher-files',
  transformIndexHtml(){return config.publisherValid?[{tag:'meta',attrs:{name:'google-adsense-account',content:config.client},injectTo:'head' as const}]:[]},
  generateBundle(){if(config.publisherValid)this.emitFile({type:'asset',fileName:'ads.txt',source:'google.com, '+config.client.replace('ca-pub-','pub-')+', DIRECT, f08c47fec0942fa0\n'})},
 }],server:{port:5173},build:{chunkSizeWarningLimit:1200}};
});
