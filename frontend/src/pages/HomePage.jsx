// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import Button from '../components/ui/Button.jsx';
import EditorialList from '../components/ui/EditorialList.jsx';
import UnderlineSwipe from '../components/ui/UnderlineSwipe.jsx';
import { fadeUp } from '../components/ui/motion.js';
import { ArrowUpRight } from 'lucide-react';

// Internal shortcuts into the reference pages. Nothing new lives here - it is the same
// navigation the header offers, surfaced where a first-time visitor will actually look.
// The FAQ leads, with the live project board right beside it.
const startingPoints = [
    {
        to: '/faq',
        title: 'Start with the FAQ',
        body: 'Why join a project, how to find one, whether you can get credit or paid for it.'
    },
    {
        to: '/projects',
        title: 'Browse open projects',
        body: 'Every active research project accepting students right now — tech stack, time commitment, and how to apply.'
    },
    {
        to: '/organizations-and-programs',
        title: 'Browse programs',
        body: 'The offices and funded programs across Purdue that place undergraduates into research.'
    },
    {
        to: '/cs-specific-research',
        title: 'Find CS research',
        body: 'Openings with CS faculty, departmental research areas, seminars, and the project board.'
    }
];

const connectLinks = [
    { href: 'https://purdueusb.com/', label: 'USB Website' },
    { href: 'https://www.instagram.com/purdueusb/', label: 'USB Instagram' }
];

export default function HomePage() {
    return (
        <>
            {/* Masthead. Paper, not a coloured block: the headline is the picture. It runs
                across most of the width at display size, with the quote and the two actions
                underneath in an asymmetric 7/5 split. */}
            <section className="px-6 sm:px-8 pt-16 sm:pt-24 pb-16 sm:pb-20 border-b-2 border-usb-charcoal">
                <div className="max-w-6xl mx-auto">
                    <motion.p {...fadeUp(0)} className="eyebrow mb-8">
                        Purdue Undergraduate Student Board
                    </motion.p>
                    <motion.h1
                        {...fadeUp(1)}
                        className="font-heading font-semibold text-[3.25rem] sm:text-7xl lg:text-[7.5rem] leading-[0.95] text-usb-charcoal"
                    >
                        Research
                        <br />
                        <span className="italic font-medium highlight">Resources</span>
                    </motion.h1>

                    <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-10 items-end">
                        <motion.blockquote {...fadeUp(2)} className="lg:col-span-7 m-0">
                            <p className="font-heading italic font-medium text-2xl sm:text-3xl leading-snug text-usb-charcoal">
                                “Anything you can imagine, any unanswered question you can fathom is likely being
                                explored at some level through a research project here on Purdue's campus.”
                            </p>
                            <footer className="mt-6 eyebrow !text-usb-charcoal">
                                Amber Stanley <span className="text-usb-muted">/ Undergraduate Programs Specialist</span>
                            </footer>
                        </motion.blockquote>

                        <motion.div {...fadeUp(3)} className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:items-stretch xl:justify-end">
                            <Button to="/projects" size="lg" arrow>
                                Browse projects
                            </Button>
                            <Button to="/calendar" size="lg" variant="outline">
                                Research calendar
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* The index: where a first-time visitor should go next. */}
            <section className="px-6 sm:px-8 py-16 sm:py-24">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-10">
                    <motion.div {...fadeUp()} className="lg:col-span-4">
                        <p className="eyebrow mb-4">Index</p>
                        <h2 className="font-heading font-semibold text-4xl sm:text-5xl text-usb-charcoal">
                            Where to <span className="italic font-medium">start</span>
                        </h2>
                        <p className="mt-5 max-w-xs font-body text-base text-usb-charcoal/80 leading-relaxed">
                            New to research? These four pages answer most of what first-year students ask.
                        </p>
                        <Button
                            href="https://purdue0-my.sharepoint.com/:w:/g/personal/spushpa_purdue_edu/EZm7Z_PgrZlGmrzaz22eTakBxWx92LKsC73_Hp3ERQexaQ?rtime=2Y9k3_ny3Ug"
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="outline"
                            size="sm"
                            arrow
                            className="mt-8"
                        >
                            Amber's research thoughts
                        </Button>
                    </motion.div>
                    <div className="lg:col-span-8">
                        <EditorialList items={startingPoints} />
                    </div>
                </div>
            </section>

            {/* The one full-bleed gold band on the page. */}
            <motion.section {...fadeUp()} className="bg-usb-gold border-y-2 border-usb-ink px-6 sm:px-8 py-16 sm:py-20">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-8 items-end">
                    <div className="lg:col-span-7">
                        <p className="eyebrow !text-usb-ink/70 mb-4">Say hello</p>
                        <h2 className="font-heading font-semibold text-4xl sm:text-6xl text-usb-ink">
                            Connect with <span className="italic font-medium">USB</span>
                        </h2>
                        <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-usb-ink/85">
                            Still have questions about undergraduate research, or want to reach out? Find us on
                            Instagram and on the main USB website.
                        </p>
                    </div>
                    <ul className="lg:col-span-5 list-none m-0 p-0 flex flex-col gap-4 lg:items-end">
                        {connectLinks.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2 font-heading font-semibold text-2xl sm:text-3xl text-usb-ink no-underline"
                                >
                                    <span className="relative">
                                        {link.label}
                                        <UnderlineSwipe color="ink" />
                                    </span>
                                    <ArrowUpRight className="w-7 h-7 shrink-0" aria-hidden="true" />
                                    <span className="sr-only"> (opens in a new tab)</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </motion.section>
        </>
    )
}
