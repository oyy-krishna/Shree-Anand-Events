import type { Metadata } from 'next'

import { PicturesGallery } from '../../components/gallery/PicturesGallery'
import { Breadcrumbs } from '../../components/ui/Breadcrumbs'
import { Section } from '../../components/ui/Section'
import { pageMetadata } from '../../lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Wedding Décor Pictures | Shree Anand Caterers & Decorators',
  description:
    'Photos of wedding stages, entrances, guest lounges and décor details styled by Shree Anand Caterers & Decorators in Noida. Browse the gallery and get a quote.',
  path: '/pictures',
})

export default function PicturesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Pictures' }]} />
      <main>
        <Section
          headingLevel={1}
          eyebrow="Pictures"
          title="Real moments from our wedding and event styling"
          description="Browse stages, entrances, guest lounges and décor details from events we have styled."
          align="center"
        >
          <PicturesGallery />
        </Section>
      </main>
    </>
  )
}
