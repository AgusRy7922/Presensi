@echo off
title Server Agenda Guru - SMK Negeri 2 Wonogiri
cd /d "%~dp0"
echo Menjalankan server lokal...
where agy-node.cmd >nul 2>nul
if %errorlevel% equ 0 (
    agy-node.cmd server.js
) else (
    where node >nul 2>nul
    if %errorlevel% equ 0 (
        node server.js
    ) else (
        echo Node.js tidak ditemukan, membuka index.html langsung...
        start "" "%~dp0index.html"
    )
)
pause
