# Deployment Guide for Render.com

## 🚀 Deploy to Render

This guide will help you deploy the RAISEC Career API to Render.com.

### Prerequisites

1. **GitHub Account**: Your code needs to be in a GitHub repository
2. **Render Account**: Sign up at [render.com](https://render.com)
3. **Gemini API Key**: Your Google Gemini API key

### Step 1: Prepare Your Repository

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: RAISEC Career API"
   ```

2. **Create GitHub Repository**:
   - Go to GitHub and create a new repository
   - Follow the instructions to push your code:
   ```bash
   git remote add origin https://github.com/yourusername/raisec-career-api.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Deploy on Render

1. **Connect to Render**:
   - Go to [render.com](https://render.com) and sign in
   - Click "New +" → "Web Service"
   - Connect your GitHub account and select your repository

2. **Configure Deployment**:
   - **Name**: `raisec-career-api`
   - **Environment**: `Node`
   - **Region**: Choose closest to your users
   - **Branch**: `main`
   - **Build Command**: `./build.sh` (or leave empty to use npm install)
   - **Start Command**: `node server.js`

3. **Environment Variables**:
   Add these environment variables in Render dashboard:
   - `GEMINI_API_KEY`: Your Google Gemini API key
   - `NODE_ENV`: `production`

4. **Advanced Settings**:
   - **Health Check Path**: `/api/health`
   - **Auto-Deploy**: Yes (recommended)

### Step 3: Access Your API

Once deployed, your API will be available at:
```
https://your-app-name.onrender.com
```

### API Endpoints

- **POST** `/api/career-guidance` - Main career guidance endpoint
- **GET** `/api/health` - Health check
- **GET** `/api/info` - API information

### Example Usage

```bash
curl -X POST https://your-app-name.onrender.com/api/career-guidance \
  -H "Content-Type: application/json" \
  -d '{"trait": "R", "question": "Should I study engineering or become a mechanic?"}'
```

### Troubleshooting

1. **Build Fails**:
   - Check the build logs in Render dashboard
   - Ensure all dependencies are in package.json
   - Verify Node.js version compatibility

2. **API Not Responding**:
   - Check the service logs
   - Verify environment variables are set
   - Check health endpoint: `/api/health`

3. **Gemini API Errors**:
   - Verify API key is correct
   - Check Gemini API quotas and billing
   - Review error logs for specific error messages

### Monitoring

- **Logs**: View real-time logs in Render dashboard
- **Metrics**: Monitor performance and usage
- **Health Checks**: Automatic health monitoring via `/api/health`

### Scaling

Render will automatically scale your service based on traffic. You can configure:
- **Minimum Instances**: 1 (free tier)
- **Maximum Instances**: Up to your plan limit
- **Auto-scaling**: Based on CPU/memory usage

### Cost

- **Free Tier**: 750 hours/month (suitable for testing)
- **Paid Plans**: Starting at $7/month for production use
- **Sleep Mode**: Free tier services sleep after 15 minutes of inactivity

### Security

- HTTPS is automatically enabled
- Environment variables are encrypted
- CORS is configured for production
- Input validation and error handling included

### Updates

When you push to your main branch, Render will automatically:
1. Pull the latest code
2. Run the build command
3. Deploy the new version
4. Perform health checks

### Support

For issues with deployment:
1. Check Render documentation
2. Review service logs
3. Contact Render support
4. Check GitHub issues for this project
