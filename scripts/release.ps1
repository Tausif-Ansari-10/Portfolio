$ErrorActionPreference = 'Stop'

Set-Location -LiteralPath (Resolve-Path (Join-Path $PSScriptRoot '..'))

Write-Host 'Running deploy checks...' -ForegroundColor Cyan
pnpm run check

Write-Host 'Deploying to Vercel production...' -ForegroundColor Cyan
npx vercel --prod
