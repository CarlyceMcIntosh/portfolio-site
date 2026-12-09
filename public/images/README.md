# Project Images

Place your project images in the corresponding folders below. The current setup uses placeholder images from placeholder.com, but you should replace them with your actual project visuals.

## Image Requirements

- **Format**: PNG, JPG, or WebP
- **Size**: Recommended max 1MB per image (compress for web)
- **Dimensions**: Suggested 1200x800px or similar aspect ratio
- **Naming**: Use descriptive names (e.g., `manhattan-map.png`, `morans-scatterplot.png`)

## Folder Structure

### Manhattan Story Map
`manhattan-story-map/`
- Main story map screenshot
- QGIS layers panel
- Final map visualization
- Neighborhood close-up (optional)

### Unemployment Analysis
`unemployment-analysis/`
- Choropleth unemployment map
- Moran's I scatterplot
- LISA cluster map
- Statistical significance map

### Building Detection
`building-detection/`
- Input satellite imagery
- Ground truth masks
- Model comparison results
- Performance metrics chart

### HomeRentalHub
`homerentalhub/`
- Landlord dashboard view
- Applicant form step (filled with fictional data)
- Landlord review screen

### Other Projects
`other-projects/`
- Balance app screenshot
- byCrissy gallery screenshot

## After Adding Images

Update the image paths in `src/data/projects.js` if you change the filenames.

The current code includes fallback to placeholder.com if images don't load, so the site will work even before you add all images.
