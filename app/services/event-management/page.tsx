import type { Metadata } from 'next'
import Image from 'next/image'

import { Breadcrumbs } from '../../../components/ui/Breadcrumbs'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { FAQAccordion } from '../../../components/ui/FAQAccordion'
import { Section } from '../../../components/ui/Section'
import { JsonLd } from '../../../components/seo/JsonLd'
import { galleryItems } from '../../../lib/gallery-data'
import { faqSchema, serviceSchema } from '../../../lib/schema'
import { pageMetadata } from '../../../lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Corporate Event Management in Noida | Shree Anand',
  description:
    'Corporate event management in Noida for company events and launches, plus birthdays and family celebrations, by Shree Anand Caterers & Decorators since 1985.',
  path: '/services/event-management',
})

// Event types as listed in the client's brochure and company profile (Client info/, 27-11-2026).
const eventTypes = [
  'Corporate events',
  'Corporate lunch & dinner',
  'Weddings & ring ceremonies',
  'Birthday & kitty parties',
  'House warming',
  'Cocktail & farm house parties',
  'Get-togethers & hi-tea',
  'Day and night parties',
]

const themePhotos = galleryItems.filter((item) => item.category === 'Theme Décor')

const faqs = [
  {
    question: 'Do you manage both social and corporate events?',
    answer: 'Yes. The planning approach can be adjusted for the type of event, audience, venue and goals behind the celebration.',
  },
  {
    question: 'Can you support smaller private events as well?',
    answer: 'Yes. The level of planning and styling can be adapted to suit smaller guest counts and more personal events.',
  },
  {
    question: 'How do you handle event logistics?',
    answer: 'The team coordinates flow, timings, service moments and guest experience so the event feels smooth and organised throughout.',
  },
]

export default function EventManagementPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Event Management' }]} />
      <main>
        <Section
          headingLevel={1}
          eyebrow="Event Management"
          title="Corporate event management in Noida, with the same care as a wedding"
          description="From corporate lunches and theme celebrations to birthdays, kitty parties and house warmings, we handle the décor, catering and on-the-day running, so you can host. For a child's birthday party, that includes the décor, activities, invites and takeaways."
        >
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {eventTypes.map((item) => (
              <Card key={item} className="p-5">
                <p className="text-sm leading-7 text-[var(--color-burgundy)]/80">{item}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="What we manage"
          title="Operational coordination built around guest comfort and your event goals"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6">
              <h3 className="text-2xl text-[var(--color-near-black)]">Planning support</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--color-burgundy)]/80">
                <li>• Agenda and schedule planning</li>
                <li>• Venue and logistics coordination</li>
                <li>• Service flow and timing</li>
                <li>• Guest expectations and touchpoints</li>
              </ul>
            </Card>
            <Card className="p-6">
              <h3 className="text-2xl text-[var(--color-near-black)]">Execution support</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--color-burgundy)]/80">
                <li>• Setup and event-day direction</li>
                <li>• Guest comfort and hospitality oversight</li>
                <li>• Detail tracking across the day</li>
                <li>• Smooth issue resolution when needed</li>
              </ul>
            </Card>
          </div>
        </Section>

        <Section
          eyebrow="Theme décor"
          title="A tricolour theme celebration we styled"
          description="Saffron, white and green drapes, balloon pillars and themed seating for an outdoor celebration."
          className="pt-0"
        >
          <ul className="grid gap-5 sm:grid-cols-3">
            {themePhotos.map((photo) => (
              <li key={photo.id}>
                <Card className="overflow-hidden">
                  <div className="relative aspect-[4/3]">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                  </div>
                  <p className="p-4 text-sm text-[var(--color-near-black)]">{photo.title}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section eyebrow="FAQs" title="Questions clients often ask">
          <div className="mx-auto max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
          <JsonLd data={faqSchema(faqs)} />
          <JsonLd
            data={serviceSchema({
              name: 'Corporate Event Management in Noida',
              serviceType: 'Event management',
              description: 'Corporate event management in Noida for company events and launches, plus birthdays, anniversaries and family celebrations.',
              path: '/services/event-management',
            })}
          />
        </Section>

        <div className="container section-pad pt-0">
          <div className="rounded-[1.5rem] bg-[var(--color-burgundy)] p-8 text-[var(--color-white)]">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-gold-primary)]">Ready to plan yours?</p>
            <h3 className="mt-3 text-3xl text-[var(--color-white)]">Let’s build an event flow that feels organised, warm and memorable.</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact">Get a quote</Button>
              <Button href="/services" variant="secondary">Back to services</Button>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
