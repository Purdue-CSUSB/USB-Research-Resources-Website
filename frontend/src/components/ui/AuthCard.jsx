// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { fadeUp } from './motion.js'

// The shell shared by login, signup and forgot-password. A split page: a charcoal panel on the
// left carrying the title and a gold rule, the form on paper on the right. On a phone the two
// stack, panel first.

export function Banner({ tone, children }) {
    if (!children) return null
    // Success is a pale green panel, errors a pale red one; each keeps a heavy left rule so the
    // state doesn't rely on colour alone.
    const styles =
        tone === 'success'
            ? 'bg-[#E3F4EA] border-[#065F46] text-[#064E3B]'
            : 'bg-red-50 border-red-700 text-red-900'
    return (
        <div role={tone === 'success' ? 'status' : 'alert'} className={`mb-6 px-4 py-3 rounded-sm border-l-4 font-body text-sm ${styles}`}>
            {children}
        </div>
    )
}

export default function AuthCard({ title, subtitle, children }) {
    return (
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2">
            <div className="bg-usb-charcoal text-white px-6 sm:px-12 lg:px-20 py-12 md:py-20 flex flex-col justify-between gap-12">
                <motion.div {...fadeUp(0)}>
                    <p className="eyebrow !text-usb-gold mb-6">Research Resources</p>
                    <h1 className="font-heading font-semibold text-5xl lg:text-6xl text-white">
                        <span className="italic font-medium">{title}</span>
                    </h1>
                    <span aria-hidden="true" className="mt-8 block h-1 w-20 bg-usb-gold" />
                </motion.div>
                {subtitle && (
                    <motion.p {...fadeUp(1)} className="font-body text-lg text-white/80 max-w-sm leading-relaxed">
                        {subtitle}
                    </motion.p>
                )}
            </div>
            <motion.div {...fadeUp(1)} className="px-6 sm:px-12 lg:px-20 py-12 md:py-20 flex items-start">
                <div className="w-full max-w-md">{children}</div>
            </motion.div>
        </div>
    )
}
