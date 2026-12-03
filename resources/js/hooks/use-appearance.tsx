import { useState } from 'react';

export type Appearance = 'light' | 'dark' | 'system';

const isAppearance = (value: string | null): value is Appearance =>
    value === 'light' || value === 'dark' || value === 'system';

const storedAppearance = (): Appearance => {
    const value = localStorage.getItem('appearance');

    return isAppearance(value) ? value : 'system';
};

const prefersDark = () =>
    window.matchMedia('(prefers-color-scheme: dark)').matches;

const applyTheme = (appearance: Appearance) => {
    const isDark =
        appearance === 'dark' || (appearance === 'system' && prefersDark());

    document.documentElement.classList.toggle('dark', isDark);
};

/**
 * Applies the saved appearance and follows the system theme for the life of
 * the app. The listener is never removed: it lives as long as the page does.
 */
export function initializeTheme() {
    applyTheme(storedAppearance());

    window
        .matchMedia('(prefers-color-scheme: dark)')
        .addEventListener('change', () => applyTheme(storedAppearance()));
}

export function useAppearance() {
    const [appearance, setAppearance] = useState<Appearance>(storedAppearance);

    const updateAppearance = (mode: Appearance) => {
        setAppearance(mode);
        localStorage.setItem('appearance', mode);
        applyTheme(mode);
    };

    return { appearance, updateAppearance };
}
