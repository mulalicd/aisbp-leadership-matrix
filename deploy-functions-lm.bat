@echo off
cd /d "C:\PRIVATE\AI\1. DEFINITIVNO\AISBP_THE_LEADERSHIP_MATRIX\aisbp-leadership-matrix-main"

echo.
echo ============================================
echo  THE LEADERSHIP MATRIX — Deploy Edge Funcs
echo ============================================
echo.

echo [1/3] Deploying admin-create-user...
npx supabase functions deploy admin-create-user --no-verify-jwt --project-ref fwfpnjpwjnlnzijdejfl

echo.
echo [2/3] Deploying admin-list-users...
npx supabase functions deploy admin-list-users --no-verify-jwt --project-ref fwfpnjpwjnlnzijdejfl

echo.
echo [3/3] Deploying admin-toggle-user...
npx supabase functions deploy admin-toggle-user --no-verify-jwt --project-ref fwfpnjpwjnlnzijdejfl

echo.
echo ============================================
echo  DEPLOY COMPLETE
echo ============================================
echo.
pause
