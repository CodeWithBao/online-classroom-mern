@echo off
setlocal EnableExtensions DisableDelayedExpansion
title ClassRoom - DNTU
pushd "%~dp0" || exit /b 1
echo === ClassRoom - Lop hoc truc tuyen ===
for %%F in (package.json server\src\demo.js client\package.json server\package.json) do if not exist "%%F" goto wrongdir
where node.exe >nul 2>&1 || goto neednode
where npm.cmd >nul 2>&1 || goto neednode
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 22 ? 0 : 1)" || goto neednode
set "PORT=5000"
if not defined DEMO_DB_PATH set "DEMO_DB_PATH=classroom-demo"
node -e "for(const port of [5000,5173]){const s=require('net').createServer();s.on('error',()=>{console.error('Khong the mo cong '+port+'. Hay dung ung dung dang dung cong nay roi thu lai.');process.exitCode=1});s.listen(port,port===5173?'localhost':'127.0.0.1',()=>s.close())}" || goto failed
echo [1/2] Kiem tra thu vien. Lan dau can Internet de tai thu vien va MongoDB.
call :deps . concurrently || goto failed
call :deps server mongodb-memory-server || goto failed
call :deps client vite || goto failed
echo [2/2] Dang khoi dong ClassRoom. Vui long giu cua so nay mo.
echo Dia chi: http://localhost:5173 - Nhan Ctrl+C de dung.
start "" /b node -e "const wait=ms=>new Promise(r=>setTimeout(r,ms)); (async()=>{for(let i=0;i<300;i++){try{const get=path=>fetch('http://localhost:'+path,{signal:AbortSignal.timeout(2000)});if((await (await get('5000/api/health')).json()).data.status==='ok' && (await get('5173/')).ok){require('child_process').execFileSync('rundll32.exe',['url.dll,FileProtocolHandler','http://localhost:5173/']);return}}catch{}await wait(1000)}})()"
call npm.cmd run dev:demo
if errorlevel 1 goto failed
popd
exit /b 0

:deps
pushd "%~1" || exit /b 1
if not exist package-lock.json goto missinglock
node -e "const fs=require('fs'),stamp='node_modules/.classroom-ready',sig=require('crypto').createHash('sha256').update(fs.readFileSync('package-lock.json')).update(fs.readFileSync('package.json')).update(process.version+process.platform+process.arch).digest('hex');process.exit(fs.existsSync('node_modules/'+process.argv[1]+'/package.json') && fs.existsSync(stamp) && fs.readFileSync(stamp,'utf8')===sig ? 0 : 1)" %~2
if not errorlevel 1 goto ready
echo Dang cai thu vien trong %~1 ...
call npm.cmd ci --include=dev --no-audit --no-fund
if errorlevel 1 goto depfail
node -e "const fs=require('fs');fs.writeFileSync('node_modules/.classroom-ready',require('crypto').createHash('sha256').update(fs.readFileSync('package-lock.json')).update(fs.readFileSync('package.json')).update(process.version+process.platform+process.arch).digest('hex'))"
if errorlevel 1 goto depfail
:ready
popd
exit /b 0
:missinglock
echo Thieu package-lock.json trong %~1. Hay giai nen day du ma nguon.
:depfail
popd
exit /b 1
:wrongdir
echo Hay dat file BAT canh package.json, cung cap voi thu muc client va server.
goto failed
:neednode
echo Can Node.js 22 tro len va npm. Cai Node.js LTS tai https://nodejs.org/ roi mo lai file nay.
:failed
echo Khong the khoi dong ClassRoom. Xem thong bao phia tren.
pause
popd
exit /b 1
