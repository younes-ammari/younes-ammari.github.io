import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import React from 'react'

export default function AboutMe() {
    return (
        <Card className='bg-red-400'>
            <CardHeader>
                <CardTitle>About Me</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-gray-600 dark:text-gray-300">
                    As a medical doctor with a passion for technology, I bridge the gap between healthcare and software development. My unique background allows me to create innovative solutions that address real-world medical challenges, improving patient care and streamlining healthcare processes.
                </p>
            </CardContent>
        </Card>
    )
}
