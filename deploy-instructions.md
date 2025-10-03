# Deployment Instructions for Vercel

## Environment Variables Setup

In your Vercel project dashboard, go to **Settings → Environment Variables** and add:

### Production Environment Variables
- `VITE_API_BASE_URL` = `http://localhost:5000` (replace with your actual Flask API URL)
- `VITE_ENABLE_MOCK_API` = `true` (set to 'false' when real API is available)

## Deploy Steps

1. **Push your code to GitHub** (if not already done):
   ```bash
   git add .
   git commit -m "Configure MSW for production and API base URL"
   git push origin main
   ```

2. **Automatic deployment**: Vercel will automatically deploy when you push to the main branch.

3. **Manual deployment** (if needed):
   ```bash
   npm run build
   npx vercel --prod
   ```

## Testing the Deployment

1. Visit your Vercel URL
2. Open browser DevTools → Network tab
3. Navigate through the app - you should see:
   - API calls being intercepted by MSW (showing as "from ServiceWorker" in DevTools)
   - Mock data being returned
   - All components loading correctly

## Switching to Real API

When your Flask API is ready:

1. Update `VITE_API_BASE_URL` to your Flask API URL (e.g., `https://your-flask-api.herokuapp.com`)
2. Set `VITE_ENABLE_MOCK_API` to `false`
3. Redeploy

## Troubleshooting

If mock data isn't loading:

1. **Check browser console** for any errors
2. **Verify service worker** is registered: Go to DevTools → Application → Service Workers
3. **Check environment variables** in Vercel dashboard
4. **Clear browser cache** and try again
5. **Check Network tab** to see if MSW is intercepting requests

## Local Development

For local development, use:
```bash
npm run dev
```

This will automatically use the `.env.local` or `.env.development` settings.