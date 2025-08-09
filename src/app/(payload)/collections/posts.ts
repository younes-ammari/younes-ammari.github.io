// create payload for experience collection
import type { CollectionConfig } from 'payload'

const posts: CollectionConfig = ({
    slug: 'posts',
    fields: [
        {
            name: 'title',
            label: 'Post Title',
            type: 'text',
            required: true,
        },
        {
            name: 'description',
            label: 'Post Description',
            type: 'text',
        },
        {
            name: 'author',
            label: 'Author',
            type: 'relationship',
            relationTo: 'users',
        },
        {
            name: 'publishedDate',
            label: 'Published Date',
            type: 'date',
            required: true,
            defaultValue: () => new Date(),
        },
        {
            name: 'content',
            label: 'Post Content',
            type: 'richText',
        },
        {
            name: 'image',
            label: 'Post Image',
            type: 'text',
        },
    ],
});

export default posts;