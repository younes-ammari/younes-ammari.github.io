"use client";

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
                            unoptimized
                        />
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold">Younes AMMARI</h1>
                            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300">
                                Medical Doctor & Full Stack Developer
                            </p>
                        </div>
                    </div>

                    <div className="flex space-x-2 sm:space-x-4 flex-wrap justify-end">
                        <TooltipButton
                            icon={<Calendar className="h-5 w-5" />}
                            tooltipText="Book a meeting"
                            onClick={() => scrollToId("book_meeting")}
                        />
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
                            // variant="ghost"
                            size="icon"
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} // Toggle theme
                        >
                            {theme === 'dark' ? (
                                <Sun className="h-[1.2rem] w-[1.2rem]" />
                            ) : (
                                <Moon className="h-[1.2rem] w-[1.2rem]" />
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