import React from 'react'
import WorkExperienceItem from './item'
import { workExperience } from '@/data/workExperience'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function WorkExperience() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Work Experience</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3">
                    {workExperience.map((job, index) => (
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
