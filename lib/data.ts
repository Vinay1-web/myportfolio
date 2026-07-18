import type {
    Project,
    Experience,
    Education,
    Achievement,
    Certification,
    Skill,
    ContactInfo,
    PersonalInfo,
} from "./types"

export const personalInfo: PersonalInfo = {
    name: "Chukka Vinay Kumar",
    title: "Full Stack Web Developer",
    bio: "Full Stack Web Developer who builds modern, real-world applications across cybersecurity, healthcare, and civic-tech. Skilled in React.js/Next.js front ends, and scalable REST APIs with FastAPI/Node.js. Mechanical Engineering student who transitioned into software development through self-driven projects, internships, and national-level hackathons across India.",
    location: "Chittoor, Andhra Pradesh, India",
    education: "B.Tech, Mechanical Engineering",
    interests: [
        "Full Stack Web Development",
        "Advanced Web Architectures",
        "Cybersecurity & Threat Detection",
        "API Integration & Development",
        "Hackathons & Competitive Coding",
        "Automation & Modern Web Tools",
    ],
    resumeUrl: process.env.NODE_ENV === 'production' ? '/portfolio/resume.pdf' : '/resume.pdf',
    profileImage: process.env.NODE_ENV === 'production' ? '/portfolio/pfp.jpeg' : '/pfp.jpeg',
}

export const aboutSections = [
    "I'm a Full Stack Web Developer who enjoys turning ideas into working products. I work across the stack with React.js/Next.js, FastAPI, Node.js, and Python to build responsive frontends and scalable, secure APIs that are highly reliable and performant.",
    "I've completed full stack web development internships with Excellence (EDXcellence) and ApexPlanet Software, where I built responsive interfaces, learned production Git workflows, and shipped real features under mentorship. Alongside that, I've trained in software development with Infosys Springboard, Python with Cisco Networking Academy, and Software & Networking Fundamentals with C-DAC Hyderabad.",
    "I'm also an active hackathon builder — I was Team Lead for a GDG Agentathon hackathon (a world-record 36-hour development event) and have represented my college at hackathons hosted by IIIT Bangalore, VIT-AP, CBIT Hyderabad, Sardar Patel Institute of Technology, and more. When I'm not coding, I'm usually exploring new web technologies or prepping for the next hackathon.",
]

export const experiences: Experience[] = [
    {
        id: "excellence-fullstack-internship",
        title: "Full Stack Development Intern",
        company: "Excellence (EDXcellence)",
        location: "Virtual",
        startDate: "Jan 2026",
        endDate: "Mar 2026",
        duration: "3 months",
        description:
            "Built Phish Hunter AI, a full-stack AI-powered phishing detection platform that analyzes emails, SMS messages, and URLs to identify scams and malicious activity in real time. Implemented NLP-based machine learning models for phishing classification, URL reputation analysis, and suspicious keyword detection to improve cybersecurity awareness and fraud prevention.",
        achievements: [
            "Built a responsive frontend dashboard using React.js/Next.js and scalable REST APIs with FastAPI/Node.js for real-time threat analysis.",
            "Integrated risk scoring and Explainable AI (XAI) features so users get clear reasons for each detection — spoofed sender patterns, urgency-based language, malicious links, and unsafe domains.",
            "Implemented a secure backend architecture with authentication, input validation, and database integration using MongoDB/PostgreSQL for storing scan logs, threat reports, and analytics data.",
        ],
        tools: ["React.js", "Next.js", "FastAPI", "Node.js", "MongoDB", "PostgreSQL", "NLP", "Explainable AI (XAI)"],
        languages: ["JavaScript", "TypeScript", "Python", "Node.js"],
        recommendationLetterUrl: process.env.NODE_ENV === 'production' ? '/portfolio/certificates/edxcellence-recommendation.png' : '/certificates/edxcellence-recommendation.png',
    },
    {
        id: "apexplanet-webdev-internship",
        title: "Web Development Intern",
        company: "Apex Planet Software Pvt. Ltd.",
        location: "Virtual",
        startDate: "Aug 2025",
        endDate: "Sep 2025",
        duration: "2 months",
        description:
            "Completed a virtual internship building responsive web interfaces and learning production-grade version control practices in a real development workflow.",
        achievements: [
            "Developed and implemented responsive user interfaces for a live project using HTML, CSS, and JavaScript.",
            "Learnt version control best practices by effectively using Git for deployment.",
        ],
        tools: ["HTML", "CSS", "JavaScript", "Git"],
        languages: ["JavaScript"],
    },
]

export const educations: Education[] = [
    {
        id: "svcet-btech",
        institution: "Sri Venkateshwara College of Engineering and Technology",
        location: "Chittoor, Andhra Pradesh",
        degree: "B.Tech, Mechanical Engineering",
        startDate: "2024",
        endDate: "2027",
        duration: "3 years",
        coursework: [
            "Full Stack Web Development",
            "Database Management Systems",
            "Data Structures & Problem Solving",
            "Web Security & Protocols",
        ],
    },
    {
        id: "vkr-vnb-diploma",
        institution: "VKR & VNB Polytechnic College",
        location: "Andhra Pradesh",
        degree: "Diploma, Mechanical Engineering",
        startDate: "2019",
        endDate: "2022",
        duration: "3 years",
    },
    {
        id: "montessori-secondary",
        institution: "Montessori English Medium High School, Gudivada's",
        location: "Andhra Pradesh",
        degree: "Secondary (X)",
        startDate: "2019",
        endDate: "2019",
        duration: "",
    },
]

export const projects: Project[] = [
    {
        id: "phish-hunter-ai",
        title: "Phish Hunter AI — AI-Powered Phishing Detection Platform",
        description:
            "A full-stack AI-powered phishing detection platform that analyzes emails, SMS messages, and URLs for identifying scams and malicious activity in real time. Implements NLP-based phishing classification, URL security analysis, and risk scoring with Explainable AI (XAI) for threat detection and user alerts. Secured with authentication, input validation, HTTPS checks, and blacklist verification.",
        image: process.env.NODE_ENV === 'production' ? '/portfolio/projects/phish-hunter-ai.png' : '/projects/phish-hunter-ai.png',
        technologies: ["React.js", "Next.js", "Tailwind CSS", "FastAPI", "Node.js", "MongoDB", "PostgreSQL", "Scikit-learn", "NLP", "VirusTotal API"],
        githubUrl: "https://github.com/Vinay1-web",
    },
    {
        id: "ai-cancer-detection",
        title: "AI Cancer Detection Using Mobile Photo",
        description:
            "An AI-driven screening tool that analyzes images captured from a mobile phone camera to detect early indicators of cancer. Takes an image, runs it through a trained analysis pipeline, and returns a clear result along with a recommendation to consult a doctor for follow-up.",
        image: process.env.NODE_ENV === 'production' ? '/portfolio/projects/ai-cancer-detection.png' : '/projects/ai-cancer-detection.png',
        technologies: ["Python", "Computer Vision", "Deep Learning", "Mobile Image Analysis"],
        githubUrl: "https://github.com/Vinay1-web",
    },
    {
        id: "ai-geo-environmental-monitoring",
        title: "AI Geo-Tagged Environmental Monitoring System",
        description:
            "A unified AI platform that validates geo-tagged pollution reports using Gemini Vision to automate environmental monitoring. Built a live heatmap dashboard that unifies citizen media with sensor data to give authorities real-time, high-risk zone alerts. Engineered a multimodal AI system to filter noise and classify pollution severity from geo-tagged images and satellite signals, streamlining incident response through automated report verification and explainable risk assessments.",
        image: process.env.NODE_ENV === 'production' ? '/portfolio/projects/ai-geo-environment.png' : '/projects/ai-geo-environment.png',
        technologies: ["Gemini Vision", "Python", "Data Fusion", "Dashboard/Heatmap", "Geo-Tagging"],
        githubUrl: "https://github.com/Vinay1-web",
    },
    {
        id: "ai-smart-attendance",
        title: "AI Smart Attendance System",
        description:
            "A webcam-based facial recognition system that automates attendance tracking with 98% identification accuracy. Engineered a CNN-based computer vision pipeline for real-time facial recognition and automated attendance logging, with report generation in Excel/CSV that reduced manual entry time by 90%.",
        image: process.env.NODE_ENV === 'production' ? '/portfolio/projects/ai-smart-attendance.png' : '/projects/ai-smart-attendance.png',
        technologies: ["Python", "OpenCV", "CNN", "SQLite", "Flask"],
        githubUrl: "https://github.com/Vinay1-web",
    },
]

export const achievements: Achievement[] = [
    {
        id: "gdg-agentathon-2025",
        title: "Team Lead — GDG Agentathon 2025 (World Record Hackathon)",
        organization: "Google Developer Groups Hyderabad, Malla Reddy University",
        description:
            "Served as Team Lead at Agentathon 2025, the **largest Agentic AI hackathon** which broke a world record, hosted by GDG Hyderabad at Malla Reddy University on December 20–21, 2025. Managed a team of 3 developers to conceptualize and build an AI-powered chatbot within 36 hours.",
        links: [
            {
                url: process.env.NODE_ENV === 'production' ? '/portfolio/certificates/agentathon-2025.png' : '/certificates/agentathon-2025.png',
                text: "View Certificate",
            },
        ],
    },
    {
        id: "gdg-hackathon-solasta-2026",
        title: "GDG Hackathon — Solasta 2026",
        organization: "IIIT Design & Manufacturing, Kurnool (with Google Developer Groups)",
        description:
            "Participated as Team Achivers in the GDG Hackathon at Solasta 2026, a techno-cultural fest hosted by the Indian Institute of Information Technology, Design and Manufacturing, Kurnool.",
    },
    {
        id: "hackathon-1-0-spec",
        title: "Mentored Juniors at HACK-A-THON 1.0 (32-Hour International Hackathon)",
        organization: "St. Peter's Engineering College, Hyderabad",
        description:
            "Took part in a 32-hour international level hackathon conducted by the Department of CSE and the IT-Origin Association at St. Peter's Engineering College. Mentored junior team members and successfully oversaw development of the team's project.",
        links: [
            {
                url: process.env.NODE_ENV === 'production' ? '/portfolio/certificates/hackathon-spec.jpeg' : '/certificates/hackathon-spec.jpeg',
                text: "View Certificate",
            },
        ],
    },
    {
        id: "rift-2-hackathon",
        title: "RIFT 2.0 Hackathon",
        organization: "RIFT Hackathon Series",
        description:
            "Actively participated in the RIFT 2.0 Hackathon held from 14th–20th February 2026.",
    },
    {
        id: "hackwithindia-bengaluru",
        title: "HackWithIndia — Build IT Tour, Bengaluru",
        organization: "HackWithIndia",
        description:
            "Participated in the Bengaluru edition of HackWithIndia's Build IT Tour, exploring the fusion of emotional intelligence and technology.",
    },
    {
        id: "fec-mumbai-hackathon",
        title: "FEC Mumbai Hackathon",
        organization: "Sardar Patel Institute of Technology",
        description:
            "Represented SVCET, Chittoor at the FEC Mumbai Hackathon organised by Sardar Patel Institute of Technology.",
    },
    {
        id: "vibeathonx-2025",
        title: "VibeathonX 2025",
        organization: "Chaitanya Bharathi Institute of Technology (CBIT), Hyderabad",
        description:
            "Competed as Team TECH Titans in VibeathonX 2025, organised by Chaitanya Bharathi Institute of Technology, Hyderabad.",
    },
    {
        id: "simverse-vitap",
        title: "SIMVERSE Hackathon Finalist",
        organization: "Vellore Institute of Technology (VIT-AP)",
        description:
            "Reached the final submission round of SIMVERSE as Team DEVELOPERS, an event organised by the ACM (Association for Computing Machinery) Student Chapter at VIT-AP, Andhra Pradesh.",
    },
    {
        id: "vertex-chatbot-evolution",
        title: "VERTEX — Chatbot Evolution: Show Off Your Hotbot!",
        organization: "Vellore Institute of Technology (VIT-AP)",
        description:
            "Participated as Team vinaykumarchukka1 in the Chatbot Evolution challenge at VERTEX, organised by VIT-AP, Andhra Pradesh.",
    },
    {
        id: "elite-coders-ecwoc",
        title: "Elite Coders Winter of Code (ECWoC)",
        organization: "Elite Coders",
        description:
            "Actively contributed to open source among 5,000+ participants in Elite Coders' Winter of Code, demonstrating dedication to the open-source developer community.",
    },
    {
        id: "tata-crucible-2025",
        title: "TATA Crucible Campus Quiz 2025",
        organization: "Tata Group",
        description:
            "Represented SVCET, Chittoor at the TATA Crucible Campus Quiz 2025, one of India's largest corporate quizzing events, organised by the Tata Group.",
    },
    {
        id: "unstop-management-quiz-series",
        title: "Unstop Daily Management Quiz Series — Top Ranks",
        organization: "Unstop",
        description:
            "Earned three Certificates of Excellence in Unstop's Daily Management Quiz (October Series), placing 642nd, 1,576th, and 1,644th on different quiz dates out of a national participant pool.",
    },
    {
        id: "tough-tongue-coding-challenge",
        title: "Coding Challenge",
        organization: "Tough Tongue AI",
        description:
            "Participated in a Coding Challenge organised by Tough Tongue AI.",
    },
    {
        id: "lens-flare-synergy-25",
        title: "Lens Flare — Synergy '25",
        organization: "International Institute of Information Technology (IIIT), Bangalore",
        description:
            "Participated in Lens Flare, part of Synergy '25, organised by IIIT Bangalore.",
    },
    {
        id: "arrays-strings-mastery",
        title: "Arrays and Strings Mastery",
        organization: "IEEE TEMS, VIT Vellore",
        description:
            "Completed the Arrays and Strings Mastery challenge organised by IEEE TEMS at VIT Vellore.",
    },
]

export const certifications: Certification[] = [
    {
        id: "edxcellence-fullstack-internship",
        title: "Full Stack Web Development Internship — Completion & Outstanding Performance",
        issuer: "Excellence (EDXcellence)",
        date: "Jan 2026 - Mar 2026",
        url: process.env.NODE_ENV === 'production' ? '/portfolio/certificates/edxcellence-recommendation.png' : '/certificates/edxcellence-recommendation.png',
    },
    {
        id: "apexplanet-web-dev",
        title: "Web Development with HTML, CSS & JavaScript — Internship",
        issuer: "ApexPlanet Software Pvt. Ltd. (Certificate ID: APSPL2516255)",
        date: "Aug 2025 - Sep 2025",
        url: process.env.NODE_ENV === 'production' ? '/portfolio/certificates/apexplanet-webdev.png' : '/certificates/apexplanet-webdev.png',
    },
    {
        id: "infosys-python-fullstack",
        title: "Python Full Stack Development",
        issuer: "Infosys Foundation — AspireNEXT Program by SEED",
        date: "2025",
        url: process.env.NODE_ENV === 'production' ? '/portfolio/certificates/infosys-python-fullstack.png' : '/certificates/infosys-python-fullstack.png',
    },
    {
        id: "cisco-python-essentials-1",
        title: "Python Essentials 1",
        issuer: "Cisco Networking Academy & OpenEDG Python Institute",
        date: "Mar 2025",
        url: process.env.NODE_ENV === 'production' ? '/portfolio/certificates/cisco-python-essentials.png' : '/certificates/cisco-python-essentials.png',
    },
    {
        id: "infosys-intro-ai",
        title: "Introduction to Artificial Intelligence",
        issuer: "Infosys Springboard",
        date: "Nov 2025 - Dec 2025",
    },
    {
        id: "cdac-software-networking",
        title: "Software and Networking System Fundamentals",
        issuer: "C-DAC Hyderabad",
        date: "Mar 2025 - Dec 2025",
    },
]

export const technicalSkills: Skill[] = [
    {
        category: "Programming & Web",
        items: ["Python", "JavaScript", "HTML", "CSS", "React", "Next.js", "Node.js"],
    },
    {
        category: "Web Security & State Management",
        items: ["Web Security", "JWT Authentication", "Redux Toolkit", "Context API", "Responsive Design", "API Routing"],
    },
    {
        category: "Backend & Databases",
        items: ["FastAPI", "REST API", "MySQL", "MongoDB", "PostgreSQL"],
    },
    {
        category: "System Automation & Deployment",
        items: ["Web Automation", "ERP Integration", "Docker Deployment", "CI/CD Pipelines"],
    },
    {
        category: "Tools & Platforms",
        items: ["Git", "GitHub", "Docker", "Power BI"],
    },
]

export const softSkills = [
    {
        title: "Communication",
        description:
            "Comfortable explaining technical concepts like web technologies and system architecture to both technical and non-technical audiences, backed by hands-on documentation and reporting experience from internships.",
    },
    {
        title: "Problem Solving",
        description:
            "Strong analytical thinking developed through hackathons and independent web development projects — breaking down complex problems into structured, solvable pipelines.",
    },
    {
        title: "Teamwork",
        description:
            "Collaborative team player with experience across multiple hackathon teams (Team Achivers, Team DEVELOPERS, Team TECH Titans), adapting quickly to different team dynamics under time pressure.",
    },
    {
        title: "Leadership Qualities",
        description:
            "Led a 3-developer team as Team Lead at the GDG Agentathon hackathon and mentored junior teammates at HACK-A-THON 1.0, successfully overseeing project development from concept to delivery.",
    },
]

export const contactInfo: ContactInfo = {
    email: "vinaykumarchukka1@gmail.com",
    location: "Chittoor, Andhra Pradesh, India",
    phone: "+91 9392857499",
    socialLinks: {
        linkedin: "https://www.linkedin.com/in/chukka-vinay-kumar-403062352",
        github: "https://github.com/Vinay1-web",
    },
}
