import React from 'react'
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { Button } from './ui/button';

type TooltipButtonProps = {
    icon: React.ReactNode;
    tooltipText: string;
    onClick?: () => void;
}

export default function TooltipButton({ icon, tooltipText, onClick }: TooltipButtonProps) {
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
}
