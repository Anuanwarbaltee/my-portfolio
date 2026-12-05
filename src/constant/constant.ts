import kamkaj from "../assets/kamkaj.jpg"
import kamkajApp from "../assets/kamkajApp.png"
import crmhub from "../assets/crmhub.jpg"
import videoAppImg from "../assets/video-app.jpg"
import localGuideImg from "../assets/local-bg.jpg"

const constantData = {
    name: "Muhammad Anwar",

    personalInfo: {
        name: "Muhammad Anwar",
        email: "anwardines786@gmail.com",
        secondEmail: "anubaltee786@gmail.com",
        phoneNumber1: "03152063564",
        phoneNumber2: "03422262366",
        address: {
            city: "Rawalpindi",
            state: "Punjab",
            country: "Pakistan"
        },
        Image: ""
    },

    socialLinks: [
        { icon: 'Github', href: "https://github.com", label: "GitHub" },
        { icon: 'Linkedin', href: "https://linkedin.com", label: "LinkedIn" },
        { icon: 'Twitter', href: "https://twitter.com", label: "Twitter" },
        { icon: 'Mail', href: "mailto:anwardines786@gmail.com", label: "Email" },
    ],

    experties: 'Frontend React Developer | MERN Stack Enthusiast | UI/UX Focused Developer',

    heroDescription:
        "A passionate React developer dedicated to building clean, scalable, and user-friendly web applications. I love turning ideas into smooth digital experiences.",

    aboutme: {
        description1:
            "I'm a frontend developer with 2.5+ years of professional experience specializing in building high-quality, responsive, and interactive web applications.",
        description2:
            "My main stack includes React, JavaScript, and modern UI frameworks. I enjoy crafting clean architectures, reusable components, and smooth user experiences.",
        description3:
            "I’ve worked on multiple real-world projects including CRM systems, document viewers, multi-hotel booking platforms, admin dashboards, and business applications.",
        description4:
            "I love solving complex problems, learning new technologies, and collaborating with teams to build impactful products.",

        tilesData: [
            { icon: "", title: "Clean Code", description: "Writing reusable, scalable, and maintainable code." },
            { icon: "", title: "UI/UX Focused", description: "Delivering modern, intuitive, and responsive interfaces." },
            { icon: "", title: "High Performance", description: "Optimizing apps for speed, SEO, and smooth user flow." }
        ]
    },

    //  Experience 
    experiences: [
        {
            title: "Frontend React Developer",
            company: "XTECSOFT Pvt Ltd",
            period: "2023 - 2025",
            description:
                "Worked as a core frontend developer on multiple enterprise-level applications, including CRM platforms, merchant reporting systems, multi-hotel booking solutions, and advanced document preview tools.",
            highlights: [
                "Developed large-scale CRM modules using React, Redux Thunk, and Material UI",
                // "Implemented advanced document viewers supporting PDF, DOCX, TXT, and image files",
                "Built data-driven dashboards with complex reports such as MSR and ticketing modules",
                "Optimized application performance and improved dashboard efficiency by 35%",
                "Collaborated closely with backend teams to integrate RESTful APIs"
            ],
        },
        {
            title: "MERN Stack Developer (Part-Time, Remote)",
            company: "Remote ",
            period: "2025 - Present",
            description:
                "Currently working as a part-time remote MERN Stack Developer, building full-stack web applications with a focus on scalable APIs, modern frontend interfaces, and efficient database design.",
            highlights: [
                "Developing full-stack applications using React, Node.js, Express.js, and MongoDB",
                "Designing and integrating REST APIs with secure authentication and authorization",
                "Implementing reusable frontend components and state management",
                "Working remotely with clients to deliver scalable and maintainable solutions"
            ],
        }
    ],


    //  Updated Skills 
    skills: [
        {
            category: "Frontend",
            skills: [
                "React",
                "Next.js",
                "JavaScript",
                "TypeScript",
                "Tailwind CSS",
                "HTML5",
                "CSS3",
                "Redux",
                "MUI",
                ".NET MAUI",
                "XAML",
                "Mobile UI Development",
            ],
        },
        {
            category: "Backend",
            skills: [
                "Node.js",
                "Express.js",
                "MongoDB",
                "REST APIs",
            ],
        },
    ],

    //  Updated Education 
    education: [
        {
            degree: "Master in Computer Science (MCS)",
            institution: "University of Karachi",
            period: "2020 - 2022",
            description: "Focused on Software Engineering, Web Development, and Database Systems.",
            achievements: [
                "Developed multiple academic projects using MERN Stack",
                "Represented university in inter-department hackathons",
                "Member of Programming & Web Development Society"
            ],
        },
        {
            degree: "Associate Degree in computer Science (ADP'cs)",
            institution: "Government College University Faisalabad",
            period: "2018 - 2020",
            description: "Studied Computer Science fundamentals and programming basics.",
            achievements: [
                "Participated in coding competitions",
                "Top performer in Computer Science subjects"
            ],
        },
    ],

    //  Projects (kept same) 
    projects: [

        {
            title: "Video Streaming Platform",
            description:
                "A full-stack video streaming application with authentication, likes, comments, subscriptions, and playlists. Built using MERN stack with modern UI and REST APIs.",
            technologies: [
                "React",
                "Material UI",
                "Node.js",
                "Express.js",
                "MongoDB",
                "JWT Authentication",
                "REST API"
            ],
            liveUrl: "https://video-app-client-nu.vercel.app/",
            github: {
                frontend: "https://github.com/Anuanwarbaltee/video-app-client",
                backend: "https://github.com/Anuanwarbaltee/video-streaming-app"
            },
            image: videoAppImg
        },

        {
            title: "Home Services Marketplace Platform",
            description:
                "A service-based marketplace platform built using an MVC architecture that connects customers with professional service providers for home maintenance, repair, cleaning, and other on-demand services across Pakistan.",
            technologies: [
                "HTML",
                "CSS",
                "Bootstrap5",
                "JavaScript",
                "Responsive UI Design"
            ],
            liveUrl: "https://www.kamkaj.pk",
            githubUrl: null,
            image: kamkaj,
        },
        {
            title: "CRM Hub Platform",
            description:
                "A centralized CRM platform designed to manage customers, leads, and business data through dashboards, analytics, and intuitive user interfaces.",
            technologies: [
                "React.js",
                "Redux",
                "Material UI",
                "Charts",
            ],
            liveUrl: "https://crm-hub.azurewebsites.net/",
            githubUrl: null,
            image: crmhub,
        }
        ,
        // {
        //     title: "Local Guide Platform",
        //     description:
        //         "A local guide platform built with Next.js and Tailwind CSS, offering users a seamless experience to discover and explore local attractions, restaurants, and events. The platform features a modern UI, responsive design, and PWA capabilities for offline access.",
        //     technologies: [
        //         "Next.js",
        //         "Tailwind CSS",
        //         "PWA",
        //         "Sanity CMS",


        //     ],
        //     liveUrl: "https://local-guide-4rqy.vercel.app/",
        //     image: localGuideImg
        // },


        {
            title: "Kam Kaj – Home Services Mobile Application",
            description:
                "A mobile application for Kam Kaj, a home and personal services platform in Pakistan. The application allows customers to explore various home maintenance, repair, cleaning, and personal care services and conveniently request professional services at their doorstep. Contributed to the frontend development in 2024, focusing on building user-friendly mobile interfaces, implementing responsive layouts, and delivering a smooth user experience using .NET MAUI.",

            technologies: [
                ".NET MAUI",
                "C#",
                "XAML",
                "Mobile UI Development",
                "Responsive UI Design",
                // "Frontend Development"
            ],

            liveUrl: "https://play.google.com/store/apps/details?id=com.kamkaj.connect",
            githubUrl: null,
            image: kamkajApp,
        },


    ],
};

export default constantData