import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Breadcrumbs } from '../../../components/ui/Breadcrumbs'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { FAQAccordion } from '../../../components/ui/FAQAccordion'
import { Section } from '../../../components/ui/Section'
import { JsonLd } from '../../../components/seo/JsonLd'
import { galleryItems } from '../../../lib/gallery-data'
import { cateringOccasions, menuSections } from '../../../lib/menu-data'
import { faqSchema, serviceSchema } from '../../../lib/schema'
import { pageMetadata } from '../../../lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Wedding Caterers in Noida | Shree Anand Caterers & Decorators',
  description:
    'Wedding caterers in Noida since 1985: chaat, Punjabi and Rajasthani counters, live pasta, Pan-Asian, desserts and live stalls. See our menu and get a quote.',
  path: '/services/catering',
})

// Booking points come from the client's own terms (Client info/NewPDF12.pdf, page 13).
const faqs = [
  {
    question: 'How much advance is needed to book catering?',
    answer:
      '25% of the total bill is paid at the time of booking. 65% of the remaining amount is paid 20 days before the function, and the balance 10% on the day, after the function.',
  },
  {
    question: 'When do you need the final guest count?',
    answer: 'Please share the expected number of guests at least seven days before the function.',
  },
  {
    question: 'Is GST included in the catering price?',
    answer: 'No. GST is charged extra, as applicable.',
  },
  {
    question: 'Can the catering service be tailored to my event style?',
    answer:
      'Yes. The setup and serving format can be aligned with your event scale, guest count and celebration style once the final requirements are confirmed.',
  },
  {
    question: 'Can I request a quote for a custom menu?',
    answer:
      'Yes. Share your requirements through the enquiry form, and the team can review your guest count, venue and event format for a tailored response.',
  },
]

const cateringPhotos = ['buffet-counters', 'outdoor-banquet-table', 'canopy-dining-hall']
  .map((id) => galleryItems.find((item) => item.id === id))
  .filter((item) => item !== undefined)

export default function CateringPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Catering' }]} />
      <main>
        <Section
          headingLevel={1}
          eyebrow="Catering"
          title="Wedding caterers in Noida, planned around your guests"
          description="Since 1985, Shree Anand Caterers & Decorators have catered weddings, receptions and parties in Noida, from welcome drinks and Purani Dilli chaat to live Pan-Asian counters and kulfi."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6">
              <h2 className="text-2xl text-[var(--color-near-black)]">Occasions we cater</h2>
              <ul className="mt-4 grid gap-2 text-sm leading-7 text-[var(--color-burgundy)]/80 sm:grid-cols-2">
                {cateringOccasions.map((occasion) => (
                  <li key={occasion}>• {occasion}</li>
                ))}
              </ul>
            </Card>
            <Card className="p-6">
              <h2 className="text-2xl text-[var(--color-near-black)]">Planned around your event</h2>
              <p className="mt-4 text-sm leading-7 text-[var(--color-burgundy)]/80">
                The catering should suit the event structure, the venue and the way your guests move through the celebration. We pace the welcome drinks, pass-around snacks, counters and dinner so guests are looked after all evening. Share your guest count, venue and event format, and the team will shape the menu and service plan with you.
              </p>
            </Card>
          </div>
        </Section>

        <Section
          eyebrow="On the menu"
          title="What we serve"
          description="A taste of our catering menu. Every section has many more dishes on the full menu."
          className="pt-0"
        >
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {menuSections.map((section) => (
              <Card key={section.id} className="flex flex-col p-6">
                <h3 className="text-xl text-[var(--color-near-black)]">{section.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--color-burgundy)]/80">{section.intro}</p>
                <p className="mt-3 flex-1 text-sm leading-6 text-[var(--color-burgundy)]/70">
                  {section.groups.flatMap((group) => group.items).slice(0, 4).join(' · ')}
                </p>
                <Link
                  href={`/services/catering/menu#${section.id}`}
                  className="mt-4 text-sm font-medium uppercase tracking-[0.12em] text-[var(--color-gold-dark)] hover:text-[var(--color-gold-primary)]"
                >
                  See {section.title.toLowerCase()} →
                </Link>
              </Card>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="/services/catering/menu">View the full catering menu</Button>
            <Link
              href="/blog/wedding-catering-menu-ideas"
              className="text-sm font-medium text-[var(--color-gold-dark)] underline underline-offset-4 hover:text-[var(--color-burgundy)]"
            >
              Read our wedding catering menu ideas guide
            </Link>
          </div>
        </Section>

        <Section eyebrow="From our events" title="Catering setups we have served" className="pt-0">
          <ul className="grid gap-5 sm:grid-cols-3">
            {cateringPhotos.map((photo) => (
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

        <Section eyebrow="FAQs" title="Questions guests ask before booking catering">
          <div className="mx-auto max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
          <JsonLd data={faqSchema(faqs)} />
          <JsonLd
            data={serviceSchema({
              name: 'Wedding Catering in Noida',
              serviceType: 'Wedding catering',
              description:
                'Wedding and event catering in Noida with welcome drinks, chaat, Indian and international live counters, desserts and live stalls, planned around your guests and venue.',
              path: '/services/catering',
            })}
          />
        </Section>

        <div className="container section-pad pt-0">
          <div className="rounded-[1.5rem] bg-[var(--color-burgundy)] p-8 text-[var(--color-white)]">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-gold-primary)]">Need a tailored plan?</p>
            <h2 className="mt-3 text-3xl text-[var(--color-white)]">Share your guest list, event style and service requirements.</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact">Get a quote</Button>
              <Button href="/services/catering/menu" variant="secondary">See the menu</Button>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
