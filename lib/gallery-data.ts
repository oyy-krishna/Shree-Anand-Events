const pictureBase = '/images/Pictures'

export type GalleryCategory = 'Stages' | 'Entrances' | 'Lounges & Seating' | 'Décor Details'

export type GalleryItem = {
  id: string
  category: GalleryCategory
  title: string
  alt: string
  src: string
  width: number
  height: number
}

// Width/height are the real pixel dimensions of each file in public/images/Pictures.
export const galleryItems: GalleryItem[] = [
  {
    id: 'stage-peacock-backdrop',
    category: 'Stages',
    title: 'Peacock and elephant stage backdrop',
    alt: 'Wedding stage with painted peacock and elephant panels, crystal chandeliers, hanging greenery and ivory sofas',
    src: `${pictureBase}/stage.jpeg`,
    width: 1280,
    height: 853,
  },
  {
    id: 'entrance-chandelier-arch',
    category: 'Entrances',
    title: 'Chandelier entrance with bead curtains',
    alt: 'Event entrance framed by burgundy and gold drapes with a chandelier inside a gold bead-string curtain',
    src: `${pictureBase}/Jhumar.jpeg`,
    width: 1600,
    height: 1066,
  },
  {
    id: 'entrance-mirror-pegasus',
    category: 'Entrances',
    title: 'Mirror-mosaic Pegasus entrance',
    alt: 'Mirror-mosaic winged horse sculpture under a crystal chandelier in a draped entrance passage',
    src: `${pictureBase}/Luxuary.jpeg`,
    width: 1066,
    height: 1600,
  },
  {
    id: 'entrance-candelabra-walkway',
    category: 'Entrances',
    title: 'Candelabra-lined walkway',
    alt: 'Walkway lined with crystal candelabras, rose petals and hanging chandeliers under pink and gold drapes',
    src: `${pictureBase}/Entrance.jpeg`,
    width: 1600,
    height: 1066,
  },
  {
    id: 'lounge-burgundy-chandeliers',
    category: 'Lounges & Seating',
    title: 'Burgundy-draped guest lounge',
    alt: 'Guest lounge with beige tufted sofas under burgundy ceiling drapes and rows of crystal chandeliers',
    src: `${pictureBase}/sitting-area.jpeg`,
    width: 1280,
    height: 853,
  },
  {
    id: 'lounge-floral-tables',
    category: 'Lounges & Seating',
    title: 'Outdoor seating with floral centrepieces',
    alt: 'Outdoor event seating with mirrored tables, mixed flower centrepieces and draped side walls',
    src: `${pictureBase}/decoration.jpeg`,
    width: 1280,
    height: 853,
  },
  {
    id: 'detail-chandelier-canopy',
    category: 'Décor Details',
    title: 'Chandeliers under a draped canopy',
    alt: 'Crystal chandeliers hanging beneath a crisscrossed burgundy fabric ceiling at night',
    src: `${pictureBase}/Lights.jpeg`,
    width: 1280,
    height: 853,
  },
  {
    id: 'detail-candelabra-velvet',
    category: 'Décor Details',
    title: 'Candelabra against embroidered velvet',
    alt: 'Crystal candelabra and flower arrangement on a mirrored console in front of an embroidered burgundy velvet wall',
    src: `${pictureBase}/Wall.jpeg`,
    width: 1280,
    height: 853,
  },
  {
    id: 'detail-brass-nandi',
    category: 'Décor Details',
    title: 'Brass Nandi accent',
    alt: 'Polished brass Nandi sculpture used as a traditional décor accent at an event venue',
    src: `${pictureBase}/unique.jpeg`,
    width: 1280,
    height: 853,
  },
]

export const galleryCategories: GalleryCategory[] = Array.from(
  new Set(galleryItems.map((item) => item.category)),
)
