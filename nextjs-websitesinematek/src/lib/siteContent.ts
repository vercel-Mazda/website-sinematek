export const navGroups = [
  {
    label: 'Ecosystem',
    items: [
      { label: 'Organisasi', href: '/organizations' },
      { label: 'Gedung', href: '/building' },
      { label: 'Perpustakaan Sinematek', href: '/library' },
    ],
  },
  {
    label: 'Educational',
    items: [
      { label: 'Berita', href: '/news' },
      { label: 'Artikel', href: '/articles' },
      { label: 'Galeri', href: '/gallery' },
    ],
  },
] as const

export const quickLinks = [
  { label: 'Tentang', href: '/about' },
  { label: 'Contact', href: '/contact' },
  {
    label: "Timeline",
    href: "/timeline",
  },
] as const

export const organizationItems = [
  {
    slug: 'research-hub',
    name: 'Research Hub',
    category: 'Scientific collaboration',
    summary: 'A collaborative floor for multidisciplinary labs, project review, and innovation briefings.',
  },
  {
    slug: 'education-center',
    name: 'Education Center',
    category: 'Learning programs',
    summary: 'Training rooms and mentorship spaces for students, educators, and partner institutions.',
  },
  {
    slug: 'community-program',
    name: 'Community Program',
    category: 'Public outreach',
    summary: 'Events, workshops, and community partnerships designed to bridge campus and public access.',
  },
  {
    slug: 'innovation-lab',
    name: 'Innovation Lab',
    category: 'Prototype studio',
    summary: 'A hands-on workspace for digital experiments, evidence sharing, and future-ready services.',
  },
] as const

export const galleryHighlights = [
  {
    title: 'Gallery collection',
    body: 'Showcase your photo highlights with title, description, and location details.',
  },
] as const

export const buildingHighlights = [
  {
    slug: 'map',
    title: 'Building Map',
    eyebrow: 'Navigation',
    body: 'Find access points, meeting rooms, and the main circulation routes across the campus building.',
  },
  {
    slug: 'facilities',
    title: 'Facilities',
    eyebrow: 'Amenities',
    body: 'Explore facilities for hosting visitors, quiet study, project showcases, and everyday operations.',
  },
] as const

export const newsItems = [
  {
    slug: 'annual-symposium',
    title: 'Annual Symposium Launches',
    date: '2026-06-18',
    summary: 'The new editorial and research program opens with talks, live demos, and a campus showcase.',
  },
  {
    slug: 'open-house-week',
    title: 'Open House Week',
    date: '2026-06-25',
    summary: 'Visitors can meet teams, tour facilities, and review the latest updates across the building.',
  },
] as const

export const articleItems = [
  {
    slug: 'digital-archive-guide',
    title: 'Digital Archive Guide',
    date: '2026-06-12',
    summary: 'A quick guide to the collection, search tags, and simple navigation paths for long-term records.',
  },
  {
    slug: 'sustainable-campus',
    title: 'Sustainable Campus Practices',
    date: '2026-06-30',
    summary: 'Ideas and operational updates that support greener building use, shared spaces, and day-to-day care.',
  },
] as const

export const contactDetails = {
  email: 'hello@sinematek.example',
  phone: '+62 21 555 0147',
  address: 'Jl. Raya Cakung, Jakarta Timur, Indonesia',
}
