import { Education } from '@/data/educations'
import { GraduationCap } from 'lucide-react'
import React from 'react'

type EducationItemProps = {
    item: Education
}

export default function EducationItem({
    item
}: EducationItemProps) {
    return (
        <div className="mb-10 ml-6">
            <span className="p-1 absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-2 ring-white dark:ring-gray-900 dark:bg-blue-900">
                <GraduationCap />
            </span>
            <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900 dark:text-white">
                {item.title} at {item.institution}
            </h3>
            <time className="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">{item.period}</time>
            <p className="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">{item.description}</p>
        </div>
    )
}
