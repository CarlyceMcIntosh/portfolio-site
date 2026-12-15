export const softwareProjects = [
  {
    id: 'balance',
    title: 'Balance — AI Chat Application',
    description: 'Full-stack AI-powered journaling app with dual interaction modes (Reflect & Focus) and Canvas LMS integration.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Supabase', 'OpenAI API'],
    image: null,
    github: '#',
    demo: '#',
  },
  {
    id: 'bycrissy',
    title: 'byCrissy Photography Client Gallery',
    description: 'Custom photography platform with client authentication and private gallery management.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'MongoDB', 'Cloudinary'],
    image: null,
    github: '#',
    demo: '#',
  },
  {
    id: 'wedding-site',
    title: 'Client Wedding Website',
    description: 'Custom wedding website built for a client.',
    stack: ['React', 'Tailwind CSS'],
    image: null,
    github: '#',
    demo: 'https://crystal-andrew-wedding.netlify.app/',
  },
  {
    id: 'ollie',
    title: 'Ollie',
    description: 'Project in progress.',
    stack: ['React', 'TypeScript'],
    image: null,
    github: '#',
    demo: '#',
  },
];

export const gisProjects = [
  {
    id: 'manhattan-gis',
    title: 'Manhattan Interactive GIS Story Map',
    date: 'Spring 2026',
    description: 'Explored spatial relationships between median income, bike infrastructure, bridges, and tourist locations in Manhattan, NY using QGIS and NYC open data.',
    tools: ['QGIS', 'NYC Open Data', 'Census Data'],
    methods: ['Spatial Analysis', 'Overlay Analysis', 'Data Visualization'],
    findings: 'Observed visual patterns suggesting higher-income areas, especially south of Central Park, had more bike routes, bike parking, and tourism activity, while bridges did not show a clear relationship.',
    tags: ['QGIS', 'GIS', 'Spatial Analysis'],
    demo: 'https://manhattan-interactive-gis-map.netlify.app/',
    images: []
  },
  {
    id: 'unemployment-analysis',
    title: 'New York Unemployment Spatial Autocorrelation Analysis',
    date: 'Spring 2026',
    description: 'Analyzed spatial patterns in 2023 county-level unemployment rates across New York using Global Moran\'s I and LISA cluster analysis.',
    tools: ['Python', 'GeoPandas', 'Spatial Statistics'],
    methods: ['Global Moran\'s I', 'LISA', 'Spatial Autocorrelation'],
    findings: 'Detected weak but statistically significant positive spatial autocorrelation in 2023 county unemployment rates, with Global Moran\'s I = 0.1300 and simulated p-value = 0.0120. Local analysis found that about 16.13% of locations had statistically significant clusters/outliers, mostly in southern New York.',
    tags: ['Spatial Statistics', 'Autocorrelation', 'LISA', 'Mapping'],
    images: [
      { src: '/images/unemployment-analysis/global-moran-scatterplot.png', caption: 'Global Moran\'s I Scatterplot' },
      { src: '/images/unemployment-analysis/moran-cluster-map.png', caption: 'Moran Cluster Map' },
      { src: '/images/unemployment-analysis/significance-map.png', caption: 'Statistical Significance Map' },
      { src: '/images/unemployment-analysis/scatterplot-quadrant-map.png', caption: 'Scatterplot Quadrant Map' },
    ]
  },
  {
    id: 'building-detection',
    title: 'Spatial AI Building Detection: Model Comparison Study',
    date: 'Spring 2026',
    description: 'Compared U-Net, DeepLabV3, and SegFormer segmentation models for automated building detection using raster imagery and building footprint labels from an area in Purchase, NY.',
    tools: ['Python', 'Rasterio', 'GeoAI', 'GeoJSON', 'Deep Learning'],
    methods: ['U-Net', 'DeepLabV3', 'SegFormer', 'Semantic Segmentation'],
    findings: 'U-Net performed best, achieving the highest IoU of 0.726702 and Dice score of 0.825923, with the strongest visual match to the ground truth labels.',
    tags: ['GeoAI', 'Deep Learning', 'Computer Vision', 'Raster Imagery'],
    images: [
      { src: '/images/building-detection/input-raster-ground-truth.png', caption: 'Input Raster and Ground Truth Labels' },
      { src: '/images/building-detection/unet-predicted-mask.png', caption: 'U-Net Predicted Mask' },
      { src: '/images/building-detection/deeplabv3-predicted-mask.png', caption: 'DeepLabV3 Predicted Mask' },
      { src: '/images/building-detection/segformer-predicted-mask.png', caption: 'SegFormer Predicted Mask' },
    ]
  }
];
