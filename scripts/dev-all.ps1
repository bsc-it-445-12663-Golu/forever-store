$projectRoot = Split-Path -Parent $PSScriptRoot

$apps = @(
  @{ Name = "Backend"; Path = Join-Path $projectRoot "backend"; Command = "npm start" },
  @{ Name = "Frontend"; Path = Join-Path $projectRoot "frontend"; Command = "npm run dev" },
  @{ Name = "Admin"; Path = Join-Path $projectRoot "admin"; Command = "npm run dev" }
)

foreach ($app in $apps) {
  Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location '$($app.Path)'; $($app.Command)"
  ) -WindowStyle Normal
}

Write-Host "Started Backend, Frontend, and Admin in separate terminals."
Write-Host "Backend:  http://localhost:3000"
Write-Host "Frontend: http://localhost:5173"
Write-Host "Admin:    http://localhost:5174"
