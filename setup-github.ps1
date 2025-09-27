# PowerShell script to help set up GitHub repository
# Run this script after creating your GitHub repository

Write-Host "🚀 Setting up GitHub repository for Luminax.ai" -ForegroundColor Green
Write-Host ""

# Get GitHub repository URL from user
$repoUrl = Read-Host "Enter your GitHub repository URL (e.g., https://github.com/username/luminax-ai.git)"

if ($repoUrl -eq "") {
    Write-Host "❌ Repository URL is required!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📝 Adding remote origin..." -ForegroundColor Yellow
git remote add origin $repoUrl

Write-Host "📝 Setting main branch..." -ForegroundColor Yellow
git branch -M main

Write-Host "📝 Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main

Write-Host ""
Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
Write-Host ""
Write-Host "🎉 Next steps:" -ForegroundColor Cyan
Write-Host "1. Go to your GitHub repository: $repoUrl" -ForegroundColor White
Write-Host "2. Check that all files are uploaded" -ForegroundColor White
Write-Host "3. Follow the DEPLOYMENT_GUIDE.md for hosting setup" -ForegroundColor White
Write-Host ""
Write-Host "📚 Deployment options:" -ForegroundColor Cyan
Write-Host "• Frontend: Vercel (recommended) or Netlify" -ForegroundColor White
Write-Host "• Backend: Railway (recommended) or Heroku" -ForegroundColor White
Write-Host "• Database: Supabase (recommended)" -ForegroundColor White
Write-Host ""
Write-Host "Happy coding! 🚀" -ForegroundColor Green
