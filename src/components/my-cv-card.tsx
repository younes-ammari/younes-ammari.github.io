import React from 'react'
import { Card } from './ui/card'
import { FileUser } from 'lucide-react'
import payload from '@/app/(payload)/local-api';

// cv card button
export default async function MyCVCard() {

    const profile = await payload.findGlobal({
        slug: 'profile',
        depth: 0,
    });
    if (!profile.cv) return null;
    return (
        <a href={profile.cv} target='_blank' rel='noreferrer'>
            <Card className='p-4 mb-4 flex hover:bg-primary hover:text-primary-foreground items-center justify-start flex-row space-x-2'>
                <FileUser className='size-8' />
                <div>
                    <p className='text-sm'>You wanna know more about me!</p>
                    <h1 className='text-lg font-semibold'>See My CV</h1>
                </div>
            </Card>
        </a>
    )
}
