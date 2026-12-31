import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { fadeUp } from './motion.js'

// A numbered index: one row per entry, a hairline between them, title on the left and the
// description beside it. This replaces the stacks of boxed cards the site used to use for
// links. A row is a single link, so the whole line is the target.
//
// items: [{ title, body, extra?, label?, to?, href? }]
//   `to`    - an in-app route (renders a router Link, arrow points right)
//   `href`  - an external URL (opens a new tab, arrow points up and right)
//   `extra` - an optional second line under the body, shown in the small mono style
//   `label` - overrides the number on the left (for example a date)
export default function EditorialList({ items, numbered = true, className = '' }) {
    return (
        <ol className={`list-none m-0 p-0 border-b border-usb-charcoal ${className}`}>
            {items.map((item, index) => {
                const number = item.label ?? String(index + 1).padStart(2, '0')
                const external = Boolean(item.href)

                const rowClass =
                    'group grid grid-cols-[2.5rem_1fr_2rem] sm:grid-cols-[3.5rem_1fr_2.5rem] lg:grid-cols-12 gap-x-4 lg:gap-x-8 gap-y-2 py-7 border-t border-usb-charcoal no-underline text-usb-charcoal transition-colors duration-150 hover:bg-white focus-visible:bg-white'

                const inner = (
                    <>
                        {numbered && (
                            <span className="eyebrow pt-2 lg:col-span-1">{number}</span>
                        )}
                        <span className={`min-w-0 ${numbered ? 'lg:col-span-5' : 'lg:col-span-6 col-start-1'}`}>
                            <span className="block font-heading font-semibold text-2xl sm:text-[1.75rem] leading-tight">
                                <span className="group-hover:highlight group-focus-visible:highlight">{item.title}</span>
                            </span>
                        </span>
                        <span className="col-start-2 lg:col-start-auto lg:col-span-5 row-start-2 lg:row-start-auto min-w-0">
                            {item.body && <span className="block font-body text-base leading-relaxed text-usb-charcoal/90">{item.body}</span>}
                            {item.extra && <span className="block mt-3 font-mono text-xs leading-relaxed text-usb-muted">{item.extra}</span>}
                        </span>
                        <span className="col-start-3 lg:col-start-auto lg:col-span-1 row-start-1 lg:row-start-auto justify-self-end pt-2">
                            {external
                                ? <ArrowUpRight className="w-6 h-6 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                                : <ArrowRight className="w-6 h-6 transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true" />}
                        </span>
                    </>
                )

                return (
                    <motion.li key={item.title} {...fadeUp(index)}>
                        {external ? (
                            <a href={item.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
                                {inner}
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        ) : (
                            <Link to={item.to} className={rowClass}>
                                {inner}
                            </Link>
                        )}
                    </motion.li>
                )
            })}
        </ol>
    )
}
