'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import CalendlyEmbed from "@/components/CalendlyEmbed"
import FilterButtonsNav from "@/components/FilterButtonsNav"
import Image from 'next/image'
import { Moon, Sun, Mail, Github, Linkedin, Calendar, ChevronRight, Eye, Code, PhoneCall, Check, AwardIcon, GraduationCap, X } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'


const placeholderImage = "/./assets/images/placeholder.jpg";
const educations = [
  {
    id: 1,
    title: "Medical Doctor (MD), General Medicine",
    institution: "Faculty of Medicine - University of Ferhat Abbas Setif 1",
    period: "Sep 2017 - Aug 2024",
    description: "Completed the Doctor of Medicine program with a focus on general medicine. Gained comprehensive knowledge and practical experience in diagnosing and treating a wide range of medical conditions."
  },
];
const workExperience = [
  {
    id: 1,
    title: "Medical Intern",
    company: "Setif — Saadna Abdenour University Hospital Center",
    period: "Aug 2023 - Jul 2024",
    description: "Gain experience across various medical specialties. Apply medical knowledge and skills in diverse clinical settings, contributing to patient care and treatment.",
  },
  {
    id: 2,
    title: "Full Stack Web Developer",
    company: "Jeddah (KSA) — Hajj & Umrah Challenge",
    period: "Dec 2022 - Feb 2023",
    description: "Designed, architected and wrote the front-end of our Mataa platform using ReactJS. Created the whole server side (Backend) of it using FastAPI, and MongoDB as a database provider.",
  },
  {
    id: 3,
    title: "Full Stack Web Developer",
    company: "Online — Generative AI Hackathon - Lablabai",
    period: "Dec 2022 - Jan 2023",
    description: "In an international hackathon, developed a virtual AI patient for medical training. Led the team, focusing on UI/UX design and coding with ReactJS.",
  },
  {
    id: 4,
    title: "Full Stack Developer, Finalist Competitor",
    company: "Online — Artificial Intelligence Hackathon - lablab MENA",
    period: "Jul 2022 - Jul 2023",
    description: "Developed VAIP - 'Virtual AI Patient' using generative AI. Simulated realistic patient interactions for medical training.",
  }
];
const projects = [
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
    image: "/./assets/images/mataa.webp",
  },
  {
    title: "Virtual AI Patient",
    description: "A new way dedicated to medical students in order to help them practice on their virtual patient so that they can act more professionally and much faster when they face similar cases in reality.",
    category: "Web",
    url: "https://vaip.onrender.com",
    image: "/./assets/images/vaip.png",
  },
  {
    title: "My Medical Wallet",
    description: "My Medical Wallet is directed to cancer patients to allow them to store their medical records & scans in one place.",
    category: "Web",
    url: "https://medical-wallet.ml/",
    image: "/./assets/images/wallet.webp",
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
    image: "/./assets/images/genai.jpg",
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
const blogPosts = [
  {
    id: 1,
    title: "The Future of AI in Healthcare",
    description: "Exploring how AI is revolutionizing the healthcare industry.",
    image: undefined,
    // image: placeholderImage,
    url: undefined,
    // url: "google.com",
  },
  {
    id: 2,
    title: "Balancing Medicine and Technology",
    description: "My journey as a doctor and developer, and how I combine both fields.",
    image: undefined,
    // image: placeholderImage
    url: undefined,
    // url: "google.com",
  },
  {
    id: 3,
    title: "Ethical Considerations in Medical AI",
    description: "Discussing the ethical implications of AI in medical diagnosis and treatment.",
    // image: placeholderImage,
    image: undefined,
    url: undefined,
    // url: "google.com",
  }
];
const products = [
  {
    id: 1,
    title: "GenAI v2.0 | Ultimate Generative AI Application (iOS & Android)",
    description: "An advanced generative AI application for iOS & Android.",
    // image: "https://codecanyon.img.customer.envatousercontent.com/files/494790569/cover.jpg?auto=compress%2Cformat&q=80&fit=crop&crop=top&max-h=8000&max-w=590&s=df7cb6d3dd5646340268431344aed404", // Replace with actual image URL or path
    // image: "https://s3.envato.com/files/494790569/screens.jpg", // Replace with actual image URL or path
    image:"https://market-resized.envatousercontent.com/codecanyon.net/files/497385751/cover.jpg?auto=format&q=94&cf_fit=crop&gravity=top&h=8000&w=590&s=b3e5f7c9d3c01eb15c2b3d1f1a5bd977826276c8a1d41f7a2fd93003f68201f2",
    category: "Mobile",
    url: "https://codecanyon.net/item/genai-v20-ultimate-generative-ai-application/51762615", // Replace with actual URL
  },
  // {
  //   id: 2,
  //   title: "GenAI Chat v1.0 (React Native CLI - latest)",
  //   description: "Ultimate generative AI chat application template using React Native CLI.",
  //   image: "https://codecanyon.img.customer.envatousercontent.com/files/491952213/cover.jpg?auto=compress%2Cformat&q=80&fit=crop&crop=top&max-h=8000&max-w=590&s=a0b32f20283c3c1429ff6cb33fd7cdbe", // Replace with actual image URL or path
  //   // image: "https://s3.envato.com/files/492639401/screens-2.jpg", // Replace with actual image URL or path
  //   category: "Mobile",
  //   url: "https://codecanyon.net/item/genai-chat-v10-expo-v50-latest-ultimate-generative-ai-chat-application-template/51369602", // Replace with actual URL
  // },
  {
    id: 3,
    title: "GenAI Chat v1.0 (Expo v50 - latest)",
    description: "Generative AI chat application template using Expo v50.",
    image: "https://codecanyon.img.customer.envatousercontent.com/files/491952213/cover.jpg?auto=compress%2Cformat&q=80&fit=crop&crop=top&max-h=8000&max-w=590&s=a0b32f20283c3c1429ff6cb33fd7cdbe", // Replace with actual image URL or path
    category: "Mobile",
    url: "https://codecanyon.net/item/genai-chat-v10-expo-v50-latest-ultimate-generative-ai-chat-application-template/51369602", // Replace with actual URL
  },
  {
    id: 4,
    title: "GenAI v1.0 (Expo v50 - latest)",
    description: "Generative AI application template using Expo v50.",
    image: "https://codecanyon.img.customer.envatousercontent.com/files/490544225/cover%201.jpg?auto=compress%2Cformat&q=80&fit=crop&crop=top&max-h=8000&max-w=590&s=102c920bc469e22f76faf8febdc76d9b", // Replace with actual image URL or path
    // image: placeholderImage, // Replace with actual image URL or path
    category: "Mobile",
    url: "https://codecanyon.net/item/genai-v10-expo-v50-latest-ultimate-generative-ai-application-template/51171883", // Replace with actual URL
  },
  {
    id: 5,
    title: "Radio App - Latest Expo (50) React Native Online Radio Template",
    description: "Online radio application template using React Native and Expo.",
    image: "https://codecanyon.img.customer.envatousercontent.com/files/487100491/cover.jpg?auto=compress%2Cformat&q=80&fit=crop&crop=top&max-h=8000&max-w=590&s=edba6a04f8c61c0a4be572b4587c2710", // Replace with actual image URL or path
    category: "Mobile",
    url: "https://codecanyon.net/item/radio-app-latest-expo-50-react-native-online-radio-template/50693208", // Replace with actual URL
  },
  {
    id: 6,
    title: "GemiBot v1.1 - Gemini AI Android & iOS Chat App",
    description: "Chat application template with Gemini AI for Android & iOS.",
    image: "https://codecanyon.img.customer.envatousercontent.com/files/484474045/cover.jpg?auto=compress%2Cformat&q=80&fit=crop&crop=top&max-h=8000&max-w=590&s=2c2d4b7987f95f83c1faccae5fcf0bf7", // Replace with actual image URL or path
    // image: placeholderImage, // Replace with actual image URL or path
    category: "Mobile",
    url: "https://codecanyon.net/item/gemibot-v11-chat-with-gemini-ai-from-google/50329743", // Replace with actual URL
  },
  // {
  //   id: 7,
  //   title: "GemiBot v1.0 - Chat with Gemini AI from Google",
  //   description: "Chat application template to interact with Gemini AI from Google.",
  //   image: placeholderImage, // Replace with actual image URL or path
  //   category: "Mobile",
  //   url: "https://codecanyon.net/item/gemibot-v10-chat-with-gemini-ai-from-google/your-item-id", // Replace with actual URL
  // },
  {
    id: 8,
    title: "Expo Authentication Kit",
    description: "Authentication kit for Expo applications.",
    image: "https://codecanyon.img.customer.envatousercontent.com/files/477587491/cover.jpg?auto=compress%2Cformat&q=80&fit=crop&crop=top&max-h=8000&max-w=590&s=df7cb6d3dd5646340268431344aed404", // Replace with actual image URL or path
    // image: placeholderImage, // Replace with actual image URL or path
    category: "Tools",
    url: "https://codecanyon.net/item/expo-authentication-kit/49379847", // Replace with actual URL
  },
];

const skills = [
  { name: "Python", level: 95, type: "Technical" },
  { name: "React", level: 89, type: "Technical" },
  { name: "Node.js", level: 80, type: "Technical" },
  { name: "Machine Learning", level: 65, type: "Technical" },
  { name: "UI/UX Design", level: 70, type: "Technical" },
  { name: "Clinical Assessment", level: 90, type: "Clinical" },
  { name: "Patient Care", level: 85, type: "Clinical" },
  { name: "Medical Procedures", level: 83, type: "Clinical" },
  { name: "Interpersonal Skills", level: 75, type: "Clinical" },
  { name: "Communication", level: 92, type: "Soft" },
  { name: "Problem-solving", level: 94, type: "Soft" },
  { name: "Leadership", level: 82, type: "Soft" },
  { name: "Teamwork", level: 91, type: "Soft" },
  { name: "Flexibility", level: 77, type: "Soft" },
];
const certifications = [
  { name: "Full Stack Web Development", organization: "Udacity", type: "Technical" },
  { name: "Machine Learning", organization: "Coursera", type: "Technical" },
  { name: "UI/UX Design", organization: "Google", type: "Technical" },
  { name: "Practical Conducts in ENT and Ophthalmology", organization: "Doctors Academy", type: "Clinical" },
  { name: "CPR & Emergency Cardiovascular Care (ECC)", organization: "Intensive Care Unit (Saadna Mohammed Abdennour University Hospital)", type: "Clinical" },
  { name: "Basic Life Support (BLS)", organization: "Najda Association", type: "Clinical" },
  { name: "Stanford University's Code in Place", organization: "Stanford University", type: "Technical" },
  { name: "Fundamentals of Deep Learning", organization: "NVIDIA", type: "Technical" },
  { name: "Introduction to Biomedical Engineering", organization: "Rwaq", type: "Clinical" },
  { name: "Python course", organization: "Kaggle", type: "Technical" },
  { name: "Python 3 Tutorial course", organization: "SoloLearn", type: "Technical" },
  { name: "Introduction to Machine Learning", organization: "Kaggle", type: "Technical" },
  { name: "Python (Basic)", organization: "HackerRank", type: "Technical" },
  { name: "Presentation Skills Online Course", organization: "Udemy", type: "Soft" },
  { name: "B2+ English Certificate", organization: "EF Standard English Test – EF SET", type: "Soft" },
  { name: "Africa Code Week Workshop", organization: "World Learning (STEAM days)", type: "Technical" },
  { name: "Soft Skills Training", organization: "Souf Academy", type: "Soft" },
];
const awards = [
  { id: 1, name: "Top 5 Best Projects in Generative AI Hackathon (Virtual AI Patient)", type: "International", period: "" },
  { id: 2, name: "Top 60 projects among 222 in Hajj & Umrah Challenge (Mataa project)", type: "International", period: "" },
  { id: 3, name: "1st place at Algeria Junior Entrepreneurs Competition", type: "National", period: "" },
  { id: 4, name: "3rd place at Desert Impact Hackathon", type: "National", period: "" },
  { id: 5, name: "1st place at TAHADIGIMACT Hackathon", type: "National", period: "" },
  { id: 6, name: "2nd place at Startup Weekend Sidi Bel-Abbes Competition", type: "National", period: "" },
];
const tools = [
  "VS Code",
  "PyCharm",
  "Git",
  "Docker",
  "Figma",
  "TensorFlow",
  "PyTorch",
  "Next.js",
  "Electron",
  "React Native",
  "Tamagui",
  "shadcn",
];
const profileImage = "/./assets/images/profile-image.jpg";
const urls = {
  phone: "tel:+2126",
  x: "https://x.com/younes_ammari99",
  email: "mailto:dev.younes.ammari@gmail.com",
  github: "https://github.com/younes-ammari?subject=Collaboration%20Opportunity%20with%20Younes%20Ammari",
  linkedIn: "https://www.linkedin.com/in/younes-ammari/",
};
const filterButtons = [
  { id: 'All', label: 'All' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'products', label: 'Products' },
  { id: 'blog', label: 'Blog' },
  { id: 'certificats', label: 'Certificats' },
  { id: 'skills', label: 'Skills' },
];


// Utility functions to get unique categories
const getUniqueCategories = (data: any[], key: string): string[] => {
  const categories = data.map((item: any) => item[key]);
  const uniqueCategories = Array.from(new Set(categories)); // Convert Set to Array
  // const shuffledCategories = uniqueCategories.sort(() => Math.random() - 0.5); // Shuffle categories randomly
  return ['All', ...uniqueCategories];
};

export default function LandingPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [projectFilter, setProjectFilter] = useState('All')
  const [productFilter, setProductFilter] = useState('All')
  const [skillFilter, setSkillFilter] = useState('All')
  const [certFilter, setCertFilter] = useState('All')
  const [awardFilter, setAwardFilter] = useState('All')

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])



  // Dynamic categories
  const projectCategories = getUniqueCategories(projects, 'category');
  const productCategories = getUniqueCategories(products, 'category');
  const skillCategories = getUniqueCategories(skills, 'type');
  const certCategories = getUniqueCategories(certifications, 'type');
  const awardCategories = getUniqueCategories(awards, 'type');

  // calendly url
  const [calendlyUrl, setCalendlyUrl] = useState('https://calendly.com/dev-younes-ammari/30min?hide_gdpr_banner=1&primary_color=000000')

  useEffect(() => {
    const newUrl = `https://calendly.com/dev-younes-ammari/30min?hide_gdpr_banner=1&primary_color=000000${darkMode ? "&background_color=000000&text_color=FFFFFF" : ""}`
    setCalendlyUrl(newUrl)
  }, [darkMode])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const viewMoreHandler = (filter: string) => {
    setActiveFilter(filter)
    scrollToTop()
  }

  const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Show button when page is scrolled up to a certain distance
    useEffect(() => {
      const toggleVisibility = () => {
        if (window.scrollY > 300) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      };

      window.addEventListener("scroll", toggleVisibility);
      return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    // Scroll the page to the top
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    };

    return (
      isVisible && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 shadow-lg"
          variant="default" // Use shadcn button variants like "default", "outline", etc.
          size="icon" // Use the size prop for appropriate button size
        >
          ↑
        </Button>
      )
    );
  };

  const TooltipButton = ({ icon, tooltipText, onClick }: any) => {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={onClick}>
            {icon}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{tooltipText}</p>
        </TooltipContent>
      </Tooltip>
    );
  };

  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const CalendlyEmbedCard = useCallback(() => {
    return (
      <CalendlyEmbed url={`https://calendly.com/dev-younes-ammari/30min?hide_gdpr_banner=1${darkMode ? "&primary_color=FFFFFF&background_color=030712&text_color=FFFFFF" : "&primary_color=000000"}`} />
    )
  }, [darkMode])

  return (
    <TooltipProvider>
      <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
        <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen">
          <header className="bg-white dark:bg-gray-800">
            <div className="max-w-6xl mx-auto px-4 py-6">
              <div className="flex flex-col sm:flex-row items-center justify-between mb-6 space-y-4 sm:space-y-0">
                {/* Profile Image and Info */}
                <div className="flex items-center flex-wrap justify-center sm:justify-start text-center sm:text-left">
                  <Image unoptimized
                    src={profileImage}
                    alt="Profile"
                    width={80}  // Adjust width for smaller screens
                    height={80} // Adjust height for smaller screens
                    className="h-[8rem] w-[8rem] rounded-full mr-4"
                  />
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">Younes AMMARI</h1>
                    <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300">
                      Medical Doctor & Full Stack Developer
                    </p>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex space-x-2 sm:space-x-4 flex-wrap justify-end">
                  {/* Social and Mode Switch Buttons */}
                  {/* <Button variant="ghost" size="icon" onClick={() => window.open(urls.phone, '_blank')}>
                  <PhoneCall className="h-5 w-5" />
                </Button> */}
                  <TooltipButton
                    icon={<Calendar className="h-5 w-5" />}
                    tooltipText="Book a meeting"
                    onClick={() => scrollToId("book_meeting")}
                  />
                  {/* <!-- Calendly link widget begin --> */}

                  {/* <CalendlyEmbed url="https://calendly.com/dev-younes-ammari/30min?hide_gdpr_banner=1" /> */}

                  <TooltipButton
                    icon={<Mail className="h-5 w-5" />}
                    tooltipText="Send Email"
                    onClick={() => window.open(urls.email, "_blank")}
                  />
                  <TooltipButton
                    icon={<Github className="h-5 w-5" />}
                    tooltipText="Visit GitHub"
                    onClick={() => window.open(urls.github, "_blank")}
                  />
                  <TooltipButton
                    icon={<X className="h-5 w-5" />}
                    tooltipText="Connect on X"
                    onClick={() => window.open(urls.x, "_blank")}
                  />
                  <TooltipButton
                    icon={<Linkedin className="h-5 w-5" />}
                    tooltipText="Connect on LinkedIn"
                    onClick={() => window.open(urls.linkedIn, "_blank")}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setDarkMode(!darkMode)}
                  >
                    {darkMode ? <Sun className="h-[1.2rem] w-[1.2rem]" /> : <Moon className="h-[1.2rem] w-[1.2rem]" />}
                  </Button>
                </div>
              </div>

              <FilterButtonsNav
                filterButtons={filterButtons}
                setActiveFilter={setActiveFilter}
                activeFilter={activeFilter}
              />
              <div className="flex space-x-2 overflow-x-auto pb-2 justify-center sm:justify-center">
                {/* Filter Buttons */}

                {/* {filterButtons.map((button, index) => (
                  <Button
                    key={button.id}
                    variant={activeFilter === button.id ? "default" : "outline"}
                    onClick={() => setActiveFilter(button.id)}
                    size="sm"
                  >
                    {button.label}
                  </Button>
                ))} */}
              </div>
            </div>
          </header>


          <main className="max-w-6xl mx-auto px-4 py-4 pb-16 ">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left Side */}
              <div className="md:col-span-2 space-y-6">
                {
                  activeFilter === 'All' &&
                  <>
                    <Card>
                      <CardHeader>
                        <CardTitle>About Me</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 dark:text-gray-300">
                          As a medical doctor with a passion for technology, I bridge the gap between healthcare and software development. My unique background allows me to create innovative solutions that address real-world medical challenges, improving patient care and streamlining healthcare processes.
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Education</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3">
                          {educations.map((education, index) => (
                            <div key={index} className="mb-10 ml-6">
                              <span className="p-1 absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-2 ring-white dark:ring-gray-900 dark:bg-blue-900">
                                <GraduationCap />
                              </span>
                              <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900 dark:text-white">
                                {education.title} at {education.institution}
                              </h3>
                              <time className="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">{education.period}</time>
                              <p className="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">{education.description}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </>
                }
                {(activeFilter === 'All' || activeFilter === 'experience') && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Work Experience</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3">
                        {workExperience.map((job, index) => (
                          <div key={job.id} className="mb-10 ml-6">
                            <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-2 ring-white dark:ring-gray-900 dark:bg-blue-900">
                              <svg aria-hidden="true" className="w-3 h-3 text-blue-800 dark:text-blue-300" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path>
                              </svg>
                            </span>
                            <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900 dark:text-white">
                              {job.title} at {job.company}
                              {index === 0 &&
                                <Badge className="ml-2 rounded-md">Latest</Badge>
                              }
                            </h3>
                            <time className="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">{job.period}</time>
                            <p className="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">{job.description}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {(activeFilter === 'All' || activeFilter === 'projects') && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Projects</CardTitle>
                      <div className="flex flex-wrap gap-2 justify-start mt-2 ">
                        {projectCategories.map((category) => (
                          <Button
                            key={category}
                            variant={projectFilter === category ? "default" : "outline"}
                            onClick={() => setProjectFilter(category)}
                            size="sm"
                          >
                            {category}
                          </Button>
                        ))}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4">
                        {projects
                          .filter(project => projectFilter === 'All' || project.category === projectFilter)
                          .slice(0, activeFilter === 'All' ? 3 : undefined)
                          .map((project, index) => (
                            <Card key={index}>
                              <CardContent className="p-4">
                                <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-4 space-y-4 md:space-y-0">
                                  {/* Image */}
                                  {project.image && (
                                    <div className="relative w-full md:w-48 h-40">
                                      <Image
                                        unoptimized
                                        src={project.image}
                                        alt={project.title}
                                        layout="fill"
                                        objectFit="cover"
                                        className="rounded-lg"
                                      />
                                    </div>
                                  )}

                                  {/* Title, Description, and Buttons */}
                                  <div className="flex-1 text-center md:text-left">
                                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-300 mb-2">{project.description}</p>
                                    <div className="flex justify-center md:justify-start items-center space-x-2">
                                      {project.url && (
                                        <Button size="sm" onClick={() => window.open(project.url, '_blank')}>
                                          <Eye className="mr-2 h-4 w-4" /> View
                                        </Button>
                                      )}
                                      {project.sourceCode && (
                                        <Button size="sm" variant="outline" onClick={() => window.open(project.sourceCode, '_blank')}>
                                          <Code className="mr-2 h-4 w-4" /> Source
                                        </Button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                      </div>
                    </CardContent>

                    {activeFilter === 'All' && <CardFooter>
                      <Button onClick={() => viewMoreHandler("projects")} variant="outline" className="w-full">
                        View More Projects <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardFooter>}
                  </Card>
                )}

                {(activeFilter === 'All' || activeFilter === 'blog') && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Blog Posts</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4">
                        {blogPosts
                          .slice(0, activeFilter === 'All' ? 3 : undefined)
                          .map((post, index) => (
                            <Card key={index} style={{ cursor: 'pointer' }}>
                              {post.image && (
                                <Image unoptimized
                                  src={post.image}
                                  alt={post.title}
                                  width={400}
                                  height={200}
                                  className="w-full h-48 object-cover"
                                />
                              )}
                              <CardContent onClick={() => { if (post.url) { window.open(post.url, '_blank') } }} className="p-4">
                                <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                                <p className="text-gray-600 dark:text-gray-300">{post.description}</p>
                              </CardContent>
                            </Card>
                          ))}
                      </div>
                    </CardContent>
                    {activeFilter === 'All' && <CardFooter>
                      <Button onClick={() => viewMoreHandler("blog")} variant="outline" className="w-full">
                        View More Blog Posts <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardFooter>}
                  </Card>
                )}

                {(activeFilter === 'All' || activeFilter === 'products') && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Products</CardTitle>
                      <div className="flex flex-wrap gap-2 justify-start mt-2 ">
                        {productCategories.map((category) => (
                          <Button
                            key={category}
                            variant={productFilter === category ? "default" : "outline"}
                            onClick={() => setProductFilter(category)}
                            size="sm"
                          >
                            {category}
                          </Button>
                        ))}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4">
                        {products
                          .filter(product => productFilter === 'All' || product.category === productFilter)
                          .slice(0, activeFilter === 'All' ? 3 : undefined)
                          .map((product, index) => (
                            <Card
                              style={{ cursor: 'pointer' }}
                              key={index}
                              onClick={() => window.open(product.url, '_blank')}
                            >
                              <CardContent className="p-4">
                                <div className="flex flex-col md:flex-row items-center md:space-x-4 space-y-4 md:space-y-0">
                                  {/* Image */}
                                  <div className="relative w-full md:w-48 h-40">
                                      <Image
                                        unoptimized
                                        src={product.image}
                                        alt={product.title}
                                        layout="fill"
                                        objectFit="cover"
                                        // style={{objectFit:"contain"}}
                                        className="rounded-lg"
                                      />
                                    </div>
                                  {/* Title and Description */}
                                  <div className="text-center md:text-left">
                                    <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-300">{product.description}</p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                      </div>
                    </CardContent>

                    {activeFilter === 'All' && <CardFooter>
                      <Button onClick={() => viewMoreHandler("products")} variant="outline" className="w-full">
                        View More Products <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardFooter>}
                  </Card>
                )}

                {(activeFilter === 'All' || activeFilter === 'certificats') && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Certifications & Courses</CardTitle>
                      <div className="flex flex-wrap gap-2 justify-start mt-2 ">
                        {certCategories.map((category) => (
                          <Button
                            key={category}
                            variant={certFilter === category ? "default" : "outline"}
                            onClick={() => setCertFilter(category)}
                            size="sm"
                          >
                            {category}
                          </Button>
                        ))}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {certifications
                          .filter(cert => certFilter === 'All' || cert.type === certFilter)
                          .map((cert) => (
                            <li key={cert.name} className="flex items-start">
                              {/* Consistent Checkmark Size */}
                              <Check size={16} className="mt-2 mr-2 text-green-500 dark:text-green-400 flex-shrink-0" />
                              <span>
                                {cert.name}
                                <span className="wrap text-gray-500 dark:text-gray-400">
                                  {certFilter === 'All' && <Badge variant={"secondary"} className='ml-2 rounded-md'>{cert.type}</Badge>}
                                  <Badge variant={"outline"} className='rounded-md ml-2'>{cert.organization}</Badge>
                                  {/* ({cert.type})</span> - <span className="text-gray-500 dark:text-gray-400">{cert.organization} */}

                                </span>
                              </span>
                            </li>
                          ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

                {(activeFilter === 'All' || activeFilter === 'skills') && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Skills</CardTitle>
                      <div className="flex flex-wrap gap-2 justify-start mt-2 ">
                        {skillCategories.map((category) => (
                          <Button
                            key={category}
                            variant={skillFilter === category ? "default" : "outline"}
                            onClick={() => setSkillFilter(category)}
                            size="sm"
                          >
                            {category}
                          </Button>
                        ))}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {skills
                          .filter(skill => skillFilter === 'All' || skill.type === skillFilter)
                          .map((skill) => (
                            <div key={skill.name} className="mb-4">
                              <div className="flex justify-between mb-1">
                                <span className="text-base font-medium text-gray-700 dark:text-gray-200">{skill.name}</span>
                                {/* <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{skill.level}%</span> */}
                              </div>
                              <Progress value={skill.level} className="w-full h-2 rounded-md" />
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>
                )}


                {activeFilter === 'All' && (<Card>
                  <CardHeader>
                    <CardTitle>Github</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Image unoptimized
                      src={`/./assets/images/gh-${darkMode ? "dark" : "light"}.png`}
                      alt="github"
                      layout="responsive" // Ensure the image maintains its aspect ratio
                      width={100}  // This will act as the aspect ratio reference
                      height={100} // This will act as the aspect ratio reference
                      className="w-full h-auto rounded"
                    />
                  </CardContent>
                </Card>)}

              </div>

              {/* Right Side */}
              <div className="space-y-6">

                {/* <Card>
                <CardHeader>
                  <CardTitle>About Me</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    As a medical doctor with a passion for technology, I bridge the gap between healthcare and software development. My unique background allows me to create innovative solutions that address real-world medical challenges, improving patient care and streamlining healthcare processes.
                  </p>
                </CardContent>
              </Card> */}

                <Card>
                  <CardHeader>
                    <CardTitle>Tools & Technologies</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {tools.map((tool) => (
                        <Badge key={tool} variant="secondary" className="rounded-md">{tool}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>


                {/* <Card>
                <CardHeader>
                  <CardTitle>Certifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {certifications.map((cert) => (
                      <li key={cert.name} className="flex items-center">
                        <svg className="w-4 h-4 mr-2 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                        </svg>
                        <span>{cert.name} - <span className="text-gray-500 dark:text-gray-400">{cert.organization}</span></span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card> */}



                <Card>
                  <CardHeader>
                    <CardTitle>Awards</CardTitle>
                    <div className="flex space-x-2 mt-2">
                      {awardCategories.map((category) => (
                        <Button
                          key={category}
                          variant={awardFilter === category ? "default" : "outline"}
                          onClick={() => setAwardFilter(category)}
                          size="sm"
                        >
                          {category}
                        </Button>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3">
                      {/* <ul className="space-y-2 grid "> */}
                      {awards
                        .filter(award => awardFilter === 'All' || award.type === awardFilter)
                        .map((award, index) => (
                          <div key={index} className="mb-10 ml-6">
                            <span className="absolute flex items-center p-1 justify-center w-6 h-6 rounded-full -left-3 ring-2 ring-red-400 bg-red-200">
                              <AwardIcon />
                            </span>
                            <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900 dark:text-white">
                              {award.name}
                            </h3>
                            <div>
                              {/* <Badge className="rounded-md" variant={"outline"}>{award.period}</Badge> */}
                              {/* <span>{award.period}</span> */}
                            </div>
                            <time className="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">{award.period}</time>
                            {awardFilter === 'All' && (
                              <Badge className="px-2 mr-2 rounded-md" variant={award.type === "National" ? "secondary" : "default"}>
                                {award.type}
                              </Badge>
                            )}
                            {index === 0 && awardFilter === 'All' && <Badge variant={"default"} className="px-2 rounded-md">Latest</Badge>}
                          </div>
                          // <li key={award.name} className="flex items-start">
                          //   <svg className="mt-2 w-4 h-4 mr-2 text-yellow-500 dark:text-yellow-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          //     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371.26.951.95l-3.293 1.07a1 1 0 000 1.902l3.293 1.07c.41.138.55.57.5.951h-3.462a1 1 0 00-.951.95l-1.07 3.292c-.299.921-.901.921-1.199 0l-1.07-3.292a1 1 0 00-.951-.69h-3.462c-.969 0-1.371-.26-.951-.95l3.293-1.07a1 1 0 000-1.902l-3.293-1.07c-.41-.138-.55-.57-.5-.951h3.462a1 1 0 00.951-.95l1.07-3.292c.299-.921.901-.921 1.199 0z" />
                          //   </svg>
                          //   <span>{award.name}
                          //     {awardFilter === 'All' && <Badge className="ml-1 px-2 rounded-md" variant={award.type === "National" ? "secondary" : "default"} >
                          //       {award.type}
                          //     </Badge>}
                          //   </span>
                          // </li>
                        ))}
                      {/* </ul> */}
                    </div>
                  </CardContent>
                </Card>

                <Card id='book_meeting' style={{ overflow: "hidden" }}>
                  {/* <CardHeader>
                    <CardTitle>Book a meeting</CardTitle>
                  </CardHeader> */}
                  {/* <CardContent> */}
                  <CalendlyEmbedCard />
                  {/* </CardContent> */}
                </Card>
                {/* <Button className="w-full">
                  <Calendar className="mr-2 h-4 w-4" /> Book a Consultation
                </Button> */}
              </div>
            </div>
            <ScrollToTopButton />
          </main>
        </div>
      </div>
    </TooltipProvider>
  )
}