import { useState } from "react";
import { CalendarIcon, Plus } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import Button from '../components/ui/Button.jsx';
import PageHeader, { PageShell } from '../components/ui/PageHeader.jsx';
import { fadeUp } from '../components/ui/motion.js';

const accordionData = [
    {
        title: 'Why should I join a research project?',
        content: 'A research project can provide you with a lot of experiences and skills. Similar to a job or internship, you will be working with different resources and technologies which you can use to gain experience and add to your resume. As well, you can explore other disciplines at Purdue like Biology, Astronomy, History, and much more!'
    },
    {
        title: 'How do I find a research project?',
        content: 'You can check out our page here to find more about all the possible opportunities available! We have listed the different research orgs/programs available. If you want to find a project on your own, you can search up professors working in the field in which you want to and email them with your CV/Resume and a message.'
    },
    {
        title: 'What is CS research?',
        content: 'CS Research can vary. It can be theoretical, analytical, or anything you can think of. Since CS is so versatile, it can be applied to any discipline. If you like digging into the theoretical concept of CS, that\'s a route that is available. Or if you like to leverage CS to discover trends, patterns, etc, that\'s also another route available. Depending on your preference, there is something for everyone in CS research'
    },
    {
        title: 'What are the different types of research I can be involved in?',
        content: 'At Purdue, there are a vast amount of openings for all different openings. You can do only coding, you can do hands-on work with tech, or you can do something not related to CS! It\'s mainly about finding what kind of research you are interested in. Almost any type of research is available at Purdue.'
    },
    {
        title: 'Do I need a lot of experience to join a project?',
        content: 'Depending on the project, experience level may matter. However, for most projects, a lot of people are looking for motivated students. If you see a project and you believe you have relevant skills, you should definitely apply!'
    },
    {
        title: 'How can I present my research?',
        content: 'Purdue holds Undergraduate Research Conferences every semester for students to present their research. You can showcase your work in a panel or to judges walking by. As well, you can publish your completed Research Paper to the Journal of Purdue Undergraduate Research to make it available to the public.'
    },
    {
        title: 'Can I get credits/paid for my Research?',
        content: 'Yes! Some research projects require you to sign up for 1-3 credits to add to your schedule, and some may be transferable to your plan of study. Talk to your advisor more about whether credits from research can be applied towards your graduation. As well, you can get paid for some research projects. Make sure to read the description of the projects to see if they will pay you.'
    }
];

// A ruled list rather than a stack of boxes: each question sits between two hairlines with its
// number on the left, and opening one swaps the plus for a minus and reveals the answer under
// the question. Nothing lifts or casts a shadow.
function AccordionItem({ title, content, isOpen, onToggle, index, id }) {
    const number = String(index + 1).padStart(2, '0');
    return (
        <motion.li {...fadeUp(index)} className="border-t border-usb-charcoal">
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
    const [openItems, setOpenItems] = useState({});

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
                className="mt-20 bg-usb-charcoal rounded-sm p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
            >
                <div className="lg:col-span-7">
                    <p className="eyebrow !text-usb-gold mb-4">Still stuck?</p>
                    <h2 className="font-heading font-semibold text-3xl sm:text-4xl text-white">
                        Need more help? <span className="italic font-medium">Book a conversation.</span>
                    </h2>
                    <p className="mt-4 font-body text-lg text-white/80 max-w-xl leading-relaxed">
                        Still have some questions that weren't answered on this page or in our FAQ section?
                    </p>
                </div>
                <div className="lg:col-span-5 lg:justify-self-end">
                    <Button
                        href="https://calendly.com/csstudentaffairs"
                        target="_blank"
                        rel="noopener noreferrer"
                        size="lg"
                        arrow
                    >
                        <CalendarIcon className="w-5 h-5" aria-hidden="true" />
                        Meet with Amber Stanley
                    </Button>
                </div>
            </motion.div>
        </PageShell>
    );
}
