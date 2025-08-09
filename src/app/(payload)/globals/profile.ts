import { GlobalConfig } from 'payload'

const profile: GlobalConfig = {
    slug: 'profile',
    fields: [
        {
            name: 'full-name',
            label: 'Full Name',
            type: 'text',
            required: true,
        },
        {
            name: 'title',
            label: 'Title',
            type: 'text',
        },
        {
            name: 'email',
            label: 'Email Address',
            type: 'email',
        },
        {
            name: 'phone',
            label: 'Phone Number',
            type: 'text',
        },
        {
            name: 'location',
            label: 'Location',
            type: 'text',
        },
        {
            name: 'bio',
            label: 'Short Bio',
            type: 'textarea',
        },
        {
            name: 'cv',
            label: 'CV Url',
            type: 'text',
        },
        // {
        //     name: 'avatar',
        //     label: 'Profile Picture',
        //     type: 'upload',
        //     relationTo: '', // Assuming you have a media collection for uploads
        // },
    ],
}


export default profile;