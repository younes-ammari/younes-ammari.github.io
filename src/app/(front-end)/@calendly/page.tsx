import React from 'react'
import RenderCalendly from './render-calendly';
import payload from '@/app/(payload)/local-api';

export default async function CalendlyPage() {

    const links = await payload.findGlobal({
        slug: 'links',
        depth: 0,
    });

    return (
        <RenderCalendly url={links.calendly ?? ""}/>
    )
}
