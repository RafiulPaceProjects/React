# Maps Explorer - React Application

A modern, responsive React application for interactive mapping with search capabilities, multiple map layers, and comprehensive user interface components.

## 🚀 Features

### Core Functionality
- **Interactive Maps**: Powered by Leaflet with support for multiple tile layers
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Search Interface**: Advanced query box with auto-resize and keyboard shortcuts
- **Layer Switching**: Streets, satellite, and terrain map views
- **Real-time Results**: Dynamic search results with map markers
- **Mobile Navigation**: Slide-out navigation with touch-friendly interface

### Technical Features
- **React 18**: Modern React with hooks and concurrent features
- **TypeScript Support**: Ready for TypeScript integration
- **Error Boundaries**: Graceful error handling and recovery
- **Accessibility**: WCAG compliant with proper ARIA attributes
- **Performance**: Optimized with React.memo, useCallback, and lazy loading
- **Code Quality**: ESLint and Prettier configuration included

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── MainHeader.jsx      # Application header with navigation
│   │   ├── MainContent.jsx     # Main content grid layout
│   │   ├── Navigation.jsx      # Desktop navigation component
│   │   ├── MobileNavigation.jsx # Mobile slide-out navigation
│   │   └── BrandLogo.jsx       # Application logo component
│   └── ui/
│       ├── ErrorBoundary.jsx   # Error boundary for error handling
│       ├── LoadingSpinner.jsx  # Reusable loading indicator
│       ├── MapContainer.jsx    # Interactive Leaflet map
│       ├── QueryBox.jsx        # Advanced search input
│       ├── MapControls.jsx     # Map layer and zoom controls
│       └── Sidebar.jsx         # Results and information panel
├── hooks/
│   └── useMediaQuery.js        # Custom hook for responsive design
├── styles/
│   └── globals.css             # Global CSS variables and utilities
├── utils/                      # Utility functions (future)
├── App.jsx                     # Main application component
└── main.jsx                    # Application entry point
```

## 🛠 Installation & Setup

### Prerequisites
- Node.js (>=16.0.0)
- npm or yarn package manager

### Installation Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd "c:\RafiulStuff\MANET PAPERS\nu\React"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 📦 Dependencies

### Core Dependencies
- **React 19.1.1**: Core React library
- **React-DOM 19.1.1**: React DOM rendering
- **Leaflet 1.9.4**: Interactive mapping library
- **React-Leaflet 5.0.0**: React components for Leaflet
- **PropTypes 15.8.1**: Runtime type checking

### Development Dependencies
- **Vite 7.1.3**: Fast build tool and dev server
- **Tailwind CSS 4.1.12**: Utility-first CSS framework
- **ESLint 8.57.0**: Code linting and quality
- **Prettier 3.2.5**: Code formatting
- **Autoprefixer 10.4.21**: CSS vendor prefixes

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3b82f6, #2563eb)
- **Secondary**: Gray (#6b7280)
- **Background**: Light gray (#f8fafc)
- **Surface**: White (#ffffff)
- **Text**: Dark gray (#1f2937)

### Typography
- **Font Family**: System fonts (Apple/Segoe UI/Roboto)
- **Font Sizes**: 0.875rem - 1.5rem (14px - 24px)
- **Line Height**: 1.5 - 1.6

### Spacing System
- **Base Unit**: 0.25rem (4px)
- **Scale**: xs(4px), sm(8px), md(16px), lg(24px), xl(32px)

## 🧩 Component Documentation

### Layout Components

#### `MainHeader`
Application header with responsive navigation and mobile menu support.
```jsx
<MainHeader />
```

#### `MainContent`
Main content area with responsive grid layout for map, controls, and sidebar.
```jsx
<MainContent />
```

#### `Navigation`
Desktop navigation menu with keyboard support and active states.
```jsx
<Navigation />
```

#### `MobileNavigation`
Mobile slide-out navigation with touch gestures and animations.
```jsx
<MobileNavigation isOpen={true} onClose={closeMenu} />
```

### UI Components

#### `MapContainer`
Interactive Leaflet map with multiple layers and markers.
```jsx
<MapContainer 
  activeLayer="streets"
  queryResults={results}
  center={{ lat: 40.7128, lng: -74.0060 }}
  zoom={13}
/>
```

#### `QueryBox`
Advanced search input with auto-resize and keyboard shortcuts.
```jsx
<QueryBox 
  onSubmit={handleQuery}
  isLoading={false}
  placeholder="Search locations..."
  maxLength={500}
/>
```

#### `MapControls`
Floating control panel for map layer switching and tools.
```jsx
<MapControls 
  activeLayer="streets"
  onLayerChange={setLayer}
  onToggleSidebar={toggleSidebar}
  sidebarCollapsed={false}
/>
```

#### `Sidebar`
Information panel displaying search results and map data.
```jsx
<Sidebar 
  queryResults={results}
  isQuerying={false}
  activeLayer="streets"
  onClose={closeSidebar}
/>
```

#### `ErrorBoundary`
React error boundary for graceful error handling.
```jsx
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

#### `LoadingSpinner`
Reusable loading indicator with multiple size variants.
```jsx
<LoadingSpinner size="lg" message="Loading..." fullScreen={true} />
```

## 🪝 Custom Hooks

### `useMediaQuery`
Responsive design hook for media query matching.
```jsx
const isMobile = useMediaQuery('(max-width: 767px)');
const isDesktop = useIsDesktop();
const prefersReducedMotion = usePrefersReducedMotion();
```

## 🎯 Key Features Implementation

### Responsive Design
- **Mobile-first**: CSS written for mobile, enhanced for larger screens
- **Breakpoints**: 768px (tablet), 1024px (desktop)
- **Grid Layouts**: CSS Grid for main layout, Flexbox for components
- **Touch-friendly**: 44px minimum touch targets

### Accessibility
- **ARIA Labels**: Comprehensive labeling for screen readers
- **Keyboard Navigation**: Full keyboard support for all interactions
- **Focus Management**: Proper focus handling and visual indicators
- **Color Contrast**: WCAG AA compliant color combinations
- **Semantic HTML**: Proper use of semantic elements and landmarks

### Performance
- **Code Splitting**: Dynamic imports for route-based splitting
- **Memoization**: React.memo, useMemo, useCallback for optimization
- **Lazy Loading**: Suspense boundaries for component lazy loading
- **Bundle Optimization**: Vite's automatic code splitting and minification

### Error Handling
- **Error Boundaries**: Catch and handle React component errors
- **Graceful Degradation**: Fallback UIs for failed components
- **User Feedback**: Clear error messages and recovery options
- **Development Tools**: Enhanced error reporting in development

## 🔧 Configuration Files

### ESLint (`.eslintrc.cjs`)
- React-specific rules and best practices
- Accessibility checks and warnings
- Modern JavaScript syntax support

### Prettier (`.prettierrc.json`)
- Consistent code formatting
- Single quotes and semicolons
- 80-character line width

### Tailwind CSS
- Custom design system integration
- Utility-first approach
- Responsive design utilities

## 🚀 Deployment

### Build Process
```bash
# Production build
npm run build

# Preview build locally
npm run preview
```

### Environment Variables
Create a `.env` file for environment-specific configuration:
```env
VITE_API_URL=https://api.example.com
VITE_MAP_API_KEY=your_api_key_here
```

## 🧪 Development Guidelines

### Code Style
- Use functional components with hooks
- Implement PropTypes for type validation
- Write comprehensive JSDoc comments
- Follow consistent naming conventions

### Component Structure
```jsx
/**
 * Component documentation
 */
import { hooks } from 'react';
import PropTypes from 'prop-types';

function ComponentName({ prop1, prop2 }) {
  // Hooks
  // Event handlers
  // Render logic
  
  return (
    <div>
      {/* JSX */}
    </div>
  );
}

ComponentName.propTypes = {
  // PropTypes definitions
};

export default ComponentName;
```

### File Naming
- **Components**: PascalCase (e.g., `MapContainer.jsx`)
- **Hooks**: camelCase with 'use' prefix (e.g., `useMediaQuery.js`)
- **Utilities**: camelCase (e.g., `formatDate.js`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_ENDPOINTS.js`)

## 🐛 Troubleshooting

### Common Issues

#### Map not displaying
- Check Leaflet CSS import in MapContainer.jsx
- Verify tile layer URLs are accessible
- Check console for CORS errors

#### Styling issues
- Ensure Tailwind CSS is properly configured
- Check for CSS specificity conflicts
- Verify global CSS variables are loaded

#### Build errors
- Clear node_modules and reinstall dependencies
- Check for outdated package versions
- Verify all imports are correct

## 📝 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Follow the established code style and patterns
2. Write comprehensive tests for new features
3. Update documentation for any API changes
4. Ensure accessibility standards are maintained
5. Test across different devices and browsers

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Leaflet Documentation](https://leafletjs.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Vite Documentation](https://vitejs.dev/)
- [WCAG Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

**Maps Explorer** - Built with ❤️ using modern React practices and comprehensive accessibility support.
