import type { GlobalConfig } from 'payload'

import { isAdminOrEditor } from '@/access/isAdminOrEditor'
import { anyone } from '@/access/anyone'

import { revalidateSiteSettings } from './hooks/revalidateSiteSettings'

export const SiteSettings: GlobalConfig = {
    slug: 'site-settings',
    label: 'Site Settings',

    access: {
        read: anyone,
        update: isAdminOrEditor,
    },

    fields: [
        {
            name: 'siteName',
            type: 'text',
            required: true,
            defaultValue: 'Mulier Care',
            admin: {
                description: 'The organization name displayed across the website.',
            },
        },
        {
            name: 'logo',
            type: 'upload',
            relationTo: 'media',
            required: true,
            admin: {
                description: 'The shared logo used in the header and footer. SVG file type HIGHLY RECOMMENDED.',
            },
        },
        {
            name: 'adminLogo',
            label: 'Admin logo',
            type: 'upload',
            relationTo: 'media',
            filterOptions: {
                mimeType: {
                in: ['image/png', 'image/webp', 'image/svg+xml'],
                },
            },
            admin: {
                description:
                'Upload a PNG, SVG, or webp logo for the dashboard and login screen. If empty, the website logo is used.',
            },
            },
            {
            name: 'favicon',
            label: 'Browser tab icon',
            type: 'upload',
            relationTo: 'media',
            filterOptions: {
                mimeType: {
                equals: 'image/png',
                },
            },
            admin: {
                description:
                'Upload a square PNG, ideally 64 × 64 pixels. Use a simple symbol without small text. MUST BE A PNG.',
            },
        },
        {
            name: 'contactEmail',
            type: 'email',
            label: 'Contact Email',
            admin: {
                description: 'The public contact email displayed on the website.',
            },
        },
        {
            name: 'contactPhone',
            type: 'text',
            label: 'Contact Phone',
            admin: {
                description:
                'The public phone number. Include the formatting you want displayed.',
            },
        },
        {
            name: 'contactHours',
            type: 'array',
            label: 'Office / Contact Hours',
            labels: {
                singular: 'Hours Row',
                plural: 'Hours Rows',
            },
            admin: {
                description:
                    'Optional public office or contact hours. Add a row for each day or group of days, and drag to reorder. These are not clinic or appointment availability hours.',
            },
            fields: [
                {
                    type: 'row',
                    fields: [
                        {
                            name: 'days',
                            type: 'text',
                            required: true,
                            label: 'Days',
                            admin: {
                                width: '50%',
                                placeholder: 'Monday–Thursday',
                            },
                        },
                        {
                            name: 'hours',
                            type: 'text',
                            required: true,
                            label: 'Hours',
                            admin: {
                                width: '50%',
                                placeholder: '9 AM–4 PM, Closed, or By appointment',
                            },
                        },
                    ],
                },
            ],
        },
        {
            name: 'contactHoursNote',
            type: 'text',
            label: 'Hours Note',
            admin: {
                description:
                    'Optional clarification shown with your hours, such as "By appointment only" or "Closed on public holidays".',
            },
        },
        {
            name: 'socialLinks',
            type: 'array',
            label: 'Social Links',
            labels: {
                singular: 'Social Link',
                plural: 'Social Links',
            },
            admin: {
                description: 'Add and reorder the social profiles displayed on the site.',
            },
            fields: [
                {
                name: 'platform',
                type: 'select',
                required: true,
                options: [
                    { label: 'Facebook', value: 'facebook' },
                    { label: 'Instagram', value: 'instagram' },
                    { label: 'LinkedIn', value: 'linkedin' },
                    { label: 'YouTube', value: 'youtube' },
                    { label: 'TikTok', value: 'tiktok' },
                    { label: 'X', value: 'x' },
                    { label: 'Other', value: 'other' },
                ],
                },
                {
                name: 'label',
                type: 'text',
                required: true,
                admin: {
                    description:
                    'A readable name, such as “Mulier Care on Instagram”. Also used for accessibility when displaying an icon.',
                },
                },
                {
                name: 'url',
                type: 'text',
                label: 'Profile URL',
                required: true,
                validate: (value: string | null | undefined) => {
                    if (!value) return 'Enter a social profile URL.'

                    try {
                    const url = new URL(value)

                    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
                        return 'Use a full URL beginning with https:// or http://.'
                    }

                    return true
                    } catch {
                    return 'Enter a valid URL, such as https://instagram.com/example.'
                    }
                },
                },
            ],
        },
        {
            name: 'legalStatement',
            label: 'Legal statement',
            type: 'textarea',
            admin: {
                description:
                    'Optional legal statement shown at the bottom of the footer, such as your nonprofit status and EIN. Leave empty to hide it.',
            },
        },
    ],

    hooks: {
        afterChange: [revalidateSiteSettings],
    },
}