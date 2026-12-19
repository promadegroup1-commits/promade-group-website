export const photoIds = {
  commercialHero: 'photo-1497366754035-f200968a6e72',
  residentialHero: 'photo-1600210492486-724fe5c67fb0',
  commercialWorkspace: 'photo-1497366811353-6870744d04b2',
  sharedOffice: 'photo-1497366216548-37526070297c',
  residentialDetail: 'photo-1600607687920-4e2a09cf159d',
  residentialHome: 'photo-1600566753086-00f18fb6b3ea',
  aboutOffice: 'photo-1524758631624-e2822e304c36',
  californiaSkyline: 'photo-1511818966892-d7d671e672a2',
}

export const illustrativeGallery = [
  { id: 'workplace', category: 'Commercial' as const, title: 'A bright, organized workplace', image: photoIds.commercialHero, alt: 'Illustrative image of an organized office with bright windows' },
  { id: 'office-detail', category: 'Commercial' as const, title: 'Care for shared spaces', image: photoIds.commercialWorkspace, alt: 'Illustrative image of a modern shared workspace' },
  { id: 'living-space', category: 'Residential' as const, title: 'A comfortable place to come home to', image: photoIds.residentialHero, alt: 'Illustrative image of a comfortable, light-filled living room' },
  { id: 'home-detail', category: 'Residential' as const, title: 'A fresh, welcoming interior', image: photoIds.residentialDetail, alt: 'Illustrative image of a clean, welcoming home interior' },
]

export const informationalPageMeta: Record<string, { title: string; description: string }> = {
  '/commercial-cleaning': { title: 'Commercial Cleaning | PROMADE GROUP', description: 'Explore commercial cleaning inquiries for workplaces in California. Share your space details and request a quote from PROMADE GROUP.' },
  '/residential-cleaning': { title: 'Residential Cleaning | PROMADE GROUP', description: 'Tell PROMADE GROUP about your home cleaning needs in California and request a quote or preferred appointment time.' },
  '/our-work': { title: 'Our Work | PROMADE GROUP', description: 'Browse illustrative commercial and residential spaces. Images are examples, not PROMADE GROUP projects.' },
  '/about': { title: 'About PROMADE GROUP | California Cleaning', description: 'Learn about PROMADE GROUP’s approach to commercial and residential cleaning inquiries across California.' },
  '/reviews': { title: 'Reviews | PROMADE GROUP', description: 'Verified customer reviews and approved testimonials will be shared here when available.' },
  '/service-areas': { title: 'Service Areas | PROMADE GROUP California', description: 'PROMADE GROUP welcomes California cleaning inquiries. Contact the team with your ZIP code to confirm local availability.' },
}

