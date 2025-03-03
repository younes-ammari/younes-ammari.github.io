"use client";

import CalendlyEmbed from '@/components/CalendlyEmbed';
import { Card } from '@/components/ui/card';
import { useTheme } from 'next-themes'
import React, { useCallback, useEffect, useState } from 'react'

export default function CalendlyPage() {
    // calendly url
    const { theme } = useTheme()
    const darkMode = theme == "dark"
    const [, setCalendlyUrl] = useState('https://calendly.com/dev-younes-ammari/30min?hide_gdpr_banner=1&primary_color=000000')

    useEffect(() => {
        const newUrl = `https://calendly.com/dev-younes-ammari/30min?hide_gdpr_banner=1&primary_color=000000${darkMode ? "&background_color=000000&text_color=FFFFFF" : ""}`
        setCalendlyUrl(newUrl)
    }, [darkMode])


    const CalendlyEmbedCard = useCallback(() => {
        return (
            <CalendlyEmbed url={`https://calendly.com/dev-younes-ammari/30min?hide_gdpr_banner=1${darkMode ? "&primary_color=FFFFFF&background_color=030712&text_color=FFFFFF" : "&primary_color=000000"}`} />
        )
    }, [darkMode])

    return (
        <Card id='book_meeting' className='overflow-hidden p-0'>
            <CalendlyEmbedCard />
        </Card>
    )
}
