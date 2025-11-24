# Start web server for Kumari Kavalan chatbot
Write-Host "Starting web server on http://localhost:8000" -ForegroundColor Green
Write-Host "Open http://localhost:8000/static/index.html in your browser" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

Set-Location -Path "x:\kk assistant"
python -m http.server 8000
