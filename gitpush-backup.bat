@echo off
cd /d "C:\PRIVATE\AI\1. DEFINITIVNO\AISBP_THE_LEADERSHIP_MATRIX\aisbp-leadership-matrix-main"

echo.
echo ========================================
echo  THE LEADERSHIP MATRIX — GitHub Backup
echo ========================================
echo.

git add -A

set TIMESTAMP=%date:~6,4%-%date:~3,2%-%date:~0,2% %time:~0,2%:%time:~3,2%:%time:~6,2%
git commit -m "Backup %TIMESTAMP%"

git push origin main

echo.
echo ========================================
echo  PUSH COMPLETE
echo ========================================
echo.
pause
