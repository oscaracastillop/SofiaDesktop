const { autoUpdater } = require('electron-updater');

function initUpdater() {
  autoUpdater.checkForUpdatesAndNotify();
}

module.exports = initUpdater;