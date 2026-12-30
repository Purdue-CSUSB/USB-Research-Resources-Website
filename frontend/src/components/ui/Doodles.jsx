// Hand-drawn accents: a scribbled underline, a loose arrow and a tilted sticker label. All
// decorative, so they are hidden from screen readers unless they carry words.

export function Scribble({ className = '' }) {
    return (
        <svg viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true" className={className} fill="none">
            <path d="M3 12C40 5 88 3 130 6c28 2 50 5 87 1M22 15c45-6 104-7 160-3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
    )
}

export function DoodleArrow({ className = '' }) {
    return (
        <svg viewBox="0 0 80 60" aria-hidden="true" className={className} fill="none">
            <path d="M4 8c26-6 52 6 56 40M46 40l14 12 10-17" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

export function Sticker({ children, className = '' }) {
    return (
        <span className={`inline-block -rotate-3 rounded-sm border-2 border-usb-ink bg-white px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-usb-ink ${className}`}>
            {children}
        </span>
    )
}
