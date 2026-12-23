import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import React from 'react'
import EducationItem from './item'
import { Education } from '@/types/content'

export default function EducationSection({
    educations
}: {
    educations: Education[]
}) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3">
                    {educations.map((education, index) => (
                        <EducationItem key={index}
                            item={education}
                        />
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
