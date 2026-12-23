
import React from 'react'
import WorkExperienceItem from './item'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Experience } from '@/types/content'


export default function WorkExperience({
    experiences
}: {
    experiences: Experience[]
}) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Work Experience</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3">
                    {experiences.map((job, index) => (
                        <WorkExperienceItem
                            key={index}
                            job={job}
                            isLatest={index == 0}
                        />
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
