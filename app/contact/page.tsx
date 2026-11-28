import type { Metadata } from 'next'

import { ContactForm } from '../../components/forms/ContactForm'
import { Breadcrumbs } from '../../components/ui/Breadcrumbs'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Section } from '../../components/ui/Section'
import { pageMetadata } from '../../lib/seo'
import { contact } from '../../lib/tokens'

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us & Get a Quote | Shree Anand Caterers & Decorators',
  description:
    'Call, WhatsApp or send an enquiry to Shree Anand Caterers & Decorators in Noida for wedding planning, catering, décor and event management quotes.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact / Get a Quote' }]} />
      <main>
        <Section
          headingLevel={1}
          eyebrow="Contact us"
          title="Tell us about your event and we’ll help shape the plan"
          description="Share the basics and we’ll guide the next step with a response tailored to your celebration, venue and guest count."
        >
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-2xl text-[var(--color-near-black)]">Get in touch</h3>
                <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--color-burgundy)]/80">
                  <li>{contact.phone1Name}: <a href={`tel:${contact.phone1.replace(/\s+/g, '')}`} className="font-medium text-[var(--color-gold-dark)]">{contact.phone1}</a></li>
                  <li>{contact.phone2Name}: <a href={`tel:${contact.phone2.replace(/\s+/g, '')}`} className="font-medium text-[var(--color-gold-dark)]">{contact.phone2}</a></li>
                  <li>Email: <a href={`mailto:${contact.email}`} className="font-medium text-[var(--color-gold-dark)]">{contact.email}</a></li>
                  <li>Address: {contact.address.full}</li>
                  <li>
                    Follow us:{' '}
                    <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="font-medium text-[var(--color-gold-dark)]">Instagram</a>
                    {' · '}
                    <a href={contact.youtube} target="_blank" rel="noopener noreferrer" className="font-medium text-[var(--color-gold-dark)]">YouTube</a>
                    {' · '}
                    <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="font-medium text-[var(--color-gold-dark)]">Facebook</a>
                  </li>
                </ul>
              </Card>

              <Card className="p-6">
                <h3 className="text-2xl text-[var(--color-near-black)]">What happens next</h3>
                <p className="mt-4 text-sm leading-7 text-[var(--color-burgundy)]/80">
                  We will discuss your event requirements, date and venue details with you before finalising the planning approach.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent('Hello Shree Anand, I would like to plan an event.')}`} external>WhatsApp us</Button>
                </div>
              </Card>
            </div>

            <ContactForm />
          </div>
        </Section>
      </main>
    </>
  )
}
