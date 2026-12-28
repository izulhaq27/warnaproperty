import './bootstrap';
import '../css/app.css';

import { createRoot } from 'react-dom/client';
import { createInertiaApp, router } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';
const propertyReturnKey = 'warnaproperty:property-return';
let currentPath = window.location.pathname;

if (currentPath === '/properti') {
    sessionStorage.setItem(propertyReturnKey, '1');
}

window.addEventListener('pageshow', () => {
    if (window.location.pathname === '/' && sessionStorage.getItem(propertyReturnKey) === '1') {
        sessionStorage.removeItem(propertyReturnKey);
        window.scrollTo(0, 0);
    }
});

router.on('navigate', (event) => {
    const nextPath = new URL(event.detail.page.url, window.location.origin).pathname;

    if (nextPath === '/properti') {
        sessionStorage.setItem(propertyReturnKey, '1');
    }

    if (currentPath === '/properti' && nextPath === '/') {
        sessionStorage.removeItem(propertyReturnKey);
        window.setTimeout(() => {
            const root = document.documentElement;
            const previousScrollBehavior = root.style.scrollBehavior;
            root.style.scrollBehavior = 'auto';
            window.scrollTo(0, 0);
            window.requestAnimationFrame(() => {
                root.style.scrollBehavior = previousScrollBehavior;
            });
        }, 150);
    }

    currentPath = nextPath;
});

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(<App {...props} />);
    },
    progress: {
        delay: 150,
        color: '#0d9488',
        includeCSS: true,
        showSpinner: false,
    },
});
