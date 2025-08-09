// create payload for experience collection
import type { CollectionConfig } from 'payload'

const products: CollectionConfig = ({
    slug: 'products',
    fields: [
        {
            name: 'title',
            label: 'Product Title',
            type: 'text',
            required: true,
        },
        {
            name: 'description',
            label: 'Product Description',
            type: 'text',
        },
        // link
        {
            name: 'link',
            label: 'Link',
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
            label: 'Product Image',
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

export default products;