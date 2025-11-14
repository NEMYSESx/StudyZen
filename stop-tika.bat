@echo off
REM Simple script to stop Apache Tika Server

echo Stopping Tika server container...
docker-compose down tika

if errorlevel 1 (
    echo Trying direct docker stop...
    docker stop tika-server >nul 2>&1
    docker rm tika-server >nul 2>&1
    if errorlevel 1 (
        echo Tika container may not be running.
    ) else (
        echo Tika server stopped successfully.
    )
) else (
    echo Tika server stopped successfully.
)
pause

