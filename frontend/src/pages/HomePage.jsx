import { useEffect, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import Button from '../components/ui/Button.jsx';
import BentoGrid, { BentoTile } from '../components/ui/BentoGrid.jsx';
import KineticTitle from '../components/ui/KineticTitle.jsx';
import { DoodleArrow, Scribble, Sticker } from '../components/ui/Doodles.jsx';
import UnderlineSwipe from '../components/ui/UnderlineSwipe.jsx';
import { fadeUp } from '../components/ui/motion.js';
import { ArrowUpRight } from 'lucide-react';
import { CACHE_KEYS, isStale, readCache, revalidate } from '../lib/apiCache.js';

// Number of open projects for the board tile, from the same cache the board itself uses. Null
// until known, and it stays null if the API is unreachable, so the tile never shows a wrong 0.
function useProjectCount() {
    const [count, setCount] = useState(() => readCache(CACHE_KEYS.projects)?.data?.length ?? null);

    useEffect(() => {
        if (!isStale(readCache(CACHE_KEYS.projects))) return;
        let cancelled = false;
        revalidate(CACHE_KEYS.projects, async () => {
            const response = await fetch('/api/projects');
            const data = await response.json();
            if (!response.ok) throw new Error(data?.message || 'Failed to load projects.');
            return data;
        })
            .then((data) => { if (!cancelled) setCount(data.length); })
            .catch((error) => console.error('Failed to load the project count:', error));
        return () => { cancelled = true; };
    }, []);

    return count;
}

const connectLinks = [
    { href: 'https://purdueusb.com/', label: 'USB Website' },
    { href: 'https://www.instagram.com/purdueusb/', label: 'USB Instagram' }
];

export default function HomePage() {
    const projectCount = useProjectCount();

    return (
        <>
            {/* Masthead. Paper, not a coloured block: the headline is the picture. It runs
                across most of the width at display size, with the quote and the two actions
                underneath in an asymmetric 7/5 split. */}
            <section className="px-6 sm:px-8 pt-16 sm:pt-24 pb-16 sm:pb-20 border-b-2 border-usb-charcoal">
                <div className="max-w-6xl mx-auto">
                    <p className="eyebrow mb-8">
                        Purdue Undergraduate Student Board
                    </p>
                    <KineticTitle
                        first="Research"
                        second="Resources"
                        className="font-heading font-semibold text-[3.25rem] sm:text-7xl lg:text-[7.5rem] leading-[0.95] text-usb-charcoal"
                    />
                    <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-10 items-end">
                        <blockquote className="lg:col-span-7 m-0">
                            <p className="font-heading italic font-medium text-2xl sm:text-3xl leading-snug text-usb-charcoal">
                                “Anything you can imagine, any unanswered question you can fathom is likely being
                                explored at some level through a research project here on Purdue's campus.”
                            </p>
                            <footer className="mt-6 eyebrow !text-usb-charcoal">
                                Amber Stanley <span className="text-usb-muted">/ Undergraduate Programs Specialist</span>
                            </footer>
                        </blockquote>

                        <div className="relative lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:items-stretch xl:justify-end">
                            <DoodleArrow className="hidden lg:block absolute -top-20 left-1/3 w-20 h-16 text-usb-charcoal" />
                            <Button to="/projects" size="lg" arrow>
                                Browse projects
                            </Button>
                            <Button to="/calendar" size="lg" variant="outline">
                                Research calendar
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Where a first-time visitor should go next. The project board gets the biggest tile. */}
            <section className="px-6 sm:px-8 py-16 sm:py-24">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
                        <div>
                            <p className="eyebrow mb-4">Index</p>
                            <h2 className="font-heading font-semibold text-4xl sm:text-5xl text-usb-charcoal">
                                Where to{' '}
                                <span className="relative inline-block italic font-medium">
                                    start
                                    <Scribble className="absolute -bottom-3 left-0 w-full h-4 text-usb-gold" />
                                </span>
                            </h2>
                        </div>
                        <Button
                            href="https://purdue0-my.sharepoint.com/:w:/g/personal/spushpa_purdue_edu/EZm7Z_PgrZlGmrzaz22eTakBxWx92LKsC73_Hp3ERQexaQ?rtime=2Y9k3_ny3Ug"
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="outline"
                            size="sm"
                            arrow
                        >
                            Amber's research thoughts
                        </Button>
                    </div>

                    <BentoGrid>
                        <BentoTile
                            to="/projects"
                            tone="gold"
                            large
                            span="sm:col-span-2 lg:col-span-4 lg:row-span-2"
                            sticker={<Sticker>Open now</Sticker>}
                            title="Join or share a project"
                            body="Browse research projects accepting students right now, or post your own and find teammates."
                        >
                            {projectCount > 0 && (
                                <p className="font-heading font-semibold text-6xl sm:text-8xl leading-none">
                                    {projectCount}
                                    <span className="ml-3 font-mono text-sm uppercase tracking-wider">open</span>
                                </p>
                            )}
                        </BentoTile>
                        <BentoTile to="/faq" span="lg:col-span-2" title="Start with the FAQ" body="Why join a project and how to find one." />
                        <BentoTile to="/faq#credit-or-pay" tone="dark" span="lg:col-span-2" title="Credit or pay?" body="Yes, some research counts for credit and some is paid." />
                        <BentoTile to="/organizations-and-programs" span="lg:col-span-2" title="Programs" body="Purdue offices and funded programs for undergraduates." />
                        <BentoTile to="/cs-specific-research" span="lg:col-span-2" title="CS research" body="Faculty openings, research areas and seminars." />
                        <BentoTile to="/calendar" tone="dark" span="lg:col-span-2" title="What's coming up" body="Research events and deadlines on the calendar." />
                    </BentoGrid>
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
