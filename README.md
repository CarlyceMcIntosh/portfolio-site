# Spatial Data Mining Portfolio

A modern, cyberpunk-styled portfolio showcasing geospatial analysis and spatial AI projects.

## Features

- 🎨 Evolved cyberpunk aesthetic with neon cyan accents
- 🌓 Dark/light mode toggle (dark mode default)
- 📱 Fully responsive design
- 🖼️ Interactive image galleries with modal view
- ⚡ Built with React + Vite + Tailwind CSS

## Project Structure

```
├── public/
│   └── images/          # Project images organized by project
├── src/
│   ├── components/      # React components
│   ├── data/           # Project data
│   ├── App.jsx         # Main app component
│   └── index.css       # Tailwind + custom styles
```

## Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Adding Your Images

Place your project images in the corresponding folders:
- `public/images/manhattan-story-map/`
- `public/images/unemployment-analysis/`
- `public/images/building-detection/`
- `public/images/other-projects/`

Images should be web-optimized (compressed, recommended max 1MB each).

## Customization

### Update Personal Information
- Edit `src/components/Hero.jsx` for your name and title
- Edit `src/components/Footer.jsx` for contact links
- Edit `src/data/projects.js` for project details

### Color Customization
Colors are defined in `tailwind.config.js` and can be adjusted there.

## Deployment

### Netlify (Recommended)

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Or connect your GitHub repo for automatic deployments

Build settings:
- Build command: `npm run build`
- Publish directory: `dist`

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- React Icons
- Google Fonts (Orbitron + Inter)

## License

MIT License - feel free to use this template for your own portfolio!
