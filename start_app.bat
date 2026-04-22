@echo off
title SmartLab Manager
echo ===== تشغيل نظام إدارة المختبرات الذكي =====

:: التحقق من Python
python --version >nul 2>&1
if errorlevel 1 (
    echo [خطأ] يرجى تثبيت Python 3.10+
    pause
    exit /b
)

:: تثبيت المتطلبات (أول مرة)
if not exist backend\comlab.db (
    echo تثبيت المتطلبات لأول مرة...
    pip install -r backend\requirements.txt
)

:: تشغيل Electron
cd frontend
npm start
cd ..
pause