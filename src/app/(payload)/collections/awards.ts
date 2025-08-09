// create payload for awards collection
import type { CollectionConfig } from 'payload'

const awards: CollectionConfig = ({
    slug: 'awards',
    fields: [
        {
            name: 'name',
            type: 'text',
            required: true,
            unique: true,
        },
        {
            name: 'level',
            type: 'select',
            options: [
                { label: 'National', value: 'national' },
                { label: 'International', value: 'international' },
            ],
            required: true,
            defaultValue: 'national',
        }
    ],
});

export default awards;