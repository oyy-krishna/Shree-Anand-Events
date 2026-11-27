import type { Metadata } from 'next'

import { PicturesGallery } from '../../components/gallery/PicturesGallery'
import { Breadcrumbs } from '../../components/ui/Breadcrumbs'
import { Section } from '../../components/ui/Section'

export const metadata: Metadata = {
  title: 'Wedding Décor Pictures',
  description:
    'Photos of stages, entrances, guest lounges and décor details styled by Shree Anand Caterers & Decorators. Browse the gallery and ask for a quote.',
  alternates: { canonical: '/pictures' },
}

export default function PicturesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Pictures' }]} />
      <main>
        <Section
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
