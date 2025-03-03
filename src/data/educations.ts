// data/educations.ts
export type Education = {
    id: number;
    title: string;
    institution: string;
    period: string;
    description: string;
}

export const educations: Education[] = [
    {
        id: 1,
        title: "Medical Doctor (MD), General Medicine",
        institution: "Faculty of Medicine - University of Ferhat Abbas Setif 1",
        period: "Sep 2017 - Aug 2024",
        description: "Completed the Doctor of Medicine program with a focus on general medicine. Gained comprehensive knowledge and practical experience in diagnosing and treating a wide range of medical conditions."
    },
];

