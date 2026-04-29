import type { GlobalConfig } from 'payload'

export const CTA: GlobalConfig = {
  slug: 'cta',
  access: {
    read: () => true,
  },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'textarea' },
    { name: 'label', type: 'text' },
    { name: 'href', type: 'text' },
  ],
}
