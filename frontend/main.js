const { app, BrowserWindow } = require('electron');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

let flaskProcess = null;
let mainWindow = null;

function getFlaskExePath() {
    // إذا كان التطبيق يعمل من داخل مجلد التوزيع
    if (process.env.PORTABLE_EXECUTABLE_DIR) {
        return path.join(process.env.PORTABLE_EXECUTABLE_DIR, 'SmartLabBackend.exe');
    }
    // للتطوير: ابحث عن exe في مجلد backend_dist
    const devPath = path.join(__dirname, '../dist_backend/SmartLabBackend.exe');
    if (fs.existsSync(devPath)) return devPath;
    // خيار آخر: بجوار exe الحالي
    return path.join(path.dirname(app.getPath('exe')), 'SmartLabBackend.exe');
}

function startFlask() {
    const flaskExe = getFlaskExePath();
    console.log('تشغيل الخادم:', flaskExe);
    flaskProcess = spawn(flaskExe, [], { 
        cwd: path.dirname(flaskExe),
        stdio: 'pipe'
    });
    flaskProcess.stdout.on('data', (data) => console.log(`Flask: ${data}`));
    flaskProcess.stderr.on('data', (data) => console.error(`Flask Error: ${data}`));
}

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: { nodeIntegration: false, contextIsolation: true },
        icon: path.join(__dirname, 'icon.ico')
    });
    // انتظار بدء الخادم
    setTimeout(() => {
        mainWindow.loadURL('http://127.0.0.1:5000');
    }, 2000);
    mainWindow.on('closed', () => { mainWindow = null; });
}

app.whenReady().then(() => {
    startFlask();
    createWindow();
});

app.on('window-all-closed', () => {
    if (flaskProcess) flaskProcess.kill();
    if (process.platform !== 'darwin') app.quit();
});