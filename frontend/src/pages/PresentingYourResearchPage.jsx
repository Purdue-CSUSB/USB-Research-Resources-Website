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
    {
        title: "JPUR tips for authors",
        description: "The Journal of Purdue Undergraduate Research's advice on writing and proofreading your paper.",
        link: "https://docs.lib.purdue.edu/jpur/tips_for_authors.html"
    },
    {
        title: "Purdue Online Writing Lab (OWL)",
        description: "Purdue's free writing guides, from grammar to full research papers.",
        link: "https://owl.purdue.edu/owl/purdue_owl.html"
    },
    {
        title: "Research and citation resources",
        description: "How to conduct research, use sources and cite them in APA, MLA, Chicago and other styles.",
        link: "https://owl.purdue.edu/owl/research_and_citation/resources.html"
    },
    {
        title: "Writing scientific abstracts",
        description: "An OWL presentation on what belongs in an abstract and how to write one.",
        link: "https://owl.purdue.edu/owl/research_and_citation/using_research/writing_scientific_abstracts_presentation.html"
    },
    {
        title: "Writing a research paper",
        description: "A step-by-step OWL guide to planning and writing a research paper.",
        link: "https://owl.purdue.edu/owl/general_writing/common_writing_assignments/research_papers/index.html"
    }
];

export default function PresentingYourResearchPage() {
    const conferenceItems = conferences.map((c) => ({ title: c.name, body: c.description, href: c.link }));
    const resourceItems = resources.map((r) => ({ title: r.title, body: r.description, href: r.link }));
    const writingItems = writingResources.map((r) => ({ title: r.title, body: r.description, href: r.link }));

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
                <p className="py-4 max-w-2xl font-body text-lg text-usb-charcoal/90 leading-relaxed">
                    Writing about your research can be challenging. These resources will help you write strong
                    research papers and abstracts.
                </p>
                <EditorialList items={writingItems} />
            </section>
        </PageShell>
    );
}
