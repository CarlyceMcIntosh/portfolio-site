# Deployment Guide

## Netlify Deployment (Recommended)

### Option 1: Drag and Drop (Fastest)

1. Build your project:
   ```bash
   npm run build
   ```

2. Go to [Netlify Drop](https://app.netlify.com/drop)

3. Drag and drop the `dist` folder

4. Your site will be live in seconds!

### Option 2: GitHub Integration (Best for updates)

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. Go to [Netlify](https://app.netlify.com/)

3. Click "Add new site" → "Import an existing project"

4. Connect to your GitHub repository

5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

6. Click "Deploy site"

### Custom Domain (Optional)

1. Go to your site settings on Netlify
2. Navigate to "Domain management"
3. Click "Add custom domain"
4. Follow the instructions to update your DNS settings

## Alternative Deployment Options

### Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### GitHub Pages

1. Install gh-pages:
   ```bash
   npm install -D gh-pages
   ```

2. Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "vite build && gh-pages -d dist"
   }
   ```

3. Update `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## Before Deployment Checklist

- [ ] Add all your project images to `public/images/`
- [ ] Update personal information in `src/components/Hero.jsx`
- [ ] Update contact links in `src/components/Footer.jsx`
- [ ] Update project descriptions in `src/data/projects.js`
- [ ] Test the site locally (`npm run dev`)
- [ ] Build successfully (`npm run build`)
- [ ] Preview production build (`npm run preview`)

## Updating Your Live Site

### If using drag-and-drop:
1. Make your changes
2. Run `npm run build`
3. Drag the new `dist` folder to your Netlify site dashboard

### If using GitHub integration:
1. Make your changes
2. Commit and push to GitHub
3. Netlify will automatically rebuild and deploy

## Troubleshooting

**Build fails:**
- Check that all dependencies are installed (`npm install`)
- Verify Node.js version is 18+
- Review build logs for errors

**Images not loading:**
- Ensure images are in `public/images/`
- Check image paths in `src/data/projects.js`
- Verify image file extensions are lowercase

**Dark mode not persisting:**
- Check browser localStorage is enabled
- Clear cache and reload

**Site looks broken:**
- Hard refresh (Cmd+Shift+R or Ctrl+Shift+R)
- Check browser console for errors
- Verify Tailwind CSS is configured correctly

## Need Help?

- Netlify Docs: https://docs.netlify.com/
- Vite Docs: https://vitejs.dev/guide/
- Tailwind CSS Docs: https://tailwindcss.com/docs
