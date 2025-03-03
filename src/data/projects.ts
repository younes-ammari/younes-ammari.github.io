type Project = {
    title: string;
    description: string;
    image?: string;
    category: string;
    url?: string;
    sourceCode?: string;
}

export const projects: Project[] = [
    {
        title: "MedColl: Conduites Médicales",
        description: "MedCOLL is an innovative application designed to provide a comprehensive collection of medical guidelines.",
        image: "https://play-lh.googleusercontent.com/Yz8xEFUNNsf2YfVBpGlqkDckYbmpcIunmh2-1qv3PDlFwdOuOnBG74QLKy6h6QRCRLM=w416-h235-rw",
        category: "Mobile",
        url: "https://play.google.com/store/apps/details?id=com.shihabsoft.medcoll",
    },
    {
        title: "MedConsult - Mobile Application",
        description: "A medical appointments app that automates scheduling and days between consultations.",
        image: "https://play-lh.googleusercontent.com/U39997Q7CHX28QE9L-V0QCQZHrg5etx27Iy4k5BfgXFKfIi9OUUd2FoBvJoZQUjMVKQn=w240-h480-rw",
        category: "Mobile",
        url: "https://play.google.com/store/apps/details?id=com.devyounes.medconsult&hl=en",
    },
    {
        title: "Mataa",
        description: "Mataa is a project that was developed in the Hajj and Umrah challenge competition and aims to solve the luggage problem of pilgrims and Umrah performers.",
        category: "Web",
        url: "https://mataa.onrender.com/",
        image: "/assets/images/mataa.webp",
    },
    {
        title: "Virtual AI Patient",
        description: "A new way dedicated to medical students in order to help them practice on their virtual patient so that they can act more professionally and much faster when they face similar cases in reality.",
        category: "Web",
        url: "https://vaip.onrender.com",
        image: "/assets/images/vaip.png",
    },
    {
        title: "My Medical Wallet",
        description: "My Medical Wallet is directed to cancer patients to allow them to store their medical records & scans in one place.",
        category: "Web",
        url: "https://medical-wallet.ml/",
        image: "/assets/images/wallet.webp",
    },
    {
        title: "Skin Disease Detection Platform",
        description: "An application that uses ML models to detect skin diseases from user-uploaded images.",
        image: "https://github.com/younes-ammari/MedAI/raw/main/screenshot.png",
        category: "Web",
        url: "https://medai.onrender.com",
        sourceCode: "https://github.com/younes-ammari/MedAI"
    },
    {
        title: "Medical Calculations Repository",
        description: "A comprehensive Python repository dedicated to medical calculations, including tools like GCS Score Calculator, Blood Pressure Calculator, and BMI Calculator.",
        category: "Web",
        url: "https://github.com/younes-ammari/medical-calculations",
        sourceCode: "https://github.com/younes-ammari/medical-calculations"
    },
    {
        title: "Generative AI App",
        description: "React Native App that uses generative AI tools (Chat GPT, Image Generation ...etc)",
        image: "/assets/images/genai.jpg",
        category: "Mobile",
        sourceCode: "https://github.com/younes-ammari/Generative-AI-App"
    },
    {
        title: "User Signature Collection System",
        description: "A Python Flask app for collecting and managing user signatures. Users can easily submit their names and signatures via a web form.",
        category: "Web",
        sourceCode: "https://github.com/younes-ammari/signature-formular-flask"
    },
    {
        title: "Multi Email Sender",
        description: "MultiEmailSender is a program that allows user to send email to mult users with one click.",
        image: "https://user-images.githubusercontent.com/72352932/111913548-f5cfbd00-8a6e-11eb-8c05-3740eb78b25c.png",
        category: "Desktop",
        sourceCode: "https://github.com/younes-ammari/MultiEmailSender"
    },
    {
        title: "Whatsapp clone messages screen",
        description: "Whatsapp clone messages screen using react native (with Expo Cli)",
        image: "https://github.com/younes-ammari/whatsapp-clone-messages-screen/raw/main/preview/ios.png",
        category: "Mobile",
        sourceCode: "https://github.com/younes-ammari/whatsapp-clone-messages-screen"
    },
    {
        title: "Engineer App",
        description: "A React Native application (android and Ios) developed for a friend that needed it during his work as an engineer",
        category: "Mobile",
        sourceCode: "https://github.com/younes-ammari/whatsapp-clone-messages-screen"
    },
    {
        title: "OperAIte: AI Medical Assistant",
        description: "AI model using ChatGPT to assist in emergency rooms, enhancing decision-making and support for healthcare professionals.",
        category: "Web",
        sourceCode: "https://github.com/ShathaAlghamdi/operai"
    },
    {
        title: "Coding for medicine",
        description: "A series of educational exercises, applying programming to medicine.",
        category: "Other",
        sourceCode: "https://github.com/younes-ammari/CodingForMedicine-exercice"
    },
    {
        title: "My Medical Wallet",
        description: "Digital platform to consolidate medical records for cancer patients, developed during the Desert Impact Hackathon",
        // image: "https://github.com/younes-ammari/whatsapp-clone-messages-screen/raw/main/preview/ios.png",
        category: "Web",
    },
];
