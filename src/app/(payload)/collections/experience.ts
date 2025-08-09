// create payload for experience collection
import type { CollectionConfig } from 'payload'

const experiences: CollectionConfig = ({
    slug: 'experiences',
    fields: [
        {
            name: 'title',
            label: 'Job Title',
            type: 'text',
            required: true,
        },
        {
            name: 'company',
            label: 'Company Name',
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
        {
            name: 'skills',
            label: 'Skills Used',
            type: 'relationship',
            relationTo: 'skills',
            hasMany: true,
        },
    ],
});

export default experiences;