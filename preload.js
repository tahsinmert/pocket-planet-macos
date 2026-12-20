const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('pocketPlanetDesktop', {
  isDesktop: true,
  platform: process.platform
});
