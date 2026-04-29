import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'brandName', type: 'text', required: true },
    { name: 'shortName', type: 'text' },
    { name: 'tagline', type: 'text' },
    { name: 'productionUrl', type: 'text' },
    { name: 'cmsUrl', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'phone', type: 'text' },
    { name: 'whatsapp', type: 'text' },
    { name: 'address', type: 'textarea' },
    { name: 'officeHours', type: 'textarea' },
    {
      name: 'theme',
      type: 'group',
      fields: [
        { name: 'primary', type: 'text' },
        { name: 'secondary', type: 'text' },
        { name: 'accent', type: 'text' },
        { name: 'background', type: 'text' },
        { name: 'text', type: 'text' },
        { name: 'button', type: 'text' },
      ],
    },
  ],
}
