import type { Metadata } from 'next'
import Link from 'next/link'

import { Breadcrumbs } from '../../../components/ui/Breadcrumbs'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { FAQAccordion } from '../../../components/ui/FAQAccordion'
import { Section } from '../../../components/ui/Section'
import { JsonLd } from '../../../components/seo/JsonLd'
import { faqSchema, serviceSchema } from '../../../lib/schema'
import { pageMetadata } from '../../../lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Wedding Planning Services | Shree Anand Caterers & Decorators',
  description:
    'End-to-end wedding planning by Shree Anand: venue coordination, décor direction, catering, guest flow and on-day management, so your family can enjoy the day.',
  path: '/services/wedding-planning',
})

const planningSteps = [
  {
    title: 'Consultation & vision',
    text: 'We begin by understanding the mood, guest experience and practical priorities for your wedding celebration.',
  },
  {
    title: 'Coordination',
    text: 'Our team aligns décor, invitations, vendor touchpoints, venue flow and schedule planning around your key milestones.',
  },
  {
    title: 'Venue support',
    text: 'We help organise the event layout, guest movement, service zones and practical details that make a big-day experience smooth.',
  },
  {
    title: 'On-day execution',
    text: 'From setup pacing to guest support and event timing, we keep the celebration calm, polished and fully coordinated.',
  },
]

// From the client's company profile (Client info/Shree Anand Profile.pdf, 27-11-2026).
const oneStopServices = [
  'Venue selection',
  'Hotel booking',
  'Hospitality',
  'Décor recommendation',
  'Catering',
  'Celebrity management',
  'Entertainment options',
]

const faqs = [
  {
    question: 'What does your wedding planning cover?',
    answer:
      'We are a one-stop hub for wedding planning: venue selection, hotel booking, hospitality, décor recommendation, catering, celebrity management and entertainment options, coordinated by one team.',
  },
  {
    question: 'Can I plan a wedding with a smaller guest list or a destination-style flow?',
    answer: 'Yes. The process can be tailored around your guest count, venue setting and the type of celebration you want to create.',
  },
  {
    question: 'Do you help coordinate venue and décor choices?',
    answer: 'Yes. Venue support and aesthetic direction are part of the planning process, with decisions aligned to your preferences and event requirements.',
  },
]

export default function WeddingPlanningPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Wedding Planning' }]} />
      <main>
        <Section
          headingLevel={1}
          eyebrow="Wedding Planning"
          title="A celebration plan that feels effortless from the first conversation to the final farewell"
          description="Already booked the venue and some services? Our team can pull those details together, coordinate everyone and oversee the day, so your family can enjoy a hassle-free and memorable celebration."
        >
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {planningSteps.map((step) => (
              <Card key={step.title} className="p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-gold-dark)]">Phase</p>
                <h2 className="mt-4 text-2xl text-[var(--color-near-black)]">{step.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[var(--color-burgundy)]/80">{step.text}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="One-stop hub"
          title="Everything your wedding needs, from one team"
          description="We are a one-stop hub for all your event and wedding planning requirements."
          className="pt-0"
        >
          <ul className="flex flex-wrap gap-3">
            {oneStopServices.map((service) => (
              <li
                key={service}
                className="rounded-full border border-[var(--color-gold-primary)] bg-[var(--color-white)] px-4 py-2 text-sm text-[var(--color-burgundy)]"
              >
                {service}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-7 text-[var(--color-burgundy)]/80">
            See our <Link href="/services/catering/menu" className="font-medium text-[var(--color-gold-dark)] underline underline-offset-4">wedding catering menu</Link> and{' '}
            <Link href="/services/decoration-design" className="font-medium text-[var(--color-gold-dark)] underline underline-offset-4">wedding decoration</Link> work.
          </p>
        </Section>

        <Section
          eyebrow="What we coordinate"
          title="Venue support, guest flow and the details that keep everything running smoothly"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6">
              <h3 className="text-2xl text-[var(--color-near-black)]">Coordination support</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--color-burgundy)]/80">
                <li>• Vendor and service alignment</li>
                <li>• Event-day timeline management</li>
                <li>• Guest flow and seating coordination</li>
                <li>• Situational updates during the celebration</li>
              </ul>
            </Card>
            <Card className="p-6">
              <h3 className="text-2xl text-[var(--color-near-black)]">Venue guidance</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--color-burgundy)]/80">
                <li>• Layout planning and guest movement</li>
                <li>• Service zones and hospitality flow</li>
                <li>• Entrance, stage and décor positioning</li>
                <li>• Practical event-day problem solving</li>
              </ul>
            </Card>
          </div>
        </Section>

        <Section
          eyebrow="FAQs"
          title="Planning questions clients often ask"
        >
          <div className="mx-auto max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
          <JsonLd data={faqSchema(faqs)} />
          <JsonLd
            data={serviceSchema({
              name: 'Wedding Planning in Noida',
              serviceType: 'Wedding planning',
              description: 'End-to-end wedding planning in Noida covering venue coordination, décor direction, catering, guest flow and on-day management.',
              path: '/services/wedding-planning',
            })}
          />
        </Section>

        <div className="container section-pad pt-0">
          <div className="rounded-[1.5rem] bg-[var(--color-burgundy)] p-8 text-[var(--color-white)]">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-gold-primary)]">Start your planning</p>
            <h3 className="mt-3 text-3xl text-[var(--color-white)]">Tell us about your wedding vision.</h3>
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
