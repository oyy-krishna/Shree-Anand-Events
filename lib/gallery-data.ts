const pictureBase = '/images/Pictures'

export type GalleryCategory =
  | 'Stages & Mandaps'
  | 'Entrances'
  | 'Lounges & Seating'
  | 'Dining & Catering'
  | 'Venue Styling'
  | 'Theme Décor'
  | 'Décor Details'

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
    category: 'Stages & Mandaps',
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
  // Real event photos from the client's company profile (public/images/Pictures/events/<id>.jpg).
  event('gold-mandap', 'Stages & Mandaps', 'Carved gold mandap', 'Carved gold wedding mandap draped in green and white fabric with a red carpet aisle', 768, 576),
  event('golden-wedding-stage', 'Stages & Mandaps', 'Golden wedding stage', 'Golden carved wedding stage with red drapes, a central throne seat and wide steps', 450, 676),
  event('floral-wall-stage', 'Stages & Mandaps', 'Floral wall stage', 'Event stage with a green, red and white flower wall, crystal chandelier and long floral border', 896, 672),
  event('rose-urn-stage', 'Stages & Mandaps', 'Red rose stage setting', 'Stage lounge lit in warm orange with large urns of red roses in the foreground', 547, 820),
  event('floral-string-walkway', 'Entrances', 'Flower-string walkway', 'Walkway lined with hanging white flower strings, crystal candelabras and chandeliers on a red carpet', 672, 896),
  event('candelabra-walkway', 'Entrances', 'Candelabra walkway with petals', 'Red-draped walkway with tall crystal candelabras and a brass urn filled with rose petals', 576, 768),
  event('greenery-canopy-entrance', 'Entrances', 'Greenery canopy entrance', 'Entrance passage under hanging greenery and white flowers with a chandelier, lit in green', 512, 768),
  event('purple-flower-entrance', 'Entrances', 'Purple-lit floral entrance', 'Entrance framed by white flowers with a chandelier and purple-lit drapes leading into the venue', 648, 432),
  event('purple-lit-passage', 'Entrances', 'Purple and pink passage', 'Passage with purple and pink uplighting, chandeliers and flower stands on both sides', 648, 432),
  event('pink-drape-lounge', 'Lounges & Seating', 'Pink-draped guest lounge', 'Guest lounge with brown tufted sofas and a white floral centrepiece under pink and gold ceiling drapes', 896, 672),
  event('carved-chair-lounge', 'Lounges & Seating', 'Carved white chair seating', 'Rows of carved white high-back chairs on a patterned carpet under pink ceiling drapes and chandeliers', 768, 576),
  event('red-lounge', 'Lounges & Seating', 'Red-lit lounge', 'Lounge with low sofas and crystal chandeliers in a red-lit draped tent', 640, 427),
  event('outdoor-banquet-table', 'Dining & Catering', 'Outdoor banquet table', 'Long outdoor banquet table with a green tabletop, tufted chairs and floral centrepieces under a lit canopy', 768, 512),
  event('buffet-counters', 'Dining & Catering', 'Buffet counters', 'Catering buffet counters with chafing dishes and serving staff beside dining tables under chandeliers', 612, 815),
  event('canopy-dining-hall', 'Dining & Catering', 'Dining hall with carved canopies', 'Dining hall with round tables, red lighting and carved hanging canopies above the seating', 1024, 768),
  event('flower-ceiling-hall', 'Venue Styling', 'Flower-ceiling banquet hall', 'Large banquet hall with a hanging flower-string ceiling, open floor and a decorated stage at the far end', 810, 540),
  event('lit-hall-installation', 'Venue Styling', 'Hanging décor installation', 'Event hall with hanging decorative installations under red and blue lighting', 922, 692),
  event('tricolour-gate', 'Theme Décor', 'Tricolour entrance gate', 'Entrance gate draped in saffron, white and green fabric with tricolour balloon pillars', 640, 427),
  event('tricolour-canopy', 'Theme Décor', 'Tricolour fabric canopy', 'Outdoor canopy of saffron, white and green fabric with tricolour balloon strings', 640, 427),
  event('tricolour-seating', 'Theme Décor', 'Tricolour theme seating', 'Outdoor seating with white chair covers tied with saffron and green sashes under tricolour drapes', 512, 342),
  event('mirror-mosaic-elephant', 'Décor Details', 'Mirror-mosaic elephant', 'Life-size mirror-mosaic elephant sculpture used as a décor centrepiece', 576, 768),
]

function event(id: string, category: GalleryCategory, title: string, alt: string, width: number, height: number): GalleryItem {
  return { id, category, title, alt, src: `${pictureBase}/events/${id}.jpg`, width, height }
}

const categoryOrder: GalleryCategory[] = [
  'Stages & Mandaps',
  'Entrances',
  'Lounges & Seating',
  'Dining & Catering',
  'Venue Styling',
  'Theme Décor',
  'Décor Details',
]

// Only categories that actually have photos, in a fixed order.
export const galleryCategories: GalleryCategory[] = categoryOrder.filter((category) =>
  galleryItems.some((item) => item.category === category),
)
