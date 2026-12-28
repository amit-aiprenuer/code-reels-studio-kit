# Code Reels Studio Kit — Windows Setup Script
$ErrorActionPreference = "Stop"
Write-Host "=== Code Reels Studio Kit: Windows Setup ===" -ForegroundColor Cyan

# 1. Locate Python 3.11+
$py = $null
foreach ($cand in @("py -3.12", "py -3.11", "python")) {
    try {
        $ver = Invoke-Expression "$cand --version" 2>$null
        if ($ver -match "Python 3\.(1[1-9]|[2-9][0-9])") { $py = $cand; break }
    } catch {}
}
if (-not $py) {
    Write-Host "ERROR: Python 3.11+ not found. Install via: winget install Python.Python.3.12" -ForegroundColor Red
    exit 1
}
Write-Host "[OK] Using $py" -ForegroundColor Green

# 2. Check Node.js & FFmpeg
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "WARNING: Node.js not found. Install via: winget install OpenJS.NodeJS.LTS" -ForegroundColor Yellow
}
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
    Write-Host "WARNING: FFmpeg not found. Install via: winget install Gyan.FFmpeg" -ForegroundColor Yellow
}

# 3. Create .venv & install Python packages
if (-not (Test-Path ".venv")) {
    Write-Host "Creating Python virtual environment (.venv)..." -ForegroundColor Cyan
    Invoke-Expression "$py -m venv .venv"
}
& .\.venv\Scripts\python.exe -m pip install --upgrade pip
& .\.venv\Scripts\python.exe -m pip install -r requirements.txt

# 4. Install Node dependencies
if (Get-Command npm -ErrorAction SilentlyContinue) {
    Write-Host "Installing Node dependencies (playwright-core)..." -ForegroundColor Cyan
    npm install
}

# 5. Create .env from .env.example if missing
if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "[NEW] Created .env — add your free GEMINI_API_KEY from https://aistudio.google.com/apikey" -ForegroundColor Yellow
}

# 6. Generate starter royalty-free SFX & BGM via FFmpeg
if (Get-Command ffmpeg -ErrorAction SilentlyContinue) {
    Write-Host "Generating starter SFX & ambient BGM..." -ForegroundColor Cyan
    & .\.venv\Scripts\python.exe assets\generate_starter_audio.py
}

# 7. Run doctor check
Write-Host ""
& .\.venv\Scripts\python.exe doctor.py
Write-Host ""
Write-Host "Setup complete! Test render now with:" -ForegroundColor Green
Write-Host "  .\.venv\Scripts\python.exe engine\build_reel.py reels\DAY15_BRANDING --demo-voice" -ForegroundColor White
