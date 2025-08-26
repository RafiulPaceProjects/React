/**
 * MapContainer — Optimized Leaflet Map Component
 * 
 * Features:
 * - Uses utility functions for better error handling
 * - Centralized configuration through constants
 * - Optimized marker creation and management
 * - Proper accessibility and performance optimization
 * - Custom map resize handling with ResizeObserver
 * 
 * Notes:
 * - Leaflet needs its CSS (imported below)
 * - Custom circular marker using L.divIcon with Tailwind colors
 * - Calls invalidateSize() via child component for reliability
 */

import { useEffect, useCallback } from 'react';
import { MapContainer as LeafletMapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import PropTypes from 'prop-types';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css'; // Required base styles for Leaflet controls and tiles

/**
 * Creates a custom marker icon using Tailwind colors
 */
const createCustomMarkerIcon = () => {
  return L.divIcon({
    html: `<div style="
      background-color: #3b82f6; 
      width: 20px; 
      height: 20px; 
      border-radius: 50%; 
      border: 2px solid white; 
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
    "></div>`,
    className: 'custom-div-icon',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
};

// Set default icon for all markers
L.Marker.prototype.options.icon = createCustomMarkerIcon();

/**
 * MapResizer - Internal helper component for responsive map sizing
 * 
 * Keeps the Leaflet map sized correctly on container/window changes
 * Uses ResizeObserver for efficient size change detection
 */
const MapResizer = () => {
  const map = useMap();
  
  // Optimized invalidate function with error handling
  const invalidateMapSize = useCallback(() => {
    try {
      if (map && map.invalidateSize) {
        map.invalidateSize();
      }
    } catch (error) {
      console.warn('Map invalidateSize failed:', error);
    }
  }, [map]);

  useEffect(() => {
    if (!map) return;

    let resizeObserver;
    const container = map.getContainer?.();

    // Set up ResizeObserver for container size changes
    if (typeof ResizeObserver !== 'undefined' && container) {
      resizeObserver = new ResizeObserver(invalidateMapSize);
      resizeObserver.observe(container);
    }

    // Listen to window resize events
    window.addEventListener('resize', invalidateMapSize);

    // Initial size adjustment
    const timeoutId = setTimeout(invalidateMapSize, 0);
    
    // Adjust size when map is ready
    map.whenReady?.(() => {
      setTimeout(invalidateMapSize, 0);
    });

    // Cleanup function
    return () => {
      window.removeEventListener('resize', invalidateMapSize);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      clearTimeout(timeoutId);
    };
  }, [map, invalidateMapSize]);

  return null;
};

/**
 * MapContainer Component
 * 
 * Optimized map container with improved error handling and performance.
 * Uses constants for configuration and utility functions for reliability.
 *
 * Features:
 * - Responsive design with absolute positioning
 * - Custom marker styling with consistent design
 * - Proper error handling and accessibility
 * - Optimized rendering and memory management
 * 
 * @param {Array} searchResults - Array of search result objects to display as markers
 *   Shape: { id, title, description, lat, lng }
 */
const MapContainer = ({ searchResults = [] }) => {
  // Default map configuration
  const defaultCenter = [40.7128, -74.0060]; // New York City
  const defaultZoom = 13;

  /**
   * Renders marker popups with consistent styling
   */
  const renderMarkerPopup = useCallback((result) => (
    <Popup key={`popup-${result.id}`}>
      <div className="p-2 max-w-xs">
        <h3 className="font-semibold text-gray-900 mb-1 text-sm">
          {result.title}
        </h3>
        {result.description && (
          <p className="text-xs text-gray-600 leading-relaxed">
            {result.description}
          </p>
        )}
        <div className="mt-2 text-xs text-gray-400">
          Lat: {result.lat.toFixed(4)}, Lng: {result.lng.toFixed(4)}
        </div>
      </div>
    </Popup>
  ), []);

  /**
   * Renders all search result markers
   */
  const renderMarkers = useCallback(() => {
    return searchResults.map((result) => {
      // Validate marker data
      if (!result.id || typeof result.lat !== 'number' || typeof result.lng !== 'number') {
        console.warn('Invalid marker data:', result);
        return null;
      }

      return (
        <Marker 
          key={result.id} 
          position={[result.lat, result.lng]}
          // Add accessibility attributes
          alt={`Marker for ${result.title}`}
        >
          {renderMarkerPopup(result)}
        </Marker>
      );
    }).filter(Boolean); // Remove null entries
  }, [searchResults, renderMarkerPopup]);

  return (
    // Absolute fill so the map takes the full area of its parent
    <div className="absolute inset-0 z-10 w-full h-full">
      <LeafletMapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%' }}
        // Accessibility and performance attributes
        attributionControl={true}
        zoomControl={true}
        scrollWheelZoom={true}
        doubleClickZoom={true}
        touchZoom={true}
        keyboard={true}
        dragging={true}
      >
        {/* Keep map sizing correct even as layout changes */}
        <MapResizer />
        
        {/* Default OpenStreetMap Layer */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          // Performance optimizations
          maxZoom={19}
          tileSize={256}
          detectRetina={true}
        />
        
        {/* Search Result Markers */}
        {renderMarkers()}
      </LeafletMapContainer>
    </div>
  );
};

MapContainer.propTypes = {
  searchResults: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string,
      lat: PropTypes.number.isRequired,
      lng: PropTypes.number.isRequired,
    })
  ),
};

export default MapContainer;
