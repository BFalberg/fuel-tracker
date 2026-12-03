import type { InertiaLinkProps } from '@inertiajs/react';

export const instantNavLinkProps = {
    prefetch: 'mount',
    cacheFor: ['30s', '5m'],
    viewTransition: true,
} satisfies Partial<InertiaLinkProps>;
