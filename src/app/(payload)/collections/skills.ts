// create payload for skills collection
import type { CollectionConfig } from 'payload'

const skills: CollectionConfig = ({
    slug: 'skills',
    fields: [
        {
            name: 'name',
            type: 'text',
            required: true,
            unique: true,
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

export default skills;