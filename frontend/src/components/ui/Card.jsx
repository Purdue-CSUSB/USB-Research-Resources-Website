import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fadeUp } from './motion.js'

// A hairline-bordered panel on white. No shadow, no rounded corners to speak of, and no lift:
// when a card is a link its border darkens to ink, which is the whole hover.

const MotionLink = motion.create(Link)

const BASE = 'bg-white border border-usb-border rounded-sm'
const LINKED = 'block no-underline transition-colors duration-150 hover:border-usb-charcoal'

export default function Card({
    to,
    href,
    index = 0,
    // Kept for existing call sites; a card only reacts to hover when it is a link.
    // eslint-disable-next-line no-unused-vars
    hover,
    className = '',
    padding = 'p-6',
    children,
    ...rest
}) {
    const motionProps = fadeUp(index)

    if (to) {
        return (
            <MotionLink to={to} {...motionProps} {...rest} className={`${BASE} ${LINKED} ${padding} ${className}`}>
                {children}
            </MotionLink>
        )
    }

    if (href) {
        return (
            <motion.a href={href} {...motionProps} {...rest} className={`${BASE} ${LINKED} ${padding} ${className}`}>
                {children}
            </motion.a>
        )
    }

    return (
        <motion.div {...motionProps} {...rest} className={`${BASE} ${padding} ${className}`}>
            {children}
        </motion.div>
    )
}

// A card that never animates - for static panels.
export function StaticCard({ className = '', padding = 'p-6', children, ...rest }) {
    return (
        <div {...rest} className={`${BASE} ${padding} ${className}`}>
            {children}
        </div>
    )
}
