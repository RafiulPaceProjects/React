/**
 * Header.jsx — Application Header Component
 *
 * Optimized header component with best practices:
 * - Uses utility functions for class management
 * - Implements proper accessibility
 * - Optimized event handlers with useCallback
 * - Consistent styling and responsive design
 * 
 * Features:
 * - Responsive navigation with mobile menu
 * - Branded logo with gradient design
 * - Accessible button controls
 * - Clean separation of concerns
 */

import { useState, useCallback, useEffect } from 'react';
import { classNames } from '../../utils/helpers';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const enabled = stored ? stored === 'dark' : prefersDark;
    setIsDark(enabled);
    document.documentElement.classList.toggle('dark', enabled);
  }, []);

  // Toggle theme and persist
  const toggleTheme = useCallback(() => {
    setIsDark(prev => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      localStorage.setItem('theme', next ? 'dark' : 'light');
      return next;
    });
  }, []);

  // Optimized toggle handler with useCallback
  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev);
  }, []);

  // Close mobile menu when clicking navigation links
  const handleNavClick = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  /**
   * Navigation items configuration
   */
  const navigationItems = [
    { href: '#map', label: 'Map View' },
    { href: '#search', label: 'Search' },
    { href: '#layers', label: 'Layers' },
  ];

  /**
   * Renders the brand logo and title
   */
  const renderBrand = () => (
    <div className="flex items-center space-x-3">
      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600">
        <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      </div>
      <div>
        <h1 className="text-xl font-bold text-gray-900">Rafiul Maps</h1>
        <p className="hidden text-sm text-gray-600 sm:block">AI Traveler</p>
      </div>
    </div>
  );

  // Desktop navigation is rendered inline in the header for simplicity

  /**
   * Renders mobile menu button
   */
  const renderMobileMenuButton = () => (
    <button
      type="button"
      className="p-2 text-gray-600 transition-colors rounded-md md:hidden hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
      onClick={toggleMobileMenu}
      aria-expanded={isMobileMenuOpen}
      aria-label="Toggle mobile menu"
    >
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  );

  /**
   * Renders mobile navigation menu
   */
  const renderMobileNavigation = () => (
    <div className={classNames(
      'bg-white border-t border-gray-200 md:hidden transition-all duration-200',
      isMobileMenuOpen ? 'block' : 'hidden'
    )}>
      <div className="px-2 pt-2 pb-3 space-y-1">
        {navigationItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="block px-3 py-2 text-base font-medium text-gray-700 transition-colors rounded-md hover:text-blue-600 hover:bg-gray-50"
            onClick={handleNavClick}
          >
            {item.label}
          </a>
        ))}
        {/* Optional: theme toggle in mobile menu */}
        <button onClick={toggleTheme} className="w-full px-3 py-2 text-base font-medium text-left text-gray-700 transition-colors bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500">
          Toggle {isDark ? 'Light' : 'Dark'} Mode
        </button>
      </div>
    </div>
  );

  return (
    // sticky keeps the header at the top; z-50 ensures it stays above map and overlays
    <header className="sticky top-0 z-50 border-b border-gray-200 shadow-sm bg-gradient-to-b from-white to-gray-50">
      <div className="px-4 w-full sm:px-6 lg:px-8">
        <div className="flex items-center h-16">
          {/* Left: Brand */}
          <div className="flex-1 min-w-0">{renderBrand()}</div>

          {/* Center: Desktop nav */}
          <nav className="items-center justify-center hidden gap-10 md:flex flex-1">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-2 py-2 text-sm font-medium text-gray-700 transition-colors rounded-md hover:text-blue-600"
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Theme toggle (desktop) + Menu (mobile) */}
          <div className="flex items-center justify-end flex-1 gap-3">
            {/* Theme toggle switch */}
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              onClick={toggleTheme}
              className={classNames(
                'relative inline-flex h-9 w-16 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500',
                isDark ? 'bg-gray-700' : 'bg-gray-200'
              )}
              aria-label="Toggle dark mode"
            >
              {/* knob */}
              <span
                className={classNames(
                  'inline-block h-7 w-7 transform rounded-full bg-white shadow-sm transition-transform',
                  isDark ? 'translate-x-8' : 'translate-x-1'
                )}
              />
              {/* icons */}
              <span className="absolute left-2 text-yellow-500">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.8 1.42-1.42zm10.45 14.32l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM12 4V1h-1v3h1zm0 19v-3h-1v3h1zM4 13H1v-1h3v1zm19 0h-3v-1h3v1zM4.22 19.78l1.41-1.41-1.8-1.79-1.41 1.41 1.8 1.79zM20.49 5.51l-1.41 1.41 1.79 1.8 1.41-1.41-1.79-1.8zM12 6a6 6 0 100 12 6 6 0 000-12z"/>
                </svg>
              </span>
              <span className="absolute right-2 text-blue-300">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
                </svg>
              </span>
            </button>

            {renderMobileMenuButton()}
          </div>
        </div>
      </div>
      {/* Mobile nav: keep light for minimal look */}
      <div className="border-t md:hidden bg-white/95 backdrop-blur border-gray-200/60">
        {renderMobileNavigation()}
      </div>
    </header>
  );
};

export default Header;
