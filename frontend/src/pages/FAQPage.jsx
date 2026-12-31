import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Mail, Plus } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import PageHeader, { PageShell } from '../components/ui/PageHeader.jsx';
import { fadeUp } from '../components/ui/motion.js';
import { ADVISORS } from '../config.js';

const accordionData = [
    {
        title: 'Why should I join a research project?',
        content: 'A research project can give you a lot of experience and new skills. Similar to a job or internship, you will be working with different resources and technologies which you can use to gain experience and add to your resume. You can also explore other disciplines at Purdue like Biology, Astronomy, History, and more!'
    },
    {
        title: 'How do I find a research project?',
        content: 'Start with the Programs page, which lists the research organizations and programs at Purdue, or browse the project board. If you want to find a project on your own, look up professors working in the field you\'re interested in and email them a short message with your CV or resume.'
    },
    {
        title: 'What is CS research?',
        content: 'CS research can take many forms: theoretical, analytical and more. Since CS is so versatile, it can be applied to any discipline. If you like digging into the theory of CS, that\'s one route. If you like using CS to discover trends and patterns, that\'s another. Whatever you prefer, there is something for everyone in CS research.'
    },
    {
        title: 'What are the different types of research I can be involved in?',
        content: 'Purdue has openings of many kinds. You can do pure coding, hands-on work with hardware, or something outside CS entirely. The main thing is finding the kind of research that interests you.'
    },
    {
        title: 'Do I need a lot of experience to join a project?',
        content: 'Depending on the project, experience level may matter. However, most projects are looking for motivated students. If you see a project and you believe you have relevant skills, you should definitely apply!'
    },
    {
        title: 'How can I present my research?',
        content: 'Purdue holds undergraduate research conferences where students present their work, either in a talk or to judges at a poster. You can also publish a finished paper in the Journal of Purdue Undergraduate Research to make it available to the public.'
    },
    {
        id: 'credit-or-pay',
        title: 'Can I get credit or pay for my research?',
        content: 'Yes. Some research projects have you sign up for 1-3 credits, and those may count toward your plan of study. Ask your advisor whether research credits can apply to your graduation requirements. CURE courses give class credit for research. Some options also pay: SURF is a paid summer program, and the First-Time Researcher Fellowship comes with a $500 stipend. For other projects, read the description to check.'
    }
];

// A ruled list rather than a stack of boxes: each question sits between two hairlines with its
// number on the left, and opening one swaps the plus for a minus and reveals the answer under
// the question. Nothing lifts or casts a shadow.
function AccordionItem({ title, content, isOpen, onToggle, index, id, anchor }) {
    const number = String(index + 1).padStart(2, '0');
    return (
        <motion.li {...fadeUp(index)} id={anchor} className="scroll-mt-24 border-t border-usb-charcoal">
            <h2 className="m-0">
                <button
                    className="group w-full py-6 text-left grid grid-cols-[2.5rem_1fr_2rem] sm:grid-cols-[3.5rem_1fr_2.5rem] gap-x-4 items-start hover:bg-white focus-visible:bg-white transition-colors duration-150 cursor-pointer"
                    onClick={onToggle}
                    aria-expanded={Boolean(isOpen)}
                    aria-controls={id}
                >
                    <span className="eyebrow pt-2">{number}</span>
                    <span className="font-heading font-semibold text-xl sm:text-2xl leading-snug text-usb-charcoal">
                        <span className={isOpen ? 'highlight' : 'group-hover:highlight'}>{title}</span>
                    </span>
                    <span className="justify-self-end pt-1.5" aria-hidden="true">
                        <Plus className={`w-6 h-6 transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`} />
                    </span>
                </button>
            </h2>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        id={id}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                    >
                        <p className="pb-8 pl-[3.5rem] sm:pl-[4.5rem] pr-2 sm:pr-14 max-w-prose font-body text-base sm:text-lg leading-relaxed text-usb-charcoal/90">
                            {content}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.li>
    );
}

export default function FAQPage() {
    const { hash } = useLocation();
    const linked = accordionData.findIndex((item) => item.id && `#${item.id}` === hash);
    const [openItems, setOpenItems] = useState(() => (linked >= 0 ? { [linked]: true } : {}));

    // App scrolls to the top on every route change, so wait a beat before jumping to the anchor.
    useEffect(() => {
        if (linked < 0) return;
        const timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 250);
        return () => clearTimeout(timer);
    }, [hash, linked]);

    const toggleItem = (index) => {
        setOpenItems(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    return (
        <PageShell width="max-w-5xl">
            <PageHeader
                eyebrow="Questions / 07"
                title="Frequently asked"
                accent="questions"
                lead="Find answers to common questions about undergraduate research at Purdue University."
            />

            <ol className="list-none m-0 p-0 border-b border-usb-charcoal">
                {accordionData.map((item, index) => (
                    <AccordionItem
                        key={item.title}
                        id={`faq-answer-${index}`}
                        anchor={item.id}
                        index={index}
                        title={item.title}
                        content={item.content}
                        isOpen={openItems[index]}
                        onToggle={() => toggleItem(index)}
                    />
                ))}
            </ol>

            <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="mt-20 bg-usb-charcoal rounded-sm p-8 sm:p-12"
            >
                <p className="eyebrow !text-usb-gold mb-4">Still stuck?</p>
                <h2 className="font-heading font-semibold text-3xl sm:text-4xl text-white">
                    Need more help? <span className="italic font-medium">Come talk to us.</span>
                </h2>
                <p className="mt-4 font-body text-lg text-white/80 max-w-2xl leading-relaxed">
                    Drop by the Lawson Computer Science Building to meet Amber, Preethi or the Computer
                    Science Boiler Ambassadors. At Purdue in Indianapolis, reach out to Jermaine.
                </p>
                <ul className="list-none m-0 mt-10 p-0 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {ADVISORS.map((advisor) => (
                        <li key={advisor.email} className="border-t border-white/25 pt-5">
                            <img
                                src={advisor.photo}
                                alt={advisor.name}
                                loading="lazy"
                                className="w-28 h-28 object-cover rounded-sm border-2 border-usb-gold"
                            />
                            <h3 className="mt-4 font-heading font-semibold text-xl text-white">{advisor.name}</h3>
                            <p className="mt-1 font-body text-sm text-white/75 leading-snug">{advisor.role}</p>
                            <a
                                href={`mailto:${advisor.email}`}
                                className="mt-2 inline-flex items-center gap-2 min-h-11 font-body text-usb-gold underline underline-offset-4 break-all"
                            >
                                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                                {advisor.email}
                            </a>
                        </li>
                    ))}
                </ul>
            </motion.div>
        </PageShell>
    );
}
