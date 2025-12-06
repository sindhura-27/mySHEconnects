// SHEconnects - Main Application Entry Point
// Made for Her, Powered by Us

import { App } from './js/app.js';
import { AuthManager } from './js/auth.js';
import { DatabaseManager } from './db.js';
import { router } from './js/router.js';

// Global application instance
let sheConnectsApp = null;

// Initialize the application when DOM is fully loaded
document.addEventListener('DOMContentLoaded', async () => {
    try {
        console.log('🚀 SHEconnects - Initializing application...');
        
        // Initialize the main app
        sheConnectsApp = new App();
        window.sheConnectsApp = sheConnectsApp;
        
        // Set up global error handling
        setupErrorHandling();
        
        // Set up performance monitoring
        setupPerformanceMonitoring();
        
        // Check for service worker support (PWA)
        setupServiceWorker();
        
        // Initialize additional features
        initializeAppFeatures();
        
        console.log('✅ SHEconnects - Application initialized successfully');
        
    } catch (error) {
        console.error('❌ SHEconnects - Application initialization failed:', error);
        showFatalError('Failed to initialize application. Please refresh the page.');
    }
});

// Global error handling
function setupErrorHandling() {
    window.addEventListener('error', (event) => {
        console.error('Global error caught:', event.error);
        showErrorToast('Something went wrong. Please try again.');
    });

    window.addEventListener('unhandledrejection', (event) => {
        console.error('Unhandled promise rejection:', event.reason);
        showErrorToast('Operation failed. Please check your connection.');
    });
}

// Performance monitoring
function setupPerformanceMonitoring() {
    if ('performance' in window) {
        // Monitor long tasks
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entry.duration > 50) {
                        console.warn('Long task detected:', entry);
                    }
                }
            });
            observer.observe({ entryTypes: ['longtask'] });
        }

        // Log core web vitals
        window.addEventListener('load', () => {
            setTimeout(() => {
                const navigationTiming = performance.getEntriesByType('navigation')[0];
                if (navigationTiming) {
                    console.log('📊 Performance Metrics:', {
                        loadTime: navigationTiming.loadEventEnd - navigationTiming.navigationStart,
                        domContentLoaded: navigationTiming.domContentLoadedEventEnd - navigationTiming.navigationStart,
                        firstPaint: performance.getEntriesByName('first-paint')[0]?.startTime || 0,
                        firstContentfulPaint: performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0
                    });
                }
            }, 0);
        });
    }
}

// Service Worker registration for PWA
function setupServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', async () => {
            try {
                // Only register SW in production or localhost
                const isLocalhost = window.location.hostname === 'localhost' || 
                                  window.location.hostname === '127.0.0.1';
                
                if (isLocalhost || window.location.protocol === 'https:') {
                    const registration = await navigator.serviceWorker.register('/sw.js');
                    console.log('✅ Service Worker registered:', registration);
                    
                    // Check for updates
                    registration.addEventListener('updatefound', () => {
                        const newWorker = registration.installing;
                        console.log('🔄 Service Worker update found:', newWorker);
                    });
                }
            } catch (error) {
                console.warn('Service Worker registration failed:', error);
            }
        });
    }
}

// Initialize additional app features
function initializeAppFeatures() {
    // Network status monitoring
    setupNetworkMonitoring();
    
    // Theme and appearance
    setupThemeManagement();
    
    // Analytics and tracking (optional)
    setupAnalytics();
    
    // Keyboard shortcuts
    setupKeyboardShortcuts();
    
    // Offline functionality
    setupOfflineSupport();
}

// Network status monitoring
function setupNetworkMonitoring() {
    const updateNetworkStatus = () => {
        const isOnline = navigator.onLine;
        const statusElement = document.getElementById('network-status') || createNetworkStatusElement();
        
        if (isOnline) {
            statusElement.style.display = 'none';
        } else {
            statusElement.style.display = 'block';
            statusElement.textContent = 'You are currently offline. Some features may not be available.';
        }
    };

    const createNetworkStatusElement = () => {
        const element = document.createElement('div');
        element.id = 'network-status';
        element.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            background: #ff6b6b;
            color: white;
            text-align: center;
            padding: 10px;
            z-index: 10001;
            font-size: 14px;
            display: none;
        `;
        document.body.appendChild(element);
        return element;
    };

    window.addEventListener('online', updateNetworkStatus);
    window.addEventListener('offline', updateNetworkStatus);
    updateNetworkStatus(); // Initial check
}

// Theme management
function setupThemeManagement() {
    const savedTheme = localStorage.getItem('sheconnects-theme') || 'auto';
    applyTheme(savedTheme);
    
    // Watch for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', (e) => {
        if (localStorage.getItem('sheconnects-theme') === 'auto') {
            applyTheme('auto');
        }
    });
}

function applyTheme(theme) {
    const isDark = theme === 'dark' || 
                  (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
}

// Analytics setup (optional - respect user privacy)
function setupAnalytics() {
    // Only initialize if user hasn't opted out
    const analyticsEnabled = localStorage.getItem('sheconnects-analytics') !== 'false';
    
    if (analyticsEnabled && window.firebaseAnalytics) {
        // Basic page view tracking
        const trackPageView = (page) => {
            // Use your analytics service here
            console.log('📈 Page view:', page);
        };
        
        // Track route changes
        const originalPushState = history.pushState;
        history.pushState = function(...args) {
            originalPushState.apply(this, args);
            setTimeout(() => trackPageView(window.location.hash), 0);
        };
        
        window.addEventListener('hashchange', () => {
            trackPageView(window.location.hash);
        });
        
        trackPageView(window.location.hash || '#dashboard');
    }
}

// Keyboard shortcuts
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (event) => {
        // Only trigger if not in input field
        if (event.target.tagName === 'INPUT' || 
            event.target.tagName === 'TEXTAREA' || 
            event.target.isContentEditable) {
            return;
        }
        
        // Ctrl/Cmd + K for search (placeholder)
        if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
            event.preventDefault();
            showErrorToast('Search functionality coming soon!');
        }
        
        // Escape key to go back
        if (event.key === 'Escape' && window.location.hash !== '#dashboard') {
            history.back();
        }
        
        // SOS shortcut (Ctrl/Cmd + Shift + S)
        if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'S') {
            event.preventDefault();
            const sosButton = document.getElementById('sos-btn');
            if (sosButton) sosButton.click();
        }
    });
}

// Offline support
function setupOfflineSupport() {
    // Cache critical resources
    const criticalResources = [
        '/',
        '/index.html',
        '/css/app.css',
        '/css/theme.css',
        '/js/app.js',
        '/js/auth.js',
        '/js/db.js',
        '/js/firebase.js',
        '/js/router.js',
        '/assets/images/logo.jpg'
    ];
    
    // Preload critical resources
    if ('connection' in navigator && navigator.connection.saveData) {
        console.log('📱 Data saver mode enabled - limiting preloads');
        return;
    }
    
    criticalResources.forEach(resource => {
        if (resource.endsWith('.css') || resource.endsWith('.js')) {
            const link = document.createElement('link');
            if (resource.endsWith('.css')) {
                link.rel = 'preload';
                link.as = 'style';
                link.href = resource;
            } else {
                link.rel = 'preload';
                link.as = 'script';
                link.href = resource;
            }
            document.head.appendChild(link);
        }
    });
}

// Utility functions
function showErrorToast(message, duration = 4000) {
    if (window.toast) {
        window.toast(message, duration);
    } else {
        // Fallback toast
        const toast = document.createElement('div');
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ff6b6b;
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            z-index: 10000;
            max-width: 300px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), duration);
    }
}

function showFatalError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            color: white;
            text-align: center;
            padding: 20px;
        ">
            <div>
                <h2 style="color: #ff6b6b; margin-bottom: 16px;">⚠️ Application Error</h2>
                <p style="margin-bottom: 20px;">${message}</p>
                <button onclick="window.location.reload()" style="
                    background: #9C27B0;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 8px;
                    cursor: pointer;
                ">Reload Application</button>
            </div>
        </div>
    `;
    document.body.appendChild(errorDiv);
}

// Export for testing and debugging
export { 
    sheConnectsApp, 
    setupErrorHandling, 
    setupPerformanceMonitoring, 
    setupServiceWorker 
};

// Development helpers
if (process.env.NODE_ENV === 'development') {
    window.__SHEconnectsDEBUG__ = {
        version: '1.0.0',
        debug: () => {
            console.log('🔧 SHEconnects Debug Info:', {
                currentUser: window.sheConnectsApp?.currentUser,
                currentRoute: router?.getCurrentRoute(),
                authState: AuthManager.getCurrentUser(),
                performance: performance.getEntriesByType('navigation')[0]
            });
        },
        resetApp: () => {
            localStorage.clear();
            window.location.reload();
        },
        simulateError: () => {
            throw new Error('Test error from debug console');
        }
    };
    
    console.log('🔧 SHEconnects development tools available. Use __SHEconnectsDEBUG__ in console.');
}

// Handle page visibility changes (tab switching)
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        // Page became visible again - refresh any stale data
        if (sheConnectsApp?.currentUser) {
            // Refresh user data
            console.log('🔄 Refreshing app data...');
        }
    }
});

// Handle beforeunload for clean shutdown
window.addEventListener('beforeunload', (event) => {
    // Save any unsaved data
    const journalText = document.getElementById('journal-text')?.value;
    if (journalText && journalText.trim()) {
        localStorage.setItem('journal-draft', journalText);
    }
    
    // Clean up any ongoing operations
    if (window.locationWatchId) {
        navigator.geolocation.clearWatch(window.locationWatchId);
    }
});

// Export the main app class for use in other modules
export default sheConnectsApp;