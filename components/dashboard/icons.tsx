export function SearchIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
            <circle
                cx="9"
                cy="9"
                r="6"
                stroke="currentColor"
                strokeWidth="1.6"
            />
            <path
                d="M17 17l-3.8-3.8"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function BellIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
            <path
                d="M10 2.5c-2.3 0-4 1.9-4 4.3v2.3c0 .6-.2 1.2-.6 1.7L4.3 12.3c-.5.6-.1 1.5.7 1.5h10c.8 0 1.2-.9.7-1.5l-1.1-1.5a2.7 2.7 0 0 1-.6-1.7V6.8c0-2.4-1.7-4.3-4-4.3Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
            <path
                d="M8.2 16a1.9 1.9 0 0 0 3.6 0"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function MenuIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
            <path
                d="M3 5.5h14M3 10h14M3 14.5h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function XIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
            <path
                d="M5 5l10 10M15 5 5 15"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
            />
        </svg>
    );
}
