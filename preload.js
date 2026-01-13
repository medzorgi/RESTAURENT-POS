/**
 * Preload script for Restaurant POS Desktop App
 * 
 * This script runs in a privileged context before the renderer process loads.
 * It provides a secure bridge between the main process and renderer process.
 * 
 * With contextIsolation enabled, the renderer cannot access Node.js APIs directly.
 * Any APIs that need to be exposed to the renderer should be done through
 * contextBridge.exposeInMainWorld().
 */

const { contextBridge } = require('electron');

// Currently, the POS application is self-contained and doesn't need
// any Node.js APIs exposed to the renderer. The existing localStorage
// functionality works natively in the Electron renderer.

// If future features require main process communication, expose APIs here:
// contextBridge.exposeInMainWorld('electronAPI', {
//   // Example: Send message to main process
//   // sendMessage: (channel, data) => ipcRenderer.send(channel, data),
//   // Example: Receive message from main process
//   // onMessage: (channel, callback) => ipcRenderer.on(channel, callback)
// });

// Log that preload script has loaded (for debugging)
console.log('Preload script loaded successfully');
