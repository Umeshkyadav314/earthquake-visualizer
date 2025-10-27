# Earthquake Visualizer

A professional, interactive web application for visualizing real-time earthquake activity around the world. Built for geography students and seismic enthusiasts to understand global seismic patterns.

## Overview

**Earthquake Visualizer** is a modern, responsive application built with **Next.js 16** and **React 19** that displays real-time earthquake data from the USGS (United States Geological Survey) on an interactive map. The application provides comprehensive filtering, sorting, and statistical analysis of seismic events worldwide.

### User Persona
- **Name:** Casey
- **Occupation:** Geography Student
- **Goal:** Understand seismic patterns and visualize recent earthquake activity globally

## Features

### 🗺️ Interactive Map
- Real-time earthquake visualization using Leaflet.js with react-leaflet
- Color-coded markers by magnitude:
  - **Green:** Magnitude 0-3 (Minor)
  - **Yellow:** Magnitude 3-5 (Light to Moderate)
  - **Orange:** Magnitude 5-7 (Strong to Major)
  - **Red:** Magnitude 7+ (Great)
- Click on markers to view detailed earthquake information
- Zoom and pan controls for easy navigation
- Responsive map that adapts to all screen sizes

### 🌓 Dark/Light Mode
- Toggle between light and dark themes using sun/moon icons
- Persistent theme preference (saved to browser localStorage)
- Smooth transitions between themes
- Optimized color schemes for both modes
- Professional contrast ratios for accessibility

### 📊 Data Analytics
- **Live Statistics Cards:**
  - Total earthquakes in the last 24 hours
  - Maximum magnitude recorded
  - Average magnitude
  - Number of strong earthquakes (magnitude 4+)
- **Magnitude Filter:** Slider to filter earthquakes by minimum magnitude (0-9 scale)
- **Sortable List:** Sort earthquakes by magnitude or time
- **Real-time Updates:** Fresh data from USGS API

### 📱 Responsive Design
- Mobile-first approach with Tailwind CSS v4
- Optimized layouts for:
  - Mobile devices (320px and up)
  - Tablets (768px and up)
  - Desktop (1024px and up)
- Touch-friendly buttons and controls
- Adaptive grid system

### ⚡ Professional Features
- **Error Handling:** Graceful error messages for network issues
- **Loading States:** Visual feedback during data fetching
- **TypeScript Support:** Full type safety throughout the application
- **Accessibility:** Semantic HTML, ARIA labels, and keyboard navigation
- **Clean Code:** Well-organized components with clear documentation

## Technology Stack

### Frontend Framework
- **Next.js 16** - React framework with App Router
- **React 19** - Latest React with modern hooks
- **TypeScript 5.7** - Type-safe development

### Styling & UI
- **Tailwind CSS 4** - Utility-first CSS framework with design tokens
- **Leaflet 1.9.4** - Interactive mapping library
- **react-leaflet 4.2** - React bindings for Leaflet
- **Responsive Design** - Mobile-first approach

### Data Source
- **USGS Earthquake API** - Real-time earthquake data
  - Endpoint: `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson`
  - Updates: Every 15 minutes
  - Coverage: Global seismic events from the last 24 hours

### Development Tools
- **Next.js CLI** - Development and build tools
- **TypeScript** - Type checking
- **Tailwind CSS** - Styling

## Project Structure

\`\`\`
app/
├── layout.tsx                  # Root layout with theme provider
├── page.tsx                    # Main earthquake visualizer page
├── globals.css                 # Global styles and theme variables
└── favicon.ico

components/
├── theme-provider.tsx          # Theme context and toggle
├── earthquake-map.tsx          # Interactive Leaflet map
├── earthquake-stats.tsx        # Statistics cards
└── earthquake-list.tsx         # Sortable earthquake list

public/
└── [static assets]

next.config.js                  # Next.js configuration
tailwind.config.js              # Tailwind CSS configuration
tsconfig.json                   # TypeScript configuration
package.json                    # Dependencies and scripts
\`\`\`

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm/yarn
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Steps

1. **Clone or Download the Project**
   \`\`\`bash
   # If using git
   git clone <repository-url>
   cd earthquake-visualizer
   \`\`\`

2. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Start Development Server**
   \`\`\`bash
   npm run dev
   \`\`\`
   The application will be available at `http://localhost:3000`

4. **Build for Production**
   \`\`\`bash
   npm run build
   \`\`\`

5. **Start Production Server**
   \`\`\`bash
   npm start
   \`\`\`

## Usage

### Viewing Earthquakes
1. Open the application in your browser
2. The interactive map displays all earthquakes from the last 24 hours
3. Markers are color-coded by magnitude for quick identification

### Filtering Data
- Use the **Magnitude Filter** slider to show only earthquakes above a certain magnitude
- Adjust the slider from 0 to 9 to refine results

### Sorting Earthquakes
- Click the **Sort By** dropdown to choose between:
  - **Magnitude (High to Low)** - Strongest earthquakes first
  - **Time (Newest First)** - Most recent earthquakes first

### Viewing Details
- Click on any earthquake marker on the map or in the list
- View detailed information including:
  - Location (latitude, longitude)
  - Magnitude
  - Depth
  - Time of occurrence
  - USGS event page link

### Toggling Theme
- Click the **Sun/Moon icon** in the top-right corner
- Switch between light and dark modes
- Your preference is automatically saved

## API Information

### USGS Earthquake API
- **Base URL:** `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/`
- **Endpoint Used:** `all_day.geojson`
- **Data Format:** GeoJSON
- **Update Frequency:** Every 15 minutes
- **Coverage:** Global seismic events from the last 24 hours
- **No Authentication Required:** Public API, no API key needed

### Data Structure
Each earthquake event includes:
\`\`\`json
{
  "type": "Feature",
  "properties": {
    "mag": 4.5,
    "place": "10 km NW of Oroville, California",
    "time": 1634567890000,
    "updated": 1634567900000,
    "url": "https://earthquake.usgs.gov/earthquakes/eventpage/..."
  },
  "geometry": {
    "type": "Point",
    "coordinates": [-121.5, 39.5, 8.0]
  }
}
\`\`\`

## Customization

### Changing Colors
Edit the CSS variables in `app/globals.css`:
\`\`\`css
:root {
  --primary: hsl(0 84.2% 60.2%);
  --secondary: hsl(240 4.8% 95.9%);
  --accent: hsl(240 4.8% 95.9%);
  /* ... more variables ... */
}
\`\`\`

### Adjusting Map Defaults
Modify the map configuration in `components/earthquake-map.tsx`:
- Initial zoom level
- Center coordinates
- Tile provider
- Marker size and colors

### Modifying Statistics
Update the stats calculation logic in `components/earthquake-stats.tsx` to track different metrics.

## Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Considerations

- **Data Fetching:** Earthquake data is fetched on page load with client-side state management
- **Lazy Loading:** Map tiles load on demand
- **Responsive Images:** Optimized for different screen sizes
- **Efficient Rendering:** React's rendering ensures minimal re-renders

## Troubleshooting

### Map Not Loading
- Check your internet connection
- Verify Leaflet CSS is properly loaded
- Clear browser cache and reload

### No Earthquakes Displayed
- Ensure the USGS API is accessible
- Check browser console for network errors
- Verify the magnitude filter isn't set too high

### Theme Not Persisting
- Check if localStorage is enabled in your browser
- Clear browser cache and try again

### Slow Performance
- Reduce the number of visible earthquakes using the magnitude filter
- Close other browser tabs
- Update your browser to the latest version

## Development Commands

\`\`\`bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
\`\`\`

## Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Next.js and deploy
4. Your app will be live at a Vercel URL

### Deploy to Other Platforms
This Next.js app can be deployed to:
- Netlify
- AWS Amplify
- DigitalOcean
- Heroku
- Any Node.js hosting provider

## Contributing

Contributions are welcome! To contribute:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Leaflet Documentation](https://leafletjs.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [USGS Earthquake Hazards Program](https://earthquake.usgs.gov)
- [GeoJSON Specification](https://geojson.org)

## Support

For issues, questions, or suggestions:
1. Check the troubleshooting section above
2. Review the code comments in component files
3. Consult the official documentation for dependencies
4. Open an issue in the repository

## Acknowledgments

- **USGS (United States Geological Survey)** - For providing real-time earthquake data
- **Leaflet.js** - For the excellent mapping library
- **Next.js & React Teams** - For the amazing frameworks
- **Tailwind CSS** - For the utility-first CSS framework

---

**Built with ❤️ for geography students and seismic enthusiasts worldwide.**

Last Updated: October 2025
