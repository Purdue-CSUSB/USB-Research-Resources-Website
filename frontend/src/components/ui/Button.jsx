import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

// One button for the whole app. Renders as a <button>, a router <Link>, or an <a> depending on
// which navigation prop it gets, so a call site never has to rebuild the styling just because
// the destination changed shape.
//
// Square-cornered, heavy label, and it answers a hover with a colour swap - it never moves.

const VARIANTS = {
    // The primary action: gold fill, ink label. Inverts to charcoal on hover.
    gold: 'bg-usb-gold text-usb-ink border border-usb-ink hover:bg-usb-charcoal hover:text-usb-gold hover:border-usb-charcoal',
    // Gold with no hover state of its own.
    goldPlain: 'bg-usb-gold text-usb-ink border border-usb-ink',
    dark: 'bg-usb-charcoal text-white border border-usb-charcoal hover:bg-usb-ink hover:border-usb-ink',
    // Charcoal with a gold label. Inverts to gold on hover.
    darkGold: 'bg-usb-charcoal text-usb-gold border border-usb-charcoal hover:bg-usb-gold hover:text-usb-ink hover:border-usb-ink',
    outline: 'bg-transparent text-usb-charcoal border border-usb-charcoal hover:bg-usb-charcoal hover:text-white',
    // Outlined in white, for the charcoal bands.
    ghostLight: 'bg-transparent text-white border border-white/60 hover:bg-white hover:text-usb-charcoal hover:border-white',
    danger: 'bg-red-700 text-white border border-red-700 hover:bg-red-800 hover:border-red-800',
    neutral: 'bg-white text-usb-charcoal border border-usb-border hover:border-usb-charcoal',
    // The secondary action beside a gold primary: Edit / Delete on cards and in the detail dialog.
    ghost: 'bg-white text-usb-charcoal border border-usb-border hover:bg-usb-charcoal hover:text-white hover:border-usb-charcoal'
}

const SIZES = {
    // Square, for an icon-only control. 44px target on touch.
    icon: 'h-10 w-10 sm:h-9 sm:w-9 text-sm',
    sm: 'min-h-10 px-4 py-2 text-sm',
    md: 'min-h-12 px-6 py-3 text-[0.9375rem]',
    lg: 'min-h-14 px-8 py-4 text-base'
}

export default function Button({
    to,
    href,
    variant = 'gold',
    size = 'md',
    className = '',
    disabled = false,
    fullWidth = false,
    // Adds a trailing arrow: right for in-app destinations, up-right for anything that leaves.
    arrow = false,
    // Kept so existing call sites don't have to change. Buttons no longer move on hover, so it
    // has no effect.
    // eslint-disable-next-line no-unused-vars
    lift,
    type = 'button',
    children,
    ...rest
}) {
    const base = `inline-flex items-center justify-center gap-2 rounded-sm font-body font-semibold tracking-tight text-center no-underline outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-usb-charcoal focus-visible:ring-offset-2 focus-visible:ring-offset-usb-surface ${SIZES[size]} ${fullWidth ? 'w-full' : ''}`

    const classes = disabled
        ? `${base} bg-usb-zebra text-usb-muted border border-usb-rule cursor-not-allowed ${className}`
        : `${base} ${VARIANTS[variant]} cursor-pointer ${className}`

    const Arrow = to ? ArrowRight : ArrowUpRight
    const content = (
        <>
            {children}
            {arrow && <Arrow className="w-4 h-4 shrink-0" aria-hidden="true" />}
        </>
    )

    if (to) {
        return <Link to={to} {...rest} className={classes}>{content}</Link>
    }

    if (href) {
        return <a href={href} {...rest} className={classes}>{content}</a>
    }

    return (
        <button type={type} disabled={disabled} {...rest} className={classes}>
            {content}
        </button>
    )
}
