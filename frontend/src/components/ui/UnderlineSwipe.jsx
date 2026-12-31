// A rule that wipes in from the left edge of a label on hover, and stays drawn when `active`.
// It is the one hover affordance for text links: nav, footer, list titles.
//
// Requires `group` on an ancestor and `relative` on the element wrapping the text.
const COLORS = {
    ink: 'bg-usb-ink',
    white: 'bg-white',
    charcoal: 'bg-usb-charcoal',
    gold: 'bg-usb-gold'
}

export default function UnderlineSwipe({ color = 'ink', active = false }) {
    return (
        <span
            aria-hidden="true"
            className={`absolute left-0 -bottom-1 block w-full h-[3px] origin-left transition-transform duration-200 ease-out ${COLORS[color]} ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
        />
    )
}
