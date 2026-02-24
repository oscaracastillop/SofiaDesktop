const initUpdater = require('./infrastructure/updater/updater');

app.whenReady().then(() => {
  createWindow();
  initUpdater();
});