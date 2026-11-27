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
  title: 'Wedding Decorators in Noida | Shree Anand Caterers & Decorators',
  description:
    'Wedding decorators in Noida for entrances, stages, mandaps, lounges and chandelier lighting. See our real décor work and ask Shree Anand for a decoration quote.',
  path: '/services/decoration-design',
})

const decorFocus = [
  'Main entrance styling and welcome moments',
  'Passage and aisle design with layered textures and lighting',
  'Stage design and event focal points',
  'Mandap construction and floral feature styling',
  'VIP lounge and furniture styling',
  'Chandelier, brass and ambient lighting features',
  'Furniture and prop styling for event mood',
  'Premium floral and decorative filler styling',
]

const decorPhotos = ['gold-mandap', 'golden-wedding-stage', 'floral-wall-stage', 'floral-string-walkway', 'greenery-canopy-entrance', 'purple-flower-entrance']
  .map((id) => galleryItems.find((item) => item.id === id))
  .filter((item) => item !== undefined)

const faqs = [
  {
    question: 'Can the décor style match my wedding mood or colour story?',
    answer: 'Yes. Concept direction can be shaped around your palette, venue mood and the storytelling you want guests to remember.',
  },
  {
    question: 'Can you work with our venue and event structure?',
    answer: 'Yes. Venue layout, visual hierarchy and décor planning are coordinated to work with your available spaces and event flow.',
  },
]

export default function DecorationDesignPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Decoration & Design' }]} />
      <main>
        <Section
          headingLevel={1}
          eyebrow="Decoration & Design"
          title="Wedding decorators in Noida for stages, mandaps and entrances"
          description="We decorate with a wide variety of entrance themes and have 100+ décor setups ready, with options for both day and night functions. From the entrance and walkway to the stage, mandap and guest lounges, every space is styled to feel immersive and welcoming."
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {decorFocus.map((item) => (
              <Card key={item} className="p-5">
                <p className="text-sm leading-7 text-[var(--color-burgundy)]/80">{item}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="From our events"
          title="Stages, mandaps and entrances we have decorated"
          className="pt-0"
        >
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {decorPhotos.map((photo) => (
              <li key={photo.id}>
                <Card className="overflow-hidden">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="p-4 text-sm text-[var(--color-near-black)]">{photo.title}</p>
                </Card>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/pictures">See all pictures</Button>
            <Button href="/services/catering/menu" variant="ghost">Pair it with our catering menu</Button>
          </div>
        </Section>

        <Section
          eyebrow="Design directions"
          title="Popular decor themes and styling categories"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6">
              <h3 className="text-2xl text-[var(--color-near-black)]">Venue atmosphere</h3>
              <p className="mt-4 text-sm leading-7 text-[var(--color-burgundy)]/80">
                Decor direction combines rich textures, warm lighting, florals, draping and layered event architecture to create a premium environment that feels immersive and welcoming.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-2xl text-[var(--color-near-black)]">Feature elements</h3>
              <p className="mt-4 text-sm leading-7 text-[var(--color-burgundy)]/80">
                Premium theme concepts often include entrance moments, stage focal points, lounge styling, chandeliers, brass accents, furniture layering and statement prop details.
              </p>
            </Card>
          </div>
        </Section>

        <Section eyebrow="FAQs" title="Design discussion questions">
          <div className="mx-auto max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
          <JsonLd data={faqSchema(faqs)} />
          <JsonLd
            data={serviceSchema({
              name: 'Wedding Decoration in Noida',
              serviceType: 'Wedding decoration',
              description: 'Wedding and event decoration in Noida, including entrances, stages, mandaps, guest lounges and chandelier lighting.',
              path: '/services/decoration-design',
            })}
          />
        </Section>

        <div className="container section-pad pt-0">
          <div className="rounded-[1.5rem] bg-[var(--color-burgundy)] p-8 text-[var(--color-white)]">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-gold-primary)]">Discuss your design vision</p>
            <h3 className="mt-3 text-3xl text-[var(--color-white)]">Tell us the mood, venue and moments you want to highlight.</h3>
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
