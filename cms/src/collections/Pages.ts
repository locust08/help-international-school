import type { CollectionConfig } from 'payload'
import { pageBlocks } from '../blocks'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'path', type: 'text', required: true },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'canonical', type: 'text' },
        { name: 'ogImage', type: 'upload', relationTo: 'media' },
        { name: 'robots', type: 'select', defaultValue: 'index, follow', options: ['index, follow', 'noindex, follow', 'noindex, nofollow'] },
      ],
    },
    {
      name: 'hero',
      type: 'group',
      fields: [
        { name: 'eyebrow', type: 'text' },
        { name: 'heading', type: 'text', required: true },
        { name: 'body', type: 'textarea' },
        { name: 'primaryCta', type: 'group', fields: [{ name: 'label', type: 'text' }, { name: 'href', type: 'text' }] },
        { name: 'secondaryCta', type: 'group', fields: [{ name: 'label', type: 'text' }, { name: 'href', type: 'text' }] },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'imageAlt', type: 'text' },
      ],
    },
    { name: 'sections', type: 'blocks', blocks: pageBlocks },
  ],
}
