// create payload for tools collection
import type { CollectionConfig } from 'payload'

const tools: CollectionConfig = ({
    slug: 'tools',
    fields: [
        {
            name: 'name',
            type: 'text',
            required: true,
            unique: true,
        },
    ],
});

export default tools;