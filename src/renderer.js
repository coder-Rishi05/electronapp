/**
 * This file will automatically be loaded by vite and run in the "renderer" context.
 * To learn more about the differences between the "main" and the "renderer" context in
 * Electron, visit:
 *
 * https://electronjs.org/docs/tutorial/process-model
 *
 * By default, Node.js integration in this file is disabled. When enabling Node.js integration
 * in a renderer process, please be aware of potential security implications. You can read
 * more about security risks here:
 *
 * https://electronjs.org/docs/tutorial/security
 *
 * To enable Node.js integration in this file, open up `main.js` and enable the `nodeIntegration`
 * flag:
 *
 * ```
 *  // Create the browser window.
 *  mainWindow = new BrowserWindow({
 *    width: 800,
 *    height: 600,
 *    webPreferences: {
 *      nodeIntegration: true
 *    }
 *  });
 * ```
 */

import "./index.css";

console.log(
  '👋 This message is being logged by "renderer.js", included via Vite',
);

// const videoElement = document.querySelector("videp");
// const startBtn = document.querySelector("startBtn");
// const stopBtn = document.querySelector("stopBtn");
// // const videoElement = document.querySelector('');
// const videoSelectElement = document.querySelector("videoSelectBtn");

// import { desktopCapturer, Menu } from "electron";

// async function getVideoSources() {
//   const inputSources = await desktopCapturer.getSources({
//     types: ["window", "screen"],
//   });

//   const videoOptionMenu = Menu.buildFromTemplate(
//     inputSources.map((source) => {
//       return {
//         label: source.name,
//         click: () => selectSource(source),
//       };
//     })
//   );
//   videoOptionMenu.popup();
// }
