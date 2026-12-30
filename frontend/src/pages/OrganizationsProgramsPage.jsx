import EditorialList from '../components/ui/EditorialList.jsx';
import PageHeader, { PageShell } from '../components/ui/PageHeader.jsx';

const organizations = [
    {
        title: "Office of Undergraduate Research (OUR)",
        link: "https://www.purdue.edu/undergrad-research/",
        description: "OUR has a lot of great information on its website. Good places to start are the 'Students' and 'Conferences' tabs. You can also use Search Opportunities to find research openings across the colleges. Projects don't have to be technical, though most have a technical side, and OUR's research roundtables are a good way to hear about current work.",
        searchLink: "https://www.purdue.edu/undergrad-research/students/search-opportunities.php"
    },
    {
        title: "CURE-Purdue",
        link: "https://www.purdue.edu/undergrad-research/faculty/cure/index.php",
        description: "The CURE-Purdue Program aims to encourage the incorporation of research into new and existing courses through training and support in creating a course-based undergraduate research experience (CURE). CUREs let you do research with a Purdue faculty or staff instructor for class credit, and they are open to more students than selective, apprenticeship-style programs such as SURF."
    },
    {
        title: "John Martinson Honors College (JMHC)",
        link: "https://honors.purdue.edu/current-students/Undergraduate-Research/index.php",
        description: "Students in the JMHC have access to many different resources and opportunities related to research: students may apply for grants, receive regular announcements about new research opportunities, and join communities that cultivate experiential learning in different interdisciplinary themes.",
        fellowshipLink: "https://honors.purdue.edu/current-students/Undergraduate-Research/Undergraduate%20Research%20Fellowship.php"
    },
    {
        title: "Engineering Undergraduate Research Office (EURO)",
        link: "https://engineering.purdue.edu/Engr/Research/EURO",
        description: "EURO provides more information on many undergraduate research opportunities at Purdue, including the First Time Researcher (FTR) Fellowship and the Summer Undergraduate Research Fellowship (SURF).",
        ftrLink: "https://engineering.purdue.edu/Engr/Research/EURO/programs/ftr",
        surfLink: "https://engineering.purdue.edu/Engr/Research/EURO/students/about-SURF"
    },
    {
        title: "First-Time Researcher (FTR) Fellowship",
        link: "https://engineering.purdue.edu/Engr/Research/EURO/programs/ftr",
        description: "For students with little or no research experience. You work about 10 hours a week in a Purdue research lab on a faculty-led project, receive a $500 stipend, take ENGR 296 and present at the Purdue Undergraduate Research Conference."
    },
    {
        title: "Summer Undergraduate Research Fellowship (SURF)",
        link: "https://engineering.purdue.edu/Engr/Research/EURO/students/about-SURF",
        description: "A paid 10-week summer program in West Lafayette or Indianapolis. You work with faculty and graduate student mentors on science, engineering and technology projects, attend professional development sessions and present your work."
    },
    {
        title: "The Data Mine",
        link: "https://datamine.purdue.edu/",
        description: "Semester-long, company-sponsored data science projects, a bit like mini internships, covering data modeling, visualization, machine learning and more. Past partners include Johnson & Johnson, Caterpillar, Costco, FedEx, John Deere and WWF."
    },
    {
        title: "Vertically Integrated Projects (VIP)",
        link: "https://engineering.purdue.edu/VIP",
        description: "Interdisciplinary teams working on real-world research and design challenges, from robotics to music to racing. Many teams lean toward hardware and embedded systems."
    },
    {
        title: "Engineering Projects in Community Service (EPICS)",
        link: "https://engineering.purdue.edu/EPICS",
        description: "Multidisciplinary teams design and build real projects for community partners, gaining experience in design, development, testing and project management."
    },
    {
        title: "Discovery Undergraduate Interdisciplinary Research Internship (DUIRI)",
        link: "https://www.purdue.edu/discoverypark/duri/about/index.php",
        description: "The DUIRI program gives students the opportunity to get involved in research combining two or more disciplinary strengths in the innovative and entrepreneurial environment of Purdue's Discovery Park District. For CS students, that can mean pairing computing with security, the environment, healthcare, music and more."
    },
    {
        title: "Summer Research Opportunities Program (SROP)",
        link: "https://www.purdue.edu/academics/ogsps/diversity/programs/summer-research-opportunities-program/index.php",
        description: "The SROP is an 8-week program intended to give equal access and opportunities to underrepresented students, preparing participants for their graduate studies."
    },
    {
        title: "Summer Stay Scholars",
        link: "https://www.purdue.edu/summerstay/",
        description: "Through the Summer Stay Scholars program, students can combine coursework with a research or internship experience."
    }
];

export default function OrganizationsProgramsPage() {
    const items = organizations.map((org) => ({
        title: org.title,
        body: org.description,
        href: org.link
    }));

    return (
        <PageShell width="max-w-6xl">
            <PageHeader
                eyebrow={`Directory / ${String(organizations.length).padStart(2, '0')} programs`}
                title="Research"
                accent="organizations & programs"
                lead="Discover the various organizations and programs that support undergraduate research at Purdue University."
            />
            <EditorialList items={items} />
        </PageShell>
    );
}
