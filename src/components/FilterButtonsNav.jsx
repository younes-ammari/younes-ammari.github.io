import React, { useState } from "react";
import { Moon, Sun, Mail, Github, Linkedin, Calendar, ChevronRight, Eye, Code, PhoneCall, Check, AwardIcon, GraduationCap, X, List } from 'lucide-react'
import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"



export default function FilterButtonsNav({ filterButtons, activeFilter, setActiveFilter }) {

    const [open, setOpen] = useState(false)

    const openSheet = () => setOpen(true)
    const closeSheet = () => setOpen(false)
    return (
        <div className="flex items-center justify-center">
            {/* Filter buttons for larger screens */}
            <div className="hidden sm:flex space-x-2 sm:space-x-4 flex-wrap justify-center">
                {filterButtons.map((button) => (
                    <Button
                        key={button.id}
                        variant={activeFilter === button.id ? "default" : "outline"}
                        onClick={() => setActiveFilter(button.id)}
                        size="sm"
                    >
                        {button.label}
                    </Button>
                ))}
            </div>

            {/* Sheet Button for small screens */}
            <div className="flex sm:hidden w-full items-end justify-end" >
                <Button onClick={openSheet} variant="outline">
                    <List className="ml-1" />
                </Button>
            </div>
            <div className="flex sm:hidden">
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetContent side="bottom">
                        <SheetHeader>
                            <SheetTitle>Younes AMMARI</SheetTitle>
                        </SheetHeader>
                        {/* Suggested code may be subject to a license. Learn more: ~LicenseLog:2395835826. */}
                        <SheetDescription className="text-center">
                            Medical Doctor & Full Stack Developer
                        </SheetDescription>
                        <div className="grid gap-4 py-4 overflow-y-scroll flex-1" >
                            {filterButtons.map((button) => (
                                <Button
                                    key={button.id}
                                    variant={activeFilter === button.id ? "default" : "outline"}
                                    onClick={() => { setActiveFilter(button.id); setOpen(false) }}
                                    size="sm"
                                >
                                    {button.label}
                                </Button>
                            ))}
                        </div>
                        <SheetFooter>
                            <SheetClose asChild>
                                <Button onClick={closeSheet} variant="outline">Close</Button>
                            </SheetClose>
                        </SheetFooter>
                    </SheetContent>
                </Sheet>
            </div>
        </div>
    );
}