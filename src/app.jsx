/**
 * App.jsx — Root Application Component
 *
 * Responsibilities:
 * - Defines the top-level page shell (Header + Main area)
 * - Wraps children with ErrorBoundary to catch runtime errors
 * - Uses Suspense to show a loading UI for lazily loaded children (future-friendly)
 * - Ensures the main area fills the viewport below the sticky header
 */

import { Suspense } from 'react';
import Header from './components/layout/Header';
import MainContent from './components/layout/MainContent';
import LoadingSpinner from './components/ui/LoadingSpinner';
import ErrorBoundary from './components/ui/ErrorBoundary';

function App() {
  return (
    // ErrorBoundary prevents a single component failure from taking down the whole app
    <ErrorBoundary>
      {/* Page shell: vertical stack with a sticky header and a flexible main area */}
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Sticky header at the top; height is 4rem (h-16) used in MainContent height calc */}
        <Header />

  {/* Main region: fix height to viewport minus header so children can use h-full */}
  <div className="relative h-[calc(100vh-4rem)]">
          {/* Suspense shows a spinner while children are loading (works with React.lazy) */}
          <Suspense fallback={<LoadingSpinner size="lg" message="Loading application..." />}>
            <MainContent />
          </Suspense>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;