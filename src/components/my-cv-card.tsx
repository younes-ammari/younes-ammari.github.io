import React from 'react'
import { Card } from './ui/card'
import { FileUser } from 'lucide-react'
import getContent from '@/data/content'

// cv card button
export default function MyCVCard() {
    const { profile } = getContent();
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
