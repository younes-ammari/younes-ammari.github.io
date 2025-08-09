import { GlobalConfig } from 'payload'

const links: GlobalConfig = {
    slug: 'links',
    fields: [
        {
            name: "calendly",
            label: 'Calendly Link',
            type: 'text',
        },
        {
            name: 'github',
            label: 'GitHub Profile',
            type: 'text',
        },
        {
            name: 'linkedin',
            label: 'LinkedIn Profile',
            type: 'text',
        },
        {
            name: 'X',
            label: 'X Profile',
            type: 'text',
        },
    ],
}


export default links;