// create payload for experience collection
import type { CollectionConfig } from 'payload'

const projects: CollectionConfig = ({
    slug: 'projects',
    fields: [
        {
            name: 'title',
            label: 'Project Title',
            type: 'text',
            required: true,
        },
        {
            name: 'description',
            label: 'Project Description',
            type: 'text',
        },
        // demo link
        {
            name: 'demoLink',
            label: 'Demo Link',
            type: 'text',
        },
        // repository link
        {
            name: 'repositoryLink',
            label: 'Repository Link',
            type: 'text',
        },
        // category
        {
            name: 'category',
            label: 'Category',
            type: 'select',
            options: [
                { label: 'Web', value: 'web' },
                { label: 'Mobile', value: 'mobile' },
                { label: 'Desktop', value: 'desktop' },
                { label: 'Other', value: 'other' },
            ],
        },
        // image
        {
            name: 'image',
            label: 'Project Image',
            type: 'text',
        },
        // {
        //     name: 'featuredImage',
        //     label: 'Featured Image',
        //     type: 'upload',
        //     relationTo: 'media',
        // },
    ],
});

export default projects;