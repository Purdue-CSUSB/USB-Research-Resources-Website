import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

// A mixed-size grid of link tiles. Each whole tile is one link, so the target is large and the
// keyboard order follows the reading order. One column on phones, two on tablets, six-column
// spans on wide screens.

const TONES = {
    paper: 'bg-white text-usb-charcoal hover:bg-usb-gold hover:text-usb-ink',
    gold: 'bg-usb-gold text-usb-ink hover:bg-white',
    dark: 'bg-usb-charcoal text-white hover:bg-usb-ink'
}

export default function BentoGrid({ children }) {
    return <ul className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">{children}</ul>
}

export function BentoTile({ to, tone = 'paper', title, body, sticker, large = false, span = '', children }) {
    return (
        <li className={`flex ${span}`}>
            <Link
                to={to}
                className={`group relative flex w-full flex-col justify-between gap-8 rounded-sm border-2 border-usb-ink p-6 sm:p-7 no-underline transition-colors duration-150 ${TONES[tone]}`}
            >
                {sticker && <div className="absolute -top-3 right-4">{sticker}</div>}
                <div>
                    <h3 className={`font-heading font-semibold ${large ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'}`}>
                        {title}
                    </h3>
                    {body && <p className={`mt-3 max-w-md font-body leading-relaxed ${large ? 'text-lg' : 'text-base'}`}>{body}</p>}
                </div>
                <div className="flex items-end justify-between gap-4">
                    <div>{children}</div>
                    <ArrowRight className="w-7 h-7 shrink-0 transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true" />
                </div>
            </Link>
        </li>
    )
}
