import type { ReactNode } from 'react';

interface ToastProps {
    title: string;
    description: string;
    children: ReactNode;
}

export default function Toast({ title, description, children }: ToastProps) {
    return (
        <div className="fixed right-4 bottom-4 z-50 w-[min(24rem,calc(100%-2rem))]">
            <div className="animate-in space-y-3 rounded-xl border border-border/60 bg-background/95 p-4 text-foreground shadow-lg backdrop-blur slide-in-from-bottom-3">
                <div className="text-sm font-semibold">{title}</div>
                <p className="text-sm text-muted-foreground">{description}</p>
                <div className="flex items-center justify-end gap-2">
                    {children}
                </div>
            </div>
        </div>
    );
}
