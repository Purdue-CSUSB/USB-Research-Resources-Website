// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import Button from '../components/ui/Button.jsx';
import EditorialList from '../components/ui/EditorialList.jsx';
import { fadeUp } from '../components/ui/motion.js';

const helpLinks = [
    { to: '/faq', title: 'FAQ', body: 'Common questions about getting started in research.' },
    { to: '/organizations-and-programs', title: 'Programs', body: 'Offices and programs that place undergraduates into research.' },
    { to: '/calendar', title: 'Calendar', body: 'Research events and deadlines at Purdue.' }
];

export default function NotFoundPage() {
    return (
        <section className="px-6 sm:px-8 py-16 sm:py-24">
            <div className="max-w-6xl mx-auto">
                <motion.p {...fadeUp(0)} className="eyebrow mb-6">Error 404</motion.p>
                <motion.h1
                    {...fadeUp(1)}
                    className="font-heading font-semibold text-[7rem] sm:text-[11rem] leading-[0.85] text-usb-charcoal"
                >
                    <span className="highlight">404</span>
                </motion.h1>

                <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-8 items-end pb-12 mb-12 border-b-2 border-usb-charcoal">
                    <motion.div {...fadeUp(2)} className="lg:col-span-7">
                        <h2 className="font-heading font-semibold text-3xl sm:text-4xl text-usb-charcoal">
                            This page <span className="italic font-medium">doesn't exist.</span>
                        </h2>
                        <p className="mt-4 max-w-xl font-body text-lg text-usb-charcoal/85 leading-relaxed">
                            It might have been moved or deleted, or the address was mistyped.
                        </p>
                    </motion.div>
                    <motion.div {...fadeUp(3)} className="lg:col-span-5 flex flex-col sm:flex-row gap-3 lg:justify-end">
                        <Button to="/" arrow>Go home</Button>
                        <Button variant="outline" onClick={() => window.history.back()}>Go back</Button>
                    </motion.div>
                </div>

                <p className="eyebrow mb-2">Try one of these</p>
                <EditorialList items={helpLinks} />
            </div>
        </section>
    );
}
