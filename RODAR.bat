@echo off
title Portfolio DIOGOSEC
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js nao encontrado. Instale a versao 22 em https://nodejs.org e tente de novo. & pause & exit /b 1)
if not exist node_modules\.bin\next.cmd (
  echo Instalando dependencias, so na primeira vez...
  call npm ci || (echo Falhou a instalacao. Me mande o erro acima. & pause & exit /b 1)
)
echo.
echo Subindo em http://localhost:3000 - para parar, feche esta janela.
start "" /b cmd /c "timeout /t 7 /nobreak >nul & start http://localhost:3000"
call npm run dev -- -p 3000
pause
