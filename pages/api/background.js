const background = [
    {
        eduCards: [
            {
                id: 0,
                title: 'Central University of Himachal Pradesh',
                degree: 'Master of Computer Applications (MCA)',
                detail: "Master's degree in Computer Applications with CGP of 7.90.",
                year: '2020-2023'
            },
            {
                id: 1,
                title: 'NSCBM Govt College Hamirpur',
                degree: 'Bachelor of Physics',
                detail: "Bachelor's degree in Physics with CGP of 7.49.",
                year: '2017-2020'
            },
            {
                id: 2,
                title: 'C-DAC',
                degree: 'Diploma in Multilingual Computer Applications',
                detail: "Diploma in Multilingual Computer Applications with 75%.",
                year: '2016-2017'
            }
        ]
               
    },
    {
        expCards: [
            {
                id: 1,
                title: 'Hash Software',
                role: 'React Developer',
                url: 'https://www.hashsoftware.com/',
                desc: 'As a React Developer, I build scalable, responsive web applications using React and Next.js. I design and implement modern UI/UX solutions, integrate REST APIs, and create reusable components to deliver high-quality frontend applications.',
                year: '28 July 2024 - Present',
                location: 'Remote'
            },
            {
                id: 2,
                title: 'Unmetered Technology LLP',
                role: 'Frontend Developer',
                url: '',
                desc: 'As a Frontend Developer, I build scalable, responsive web applications using React and Next.js. I design and implement automation workflows to reduce manual effort and integrate multiple APIs (REST/GraphQL) into client projects.',
                year: 'July 2023 - July 2024',
                location: 'Remote'
            }
        ]
        
    }
]


export default function handler(req, res) {
    res.status(200).json(background)
}
