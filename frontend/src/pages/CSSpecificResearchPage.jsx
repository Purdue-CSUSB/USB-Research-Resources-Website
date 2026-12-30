import EditorialList from '../components/ui/EditorialList.jsx';
import PageHeader, { PageShell, SectionHeading } from '../components/ui/PageHeader.jsx';

const researchResources = [
    {
        title: "Join or share a project",
        link: "/projects",
        // The only entry that points inside this app, so it routes rather than opening a tab.
        internal: true,
        description: "The USB project board: browse approved student research projects and tech initiatives in the department, or post your own to find teammates.",
        help: "If you want to join a research project on campus, or need people for one you're running."
    },
    {
        title: "Undergraduate research opportunities with CS professors",
        link: "https://www.cs.purdue.edu/corporate/employment/cs%20research.html",
        description: "An up-to-date list of research projects with CS professors who are looking for undergraduate researchers.",
        help: "If you already have a research area in mind, or want to work with a specific professor."
    },
    {
        title: "CS departmental research areas",
        link: "https://www.cs.purdue.edu/research/index.html",
        description: "A summary of the 14 major research areas in the CS department and the faculty in each.",
        help: "If you don't have a research area or professor in mind yet and want to explore everything the department offers."
    },
    {
        title: "Research seminars",
        link: "https://www.cs.purdue.edu/research/seminars.html",
        description: "An up-to-date list of CS seminar series and colloquia.",
        help: "If you want to hear about the latest CS research directly from faculty."
    }
];

export default function CSSpecificResearchPage() {
    const items = researchResources.map((resource) => ({
        title: resource.title,
        body: resource.description,
        extra: `Useful if: ${resource.help.replace(/^If you /, 'you ').replace(/\.$/, '')}.`,
        ...(resource.internal ? { to: resource.link } : { href: resource.link })
    }));

    return (
        <PageShell width="max-w-6xl">
            <PageHeader
                eyebrow={`Computer science / ${String(researchResources.length).padStart(2, '0')} resources`}
                title="CS-specific"
                accent="research"
                lead="Interested in undergraduate research related to your CS, DS or AI degree but don't know where to start? These resources are a good place to begin."
            />
            <EditorialList items={items} />

            {/* Placeholder until the CS 193 research slides are uploaded; their content will be
                pulled out into this section and the other pages where it fits. */}
            <section className="mt-20">
                <SectionHeading title="Research" accent="slides" />
                <p className="pt-4 font-body text-lg text-usb-charcoal/80">
                    Slides from the CS 193 research session are coming soon.
                </p>
            </section>
        </PageShell>
    );
}
