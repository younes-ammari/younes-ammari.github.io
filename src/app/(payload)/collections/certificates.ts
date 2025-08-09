// create payload for certificates collection
import type { CollectionConfig } from 'payload'

const certificates: CollectionConfig = ({
    slug: 'certificates',
    fields: [
        {
            name: 'name',
            type: 'text',
            required: true,
        },
        {
            name: 'provider',
            type: 'text',
        },
        {
            name: 'type',
            type: 'select',
            options: [
                { label: 'Technical', value: 'technical' },
                { label: 'Clinical', value: 'clinical' },
                { label: 'Soft', value: 'soft' },
            ],
            required: true,
            defaultValue: 'technical',
        }
    ],
});

export default certificates;