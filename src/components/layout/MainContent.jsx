// MainContent — lays out the map and the right sidebar.
// Also renders the floating query input over the map.
// Height math: header is h-16 (64px). We subtract that from 100vh.
import { useState } from 'react';
import MapContainer from '../ui/MapContainer';
import Sidebar from '../ui/Sidebar';
// MapControls intentionally removed for a cleaner, minimal UI

/**
 * MainContent Component
 *
 * Structure:
 * - Left: Map area (flex-1)
 * - Right: Minimal empty Sidebar (w-96)
 * - Floating query input centered over the map
 *
 * Customize:
 * - Edit Sidebar to build your chat panel
 * - Replace mockResults with live data
 * - Hook the submit handler to your API
 */
const MainContent = () => {
  const [chatInput, setChatInput] = useState('');
  // minimal state only

  // Mock data for sidebar
  // Example points for the map (safe to delete later)
  const mockResults = [
    { id: 1, title: 'Central Park', description: 'Famous park in Manhattan', lat: 40.7829, lng: -73.9654 },
    { id: 2, title: 'Times Square', description: 'Commercial intersection', lat: 40.7580, lng: -73.9855 },
    { id: 3, title: 'Brooklyn Bridge', description: 'Historic suspension bridge', lat: 40.7061, lng: -73.9969 }
  ];

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (chatInput.trim()) {
      console.log('Chat message:', chatInput);
  setChatInput('');
    }
  };

  const handleInputChange = (e) => {
    setChatInput(e.target.value);
  };

  return (
  // Overall wrapper fills the viewport minus the 64px header
  <div className="flex relative overflow-hidden bg-gray-50 h-[calc(100vh-4rem)] min-h-[calc(100vh-4rem)] min-w-0">
      
      {/* Map Section with Floating Chat */}
      {/* Map region — positioned relative so overlays (input) can be absolutely positioned */}
      <div className="relative z-10 flex-1 min-w-0 min-h-0">
        <MapContainer searchResults={mockResults} />
        
        {/* Enhanced ChatGPT-style Floating Input */}
        <div className="absolute z-40 w-full max-w-5xl px-8 -translate-x-1/2 pointer-events-auto bottom-8 left-1/2">
          <div className="p-1 bg-white border border-gray-200 shadow-md rounded-xl">
            <form onSubmit={handleChatSubmit} className="relative">
              <div className="flex items-center">
                <input
                  type="text"
                  value={chatInput}
                  onChange={handleInputChange}
                  placeholder="Ask me about locations, directions, or places..."
                  className="flex-1 px-6 py-4 text-base text-gray-800 placeholder-gray-500 bg-transparent border-none rounded-xl focus:outline-none focus:placeholder-gray-400"
                />
                {/* Submit button — wire up to your handler or command palette */}
                <button
                  type="submit"
                  disabled={!chatInput.trim()}
                  className={`ml-2 mr-2 px-4 py-3 rounded-xl transition-colors ${
                    chatInput.trim() 
                      ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

  {/* Minimal empty sidebar — build your chat panel here later */}
  <div className="relative z-20 min-h-0 bg-white border-l border-gray-200 w-96">
        <Sidebar />
      </div>
    </div>
  );
};

export default MainContent;
