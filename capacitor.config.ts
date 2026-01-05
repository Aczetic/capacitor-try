import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.typeeffect.app',
  appName: 'typeeffect',
  webDir: 'dist',
  server:{
    url: 'http://192.168.31.122:5173',
    cleartext: true,  
  }
};

export default config;
