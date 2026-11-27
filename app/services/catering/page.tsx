import type { Metadata } from 'next'

import { Breadcrumbs } from '../../../components/ui/Breadcrumbs'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { FAQAccordion } from '../../../components/ui/FAQAccordion'
import { Section } from '../../../components/ui/Section'
import { JsonLd } from '../../../components/seo/JsonLd'
import { faqSchema, serviceSchema } from '../../../lib/schema'
import { pageMetadata } from '../../../lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Wedding Caterers in Noida | Shree Anand Caterers & Decorators',
  description:
    'Wedding caterers in Noida since 1985: Shree Anand plans the menu and service flow around your guests, venue and event style. Share your guest count for a quote.',
  path: '/services/catering',
})

const faqs = [
  {
    question: 'Can the catering service be tailored to my event style?',
    answer: 'Yes. The setup and serving format can be aligned with your event scale, guest count and celebration style once the final requirements are confirmed.',
  },
  {
    question: 'Can I request a quote for a custom menu?',
    answer: 'Yes. Share your requirements through the enquiry form, and the team can review your guest count, venue and event format for a tailored response.',
  },
]

export default function CateringPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Catering' }]} />
      <main>
        <Section
          headingLevel={1}
          eyebrow="Catering"
          title="Wedding caterers in Noida, planned around your guests"
          description="The catering experience should feel generous, comfortable and polished from the first welcome to the final course."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6">
              <h3 className="text-2xl text-[var(--color-near-black)]">Hospitality flow</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--color-burgundy)]/80">
                <li>• Guest comfort and food pacing</li>
                <li>• Reception and service coordination</li>
                <li>• Setup flow suited to the venue</li>
                <li>• Styling that complements the event theme</li>
              </ul>
            </Card>
            <Card className="p-6">
              <h3 className="text-2xl text-[var(--color-near-black)]">Planned around your event</h3>
              <p className="mt-4 text-sm leading-7 text-[var(--color-burgundy)]/80">
                The final catering experience should suit the event structure, venue flow and the way your guests will move through the celebration. Share your guest count, venue and event format, and the team will shape the menu and service plan with you.
              </p>
            </Card>
          </div>
        </Section>

        <Section eyebrow="FAQs" title="Questions guests ask before booking catering">
          <div className="mx-auto max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
          <JsonLd data={faqSchema(faqs)} />
          <JsonLd
            data={serviceSchema({
              name: 'Wedding Catering in Noida',
              serviceType: 'Wedding catering',
              description: 'Wedding and event catering in Noida with menu planning and service flow built around your guests, venue and event style.',
              path: '/services/catering',
            })}
          />
        </Section>

        <div className="container section-pad pt-0">
          <div className="rounded-[1.5rem] bg-[var(--color-burgundy)] p-8 text-[var(--color-white)]">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-gold-primary)]">Need a tailored plan?</p>
            <h3 className="mt-3 text-3xl text-[var(--color-white)]">Share your guest list, event style and service requirements.</h3>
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
