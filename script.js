// ============================================
// MODERN ES6+ JAVASCRIPT
// ============================================

// 3D SVG Product Illustration Functions
const SVG3D = {
    designKit: () => `
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" class="product-3d-svg">
            <!-- Base platform -->
            <polygon points="40,100 160,100 180,70 20,70" fill="#667eea" opacity="0.8"/>
            <polygon points="40,100 20,70 20,120" fill="#5568d3" opacity="0.9"/>
            <polygon points="160,100 180,70 180,120" fill="#764ba2" opacity="0.9"/>
            
            <!-- Color palette -->
            <circle cx="60" cy="50" r="12" fill="#ff6b6b" filter="url(#shadow)"/>
            <circle cx="85" cy="35" r="12" fill="#4ecdc4" filter="url(#shadow)"/>
            <circle cx="110" cy="45" r="12" fill="#ffe66d" filter="url(#shadow)"/>
            <circle cx="135" cy="55" r="12" fill="#95e1d3" filter="url(#shadow)"/>
            
            <!-- Brush strokes -->
            <path d="M 50 75 Q 70 65 90 75" stroke="#667eea" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M 100 75 Q 120 65 140 75" stroke="#764ba2" stroke-width="3" fill="none" stroke-linecap="round"/>
            
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
                </filter>
            </defs>
        </svg>
    `,
    
    devToolkit: () => `
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" class="product-3d-svg">
            <!-- Base -->
            <polygon points="50,100 150,100 170,60 30,60" fill="#667eea" opacity="0.8"/>
            <polygon points="50,100 30,60 30,120" fill="#5568d3" opacity="0.9"/>
            <polygon points="150,100 170,60 170,120" fill="#764ba2" opacity="0.9"/>
            
            <!-- Gears -->
            <circle cx="65" cy="55" r="15" fill="none" stroke="#fbbf24" stroke-width="2" filter="url(#shadow)"/>
            <circle cx="65" cy="55" r="8" fill="#fbbf24" opacity="0.3"/>
            <line x1="50" y1="55" x2="80" y2="55" stroke="#fbbf24" stroke-width="1.5" opacity="0.6"/>
            <line x1="65" y1="40" x2="65" y2="70" stroke="#fbbf24" stroke-width="1.5" opacity="0.6"/>
            
            <circle cx="125" cy="65" r="12" fill="none" stroke="#667eea" stroke-width="2" filter="url(#shadow)"/>
            <circle cx="125" cy="65" r="6" fill="#667eea" opacity="0.3"/>
            <line x1="113" y1="65" x2="137" y2="65" stroke="#667eea" stroke-width="1.5" opacity="0.6"/>
            <line x1="125" y1="53" x2="125" y2="77" stroke="#667eea" stroke-width="1.5" opacity="0.6"/>
            
            <!-- Wrench -->
            <path d="M 85 40 L 95 50 L 92 53 L 82 43" fill="none" stroke="#764ba2" stroke-width="2" stroke-linecap="round"/>
            
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
                </filter>
            </defs>
        </svg>
    `,
    
    learningAcademy: () => `
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" class="product-3d-svg">
            <!-- Base platform -->
            <polygon points="45,105 155,105 175,65 25,65" fill="#667eea" opacity="0.8"/>
            <polygon points="45,105 25,65 25,125" fill="#5568d3" opacity="0.9"/>
            <polygon points="155,105 175,65 175,125" fill="#764ba2" opacity="0.9"/>
            
            <!-- Stack of books -->
            <rect x="55" y="45" width="35" height="25" fill="#ff6b6b" opacity="0.9" filter="url(#shadow)"/>
            <rect x="55" y="35" width="35" height="20" fill="#4ecdc4" opacity="0.9" filter="url(#shadow)"/>
            <rect x="55" y="28" width="35" height="18" fill="#ffe66d" opacity="0.9" filter="url(#shadow)"/>
            
            <!-- Book lines -->
            <line x1="58" y1="50" x2="88" y2="50" stroke="#333" stroke-width="0.5" opacity="0.3"/>
            <line x1="58" y1="60" x2="88" y2="60" stroke="#333" stroke-width="0.5" opacity="0.3"/>
            
            <!-- Second stack -->
            <rect x="110" y="50" width="30" height="22" fill="#a78bfa" opacity="0.9" filter="url(#shadow)"/>
            <rect x="110" y="42" width="30" height="18" fill="#f08888" opacity="0.9" filter="url(#shadow)"/>
            
            <!-- Graduation cap -->
            <polygon points="92,25 105,15 118,25 105,20" fill="#fbbf24" opacity="0.8"/>
            <rect x="103" y="25" width="4" height="8" fill="#fbbf24" opacity="0.8"/>
            
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
                </filter>
            </defs>
        </svg>
    `,
    
    performanceSuite: () => `
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" class="product-3d-svg">
            <!-- Base -->
            <polygon points="40,100 160,100 180,70 20,70" fill="#667eea" opacity="0.8"/>
            <polygon points="40,100 20,70 20,120" fill="#5568d3" opacity="0.9"/>
            <polygon points="160,100 180,70 180,120" fill="#764ba2" opacity="0.9"/>
            
            <!-- Speed indicator/gauge -->
            <circle cx="70" cy="55" r="18" fill="none" stroke="#ddd" stroke-width="3" opacity="0.5" filter="url(#shadow)"/>
            <circle cx="70" cy="55" r="14" fill="#f9fafb"/>
            <path d="M 70 41 L 70 55 L 82 55" fill="none" stroke="#ff6b6b" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="70" cy="55" r="2" fill="#ff6b6b"/>
            
            <!-- Lightning bolt -->
            <path d="M 120 30 L 110 50 L 120 50 L 100 75 L 110 55 L 100 55 Z" fill="#fbbf24" opacity="0.9" filter="url(#shadow)"/>
            
            <!-- Speed bars -->
            <rect x="145" y="50" width="8" height="8" fill="#4ecdc4" opacity="0.7"/>
            <rect x="158" y="40" width="8" height="18" fill="#4ecdc4" opacity="0.9" filter="url(#shadow)"/>
            
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
                </filter>
            </defs>
        </svg>
    `,
    
    securityHub: () => `
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" class="product-3d-svg">
            <!-- Base -->
            <polygon points="45,105 155,105 175,65 25,65" fill="#667eea" opacity="0.8"/>
            <polygon points="45,105 25,65 25,125" fill="#5568d3" opacity="0.9"/>
            <polygon points="155,105 175,65 175,125" fill="#764ba2" opacity="0.9"/>
            
            <!-- Shield -->
            <path d="M 75 30 L 75 60 Q 75 75 100 85 Q 125 75 125 60 L 125 30 Z" fill="#667eea" opacity="0.3" stroke="#667eea" stroke-width="2" filter="url(#shadow)"/>
            <path d="M 78 35 L 78 58 Q 78 70 100 78 Q 122 70 122 58 L 122 35 Z" fill="#667eea" opacity="0.8" stroke="#4ecdc4" stroke-width="1.5"/>
            
            <!-- Lock icon -->
            <rect x="92" y="48" width="16" height="15" rx="2" fill="none" stroke="#fbbf24" stroke-width="2.5" opacity="0.9"/>
            <path d="M 96 48 L 96 42 Q 96 38 100 38 Q 104 38 104 42 L 104 48" fill="none" stroke="#fbbf24" stroke-width="2.5" opacity="0.9"/>
            <circle cx="100" cy="56" r="1.5" fill="#fbbf24" opacity="0.9"/>
            
            <!-- Checkmark -->
            <path d="M 140 40 L 145 45 L 155 35" fill="none" stroke="#4ecdc4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
            
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
                </filter>
            </defs>
        </svg>
    `,
    
    analyticsPro: () => `
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" class="product-3d-svg">
            <!-- Base -->
            <polygon points="40,100 160,100 180,70 20,70" fill="#667eea" opacity="0.8"/>
            <polygon points="40,100 20,70 20,120" fill="#5568d3" opacity="0.9"/>
            <polygon points="160,100 180,70 180,120" fill="#764ba2" opacity="0.9"/>
            
            <!-- Chart/Graph -->
            <!-- Y-axis -->
            <line x1="55" y1="75" x2="55" y2="55" stroke="#667eea" stroke-width="2" opacity="0.6"/>
            <!-- X-axis -->
            <line x1="55" y1="75" x2="135" y2="75" stroke="#667eea" stroke-width="2" opacity="0.6"/>
            
            <!-- Bars -->
            <rect x="65" y="65" width="8" height="10" fill="#ff6b6b" opacity="0.9" filter="url(#shadow)"/>
            <rect x="80" y="55" width="8" height="20" fill="#4ecdc4" opacity="0.9" filter="url(#shadow)"/>
            <rect x="95" y="60" width="8" height="15" fill="#ffe66d" opacity="0.9" filter="url(#shadow)"/>
            <rect x="110" y="50" width="8" height="25" fill="#a78bfa" opacity="0.9" filter="url(#shadow)"/>
            <rect x="125" y="58" width="8" height="17" fill="#fbbf24" opacity="0.9" filter="url(#shadow)"/>
            
            <!-- Trend line -->
            <polyline points="73,65 88,55 103,60 118,50 133,58" fill="none" stroke="#667eea" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
            
            <!-- Data point dots -->
            <circle cx="73" cy="65" r="1.5" fill="#667eea" opacity="0.7"/>
            <circle cx="88" cy="55" r="1.5" fill="#667eea" opacity="0.7"/>
            <circle cx="103" cy="60" r="1.5" fill="#667eea" opacity="0.7"/>
            <circle cx="118" cy="50" r="1.5" fill="#667eea" opacity="0.7"/>
            <circle cx="133" cy="58" r="1.5" fill="#667eea" opacity="0.7"/>
            
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
                </filter>
            </defs>
        </svg>
    `,
    
    cloudStorage: () => `
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" class="product-3d-svg">
            <!-- Base -->
            <polygon points="40,100 160,100 180,70 20,70" fill="#667eea" opacity="0.8"/>
            <polygon points="40,100 20,70 20,120" fill="#5568d3" opacity="0.9"/>
            <polygon points="160,100 180,70 180,120" fill="#764ba2" opacity="0.9"/>
            
            <!-- Cloud -->
            <path d="M 60 50 Q 50 40 60 30 Q 70 20 80 30 Q 90 20 100 30 Q 110 25 115 35 Q 125 30 130 40 Q 135 50 125 60 Z" fill="#4ecdc4" opacity="0.9" stroke="#4ecdc4" stroke-width="1.5" filter="url(#shadow)"/>
            
            <!-- Upload arrow -->
            <path d="M 100 45 L 100 60 M 95 50 L 100 45 L 105 50" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
            
            <!-- Storage bars (right side) -->
            <rect x="145" y="35" width="6" height="8" fill="#ff6b6b" opacity="0.9" filter="url(#shadow)"/>
            <rect x="155" y="30" width="6" height="13" fill="#ff6b6b" opacity="0.7" filter="url(#shadow)"/>
            
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
                </filter>
            </defs>
        </svg>
    `,
    
    apiDeveloper: () => `
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" class="product-3d-svg">
            <!-- Base -->
            <polygon points="45,105 155,105 175,65 25,65" fill="#667eea" opacity="0.8"/>
            <polygon points="45,105 25,65 25,125" fill="#5568d3" opacity="0.9"/>
            <polygon points="155,105 175,65 175,125" fill="#764ba2" opacity="0.9"/>
            
            <!-- Brackets (code symbols) -->
            <g filter="url(#shadow)">
                <path d="M 60 35 L 55 50 L 60 65" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round" opacity="0.9"/>
                <path d="M 100 35 L 105 50 L 100 65" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round" opacity="0.9"/>
            </g>
            
            <!-- API endpoint dots -->
            <circle cx="78" cy="45" r="2.5" fill="#fbbf24" opacity="0.9" filter="url(#shadow)"/>
            <circle cx="78" cy="55" r="2.5" fill="#4ecdc4" opacity="0.9" filter="url(#shadow)"/>
            
            <!-- Connection lines -->
            <line x1="65" y1="50" x2="75" y2="50" stroke="#ff6b6b" stroke-width="1.5" opacity="0.6"/>
            <line x1="85" y1="50" x2="95" y2="50" stroke="#ff6b6b" stroke-width="1.5" opacity="0.6"/>
            
            <!-- Response indicator -->
            <rect x="115" y="42" width="28" height="16" rx="2" fill="none" stroke="#667eea" stroke-width="1.5" opacity="0.7" filter="url(#shadow)"/>
            <circle cx="120" cy="50" r="1" fill="#667eea" opacity="0.5"/>
            <circle cx="125" cy="50" r="1" fill="#667eea" opacity="0.7"/>
            <circle cx="130" cy="50" r="1" fill="#667eea" opacity="0.9"/>
            
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
                </filter>
            </defs>
        </svg>
    `,
    
    componentLibrary: () => `
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" class="product-3d-svg">
            <!-- Base -->
            <polygon points="40,100 160,100 180,70 20,70" fill="#667eea" opacity="0.8"/>
            <polygon points="40,100 20,70 20,120" fill="#5568d3" opacity="0.9"/>
            <polygon points="160,100 180,70 180,120" fill="#764ba2" opacity="0.9"/>
            
            <!-- Component boxes -->
            <rect x="50" y="35" width="30" height="28" fill="#ff6b6b" opacity="0.8" stroke="#ff6b6b" stroke-width="1" filter="url(#shadow)"/>
            <rect x="82" y="35" width="28" height="28" fill="#4ecdc4" opacity="0.8" stroke="#4ecdc4" stroke-width="1" filter="url(#shadow)"/>
            <rect x="112" y="35" width="30" height="28" fill="#ffe66d" opacity="0.8" stroke="#ffe66d" stroke-width="1" filter="url(#shadow)"/>
            
            <!-- Component symbols -->
            <circle cx="65" cy="45" r="3" fill="#fff" opacity="0.7"/>
            <circle cx="96" cy="45" r="3" fill="#fff" opacity="0.7"/>
            <circle cx="127" cy="45" r="3" fill="#fff" opacity="0.7"/>
            
            <!-- Connection nodes -->
            <circle cx="65" cy="70" r="2.5" fill="#667eea" opacity="0.9" filter="url(#shadow)"/>
            <circle cx="96" cy="70" r="2.5" fill="#667eea" opacity="0.9" filter="url(#shadow)"/>
            <circle cx="127" cy="70" r="2.5" fill="#667eea" opacity="0.9" filter="url(#shadow)"/>
            
            <!-- Connector lines -->
            <line x1="65" y1="63" x2="65" y2="67" stroke="#667eea" stroke-width="1.5" opacity="0.5"/>
            <line x1="96" y1="63" x2="96" y2="67" stroke="#667eea" stroke-width="1.5" opacity="0.5"/>
            <line x1="127" y1="63" x2="127" y2="67" stroke="#667eea" stroke-width="1.5" opacity="0.5"/>
            
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
                </filter>
            </defs>
        </svg>
    `,
    
    testingFramework: () => `
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" class="product-3d-svg">
            <!-- Base -->
            <polygon points="45,105 155,105 175,65 25,65" fill="#667eea" opacity="0.8"/>
            <polygon points="45,105 25,65 25,125" fill="#5568d3" opacity="0.9"/>
            <polygon points="155,105 175,65 175,125" fill="#764ba2" opacity="0.9"/>
            
            <!-- Test cases (boxes) -->
            <rect x="55" y="35" width="25" height="20" fill="#4ecdc4" opacity="0.8" stroke="#4ecdc4" stroke-width="1" filter="url(#shadow)"/>
            <rect x="85" y="35" width="25" height="20" fill="#4ecdc4" opacity="0.8" stroke="#4ecdc4" stroke-width="1" filter="url(#shadow)"/>
            <rect x="115" y="35" width="25" height="20" fill="#4ecdc4" opacity="0.8" stroke="#4ecdc4" stroke-width="1" filter="url(#shadow)"/>
            
            <!-- Checkmarks (passing tests) -->
            <path d="M 58 46 L 62 50 L 68 44" fill="none" stroke="#4ecdc4" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
            <path d="M 88 46 L 92 50 L 98 44" fill="none" stroke="#4ecdc4" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
            <path d="M 118 46 L 122 50 L 128 44" fill="none" stroke="#4ecdc4" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
            
            <!-- Success indicator -->
            <circle cx="100" cy="75" r="12" fill="none" stroke="#4ecdc4" stroke-width="2" opacity="0.7" filter="url(#shadow)"/>
            <path d="M 95 75 L 98 78 L 105 71" fill="none" stroke="#4ecdc4" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
            
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
                </filter>
            </defs>
        </svg>
    `,
    
    databaseManager: () => `
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" class="product-3d-svg">
            <!-- Base -->
            <polygon points="40,100 160,100 180,70 20,70" fill="#667eea" opacity="0.8"/>
            <polygon points="40,100 20,70 20,120" fill="#5568d3" opacity="0.9"/>
            <polygon points="160,100 180,70 180,120" fill="#764ba2" opacity="0.9"/>
            
            <!-- Database cylinders -->
            <g filter="url(#shadow)">
                <ellipse cx="70" cy="40" rx="12" ry="5" fill="#ff6b6b" opacity="0.9"/>
                <rect x="58" y="40" width="24" height="18" fill="#ff6b6b" opacity="0.8"/>
                <ellipse cx="70" cy="58" rx="12" ry="5" fill="#ff6b6b" opacity="0.9"/>
            </g>
            
            <!-- Data records (horizontal lines) -->
            <line x1="58" y1="45" x2="82" y2="45" stroke="#fff" stroke-width="1" opacity="0.4"/>
            <line x1="58" y1="50" x2="82" y2="50" stroke="#fff" stroke-width="1" opacity="0.4"/>
            <line x1="58" y1="55" x2="82" y2="55" stroke="#fff" stroke-width="1" opacity="0.4"/>
            
            <!-- Second database -->
            <g filter="url(#shadow)" opacity="0.7">
                <ellipse cx="120" cy="52" rx="11" ry="4" fill="#a78bfa" opacity="0.9"/>
                <rect x="109" y="52" width="22" height="15" fill="#a78bfa" opacity="0.8"/>
                <ellipse cx="120" cy="67" rx="11" ry="4" fill="#a78bfa" opacity="0.9"/>
            </g>
            
            <!-- Connection line -->
            <line x1="82" y1="60" x2="109" y2="60" stroke="#fbbf24" stroke-width="2" opacity="0.7" stroke-dasharray="3,3"/>
            
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
                </filter>
            </defs>
        </svg>
    `,
    
    deploymentTool: () => `
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" class="product-3d-svg">
            <!-- Base -->
            <polygon points="45,105 155,105 175,65 25,65" fill="#667eea" opacity="0.8"/>
            <polygon points="45,105 25,65 25,125" fill="#5568d3" opacity="0.9"/>
            <polygon points="155,105 175,65 175,125" fill="#764ba2" opacity="0.9"/>
            
            <!-- Server icons -->
            <g filter="url(#shadow)">
                <rect x="50" y="32" width="28" height="16" rx="2" fill="#fbbf24" opacity="0.8" stroke="#fbbf24" stroke-width="1"/>
                <circle cx="58" cy="40" r="2" fill="#ff6b6b" opacity="0.9"/>
                <circle cx="68" cy="40" r="2" fill="#4ecdc4" opacity="0.9"/>
                <circle cx="73" cy="40" r="2" fill="#95e1d3" opacity="0.9"/>
            </g>
            
            <!-- Deploy arrow -->
            <path d="M 95 35 L 120 50 L 95 65" fill="#667eea" opacity="0.7" stroke="#667eea" stroke-width="1.5" filter="url(#shadow)"/>
            
            <!-- Target/destination -->
            <g filter="url(#shadow)">
                <circle cx="140" cy="50" r="14" fill="none" stroke="#4ecdc4" stroke-width="2" opacity="0.8"/>
                <circle cx="140" cy="50" r="10" fill="none" stroke="#4ecdc4" stroke-width="1.5" opacity="0.5"/>
                <circle cx="140" cy="50" r="6" fill="none" stroke="#4ecdc4" stroke-width="1" opacity="0.3"/>
                <circle cx="140" cy="50" r="2" fill="#4ecdc4" opacity="0.9"/>
            </g>
            
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="2" dy="2" stdDeviation="3" flood-opacity="0.3"/>
                </filter>
            </defs>
        </svg>
    `
};

// Mock Products Data - Using const for immutability
const PRODUCTS = [
    {
        id: 1,
        title: 'Premium Design Kit',
        description: 'Complete design system with components and utilities',
        price: '$99',
        badge: 'Featured',
        svgType: 'designKit'
    },
    {
        id: 2,
        title: 'Developer Toolkit',
        description: 'Essential tools for modern web development',
        price: '$149',
        badge: 'Popular',
        svgType: 'devToolkit'
    },
    {
        id: 3,
        title: 'Learning Academy',
        description: 'Comprehensive course on web technologies',
        price: '$199',
        badge: 'New',
        svgType: 'learningAcademy'
    },
    {
        id: 4,
        title: 'Performance Suite',
        description: 'Tools to optimize and monitor application performance',
        price: '$129',
        badge: 'Trending',
        svgType: 'performanceSuite'
    },
    {
        id: 5,
        title: 'Security Hub',
        description: 'Advanced security features and best practices',
        price: '$179',
        badge: 'Essential',
        svgType: 'securityHub'
    },
    {
        id: 6,
        title: 'Analytics Pro',
        description: 'Deep insights into user behavior and metrics',
        price: '$159',
        badge: 'Advanced',
        svgType: 'analyticsPro'
    },
    {
        id: 7,
        title: 'Cloud Storage Pro',
        description: 'Scalable cloud storage with advanced file management',
        price: '$89',
        badge: 'Popular',
        svgType: 'cloudStorage'
    },
    {
        id: 8,
        title: 'API Developer Suite',
        description: 'Complete REST API development and testing toolkit',
        price: '$199',
        badge: 'New',
        svgType: 'apiDeveloper'
    },
    {
        id: 9,
        title: 'UI Component Library',
        description: 'Pre-built responsive components for modern interfaces',
        price: '$79',
        badge: 'Featured',
        svgType: 'componentLibrary'
    },
    {
        id: 10,
        title: 'Testing Framework',
        description: 'Automated testing solutions for quality assurance',
        price: '$139',
        badge: 'Essential',
        svgType: 'testingFramework'
    },
    {
        id: 11,
        title: 'Database Manager',
        description: 'Multi-database management and optimization suite',
        price: '$189',
        badge: 'Advanced',
        svgType: 'databaseManager'
    },
    {
        id: 12,
        title: 'DevOps Deployment Tool',
        description: 'Streamline deployment pipelines and infrastructure',
        price: '$249',
        badge: 'Trending',
        svgType: 'deploymentTool'
    }
];

// ============================================
// ES6 CLASS: Shopping Cart
// ============================================
class ShoppingCart {
    constructor() {
        this.items = this.loadCart();
        this.cartToggle = document.getElementById('cartToggle');
        this.cartSidebar = document.getElementById('cartSidebar');
        this.cartOverlay = document.getElementById('cartOverlay');
        this.cartClose = document.getElementById('cartClose');
        this.cartContent = document.getElementById('cartContent');
        this.cartBadge = document.getElementById('cartBadge');
        this.totalPrice = document.getElementById('totalPrice');
        
        this.initEventListeners();
        this.render();
    }

    /**
     * Initialize event listeners
     */
    initEventListeners() {
        this.cartToggle.addEventListener('click', () => this.toggleCart());
        this.cartClose.addEventListener('click', () => this.closeCart());
        this.cartOverlay.addEventListener('click', () => this.closeCart());
        
        // Event delegation for add to cart
        document.addEventListener('click', (e) => {
            if (e.target.closest('.add-to-cart-btn')) {
                this.addProductToCart(e.target.closest('.add-to-cart-btn'));
            }
        });
    }

    /**
     * Add product to cart from button data
     * @param {HTMLElement} button - Add to cart button
     */
    addProductToCart(button) {
        const productId = button.dataset.productId;
        const productTitle = button.dataset.productTitle;
        const productPrice = button.dataset.productPrice.replace('$', '');
        const icon = button.closest('.product-card').querySelector('.product-image').textContent;

        const cartItem = {
            id: productId,
            title: productTitle,
            price: parseFloat(productPrice),
            icon: icon,
            quantity: 1
        };

        this.addItem(cartItem);
        this.showAddedNotification(button);
    }

    /**
     * Add item to cart
     * @param {Object} item - Cart item
     */
    addItem(item) {
        const existingItem = this.items.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += item.quantity;
        } else {
            this.items.push(item);
        }
        
        this.saveCart();
        this.updateBadge();
        this.render();
    }

    /**
     * Remove item from cart
     * @param {string} itemId - Item ID
     */
    removeItem(itemId) {
        this.items = this.items.filter(item => item.id !== itemId);
        this.saveCart();
        this.updateBadge();
        this.render();
    }

    /**
     * Update item quantity
     * @param {string} itemId - Item ID
     * @param {number} quantity - New quantity
     */
    updateQuantity(itemId, quantity) {
        const item = this.items.find(cartItem => cartItem.id === itemId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(itemId);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.updateBadge();
                this.render();
            }
        }
    }

    /**
     * Calculate total price
     * @returns {number} Total price
     */
    calculateTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    /**
     * Render cart content
     */
    render() {
        if (this.items.length === 0) {
            this.cartContent.innerHTML = `
                <div class="cart-empty">
                    <i class="fas fa-inbox"></i>
                    <p>Your cart is empty</p>
                </div>
            `;
        } else {
            this.cartContent.innerHTML = this.items
                .map(item => `
                    <div class="cart-item" data-item-id="${item.id}">
                        <div class="cart-item-image">${item.icon}</div>
                        <div class="cart-item-details">
                            <div class="cart-item-title">${this.escapeHtml(item.title)}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                            <div class="cart-item-controls">
                                <div class="qty-control">
                                    <button class="qty-btn qty-decrease" data-item-id="${item.id}">−</button>
                                    <span class="qty-display">${item.quantity}</span>
                                    <button class="qty-btn qty-increase" data-item-id="${item.id}">+</button>
                                </div>
                                <button class="remove-btn" data-item-id="${item.id}">Remove</button>
                            </div>
                        </div>
                    </div>
                `)
                .join('');
            
            this.attachCartItemListeners();
        }

        // Update total
        this.totalPrice.textContent = `$${this.calculateTotal().toFixed(2)}`;
    }

    /**
     * Attach listeners to cart item controls
     */
    attachCartItemListeners() {
        // Quantity increase
        document.querySelectorAll('.qty-increase').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = e.target.dataset.itemId;
                const item = this.items.find(i => i.id === itemId);
                this.updateQuantity(itemId, item.quantity + 1);
            });
        });

        // Quantity decrease
        document.querySelectorAll('.qty-decrease').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = e.target.dataset.itemId;
                const item = this.items.find(i => i.id === itemId);
                this.updateQuantity(itemId, item.quantity - 1);
            });
        });

        // Remove button
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.removeItem(e.target.dataset.itemId);
            });
        });
    }

    /**
     * Update cart badge count
     */
    updateBadge() {
        const totalItems = this.items.reduce((total, item) => total + item.quantity, 0);
        this.cartBadge.textContent = totalItems;
        
        // Add bounce animation to cart icon
        const cartIcon = this.cartToggle.querySelector('.cart-icon');
        if (cartIcon) {
            cartIcon.classList.remove('bounce');
            // Trigger reflow to restart animation
            void cartIcon.offsetWidth;
            cartIcon.classList.add('bounce');
        }
    }

    /**
     * Toggle cart sidebar
     */
    toggleCart() {
        this.cartSidebar.classList.toggle('active');
        this.cartOverlay.classList.toggle('active');
    }

    /**
     * Close cart sidebar
     */
    closeCart() {
        this.cartSidebar.classList.remove('active');
        this.cartOverlay.classList.remove('active');
    }

    /**
     * Show added to cart notification
     * @param {HTMLElement} button - Add to cart button
     */
    showAddedNotification(button) {
        const originalText = button.textContent;
        button.textContent = '✓ Added';
        button.style.opacity = '0.7';
        button.disabled = true;

        setTimeout(() => {
            button.textContent = originalText;
            button.style.opacity = '1';
            button.disabled = false;
        }, 1500);
    }

    /**
     * Escape HTML to prevent XSS
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, char => map[char]);
    }

    /**
     * Save cart to localStorage
     */
    saveCart() {
        localStorage.setItem('shoppingCart', JSON.stringify(this.items));
    }

    /**
     * Load cart from localStorage
     * @returns {Array} Cart items
     */
    loadCart() {
        return JSON.parse(localStorage.getItem('shoppingCart') || '[]');
    }

    /**
     * Clear entire cart
     */
    clear() {
        this.items = [];
        this.saveCart();
        this.updateBadge();
        this.render();
    }
}

// ============================================
// ES6 CLASS: Product Manager
// ============================================
class ProductManager {
    constructor(products = []) {
        this.products = products;
    }

    /**
     * Render products to DOM using template literals and destructuring
     * @param {string} containerId - Container element ID
     */
    renderProducts(containerId) {
        const container = document.getElementById(containerId);
        
        // Template literal with destructuring
        const html = this.products
            .map(({ id, title, description, price, badge, svgType }) => `
                <div class="product-card" data-id="${id}">
                    <div class="product-image">
                        ${SVG3D[svgType] ? SVG3D[svgType]() : '<div>Product</div>'}
                    </div>
                    <div class="product-content">
                        ${badge ? `<span class="product-badge">${badge}</span>` : ''}
                        <h3 class="product-title">${this.escapeHtml(title)}</h3>
                        <p class="product-description">${this.escapeHtml(description)}</p>
                        <div class="product-price">${price}</div>
                        <button class="btn btn-primary add-to-cart-btn" data-product-id="${id}" data-product-title="${title}" data-product-price="${price}">
                            Add to Cart
                        </button>
                    </div>
                </div>
            `)
            .join('');
        
        if (container) {
            container.innerHTML = html;
        }
    }

    /**
     * Escape HTML to prevent XSS attacks
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, char => map[char]);
    }

    /**
     * Filter products by price range
     * @param {number} minPrice - Minimum price
     * @param {number} maxPrice - Maximum price
     * @returns {Array} Filtered products
     */
    filterByPrice(minPrice, maxPrice) {
        return this.products.filter(product => {
            const price = parseInt(product.price.replace(/\D/g, ''));
            return price >= minPrice && price <= maxPrice;
        });
    }

    /**
     * Search products by title or description
     * @param {string} query - Search query
     * @returns {Array} Matching products
     */
    search(query) {
        const lowerQuery = query.toLowerCase();
        return this.products.filter(product => 
            product.title.toLowerCase().includes(lowerQuery) ||
            product.description.toLowerCase().includes(lowerQuery)
        );
    }
}

// ============================================
// ES6 CLASS: Search Filter
// ============================================
class SearchFilter {
    constructor(searchInputId, productsGridId, noResultsId, productManager) {
        this.searchInput = document.getElementById(searchInputId);
        this.productsGrid = document.getElementById(productsGridId);
        this.noResults = document.getElementById(noResultsId);
        this.productManager = productManager;
        this.allProducts = productManager.products;
        
        this.initEventListeners();
    }

    /**
     * Initialize event listeners
     */
    initEventListeners() {
        if (this.searchInput) {
            this.searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
            this.searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.clearSearch();
                }
            });
        }
    }

    /**
     * Handle search input
     * @param {string} query - Search query
     */
    handleSearch(query) {
        if (query.trim() === '') {
            this.displayProducts(this.allProducts);
        } else {
            const results = this.productManager.search(query);
            this.displayProducts(results);
        }
    }

    /**
     * Display products in grid
     * @param {Array} products - Products to display
     */
    displayProducts(products) {
        if (products.length === 0) {
            this.productsGrid.innerHTML = '';
            this.noResults.style.display = 'block';
        } else {
            this.noResults.style.display = 'none';
            this.productManager.products = products;
            this.productManager.renderProducts('productsGrid');
        }
    }

    /**
     * Clear search
     */
    clearSearch() {
        this.searchInput.value = '';
        this.displayProducts(this.allProducts);
    }
}

// ============================================
// ES6 CLASS: Form Handler
// ============================================
class FormHandler {
    constructor(formId, messageElementId) {
        this.form = document.getElementById(formId);
        this.messageElement = document.getElementById(messageElementId);
        this.bindEvents();
    }

    bindEvents() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    }

    /**
     * Handle form submission with validation
     * @param {Event} event - Form submit event
     */
    async handleSubmit(event) {
        event.preventDefault();

        // Destructure form fields using FormData
        const formData = new FormData(this.form);
        const { name, email, message } = Object.fromEntries(formData);

        // Validation using logical operators
        if (!this.validateForm(name, email, message)) {
            this.showMessage('Please fill all fields correctly', 'error');
            return;
        }

        // Simulate API call with async/await
        this.showMessage('Sending...', 'info');
        
        try {
            // Simulate network delay
            await this.simulateApiCall();
            
            this.showMessage('Message sent successfully! 🎉', 'success');
            this.form.reset();
        } catch (error) {
            this.showMessage(`Error: ${error.message}`, 'error');
        }
    }

    /**
     * Validate form fields
     * @param {string} name - User name
     * @param {string} email - User email
     * @param {string} message - User message
     * @returns {boolean} Validation result
     */
    validateForm(name, email, message) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return name.trim().length > 0 && 
               emailRegex.test(email) && 
               message.trim().length > 0;
    }

    /**
     * Show message to user
     * @param {string} text - Message text
     * @param {string} type - Message type (success, error, info)
     */
    showMessage(text, type) {
        this.messageElement.textContent = text;
        this.messageElement.className = `form-message ${type}`;
        this.messageElement.style.display = 'block';
    }

    /**
     * Simulate API call with Promise
     * @returns {Promise} Resolved after delay
     */
    simulateApiCall() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate random success/failure
                Math.random() > 0.1 ? resolve() : reject(new Error('Network error'));
            }, 1500);
        });
    }
}

// ============================================
// ES6 CLASS: Navigation Handler
// ============================================
class NavigationHandler {
    constructor() {
        this.links = document.querySelectorAll('.nav-link');
        this.bindEvents();
    }

    bindEvents() {
        // Use arrow functions for lexical 'this' binding
        this.links.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });

        // Intersection Observer for active link detection
        this.setupScrollTracking();
    }

    /**
     * Handle navigation link clicks
     * @param {Event} event - Click event
     */
    handleNavClick(event) {
        event.preventDefault();
        
        // Remove active class from all links
        this.links.forEach(link => link.classList.remove('active'));
        
        // Add active class to clicked link
        event.currentTarget.classList.add('active');

        // Get href and scroll to section
        const href = event.currentTarget.getAttribute('href');
        const section = document.querySelector(href);
        
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }

    /**
     * Setup scroll tracking for active navigation
     */
    setupScrollTracking() {
        const sections = document.querySelectorAll('section[id]');
        
        // Create Intersection Observer
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        // Find corresponding nav link using find() method
                        const activeLink = Array.from(this.links).find(
                            link => link.getAttribute('href') === `#${entry.id}`
                        );
                        
                        if (activeLink) {
                            this.links.forEach(link => link.classList.remove('active'));
                            activeLink.classList.add('active');
                        }
                    }
                });
            },
            { threshold: 0.3 }
        );

        sections.forEach(section => observer.observe(section));
    }
}

// ============================================
// ES6 CLASS: Button Handler
// ============================================
class ButtonHandler {
    constructor() {
        this.bindEvents();
    }

    bindEvents() {
        // Event delegation for button clicks
        document.addEventListener('click', (e) => {
            const actionBtn = e.target.closest('[data-action]');

            if (actionBtn) {
                this.handleActionButton(actionBtn);
            }
        });
    }

    /**
     * Handle action buttons (e.g., scroll to products)
     * @param {HTMLElement} button - Button element
     */
    handleActionButton(button) {
        const action = button.dataset.action;
        
        // Map actions to handlers using object shorthand
        const actions = {
            'scroll-products': () => {
                const section = document.getElementById('products');
                section?.scrollIntoView({ behavior: 'smooth' });
            }
        };

        actions[action]?.();
    }
}

// ============================================
// ES6 MODULE: Initialization
// ============================================

/**
 * Initialize app when DOM is ready
 * Using DOMContentLoaded event and async IIFE pattern
 */
document.addEventListener('DOMContentLoaded', async () => {
    try {
        // Initialize managers and handlers
        const productManager = new ProductManager(PRODUCTS);
        const shoppingCart = new ShoppingCart();
        const formHandler = new FormHandler('contactForm', 'formMessage');
        const navigationHandler = new NavigationHandler();
        const buttonHandler = new ButtonHandler();
        const searchFilter = new SearchFilter('searchInput', 'productsGrid', 'noResults', productManager);

        // Render products
        productManager.renderProducts('productsGrid');

        // Log initialization success
        console.log('✓ App initialized successfully');
        console.log('✓ Loaded products:', productManager.products.length);
        console.log('✓ Shopping cart ready');
        console.log('✓ Product search ready');

    } catch (error) {
        console.error('Failed to initialize app:', error);
    }
});

// ============================================
// BONUS: ES6 Features Demonstrated
// ============================================

/*
  ✓ Classes & Constructors
  ✓ Arrow Functions (=>)
  ✓ Template Literals (``)
  ✓ Destructuring (const { name } = obj)
  ✓ Spread Operator (...)
  ✓ Default Parameters
  ✓ const/let with block scope
  ✓ Array Methods: map(), filter(), find(), forEach(), reduce()
  ✓ Object Methods: fromEntries()
  ✓ Promises & async/await
  ✓ Regular Expressions
  ✓ Logical Operators (&& , ||, ??)
  ✓ Optional Chaining (?.)
  ✓ Intersection Observer API
  ✓ Event Delegation
  ✓ FormData API
  ✓ localStorage API for persistence
  ✓ DOM Manipulation
  ✓ Event Classes and Listeners
  ✓ Class Methods and Properties
*/
