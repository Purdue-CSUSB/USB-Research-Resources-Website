import EditorialList from '../components/ui/EditorialList.jsx';
import PageHeader, { PageShell } from '../components/ui/PageHeader.jsx';

const researchResources = [
    {
        title: "USB Student Projects Board",
        link: "/projects",
        // The only entry that points inside this app, so it routes rather than opening a tab.
        internal: true,
        description: "A live, centralized database of approved student research projects, tech initiatives, and collaborative opportunities within the department.",
        help: "If you want to apply to join research on campus."
    },
    {
        title: "Undergraduate Research Opportunities with CS Professor",
        link: "https://www.cs.purdue.edu/corporate/employment/cs%20research.html",
        description: "An updated list of research projects with CS professors who are seeking undergraduate researchers.",
        help: "If you already have an interest in a specific research area or would like to work with a certain professor on a project."
    },
    {
        title: "CS Departmental Research Areas",
        link: "https://www.cs.purdue.edu/research/index.html",
        description: "A summary of the 14 major research areas within the CS Department and the supporting faculty for each.",
        help: "If you do not have a specific research area or professor in mind yet but want to explore all the options available in the Department."
    },
    {
        title: "Research Seminars",
        link: "https://www.cs.purdue.edu/research/seminars.html",
        description: "An updated list of various CS-Related seminar series and colloquiums.",
        help: "If you want to hear about the latest CS Department research directly from faculty."
    },
    {
        title: "Computational Science Undergrad Research Brightspace Page",
        link: "https://purdue.brightspace.com/d2l/login?sessionExpired=1&target=%2fd2l%2fle%2fcontent%2f910376%2fviewContent%2f13784501%2fView",
        description: "A list of all the undergraduate research programs that offer CS-related projects.",
        help: "If you want an overview of all the possible CS-related research opportunities across the university."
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
                eyebrow="Computer science / 05 resources"
                title="CS-specific"
                accent="research"
                lead="Interested in doing undergraduate research related to your CS/DS/AI Degree but don't know where to start? Check out this list of helpful resources to learn more!"
            />
            <EditorialList items={items} />
        </PageShell>
    );
}
