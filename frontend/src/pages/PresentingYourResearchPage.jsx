import { BookOpenIcon } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import EditorialList from '../components/ui/EditorialList.jsx';
import PageHeader, { PageShell, SectionHeading } from '../components/ui/PageHeader.jsx';
import { fadeUp } from '../components/ui/motion.js';

const conferences = [
    {
        name: "Fall Undergraduate Research Expo",
        description: "An excellent opportunity for undergraduate researchers to showcase their scholarly work and creative endeavors through poster presentations or research talks.",
        link: "https://www.purdue.edu/undergrad-research/conferences/index.php"
    },
    {
        name: "Spring Undergraduate Research Conference",
        description: "The largest showcase of undergraduate research at Purdue, featuring oral or poster presentations.",
        link: "https://www.purdue.edu/undergrad-research/conferences/index.php"
    },
    {
        name: "Summer Undergraduate Research Symposium",
        description: "An opportunity for undergraduate researchers to present their work through research talks or poster presentations.",
        link: "https://www.purdue.edu/undergrad-research/conferences/index.php"
    }
];

const resources = [
    {
        title: "Journal of Purdue Undergraduate Research (JPUR)",
        description: "Publish research snapshots or articles in JPUR to gain experience in scientific writing and share your work with a broader audience.",
        link: "https://docs.lib.purdue.edu/jpur/"
    },
    {
        title: "Undergraduate Research Seminar Series",
        description: "Great resources to share your work, attend others' presentations, and connect with faculty projects.",
        link: "https://www.purdue.edu/undergrad-research/seminar-series/index.php"
    }
];

const showcase = [
    {
        src: "./presenting_1.jpeg",
        alt: "Students presenting their research posters at the fall undergraduate research expo.",
        text: "Students presenting their research posters at the fall undergraduate research expo.",
        imageClass: "h-64 object-cover"
    },
    {
        src: "./presenting_2.png",
        alt: "Research article cover page in JPUR journal, vol 13. 'Machine Learning of Big Data: A Gaussian Regression Model to Predict' by Jerry Gu.",
        text: "Research article cover page in JPUR journal, vol 13. \"Machine Learning of Big Data: A Gaussian Regression Model to Predict\" by Jerry Gu.",
        imageClass: "max-h-96 object-contain"
    }
];

const writingResources = [
    "Journal of Purdue Undergraduate Research - Tips for Authors",
    "Purdue Online Writing Lab (OWL)",
    "Research and Citation Resources",
    "Writing scientific abstracts presentation",
    "Writing a research paper"
];

export default function PresentingYourResearchPage() {
    const conferenceItems = conferences.map((c) => ({ title: c.name, body: c.description, href: c.link }));
    const resourceItems = resources.map((r) => ({ title: r.title, body: r.description, href: r.link }));

    return (
        <PageShell width="max-w-6xl">
            <PageHeader
                eyebrow="Share your work"
                title="Presenting your"
                accent="research"
                lead="Share your research with the world! Discover opportunities to present your work and gain valuable feedback from peers and professionals."
            />

            <section className="mb-20">
                <SectionHeading number="01" title="Undergraduate research" accent="conferences" />
                <EditorialList items={conferenceItems} />
            </section>

            <section className="mb-20">
                <SectionHeading number="02" title="Research" accent="showcase" className="mb-8" />
                <div className="grid md:grid-cols-2 gap-x-10 gap-y-10">
                    {showcase.map((img, index) => (
                        <motion.figure key={img.src} {...fadeUp(index)} className="m-0">
                            <img
                                src={img.src}
                                alt={img.alt}
                                className={`w-full ${img.imageClass} rounded-sm border border-usb-border bg-white`}
                            />
                            <figcaption className="mt-3 font-mono text-xs leading-relaxed text-usb-muted">{img.text}</figcaption>
                        </motion.figure>
                    ))}
                </div>
            </section>

            <section className="mb-20">
                <SectionHeading number="03" title="More" accent="resources" />
                <EditorialList items={resourceItems} />
            </section>

            <section>
                <SectionHeading number="04" title="Need help with" accent="research writing?" />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-6 pt-4">
                    <p className="lg:col-span-5 font-body text-lg text-usb-charcoal/90 leading-relaxed">
                        Writing about your research can be challenging, but these resources are here to help you craft
                        compelling research papers and abstracts.
                    </p>
                    <ul className="lg:col-span-7 list-none p-0 m-0 border-b border-usb-rule">
                        {writingResources.map((resource, index) => (
                            <motion.li
                                key={resource}
                                {...fadeUp(index)}
                                className="flex items-center gap-4 py-4 border-t border-usb-rule font-body text-base text-usb-charcoal"
                            >
                                <BookOpenIcon className="w-5 h-5 shrink-0 text-usb-charcoal" aria-hidden="true" />
                                <span>{resource}</span>
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </section>
        </PageShell>
    );
}
