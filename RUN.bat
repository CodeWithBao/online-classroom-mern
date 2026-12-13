@echo off
setlocal EnableExtensions
chcp 65001 >nul
cd /d "%~dp0" || exit /b 1
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 22 ? 0 : 1)" 2>nul
if errorlevel 1 (
    echo Cần cài Node.js 22 trở lên kèm npm.
    goto fail
)
set "npm_config_cache=%CD%\node_modules\.cache\npm"
set "TEMP=%CD%\node_modules\.cache\tmp"
set "TMP=%TEMP%"
set "MONGOMS_DOWNLOAD_DIR=%CD%\server\node_modules\.cache\mongodb-binaries"
if not defined DEMO_DB_PATH set "DEMO_DB_PATH=classroom-demo"
if not exist "node_modules\.bin\concurrently.cmd" goto missing
if not exist "server\node_modules\mongodb-memory-server\package.json" goto missing
if not exist "client\node_modules\.bin\vite.cmd" goto missing
if not exist "%TEMP%" mkdir "%TEMP%" || goto fail
echo ClassRoom: http://localhost:5173
echo Hãy đợi API báo Demo ready. Nhấn Ctrl+C để dừng.
call npm run dev:demo
if errorlevel 1 goto fail
exit /b 0

:missing
echo Thiếu thư viện. Chạy lần lượt ba lệnh sau tại thư mục dự án:
echo   npm ci
echo   npm --prefix server ci
echo   npm --prefix client ci
:fail
echo Không thể khởi chạy ClassRoom. Kiểm tra thông báo phía trên.
pause
exit /b 1
