# CI/CD Setup TODO

## Overview
Set up automated CI/CD pipeline using GitHub Actions for building and deploying the full-stack app (Vite React frontend + Express.js backend) to Vercel (frontend) and Render (backend).

## Steps
1. **Commit and Push Current Code** ✅
   - Add all changes to git
   - Commit with message "Initial commit for CI/CD setup"
   - Push to https://github.com/PremAhuja21/FSD

2. **Create GitHub Actions Workflow** ✅
   - Create `.github/workflows/ci-cd.yml`
   - Workflow triggers on push to main branch
   - Jobs: CI (lint, build frontend), Deploy Frontend (Vercel), Deploy Backend (Render)

4. **Configure Secrets in GitHub**
   - VERCEL_TOKEN: Obtain from Vercel dashboard
   - VERCEL_ORG_ID: Vercel org ID
   - VERCEL_PROJECT_ID: Project ID for frontend
   - RENDER_API_KEY: Obtain from Render dashboard
   - RENDER_SERVICE_ID: Service ID for backend

5. **Test Deployments**
   - Push changes and monitor GitHub Actions
   - Verify frontend deploys to Vercel
   - Verify backend deploys to Render

## Notes
- Frontend: Static build deployed to Vercel
- Backend: Node.js app deployed to Render with MongoDB
- Environment variables: Set in Vercel/Render dashboards (MONGO_URI, JWT_SECRET, etc.)
