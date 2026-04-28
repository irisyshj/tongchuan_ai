@echo off
chcp 65001 >nul
REM Build PDF via Chrome/Edge headless (no LaTeX needed).
REM Usage: scripts\build-pdf-chrome.bat
REM
REM Pipeline: mdbook build -> book/html/print.html -> Chrome --print-to-pdf -> output/book.pdf

cd /d "%~dp0\.."

echo === Build PDF (Chrome headless) ===

where mdbook >nul 2>&1
if errorlevel 1 (
    echo ERROR: mdbook not found. Install with: cargo install mdbook
    pause
    exit /b 1
)

set "BROWSER="
if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    set "BROWSER=C:\Program Files\Google\Chrome\Application\chrome.exe"
) else if exist "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" (
    set "BROWSER=C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
) else if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
    set "BROWSER=C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
) else if exist "C:\Program Files\Microsoft\Edge\Application\msedge.exe" (
    set "BROWSER=C:\Program Files\Microsoft\Edge\Application\msedge.exe"
)

if "%BROWSER%"=="" (
    echo ERROR: Chrome/Edge not found
    pause
    exit /b 1
)
echo Browser: %BROWSER%

echo Step 1/2: mdbook build
call mdbook build
if errorlevel 1 (
    echo ERROR: mdbook build failed
    pause
    exit /b 1
)

if not exist "book\html\print.html" (
    echo ERROR: book\html\print.html not generated. Check book.toml [output.html.print] enable = true
    pause
    exit /b 1
)

if not exist output mkdir output
set "OUTPUT=%CD%\output\book.pdf"
set "INPUT=file:///%CD:\=/%/book/html/print.html"

echo Step 2/2: Chrome headless --print-to-pdf
"%BROWSER%" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf-no-header --print-background --virtual-time-budget=8000 --print-to-pdf="%OUTPUT%" "%INPUT%"

if exist "%OUTPUT%" (
    echo.
    echo === PDF generated successfully ===
    echo File: %OUTPUT%
    for %%I in ("%OUTPUT%") do echo Size: %%~zI bytes
) else (
    echo ERROR: PDF generation failed
    pause
    exit /b 1
)

pause
