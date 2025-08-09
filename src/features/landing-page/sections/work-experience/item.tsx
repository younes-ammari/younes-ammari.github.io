import { Badge } from '@/components/ui/badge'
import { makePeriod } from '@/lib/utils'
import { RichText } from '@payloadcms/richtext-lexical/react'

// import { Job } from '@/data/workExperience'
import { BriefcaseBusiness } from 'lucide-react'
import { Experience } from 'payload-types'
import React from 'react'

type WorkExperienceItemProp = {
    job: Experience
    isLatest?: boolean
}

export default function WorkExperienceItem({
    job,
    isLatest
}: WorkExperienceItemProp) {
    return (
        <div key={job.id} className="mb-10 ml-6">

            <span className="absolute flex items-center p-1 justify-center w-6 h-6 rounded-full -left-3 ring-2 ring-indigo-400 bg-indigo-200 dark:ring-indigo-600 dark:bg-indigo-800">
                <BriefcaseBusiness className="text-indigo-600 dark:text-indigo-300" />
            </span>
            {/* <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-2 ring-white dark:ring-gray-900 dark:bg-blue-900">
                <svg aria-hidden="true" className="w-3 h-3 text-blue-800 dark:text-blue-300" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path>
                </svg>
            </span> */}
            <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900 dark:text-white">
                {job.title} at {job.company}
                {isLatest &&
                    <Badge className="ml-2 rounded-md">Latest</Badge>
                }
            </h3>
            <time className="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">{makePeriod(job.startDate, job.endDate)}</time>
            {/* <p className="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">{job.description}</p> */}
            {job.description && <RichText data={job.description} className='mb-4 text-base text-gray-500 dark:text-gray-400'/>}
        </div>
    )
}

