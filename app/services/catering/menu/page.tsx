import type { Metadata } from 'next'
import Link from 'next/link'

import { Breadcrumbs } from '../../../../components/ui/Breadcrumbs'
import { Button } from '../../../../components/ui/Button'
import { Card } from '../../../../components/ui/Card'
import { Section } from '../../../../components/ui/Section'
import { cateringOccasions, menuSections } from '../../../../lib/menu-data'
import { pageMetadata } from '../../../../lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Catering Menu | Shree Anand Caterers & Decorators, Noida',
  description:
    'The full Shree Anand catering menu for weddings and parties in Noida: welcome drinks, chaat, Punjabi and Rajasthani counters, live pasta, Pan-Asian and desserts.',
  path: '/services/catering/menu',
})

export default function CateringMenuPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Catering', href: '/services/catering' },
          { label: 'Menu' },
        ]}
      />
      <main>
        <Section
          headingLevel={1}
          eyebrow="Premium catering menu"
          title="Our catering menu for weddings and parties"
          description="This is the menu we cater from for weddings, receptions and parties in Noida. Use it to plan the welcome drinks, snacks, counters, main course and desserts for your event, then share your guest count and we will help you shape the final spread."
        >
          <div className="flex flex-wrap gap-2">
            <p className="w-full text-xs uppercase tracking-[0.16em] text-[var(--color-gold-dark)]">We cater for</p>
            {cateringOccasions.map((occasion) => (
              <span
                key={occasion}
                className="rounded-full border border-[var(--color-cream-border)] bg-[var(--color-white)] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[var(--color-burgundy)]"
              >
                {occasion}
              </span>
            ))}
          </div>

          <nav aria-label="Menu sections" className="mt-8">
            <ul className="flex flex-wrap gap-3 text-sm">
              {menuSections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-flex rounded-full border border-[var(--color-gold-primary)] px-4 py-2 text-[var(--color-burgundy)] transition-colors hover:bg-[var(--color-gold-primary)] hover:text-[var(--color-near-black)]"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Section>

        {menuSections.map((section) => (
          <Section key={section.id} id={section.id} title={section.title} description={section.intro} className="pt-0">
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {section.groups.map((group) => (
                <Card key={group.name} className="p-6">
                  <h3 className="text-xl text-[var(--color-near-black)]">{group.name}</h3>
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-[var(--color-burgundy)]/85">
                    {group.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                  {group.note ? <p className="mt-4 text-xs italic text-[var(--color-burgundy)]/70">{group.note}</p> : null}
                </Card>
              ))}
            </div>
          </Section>
        ))}

        <div className="container section-pad pt-0">
          <div className="rounded-[1.5rem] bg-[var(--color-burgundy)] p-8 text-[var(--color-white)]">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-gold-primary)]">Plan your menu</p>
            <h2 className="mt-3 text-3xl text-[var(--color-white)]">Tell us your guest count and event, and we will build the menu with you.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-white)]/80">
              Not sure where to start? Read our{' '}
              <Link href="/blog/wedding-catering-menu-ideas" className="text-[var(--color-gold-primary)] underline underline-offset-4">wedding catering menu ideas</Link> guide. Pair the food with the setting: see our <Link href="/services/decoration-design" className="text-[var(--color-gold-primary)] underline underline-offset-4">wedding decoration</Link> work, or read how we approach{' '}
              <Link href="/services/catering" className="text-[var(--color-gold-primary)] underline underline-offset-4">wedding catering in Noida</Link>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact">Get a catering quote</Button>
              <Button href="/pictures" variant="secondary">See our events</Button>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
