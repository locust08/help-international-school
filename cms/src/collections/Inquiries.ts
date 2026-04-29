import type { CollectionConfig } from 'payload'

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'phone', 'sourcePage', 'createdAt'],
  },
  access: {
    create: () => true,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeValidate: [
      async ({ data }) => {
        if (!process.env.TURNSTILE_SECRET_KEY) {
          return { ...data, turnstileStatus: 'not-configured' }
        }

        const token = data?.cfTurnstileResponse
        const verification = (await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
          method: 'POST',
          body: new URLSearchParams({
            secret: process.env.TURNSTILE_SECRET_KEY,
            response: token || '',
          }),
        }).then((response) => response.json())) as { success?: boolean }

        if (!verification.success) throw new Error('Spam protection failed')
        return { ...data, turnstileStatus: 'passed' }
      },
    ],
    afterChange: [
      async ({ doc, operation }) => {
        if (operation !== 'create' || !process.env.RESEND_API_KEY) return

        const recipients = ['ava@locus-t.com.my', process.env.DEFAULT_INQUIRY_RECIPIENT || 'enquiry@kl.his.edu.my']
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM || 'HIS Website <onboarding@resend.dev>',
            to: [...new Set(recipients)],
            subject: `New HIS inquiry from ${doc.name}`,
            text: `Name: ${doc.name}\nEmail: ${doc.email}\nPhone: ${doc.phone || ''}\nSource: ${doc.sourcePage || ''}\n\n${doc.message}`,
          }),
        })
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'message', type: 'textarea', required: true },
    { name: 'sourcePage', type: 'text' },
    { name: 'utm_source', type: 'text' },
    { name: 'utm_medium', type: 'text' },
    { name: 'utm_campaign', type: 'text' },
    { name: 'utm_term', type: 'text' },
    { name: 'utm_content', type: 'text' },
    { name: 'gclid', type: 'text' },
    { name: 'gbraid', type: 'text' },
    { name: 'wbraid', type: 'text' },
    { name: 'fbclid', type: 'text' },
    { name: 'msclkid', type: 'text' },
    { name: 'ttclid', type: 'text' },
    { name: 'cfTurnstileResponse', type: 'text', admin: { hidden: true } },
    { name: 'turnstileStatus', type: 'text' },
  ],
}
