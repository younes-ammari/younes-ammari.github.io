import { makePeriod } from '@/lib/utils'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { GraduationCap } from 'lucide-react'
import { Education } from 'payload-types'
import React from 'react'

type EducationItemProps = {
    item: Education
}

export default function EducationItem({
    item
}: EducationItemProps) {
    return (
        <div className="mb-10 ml-6">
            <span className="absolute flex items-center p-1 justify-center w-6 h-6 rounded-full -left-3 ring-2 ring-orange-400 bg-orange-200 dark:ring-orange-500 dark:bg-orange-400">
                <GraduationCap className="text-orange-600 dark:text-orange-100" />
            </span>
            {/* <span className="p-1 absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-2 ring-white dark:ring-gray-900 dark:bg-blue-900">
                <GraduationCap />
            </span> */}
            <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900 dark:text-white">
                {item.degree} at {item.university}
            </h3>
            <time className="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">{makePeriod(item.startDate, item.endDate)}</time>
            {item.description && <RichText data={item.description} className='mb-4 text-base text-gray-500 dark:text-gray-400' />}

        </div>
    )
}
