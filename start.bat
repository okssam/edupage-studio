@echo off
chcp 65001 > nul
echo ====================================================
echo   EduPage Studio - 교육 상세페이지 생성 AI
echo   정옥선 AI 넘버원 x 한국미래AI협회
echo ====================================================
echo.
echo [1/2] 백엔드 서버 시작 중... (포트 3001)
start "EduPage-Server" cmd /k "cd /d %~dp0server && node server.js"
timeout /t 2 > nul
echo [2/2] 프론트엔드 개발 서버 시작 중... (포트 5173)
start "EduPage-Client" cmd /k "cd /d %~dp0client && npm run dev"
timeout /t 3 > nul
echo.
echo ✅ EduPage Studio 실행 완료!
echo    브라우저: http://localhost:5173
echo.
echo ⚠️  .env 파일에 API 키를 설정했는지 확인하세요:
echo    GEMINI_API_KEY=your_key_here
echo    NANOBANANA_API_KEY=your_key_here
echo.
start http://localhost:5173
pause
