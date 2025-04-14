export type Job = {
    id: number;
    title: string;
    company: string;
    period: string;
    description: string;
}

export const workExperience: Job[] = [
    {
        id: 0,
        title: "Prompt engineer - Web Developer",
        company: "ALLAM Challenge — Riyadh (KSA)",
        period: "Jun 2024 - Nov 2024",
        description: "Participated in the 'ALLAM' Challenge by Tuwaiq Academy, SDAIA, and the Saudi Federation for Cybersecurity, focusing on advancing Arabic language technology through AI. Gained hands-on experience in training and fine-tuning LLMs for Arabic, collaborating with 600+ participants from 17 countries to develop AI-driven solutions for education and business.",
    },
    {
        id: 1,
        title: "Medical Intern",
        company: "Saadna Abdenour University Hospital Center — Setif (Algeria)",
        period: "Aug 2023 - Jul 2024",
        description: "Gain experience across various medical specialties. Apply medical knowledge and skills in diverse clinical settings, contributing to patient care and treatment.",
    },
    {
        id: 2,
        title: "Full Stack Web Developer",
        company: "Hajj & Umrah Challenge — Jeddah (KSA)",
        period: "Dec 2022 - Feb 2023",
        description: "Designed, architected and wrote the front-end of our Mataa platform using ReactJS. Created the whole server side (Backend) of it using FastAPI, and MongoDB as a database provider.",
    },
    {
        id: 3,
        title: "Full Stack Web Developer",
        company: "Generative AI Hackathon — Lablabai (Online)",
        period: "Dec 2022 - Jan 2023",
        description: "In an international hackathon, developed a virtual AI patient for medical training. Led the team, focusing on UI/UX design and coding with ReactJS.",
    },
    {
        id: 4,
        title: "Full Stack Developer, Finalist Competitor",
        company: "Artificial Intelligence Hackathon — lablab MENA (Online)",
        period: "Jul 2022 - Jul 2023",
        description: "Developed VAIP - 'Virtual AI Patient' using generative AI. Simulated realistic patient interactions for medical training.",
    }
];