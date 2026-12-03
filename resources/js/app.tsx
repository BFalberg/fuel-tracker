import '../css/app.css';
import { createInertiaApp, router } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import type { ComponentType } from 'react';
import { StrictMode, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import Toast from '@/components/toast';
import { Button } from '@/components/ui/button';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent<ComponentType>(
            `./pages/${name}.tsx`,
            import.meta.glob<ComponentType>('./pages/**/*.tsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        function Root() {
            const [updateAvailable, setUpdateAvailable] = useState(false);
            const [isUnreachable, setIsUnreachable] = useState(false);
            const updateServiceWorker = useRef<(() => void) | null>(null);

            useEffect(() => {
                // Earlier builds registered a worker at /build/ that controls nothing.
                void navigator.serviceWorker
                    ?.getRegistrations()
                    .then((registrations) =>
                        registrations
                            .filter(
                                (registration) =>
                                    new URL(registration.scope).pathname ===
                                    '/build/',
                            )
                            .forEach(
                                (registration) =>
                                    void registration.unregister(),
                            ),
                    );

                const updateSw = registerSW({
                    onNeedRefresh() {
                        setUpdateAvailable(true);
                    },
                });

                updateServiceWorker.current = () => void updateSw(true);
            }, []);

            // A failed request keeps the form filled in, so the user can retry.
            useEffect(() => {
                const removeNetworkErrorListener = router.on(
                    'networkError',
                    (event) => {
                        event.preventDefault();
                        setIsUnreachable(true);
                    },
                );
                const removeStartListener = router.on('start', () =>
                    setIsUnreachable(false),
                );
                // Inertia keeps prefetched pages after a save, so they would show stale data.
                const removeBeforeListener = router.on('before', (event) => {
                    if (event.detail.visit.method !== 'get') {
                        router.flushAll();
                    }
                });

                return () => {
                    removeNetworkErrorListener();
                    removeStartListener();
                    removeBeforeListener();
                };
            }, []);

            const handleReload = () => {
                if (!updateServiceWorker.current) {
                    window.location.reload();
                    return;
                }

                updateServiceWorker.current();
            };

            return (
                <TooltipProvider delayDuration={0}>
                    <App {...props} />
                    {isUnreachable && (
                        <Toast
                            title="Can't reach the server"
                            description="Nothing was saved. Check your connection and try again."
                        >
                            <Button
                                size="sm"
                                onClick={() => setIsUnreachable(false)}
                            >
                                OK
                            </Button>
                        </Toast>
                    )}
                    {updateAvailable && (
                        <Toast
                            title="Update available"
                            description="A new version of the app is ready. Reload to update."
                        >
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setUpdateAvailable(false)}
                            >
                                Later
                            </Button>
                            <Button size="sm" onClick={handleReload}>
                                Reload
                            </Button>
                        </Toast>
                    )}
                </TooltipProvider>
            );
        }

        root.render(
            <StrictMode>
                <Root />
            </StrictMode>,
        );
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();
