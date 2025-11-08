const expertise = [
    {
        id: 0,
        title: 'React / Next.js Development',
        desc: 'Building scalable, responsive web applications using React and Next.js. Skilled in creating modern SPAs and SSR/SSG apps with hooks, routing, state management, and UI libraries.'
    },
    {
        id: 1,
        title: 'Frontend Development',
        desc: 'Expert in HTML, CSS, JavaScript, and modern frontend frameworks. Creating responsive UI/UX designs with Bootstrap, TailwindCSS, and SASS.'
    },
    {
        id: 2,
        title: 'API Integration',
        desc: 'Integrating REST and GraphQL APIs into client projects. Building seamless connections between frontend applications and backend services.'
    },
    {
        id: 3,
        title: 'Workflow Automation with n8n',
        desc: 'Creating end-to-end workflows using n8n to connect internal and external systems. Automating business processes and reducing operational bottlenecks.'
    },
    {
        id: 4,
        title: 'Business Process Automation',
        desc: 'Automating repetitive business processes with Zapier and Airtable. Streamlining reporting, notifications, and data synchronization between apps.'
    },
    {
        id: 5,
        title: 'Data Synchronization & CRM Automation',
        desc: 'Using Airtable for CRM automation and data synchronization. Integrating third-party services like Stripe, Google APIs, Slack, and more.'
    },
    {
        id: 6,
        title: 'Version Control (Git/GitHub)',
        desc: 'Proficient in Git and GitHub for version control, branching strategies, pull requests, code reviews, and collaborative workflows.'
    },
    {
        id: 7,
        title: 'Responsive UI/UX Design',
        desc: 'Designing and implementing responsive, user-friendly interfaces that provide exceptional user experiences across all devices.'
    },
]

export default function handler(req, res) {
    res.status(200).json(expertise)
}
