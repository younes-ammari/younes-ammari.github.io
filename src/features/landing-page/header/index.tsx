'use client'
import { createContext } from "react";
export const UserContext = createContext({ user: null, username: null });

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Mail, Github, Linkedin, Calendar, X } from "lucide-react";
import TooltipButton from "@/components/tooltip-button";
import { profileImage, urls } from "@/data/general";
import { useTheme } from "next-themes"; // Import useTheme from next-themes

export default function Header() {
    const { theme, setTheme } = useTheme(); // Get theme and setTheme from useTheme


    const scrollToId = (id: string) => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <header className="bg-background">
            <div className="max-w-6xl mx-auto px-4 py-6">
                <div className="flex flex-col sm:flex-row items-center justify-between mb-6 space-y-4 sm:space-y-0">
                    <div className="flex items-center flex-wrap justify-center sm:justify-start text-center sm:text-left">
                        <Image
                            src={profileImage}
                            alt="Profile"
                            width={80}
                            height={80}
                            className="h-[8rem] w-[8rem] rounded-full mr-4"
                        />
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold">Younes AMMARI</h1>
                            <p className="text-lg sm:text-xl text-accent-foreground">
                                Medical Doctor & Full Stack Developer
                            </p>
                        </div>
                    </div>

                    <div className="flex mt-2 sm:mt-0 space-x-4 flex-wrap justify-end">
                        <TooltipButton
                            icon={<Calendar className="size-6 md:size-5 " />}
                            tooltipText="Book a meeting"
                            onClick={() => scrollToId("book_meeting")}
                        />
                        <TooltipButton
                            icon={<Mail className="size-6 md:size-5 " />}
                            tooltipText="Send Email"
                            onClick={() => window.open(urls.email, "_blank")}
                        />
                        <TooltipButton
                            icon={<Github className="size-6 md:size-5 " />}
                            tooltipText="Visit GitHub"
                            onClick={() => window.open(urls.github, "_blank")}
                        />
                        <TooltipButton
                            icon={<X className="size-6 md:size-5 " />}
                            tooltipText="Connect on X"
                            onClick={() => window.open(urls.x, "_blank")}
                        />
                        <TooltipButton
                            icon={<Linkedin className="size-6 md:size-5 " />}
                            tooltipText="Connect on LinkedIn"
                            onClick={() => window.open(urls.linkedIn, "_blank")}
                        />
                        <TooltipButton
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" className="size-6 md:size-5 " viewBox="0 0 24 24" fill="currentColor" version="1.1" id="Layer_1" viewBox="0 0 308 308" xmlSpace="preserve">
                                    <g id="XMLID_468_">
                                        <path id="XMLID_469_" d="M227.904,176.981c-0.6-0.288-23.054-11.345-27.044-12.781c-1.629-0.585-3.374-1.156-5.23-1.156   c-3.032,0-5.579,1.511-7.563,4.479c-2.243,3.334-9.033,11.271-11.131,13.642c-0.274,0.313-0.648,0.687-0.872,0.687   c-0.201,0-3.676-1.431-4.728-1.888c-24.087-10.463-42.37-35.624-44.877-39.867c-0.358-0.61-0.373-0.887-0.376-0.887   c0.088-0.323,0.898-1.135,1.316-1.554c1.223-1.21,2.548-2.805,3.83-4.348c0.607-0.731,1.215-1.463,1.812-2.153   c1.86-2.164,2.688-3.844,3.648-5.79l0.503-1.011c2.344-4.657,0.342-8.587-0.305-9.856c-0.531-1.062-10.012-23.944-11.02-26.348   c-2.424-5.801-5.627-8.502-10.078-8.502c-0.413,0,0,0-1.732,0.073c-2.109,0.089-13.594,1.601-18.672,4.802   c-5.385,3.395-14.495,14.217-14.495,33.249c0,17.129,10.87,33.302,15.537,39.453c0.116,0.155,0.329,0.47,0.638,0.922   c17.873,26.102,40.154,45.446,62.741,54.469c21.745,8.686,32.042,9.69,37.896,9.69c0.001,0,0.001,0,0.001,0   c2.46,0,4.429-0.193,6.166-0.364l1.102-0.105c7.512-0.666,24.02-9.22,27.775-19.655c2.958-8.219,3.738-17.199,1.77-20.458   C233.168,179.508,230.845,178.393,227.904,176.981z" />
                                        <path id="XMLID_470_" d="M156.734,0C73.318,0,5.454,67.354,5.454,150.143c0,26.777,7.166,52.988,20.741,75.928L0.212,302.716   c-0.484,1.429-0.124,3.009,0.933,4.085C1.908,307.58,2.943,308,4,308c0.405,0,0.813-0.061,1.211-0.188l79.92-25.396   c21.87,11.685,46.588,17.853,71.604,17.853C240.143,300.27,308,232.923,308,150.143C308,67.354,240.143,0,156.734,0z    M156.734,268.994c-23.539,0-46.338-6.797-65.936-19.657c-0.659-0.433-1.424-0.655-2.194-0.655c-0.407,0-0.815,0.062-1.212,0.188   l-40.035,12.726l12.924-38.129c0.418-1.234,0.209-2.595-0.561-3.647c-14.924-20.392-22.813-44.485-22.813-69.677   c0-65.543,53.754-118.867,119.826-118.867c66.064,0,119.812,53.324,119.812,118.867   C276.546,215.678,222.799,268.994,156.734,268.994z" />
                                    </g>
                                </svg>
                            }
                            tooltipText="Send a WhatsApp message"
                            onClick={() => window.open(`https://api.whatsapp.com/send?phone=${urls.phone}`, "_blank")}
                        />
                        <Button
                            variant="ghost"
                            size="icon"
                            className="cursor-pointer"
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} // Toggle theme
                        >
                            {(
                                // Ensure icons render only after mount
                                theme === 'dark' ? (
                                    <Sun className="size-6 md:size-5" />
                                ) : (
                                    <Moon className="size-6 md:size-5" />
                                )
                            )}
                        </Button>
                    </div>
                </div>
                {/* <FilterNav
          filterButtons={filterButtons}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        /> */}
            </div>
        </header>
    );
}