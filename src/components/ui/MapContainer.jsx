// MapContainer — wraps react-leaflet MapContainer and its layers/markers
// Notes:
// - Leaflet needs its CSS (imported below)
// - We set a custom circular marker using L.divIcon
// - We call invalidateSize() via a child component that uses useMap + ResizeObserver for reliability
import { useEffect } from 'react';
import { MapContainer as LeafletMapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import PropTypes from 'prop-types';
import 'leaflet/dist/leaflet.css'; // Required base styles for Leaflet controls and tiles

// Fix Leaflet default marker icons
import L from 'leaflet';

// Minimal circular marker using Tailwind palette color
let DefaultIcon = L.divIcon({
  html: `<div style="background-color: #3b82f6; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
  className: 'custom-div-icon',
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Internal helper: keeps the Leaflet map sized correctly on container/window changes
const MapResizer = () => {
  const map = useMap();
  useEffect(() => {
    if (!map) return;

    const invalidate = () => {
      try {
        map.invalidateSize();
      } catch (_) {
        // no-op: map may not be ready yet
      }
    };

    // Observe size changes to the map container
    let ro;
    const container = map.getContainer?.();
    if (typeof ResizeObserver !== 'undefined' && container) {
      ro = new ResizeObserver(() => invalidate());
      ro.observe(container);
    }

    // Also listen to window resizes
    window.addEventListener('resize', invalidate);

    // Kick once after mount and when map is ready
    setTimeout(invalidate, 0);
    map.whenReady?.(() => setTimeout(invalidate, 0));

    return () => {
      window.removeEventListener('resize', invalidate);
      if (ro) ro.disconnect();
    };
  }, [map]);
  return null;
};

/**
 * MapContainer Component
 *
 * Props:
 * - searchResults: Array<{ id, title, description, lat, lng }>
 *   Used to render markers and a simple popup. Replace with your data.
 */
const MapContainer = ({ searchResults = [] }) => {

  return (
  // Absolute fill so the map takes the full area of its parent
  <div className="absolute inset-0 z-10 w-full h-full">
      <LeafletMapContainer
    center={[40.7128, -74.0060]} // Initial center (New York City)
        zoom={13}
        style={{ height: '100%', width: '100%' }}
      >
        {/* Keep map sizing correct even as layout changes */}
        <MapResizer />
        {/* Default OpenStreetMap Layer */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
  {/* Search Result Markers — replace with your features layer */}
        {searchResults.map((result) => (
          <Marker key={result.id} position={[result.lat, result.lng]}>
            <Popup>
              <div className="p-2">
                <h3 className="font-semibold text-gray-900">{result.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{result.description}</p>
              </div>
            </Popup>
          </Marker>
        ))}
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
