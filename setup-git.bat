@echo off
REM Add Git to Windows PATH permanently
REM This batch file adds Git to system PATH so 'git' works in any PowerShell/CMD window

echo Adding Git to System PATH...
setx PATH "%PATH%;C:\Program Files\Git\cmd"

echo.
echo ✓ Git has been added to system PATH!
echo ✓ Please restart PowerShell for changes to take effect
echo.
pause
