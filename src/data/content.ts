import type { PhotoId } from './photos'

export type ProjectTag = 'rural' | 'distribution' | 'building'

export type Project = {
  slug: string
  title: string
  location: string
  markers: { label: string; lat: number; lon: number; region: string }[]
  scope: string
  mainContractor: string
  client: string
  completion: string
  completionNote?: string
  tags: ProjectTag[]
  summary: string
  photos: PhotoId[]
}

export const projects: Project[] = [
  {
    slug: 'tanga-rural-electrification',
    title: 'Tanga Rural Electrification',
    location: 'Tanga Region',
    markers: [{ label: 'Tanga', lat: -5.06893, lon: 39.09875, region: 'Tanga' }],
    scope:
      'Distribution medium voltage 33kV lines, low voltage lines and customer connections. The company profile also describes distribution transformer installation as a labour-service scope.',
    mainContractor: 'China Railway Construction Electrification Bureau Group Co. Ltd.',
    client: 'Rural Energy Agency (REA)',
    completion: 'November 2024',
    tags: ['rural', 'distribution'],
    summary:
      'A rural electrification scope covering 33kV distribution lines, low voltage lines, customer connections and distribution transformer installation as a labour service.',
    photos: ['distribution-hotstick', 'line-construction', 'transformer-lift', 'conductor-stringing'],
  },
  {
    slug: 'arusha-electrical-infrastructure',
    title: 'Arusha Electrical Infrastructure',
    location: 'Arusha Region',
    markers: [{ label: 'Arusha', lat: -3.36968, lon: 36.68808, region: 'Arusha' }],
    scope:
      'Installation of 33kV/11kV transformer substations, low voltage lines and connections to single-phase and three-phase customers.',
    mainContractor: 'Ceylex Engineering (PVT) Ltd.',
    client: 'Rural Energy Agency (REA)',
    completion: 'April 2025',
    tags: ['rural', 'distribution'],
    summary:
      'Transformer substation installation together with low voltage lines and connections for single-phase and three-phase customers.',
    photos: ['transformer-crew', 'transformer-lift', 'conductor-stringing', 'trench-works'],
  },
  {
    slug: 'bunda-musoma-rural-electrification',
    title: 'Bunda and Musoma Rural Electrification',
    location: 'Bunda and Musoma Vijijini',
    markers: [
      { label: 'Bunda', lat: -2.04182, lon: 33.84679, region: 'Mara' },
      { label: 'Musoma Vijijini', lat: -1.68367, lon: 33.68374, region: 'Mara' },
    ],
    scope: 'Distribution medium voltage 33kV lines, low voltage infrastructure and customer connections.',
    mainContractor: 'Alpha TND',
    client: 'Rural Energy Agency (REA)',
    completion: 'December 2025',
    tags: ['rural', 'distribution'],
    summary: 'Rural distribution works comprising 33kV lines, low voltage infrastructure and customer connections.',
    photos: ['line-construction', 'distribution-hotstick', 'trench-works', 'transformer-crew'],
  },
  {
    slug: 'kariakoo-commercial-residential',
    title: 'Commercial and Residential Electrical Works',
    location: 'Kariakoo, Dar es Salaam',
    markers: [{ label: 'Kariakoo', lat: -6.82042, lon: 39.27581, region: 'Dar-es-salaam' }],
    scope: 'Supply and installation of electrical works for commercial and residential building construction.',
    mainContractor: 'Masasi Construction Company Ltd.',
    client: 'Shinyanga Emporium 1978 Limited',
    completion: '2026',
    completionNote:
      'The company profile lists 2026 as the completion year. A completion month is not stated, and this website does not independently confirm completion status.',
    tags: ['building'],
    summary: 'Supply and installation of electrical works for a commercial and residential building.',
    photos: ['distribution-boards', 'panel-wiring', 'switchgear-room', 'switchgear-interior'],
  },
]

export const projectFilters: { id: 'all' | ProjectTag; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'rural', label: 'Rural Electrification' },
  { id: 'distribution', label: 'Power Distribution' },
  { id: 'building', label: 'Building Electrical Works' },
]

export type ServiceId = 'building' | 'distribution' | 'maintenance'

export type Service = {
  id: ServiceId
  path: string
  index: string
  nav: string
  title: string
  headline: string
  description: string
  intro: string
  capabilities: string[]
  delivery: string[]
  sectors: string[]
  quality: string
  photo: PhotoId
  gallery: PhotoId[]
  relatedTag: ProjectTag
  sceneNote: string
  metaTitle: string
  metaDescription: string
}

export const services: Service[] = [
  {
    id: 'building',
    path: '/services/building-industrial',
    index: '01',
    nav: 'Building & Industrial Electrical Works',
    title: 'Building & Industrial Electrical Works',
    headline: 'Engineering the Infrastructure Behind Every Building.',
    description:
      'Comprehensive electrical installation and integration services for commercial, industrial and residential developments.',
    intro:
      'Kapongo plans and installs the electrical systems that let a building operate: containment, wiring, distribution, lighting, fittings and the connections that feed equipment. The work is coordinated with the construction programme and handed over after inspection and commissioning.',
    capabilities: [
      'Electrical wiring and complete cabling',
      'Cable containment systems',
      'Conduits and structural cable trays',
      'Lighting networks',
      'Dedicated power circuits',
      'Switchgear panels',
      'Distribution boards',
      'Electrical fittings and accessories',
      'Equipment power integration',
      'Installation and commissioning',
      'Electrical infrastructure upgrades',
    ],
    delivery: [
      'Review drawings, site conditions and the construction sequence before installation starts.',
      'Set out containment, boards and plant positions so the building services remain accessible.',
      'Install wiring, fittings and equipment connections, then inspect, test and commission the completed installation.',
      'Hand over the installation with the records produced for that project.',
    ],
    sectors: [
      'Commercial buildings',
      'Residential developments',
      'Industrial facilities',
      'Property developments',
      'Public and institutional buildings',
    ],
    quality:
      'Installation teams work to the project specifications and applicable electrical standards. Testing and recorded results are part of completion, not an optional extra.',
    photo: 'distribution-boards',
    gallery: ['panel-wiring', 'switchgear-room', 'switchgear-interior', 'site-briefing'],
    relatedTag: 'building',
    sceneNote: 'Field photograph of indoor distribution boards, from Kapongo electrical installation work.',
    metaTitle: 'Building & Industrial Electrical Works | Kapongo Energy Tanzania',
    metaDescription:
      'Electrical installation for commercial, industrial and residential buildings in Tanzania, including wiring, containment, distribution boards, lighting and commissioning.',
  },
  {
    id: 'distribution',
    path: '/services/power-distribution',
    index: '02',
    nav: 'Power Distribution & Rural Grids',
    title: 'Power Distribution & Rural Grids',
    headline: 'Connecting Communities. Enabling Growth.',
    description:
      'Reliable power distribution infrastructure designed to extend electricity access and support growing communities.',
    intro:
      'This division covers the network between the supply point and the customer: poles, overhead lines, transformers, substations and the last connections into homes and businesses. Kapongo’s recorded rural projects include 33kV distribution lines and 33kV/11kV transformer substations delivered with named main contractors for the Rural Energy Agency.',
    capabilities: [
      'Distribution network installation and upgrading',
      'Overhead electrical lines',
      'Distribution pole erection',
      'Line stringing',
      'Transformer substations',
      'Network extension infrastructure',
      'Rural electrification',
      'Last-mile electricity connections',
      'Medium and low voltage distribution infrastructure',
    ],
    delivery: [
      'Confirm the line route, structure positions and the interface with the main contractor’s programme.',
      'Erect poles and steelwork, string conductors and install transformer equipment within the agreed scope.',
      'Complete customer connections described in the contract and support inspection before handover.',
    ],
    sectors: [
      'Rural electrification programmes',
      'Energy and infrastructure organisations',
      'Government institutions',
      'Growing towns and trading centres',
      'Main contractors delivering power projects',
    ],
    quality:
      'Medium-voltage experience recorded in the company profile includes 33kV distribution lines and 33kV/11kV transformer substations. Kapongo’s role is the electrical scope described for each contract. Where another company is the main contractor, that organisation is named as such.',
    photo: 'conductor-stringing',
    gallery: ['transformer-crew', 'transformer-lift', 'line-construction', 'distribution-hotstick'],
    relatedTag: 'distribution',
    sceneNote: 'Field photograph of a pole-mounted transformer and overhead conductor installation.',
    metaTitle: 'Power Distribution & Rural Electrification | Kapongo Energy Tanzania',
    metaDescription:
      'Power distribution and rural electrification in Tanzania, including 33kV lines, low voltage networks, distribution poles and transformer substations.',
  },
  {
    id: 'maintenance',
    path: '/services/maintenance',
    index: '03',
    nav: 'Maintenance & Repair',
    title: 'Maintenance & Repair',
    headline: 'Reliability Beyond Installation.',
    description:
      'Electrical maintenance and repair services supporting the safe, reliable and continued operation of electrical installations and associated equipment.',
    intro:
      'After an installation is in service, Kapongo supports the people who depend on it. The work covers planned maintenance, fault finding, repair and inspection so equipment can remain in operation with less avoidable interruption.',
    capabilities: [
      'Planned electrical maintenance',
      'Reactive maintenance',
      'Electrical fault diagnosis',
      'Equipment repair',
      'Electrical system inspections',
      'Ongoing technical support',
      'Operational downtime minimization',
      'Electrical system reliability',
    ],
    delivery: [
      'Agree the installation to be maintained and the access, isolation and safety arrangements.',
      'Inspect, diagnose and repair within the agreed scope, keeping the work area controlled.',
      'Record the outcome of tests and the work completed so the client knows the condition found and the action taken.',
    ],
    sectors: [
      'Commercial buildings',
      'Industrial facilities',
      'Installed distribution equipment',
      'Property and facilities teams',
      'Completed Kapongo installations',
    ],
    quality:
      'Maintenance is carried out with the same safety discipline as construction work: risk assessment, the correct protective equipment, and inspection before equipment is returned to service.',
    photo: 'panel-wiring',
    gallery: ['switchgear-interior', 'switchgear-room', 'distribution-boards', 'site-briefing'],
    relatedTag: 'building',
    sceneNote: 'Field photograph of an electrician terminating conductors inside a distribution board.',
    metaTitle: 'Electrical Maintenance & Repair | Kapongo Energy Tanzania',
    metaDescription:
      'Planned and reactive electrical maintenance, fault diagnosis, repair and inspection for installations and equipment in Tanzania.',
  },
]

export const credibility = [
  { value: '2017', label: 'Year Established' },
  { value: '30+ Years', label: "Director's Industry Experience" },
  { value: 'Class II', label: 'CRB Electrical Works Contractor' },
  { value: '33kV', label: 'Medium Voltage Project Experience' },
]

export const processSteps = [
  { index: '01', title: 'Assessment', text: 'We understand your needs and evaluate project requirements.' },
  { index: '02', title: 'Planning', text: 'We develop a clear plan with defined scope, resources and timelines.' },
  { index: '03', title: 'Execution', text: 'We deliver the project with a focus on safety, quality and coordination.' },
  { index: '04', title: 'Inspection', text: 'We verify outcomes against specifications and standards.' },
  { index: '05', title: 'Completion', text: 'We hand over the project and ensure a smooth transition.' },
]

export const advantages = [
  { index: '01', title: 'Electrical Expertise', text: 'Proven field engineering competence.' },
  { index: '02', title: 'Quality Workmanship', text: 'Commitment to relevant standards and technical requirements.' },
  { index: '03', title: 'Safety Commitment', text: 'Disciplined safety-focused operations.' },
  { index: '04', title: 'On-Time Delivery', text: 'Structured planning and schedule control.' },
  { index: '05', title: 'Integrity & Ethics', text: 'Transparent contractual accountability.' },
]

export const values = [
  { title: 'Safety First', text: 'People, sites and the public come before programme pressure.' },
  { title: 'Technical Accuracy', text: 'Installations are set out and checked against the specified requirements.' },
  { title: 'Accountability', text: 'Scope, progress and handover are clear to the client and the main contractor.' },
  { title: 'Integrity', text: 'We describe our role, our clients and our contractors as they are recorded.' },
]

export const milestones = [
  { year: '2017', text: 'Kapongo Energy Corporation Limited is established in Tanzania.' },
  { year: 'Nov 2024', text: 'Tanga rural electrification scope recorded as completed.' },
  { year: 'Apr 2025', text: 'Arusha electrical infrastructure scope recorded as completed.' },
  { year: 'Dec 2025', text: 'Bunda and Musoma rural electrification scope recorded as completed.' },
  {
    year: '2026',
    text: 'Kariakoo commercial and residential electrical works listed with 2026 as the completion year in the company profile.',
  },
]

export const team = [
  { name: 'Ally Mnyanga', role: 'Managing & Technical Director' },
  { name: 'Daudi Nyahiri', role: 'Project Manager' },
  { name: 'Jackson Kibasso', role: 'Company Secretary' },
  { name: 'Benard Leonard', role: 'Finance Manager' },
  { name: 'Clara Makonga', role: 'Safety Officer' },
  { name: 'Emmanuel Gerard', role: 'Electrical Technician' },
  { name: 'Razack Mfinanga', role: 'Electrical Technician' },
]

export const clients = ['Rural Energy Agency (REA)', 'Shinyanga Emporium 1978 Limited']

export const mainContractors = [
  'China Railway Construction Electrification Bureau Group Co. Ltd.',
  'Ceylex Engineering (PVT) Ltd.',
  'Alpha TND',
  'Masasi Construction Company Ltd.',
]

export const directorQuote =
  'With more than 30 years of experience in electrical engineering, power distribution, rural electrification, and project supervision, we remain committed to delivering reliable, safe and sustainable electrical solutions that improve lives and support growth in the communities we serve.'

export const hsePillars = [
  {
    title: 'Risk Assessments',
    text: 'Identifying and mitigating risks to protect people, assets and communities.',
  },
  {
    title: 'PPE Enforcement',
    text: 'Ensuring the correct use of personal protective equipment across project sites.',
  },
  {
    title: 'Site Inspections',
    text: 'Conducting regular inspections to verify compliance and safe working conditions.',
  },
  {
    title: 'Test Reports',
    text: 'Carrying out testing and documenting results to assure quality and reliability.',
  },
]

export const cabinetParts = [
  {
    id: 'breaker',
    title: 'Main switching device',
    text: 'Conceptual position of the principal device used to isolate a section of the installation.',
  },
  {
    id: 'busbar',
    title: 'Busbar chamber',
    text: 'Conceptual position of the conductors that distribute supply inside the cabinet.',
  },
  {
    id: 'ways',
    title: 'Outgoing ways',
    text: 'Conceptual position of the devices feeding individual circuits.',
  },
  {
    id: 'meter',
    title: 'Instrument section',
    text: 'Conceptual position of metering and indication. Not a reading or a test procedure.',
  },
]

export function projectBySlug(slug: string | undefined) {
  return projects.find((project) => project.slug === slug)
}

export function serviceById(id: ServiceId) {
  return services.find((service) => service.id === id) ?? services[0]
}
