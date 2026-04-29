import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../payload.config'
import { navigation, pages, siteSettings } from '../../../src/data/site'

const payload = await getPayload({ config })

await payload.updateGlobal({
  slug: 'site-settings',
  data: siteSettings,
})

await payload.updateGlobal({
  slug: 'header-footer',
  data: {
    navigation,
    footerColumns: [
      { heading: 'Navigation', links: navigation.map((item) => ({ label: item.title, href: item.href })) },
      { heading: 'Admissions', links: [{ label: 'How to apply', href: '/admissions' }, { label: 'FAQ', href: '/faq' }, { label: 'WhatsApp', href: siteSettings.whatsapp }] },
      { heading: 'Contact', links: [{ label: siteSettings.phone, href: 'tel:+60378097000' }, { label: siteSettings.email, href: `mailto:${siteSettings.email}` }] },
    ],
  },
})

await payload.updateGlobal({
  slug: 'cta',
  data: {
    heading: 'Ready to learn more about HIS?',
    body: 'Speak with the admissions team about year group availability, placement assessment, fees, and campus visits.',
    label: 'Contact admissions',
    href: '/contact',
  },
})

for (const page of pages) {
  const existing = await payload.find({
    collection: 'pages',
    where: { slug: { equals: page.slug } },
    limit: 1,
  })

  const data: any = {
    title: page.title,
    slug: page.slug,
    path: page.path,
    seo: {
      title: page.title,
      description: page.description,
      canonical: `${siteSettings.productionUrl}${page.path === '/' ? '' : page.path}`,
      robots: page.indexed ? 'index, follow' : 'noindex, follow',
    },
    hero: { ...page.hero, image: undefined },
    sections: page.sections?.map((section: any) => {
      if (section.type === 'text') return { blockType: 'textImage', ...section, image: undefined }
      if (section.type === 'features') return { blockType: 'serviceCards', ...section, items: section.items?.map((item: any) => ({ ...item, image: undefined })) }
      if (section.type === 'programs') return { blockType: 'serviceCards', ...section, items: [] }
      if (section.type === 'stats') return { blockType: 'stats', ...section }
      if (section.type === 'logos') return { blockType: 'logoGrid', ...section, logos: [] }
      if (section.type === 'faq') return { blockType: 'faq', ...section }
      if (section.type === 'cta') return { blockType: 'ctaBand', ...section, label: section.cta?.label, href: section.cta?.href }
      return { blockType: 'textImage', heading: 'Review block', body: JSON.stringify(section) }
    }),
  }

  if (existing.docs[0]) {
    await payload.update({ collection: 'pages', id: existing.docs[0].id, data })
  } else {
    await payload.create({ collection: 'pages', data })
  }
}

const redirects: any[] = [
  { from: '/admission-fee/', to: '/admissions', statusCode: '301' },
  { from: '/how-to-apply/', to: '/admissions', statusCode: '301' },
  { from: '/preschool/', to: '/curriculum', statusCode: '301' },
  { from: '/primary/', to: '/curriculum', statusCode: '301' },
  { from: '/secondary/', to: '/curriculum', statusCode: '301' },
  { from: '/a-level/', to: '/curriculum', statusCode: '301' },
]

for (const redirect of redirects) {
  const existing = await payload.find({ collection: 'redirects', where: { from: { equals: redirect.from } }, limit: 1 })
  if (existing.docs[0]) {
    await payload.update({ collection: 'redirects', id: existing.docs[0].id, data: redirect })
  } else {
    await payload.create({ collection: 'redirects', data: redirect })
  }
}

console.log(`Seeded ${pages.length} pages, ${redirects.length} redirects, and site globals.`)
process.exit(0)
