@echo off
REM Simple script to start Apache Tika Server in Docker

echo Starting Apache Tika Server...
docker-compose up -d tika

if errorlevel 1 (
    echo ERROR: Failed to start Tika container
    pause
    exit /b 1
)

echo.
echo Tika server is starting...
echo Wait a few seconds for it to be ready, then check status with: docker ps
echo.
echo To view logs: docker logs -f tika-server
echo To stop Tika: stop-tika.bat
echo.
pause

