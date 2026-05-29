# Customization Guide

## Quick Personalization

### 1. Update Your Name and Title

**File**: `src/components/Hero.jsx`

```jsx
<h1>Your Name Here</h1>
<p>Your Title Here</p>
```

### 2. Update Contact Information

**File**: `src/components/Footer.jsx`

Replace the placeholder links:
- Email: `mailto:your.email@example.com`
- GitHub: `https://github.com/yourusername`
- LinkedIn: `https://linkedin.com/in/yourusername`

### 3. Update Project Data

**File**: `src/data/projects.js`

Edit the `spatialProjects` and `otherProjects` arrays with your actual:
- Project titles
- Descriptions
- Tools and methods
- Findings
- Tags
- Image paths

### 4. Update About Section

**File**: `src/components/About.jsx`

Replace the bio text with your own introduction.

## Advanced Customization

### Change Colors

**File**: `tailwind.config.js`

```js
colors: {
  'cyber-cyan': '#00ffff',  // Change primary cyan
  'cyber-cyan-dark': '#00e5e5',  // Change secondary cyan
}
```

**File**: `src/index.css`

Adjust glow effects, shadows, and other custom styles.

### Change Fonts

**File**: `src/index.css` (line 1)

Replace Google Fonts import URL with different fonts.

**File**: `tailwind.config.js`

Update font family definitions:
```js
fontFamily: {
  'orbitron': ['YourFont', 'sans-serif'],
  'inter': ['YourBodyFont', 'sans-serif'],
}
```

### Adjust Spacing and Layout

**Files**: All component files

Look for Tailwind classes like:
- `py-20` (padding vertical)
- `px-6` (padding horizontal)
- `gap-8` (spacing between elements)
- `max-w-6xl` (max container width)

Change the numbers to adjust spacing.

### Modify Card Styles

**File**: `src/index.css`

Find the `.cyber-card` class and adjust:
- Background colors
- Border styles
- Hover effects
- Shadows

### Add/Remove Sections

**File**: `src/App.jsx`

Add new sections by creating a new component and importing it, or remove existing sections by commenting them out.

### Change Navigation Items

**File**: `src/components/Navbar.jsx`

Add or remove navigation buttons in the nav menu.

## Component Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top navigation with dark mode toggle
│   ├── Hero.jsx            # Landing section
│   ├── About.jsx           # About section
│   ├── ProjectCard.jsx     # Main project cards
│   ├── ImageGallery.jsx    # Image grid with modal
│   ├── ImageModal.jsx      # Full-screen image viewer
│   ├── OtherProjectCard.jsx # Simplified project cards
│   ├── DarkModeToggle.jsx  # Theme switcher
│   └── Footer.jsx          # Footer with social links
└── data/
    └── projects.js         # All project content
```

## Styling Reference

### Tailwind Custom Classes

Defined in `src/index.css`:

- `.cyber-glow` - Neon text glow effect
- `.cyber-border` - Border with hover effect
- `.cyber-button` - Styled button
- `.cyber-card` - Project card style
- `.cyber-tag` - Technology tag style

### Responsive Design

Components use Tailwind's responsive prefixes:
- `md:` - Medium screens (768px+)
- `lg:` - Large screens (1024px+)

Example: `text-2xl md:text-4xl` - smaller on mobile, larger on desktop

## Tips

1. **Test changes locally**: Run `npm run dev` after making changes
2. **Use browser DevTools**: Inspect elements to understand styling
3. **Tailwind IntelliSense**: Install the VS Code extension for autocomplete
4. **Keep it simple**: Don't over-customize; the design is intentionally clean

## Color Palette Quick Reference

### Dark Mode (Default)
- Background: `#000000` (black)
- Text: `#d1d5db` (light gray)
- Headings: `#00ffff` (neon cyan)
- Cards: `#1a1a1a` (dark gray)
- Borders: `#404040` (medium gray)

### Light Mode
- Background: `#ffffff` (white)
- Text: `#1a1a1a` (dark gray)
- Headings: `#00e5e5` (cyan)
- Cards: `#ffffff` (white)
- Borders: `#e5e7eb` (light gray)

## Need Help?

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
