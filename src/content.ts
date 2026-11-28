export const company = {
  name: 'Sylverbalm Geo-Survey & Global Links Ltd.',
  short: 'Sylverbalm',
  rc: 'RC 736233',
  email: 'sylverbalmgeosurvey@gmail.com',
  phones: ['08025278462', '08034952935'],
  address: [
    'Behind City of Hope School,',
    'Off Keffi–Abuja Express Way, Kuchikau,',
    'Nasarawa State.',
  ],
}

export const toTel = (n: string) => `tel:+234${n.replace(/^0/, '')}`

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
]

export type Service = {
  id: string
  title: string
  summary: string
  points: string[]
}

export const services: Service[] = [
  {
    id: 'cost',
    title: 'Cost Planning & Estimating',
    summary:
      'Reliable budgets from the first sketch to the final drawing, so you know what your project will cost before ground is broken.',
    points: ['Feasibility and elemental estimates', 'Cost plans at each design stage', 'Value engineering advice'],
  },
  {
    id: 'boq',
    title: 'Bills of Quantities',
    summary:
      'Accurate, well-measured Bills of Quantities that let contractors price on equal terms and keep your tenders fair and comparable.',
    points: ['Measurement to standard methods', 'Tender-ready BoQs and schedules', 'Specification coordination'],
  },
  {
    id: 'contract',
    title: 'Tendering & Contract Administration',
    summary:
      'We manage procurement and contracts on your behalf, from inviting tenders to agreeing the final account.',
    points: ['Tender evaluation and reports', 'Interim valuations and payments', 'Variations and final accounts'],
  },
  {
    id: 'survey',
    title: 'Land & Geo-Survey',
    summary:
      'Precise site and land surveys that give designers, owners and authorities the measurements they can depend on.',
    points: ['Topographic and site surveys', 'Boundary and land surveys', 'Setting-out for construction'],
  },
]

export const reasons = [
  'Registered company with a proven track record',
  'Qualified, experienced surveying team',
  'Clear, independent cost advice',
  'Respect for timelines and statutory requirements',
  'Projects of every size, public and private',
  'Modern measurement and survey tools',
]
