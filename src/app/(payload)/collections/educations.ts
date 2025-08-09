// create payload for educations collection
import type { CollectionConfig } from 'payload'

const educations: CollectionConfig = ({
    slug: 'educations',
    fields: [
        {
            name: 'degree',
            label: 'Degree Title',
            type: 'text',
            required: true,
        },
        {
            name: 'university',
            label: 'University Name',
            type: 'text',
        },
        {
            name: 'place',
            label: 'Location',
            type: 'text',
        },
        {
            name: 'startDate',
            label: 'Start Date',
            type: 'date',
            required: true,
        },
        {
            name: 'endDate',
            label: 'End Date',
            type: 'date',
        },
        {
            name: 'description',
            label: 'Job Description',
            type: 'richText',
        },
    ],
});

export default educations;