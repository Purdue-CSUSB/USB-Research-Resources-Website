// eslint-disable-next-line no-unused-vars
import { motion, useReducedMotion } from 'framer-motion'

// The home headline: the letters rise in one at a time, then a gold marker stroke sweeps under
// the second word. It is the one animated moment on the page. Screen readers get the words as a
// single label, and people who asked for less motion get the finished headline straight away.

const STAGGER = 0.035

function Letters({ word, offset, still }) {
    return Array.from(word).map((letter, i) => (
        <motion.span
            key={i}
            className="inline-block"
            initial={still ? false : { opacity: 0, y: '0.35em' }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: (offset + i) * STAGGER }}
        >
            {letter}
        </motion.span>
    ))
}

export default function KineticTitle({ first, second, className = '' }) {
    const still = useReducedMotion()
    return (
        <h1 className={className} aria-label={`${first} ${second}`}>
            <span aria-hidden="true" className="block">
                <Letters word={first} offset={0} still={still} />
            </span>
            <span aria-hidden="true" className="block">
                <motion.span
                    className="inline-block pr-2 italic font-medium highlight bg-no-repeat"
                    initial={still ? false : { backgroundSize: '0% 100%' }}
                    animate={{ backgroundSize: '100% 100%' }}
                    transition={{ duration: 0.6, ease: 'easeInOut', delay: (first.length + second.length) * STAGGER + 0.2 }}
                >
                    <Letters word={second} offset={first.length} still={still} />
                </motion.span>
            </span>
        </h1>
    )
}
