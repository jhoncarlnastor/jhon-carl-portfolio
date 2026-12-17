export const projects = [
  {
    id: 'toku', number: '01', category: 'POS & Inventory', title: 'Toku Takoyaki', subtitle: 'POS & inventory system',
    description: 'A smoother service, from the counter to the kitchen.',
    overview: 'A point-of-sale and inventory workspace designed around the rhythm of a busy takoyaki shop.',
    problem: 'When orders, receipts, and stock are tracked separately, it’s easy to lose time and miss details during a rush.',
    features: ['Kitchen display board with clear order stages', 'Counter checkout and receipt summaries', 'Inventory visibility alongside daily orders'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
  },
  {
    id: 'isha', number: '02', category: 'E-commerce', title: 'Isha Thrifts', subtitle: 'storefront',
    description: 'A mobile-first home for thoughtfully thrifted finds.',
    overview: 'A storefront for curated secondhand pieces, built to make browsing on mobile feel as easy as browsing a rack.',
    problem: 'Selling through social posts alone makes it difficult for shoppers to see what’s available and learn about each piece.',
    features: ['Mobile-first product grid', 'Focused product detail views', 'Customer reviews alongside the collection'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
    url: 'https://isha-thrifts.vercel.app',
  },
  {
    id: 'couple', number: '03', category: 'Custom web platform', title: 'Couple Shop', subtitle: 'platform',
    description: 'One playful platform, three entirely different moods.',
    overview: 'A themed web experience that lets couples pick a visual style that feels like their own.',
    problem: 'A single template can feel impersonal. Switchable themes offer variety without forcing people to learn a new interface.',
    features: ['Instant theme switching', 'Three distinct visual themes', 'Responsive layout across themes'],
    stack: ['React', 'Vite', 'Tailwind CSS'],
  },
] as const

export type Project = (typeof projects)[number]

export const services = [
  { title: 'High-converting landing pages', detail: 'Turn a scattered pitch into one clear page that helps visitors take the next step.', time: '1–2 weeks' },
  { title: 'Online storefronts & catalogs', detail: 'Give customers one place to browse what you sell instead of answering the same questions in DMs.', time: '2–4 weeks' },
  { title: 'Custom POS & order systems', detail: 'Replace handwritten tickets and disconnected spreadsheets with a workflow your team can actually use.', time: '4–8 weeks' },
] as const
