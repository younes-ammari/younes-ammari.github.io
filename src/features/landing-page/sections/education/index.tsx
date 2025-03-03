import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { educations } from '@/data/educations'
import { GraduationCap } from 'lucide-react'
import React from 'react'

export default function EducationSection() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Education</CardTitle>

            </CardHeader>
            <CardContent>
                <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3">
                    {educations.map((education, index) => (
                        <div key={index} className="mb-10 ml-6">
                            <span className="p-1 absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-2 ring-white dark:ring-gray-900 dark:bg-blue-900">
                                <GraduationCap />
                            </span>
                            <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900 dark:text-white">
                                {education.title} at {education.institution}
                            </h3>
                            <time className="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">{education.period}</time>
                            <p className="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">{education.description}</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
