// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { fadeUp } from './motion.js'

// The masthead of every interior page: a mono eyebrow, a large left-aligned title, and the
// lead paragraph in a narrower column beside it, all sitting on a heavy rule. Title and lead
// split 7/5 on wide screens and stack on narrow ones.
//
// `accent` is set in italic under a gold highlighter stroke, which is where the brand colour
// appears on the page. (Gold type on the paper background would fail contrast, so it is the
// mark behind the word, not the word.)
// `onDark` flips the type for pages that sit on a full-bleed charcoal panel.
export default function PageHeader({ title, accent, lead, eyebrow, onDark = false, className = '' }) {
    const ink = onDark ? 'text-white' : 'text-usb-charcoal'
    return (
        <header className={`mb-12 pb-8 border-b-2 ${onDark ? 'border-white' : 'border-usb-charcoal'} ${className}`}>
            {eyebrow && (
                <motion.p {...fadeUp(0)} className={`eyebrow mb-5 ${onDark ? '!text-white/70' : ''}`}>
                    {eyebrow}
                </motion.p>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-6 items-end">
                <motion.h1
                    {...fadeUp(1)}
                    className={`lg:col-span-7 font-heading font-semibold text-5xl sm:text-6xl lg:text-7xl ${ink}`}
                >
                    {title}
                    {accent && (
                        <>
                            {' '}
                            <span className={`italic font-medium ${onDark ? 'text-usb-gold' : 'highlight'}`}>{accent}</span>
                        </>
                    )}
                </motion.h1>
                {lead && (
                    <motion.p
                        {...fadeUp(2)}
                        className={`lg:col-span-5 font-body text-lg leading-relaxed max-w-prose ${onDark ? 'text-white/80' : 'text-usb-charcoal/85'}`}
                    >
                        {lead}
                    </motion.p>
                )}
            </div>
        </header>
    )
}

// Section heading within a page: an optional mono number over a serif title, on a hairline.
// Pass `number` ("01") to number the sections of a long page.
export function SectionHeading({ title, accent, number, className = '' }) {
    return (
        <motion.div {...fadeUp()} className={`mb-2 pt-4 border-t border-usb-charcoal ${className}`}>
            {number && <p className="eyebrow mb-3">{number}</p>}
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl text-usb-charcoal">
                {title}
                {accent && <> <span className="italic font-medium">{accent}</span></>}
            </h2>
        </motion.div>
    )
}

// Every interior page sits in the same shell: a comfortable gutter and a centred column.
export function PageShell({ width = 'max-w-6xl', className = '', children }) {
    return (
        <section className={`py-12 sm:py-16 px-6 sm:px-8 ${className}`}>
            <div className={`${width} mx-auto`}>{children}</div>
        </section>
    )
}
