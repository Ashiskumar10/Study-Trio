@echo off
cd /d "%~dp0"
echo Visit http://127.0.0.1:8000/ and keep this window open.
where py >nul 2>&1
if errorlevel 1 (
 python -m http.server 8000 --bind 127.0.0.1
) else (
 py -3 -m http.server 8000 --bind 127.0.0.1
)
pause
