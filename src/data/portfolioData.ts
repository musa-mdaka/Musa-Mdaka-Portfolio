import type {
  CapabilityGroup,
  ExperienceItem,
  PortfolioProject,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Musa Mdaka',
  headline:
    'ICT Student & Developer. Focusing on Cybersecurity, Artificial Intelligence, Infrastructure, and Software solutions for real-world impact.',
  kicker: 'About Musa',
  summary:
    '3rd Year Diploma in ICT (Application Development) student at the University of Mpumalanga specialising in Artificial Intelligence, Cybersecurity, and Infrastructure. Head of IT at Enactus UMP, founder of Skyframe Studios, and founder of IGNIT3.',
  email: 'musamdpu@gmail.com',
  phone: '+27 63 713 9876',
  phoneHref: 'tel:+27637139876',
  cvUrl: '/assets/aistudio/Musa_Mdaka_CV_8697d544.pdf',
  cvFileName: 'Musa_Mdaka_CV.pdf',
  skyframeUrl: 'https://skyframe-studios.netlify.app/',
  skyframeLogo: '/assets/aistudio/Skyframe_Studio_78ab3200.png',
  enactusHubLogo: '/assets/aistudio/favicon_fc3f19f7.jpeg',
  enactusSubcommitteeLogo: '/assets/aistudio/logo_3d637ff7.jpeg',
  ignit3Logo: '/assets/aistudio/IMG-20260615-WA0022_1__ced42e00.jpg',
  githubUrl: 'https://github.com/musa-mdaka',
  linkedinUrl:
    'https://www.linkedin.com/in/musa-mdaka-584961339?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  instagramUrl: 'https://www.instagram.com/musa.mdaka?stkn=MXFmZzQycGcxeTV1Zg==',
  netlifyPortfolioUrl: 'https://musa-mdaka-portfolio.netlify.app',
  heroPortrait: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_18.30.13_401d1221.jpeg',
  lifestylePortrait: '/assets/aistudio/profile1_a7621218.jpeg',
  goldenPortrait: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_18.34.52_ae5bfc78.jpeg',
  communityPhoto: '/assets/aistudio/profile3_1fa0e7bd.jpeg',
  secondaryPortrait: '/assets/aistudio/profile5_754494f8.jpeg',
  languages: [
    'English',
    'Afrikaans',
    'Xhosa',
    'Siswati',
    'Setswana',
    'Xitsonga',
    'Zulu',
  ],
};

export const KEY_METRICS = [
  {
    value: 'Enactus',
    label: 'Head of IT · Hub & Subcommittee',
    detail: 'Digital operations hub and subcommittee web platform for Enactus UMP',
    logoUrl: '/assets/aistudio/favicon_fc3f19f7.jpeg',
  },
  {
    value: 'Skyframe',
    label: 'IT Solutions & Web Studio',
    detail: 'End-to-end web engineering, UI/UX, and technical infrastructure studio',
    logoUrl: '/assets/aistudio/Skyframe_Studio_78ab3200.png',
  },
  {
    value: 'IGNIT3',
    label: 'Red Bull Founding Partner',
    detail: 'Student-led multi-sport campus movement & strategic partnerships',
    logoUrl: '/assets/aistudio/IMG-20260615-WA0022_1__ced42e00.jpg',
  },
  {
    value: '2027',
    label: 'Final-Year DICT Track',
    detail: 'University of Mpumalanga · Application Development, AI & Security',
    logoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_13.24.53_3b27646c.jpeg',
  },
];

export const DEFAULT_PROJECTS: PortfolioProject[] = [
  {
    id: 'the-enactus-hub',
    title: 'The Enactus Hub',
    category: 'software',
    summary:
      'Web app for the Enactus UMP executive committee to log portfolio progress reports, upload minutes and proof of progress, and share resources.',
    description:
      'Built collaboratively in Google AI Studio for the Enactus UMP executive committee. Features dedicated tabs for each executive portfolio, view-only access for Faculty Advisors, and integrated Microsoft Teams and Google Drive resource panels.',
    role: 'Developer · Enactus UMP',
    focus: 'Executive Reporting & Resource Hub',
    stack: ['Tailwind CSS', 'Firebase', 'React', 'Google AI Studio'],
    status: 'Live Web App',
    year: '2026 – Present',
    liveUrl: 'https://enactus-hub.netlify.app/',
    repoUrl: 'https://github.com/musa-mdaka',
    imageUrl: '/assets/aistudio/favicon_fc3f19f7.jpeg',
    logoUrl: '/assets/aistudio/favicon_fc3f19f7.jpeg',
    imageFit: 'contain',
    featured: true,
    published: true,
    sortOrder: 1,
    source: 'bundled',
  },
  {
    id: 'enactus-subcommittee',
    title: 'Enactus Subcommittee',
    category: 'software',
    summary:
      'Dedicated Enactus subcommittee application portal presenting leadership structures, committee initiatives, and campus recruitment.',
    description:
      'Built and deployed to give Enactus UMP subcommittee applications and teams a structured digital home. Highlights committee portfolios, leadership accountability, and applicant intake with responsive design tailored for mobile and desktop visitors.',
    role: 'Web Architect & Developer',
    focus: 'Subcommittee Applications & Structure',
    stack: ['HTML5 & CSS3', 'JavaScript', 'UI/UX', 'Netlify'],
    status: 'Live Website',
    year: '2026',
    liveUrl: 'https://enactus-subcomittee.netlify.app/',
    repoUrl: 'https://github.com/musa-mdaka',
    imageUrl: '/assets/aistudio/logo_3d637ff7.jpeg',
    logoUrl: '/assets/aistudio/logo_3d637ff7.jpeg',
    imageFit: 'contain',
    featured: false,
    published: true,
    sortOrder: 2,
    source: 'bundled',
  },
  {
    id: 'tag-me-prototype',
    title: 'TAG ME',
    category: 'prototype',
    summary:
      'Services marketplace prototype for South Africa connecting independent service providers and businesses to customers.',
    description:
      'Marketplace app prototype connecting independent service providers and businesses with customers across South Africa. Supports customer, individual provider, business provider, and administrator roles with category and area discovery, verified provider profiles, enquiries, quotations, bookings, reviews, and admin moderation.',
    role: 'Designer & Developer',
    focus: 'South African Services Marketplace',
    stack: ['UI/UX Prototype', 'Multi-Role Architecture', 'Bookings & Quotes', 'Firebase'],
    status: 'Prototype',
    year: '2026',
    liveUrl: '',
    repoUrl: 'https://github.com/musa-mdaka',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_13.36.46_131ce4d8.jpeg',
    logoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_13.36.46_131ce4d8.jpeg',
    imageFit: 'contain',
    featured: false,
    published: true,
    sortOrder: 3,
    source: 'bundled',
  },
  {
    id: 'ignit3-campus-movement',
    title: 'IGNIT3 Campus Movement',
    category: 'venture',
    summary:
      'Student-led multi-sport championship and campus movement founded in partnership with Red Bull South Africa, leading creative and event execution.',
    description:
      'Founded and scaled IGNIT3 into an active multi-sport student community and sport championship with Red Bull South Africa as founding partner. Responsible for negotiating brand partnerships, directing creative media, and coordinating a multidisciplinary core team.',
    role: 'Founder & Movement Director',
    focus: 'Sport Championship & Partnerships',
    stack: ['Leadership', 'Event Operations', 'Brand Strategy', 'Stakeholder Mgmt'],
    status: 'Active Venture',
    year: '2025 – Present',
    liveUrl: '',
    repoUrl: '',
    imageUrl: '/assets/aistudio/IMG-20260615-WA0022_1__ced42e00.jpg',
    logoUrl: '/assets/aistudio/IMG-20260615-WA0022_1__ced42e00.jpg',
    imageFit: 'contain',
    featured: false,
    published: true,
    sortOrder: 4,
    source: 'bundled',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'enactus-ump',
    period: 'Sep 2026 – Present',
    role: 'Head of Information Technology',
    organization: 'Enactus — University of Mpumalanga',
    location: 'Mbombela, Mpumalanga (Hybrid)',
    type: 'Apprenticeship · Leadership',
    featured: true,
    logoUrl: '/assets/aistudio/favicon_fc3f19f7.jpeg',
    highlights: [
      'Oversee information technology infrastructure, IT strategy, and digital platforms including The Enactus Hub and Subcommittee applications.',
      'Contribute to public speaking, team leadership, business innovation, and strategic stakeholder networking.',
    ],
  },
  {
    id: 'skyframe-studios',
    period: '2026 – Present',
    role: 'Founder & Lead Developer',
    organization: 'Skyframe Studios',
    location: 'Benoni & Mbombela, ZA',
    type: 'IT Solutions & Web Studio',
    featured: true,
    url: 'https://skyframe-studios.netlify.app/',
    logoUrl: '/assets/aistudio/Skyframe_Studio_78ab3200.png',
    highlights: [
      'Deliver full-stack web solutions, UI/UX design, database integration, and IT infrastructure support for growing organisations.',
      'Architect modern client and organisational platforms combining clean engineering with resilient deployment.',
    ],
  },
  {
    id: 'ump-tutor',
    period: 'Feb 2026 – Present',
    role: 'ICT Tutor & Guest Lecturer',
    organization: 'University of Mpumalanga',
    location: 'Mbombela, Mpumalanga (Hybrid)',
    type: 'Full-Time Academic Support',
    logoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_13.24.53_3b27646c.jpeg',
    highlights: [
      'Provide academic tutoring, guest lecturing, technical assistance, and administrative support to fellow ICT students.',
      'Foster collaborative learning and educational leadership within the university’s ICT community.',
    ],
  },
  {
    id: 'ignit3',
    period: '2025 – Present',
    role: 'Founder',
    organization: 'IGNIT3 (Student-Led Multi-Sport Movement)',
    location: 'Mpumalanga, ZA',
    type: 'Founding Partner: Red Bull South Africa',
    logoUrl: '/assets/aistudio/IMG-20260615-WA0022_1__ced42e00.jpg',
    highlights: [
      'Founded and lead a multi-sport campus movement and championship backed by Red Bull South Africa as founding partner.',
      'Negotiate brand partnerships and direct a core team across creative production, coordination, and live events.',
    ],
  },
  {
    id: 'ump-education',
    period: '2025 – Present (Final Year)',
    role: 'Diploma in ICT in Application Development',
    organization: 'University of Mpumalanga',
    location: 'Mbombela, ZA',
    type: 'Education',
    logoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_13.24.53_3b27646c.jpeg',
    highlights: [
      'Successfully completed second year (2026); progressing to third and final year of the diploma in 2027.',
      'Key modules: Software Engineering, Application Development, Communication Networking, Information Systems, Computing Theory, IT Project Management.',
    ],
  },
  {
    id: 'del-forno',
    period: 'Dec 2022',
    role: 'Waiter / Bartender',
    organization: 'Del Forno',
    location: 'Benoni, ZA',
    type: 'Hospitality',
    highlights: [
      'Assisted with high-tempo food and beverage service as a floor runner and semi-bartender.',
    ],
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    index: '01',
    title: 'Development & Code',
    items: [
      'Java',
      'C++',
      'PHP',
      'HTML5 & CSS3',
      'JavaScript & TypeScript',
      'Delphi',
      'Python',
      'Application Engineering',
    ],
  },
  {
    index: '02',
    title: 'Platforms & Cloud',
    items: [
      'Firebase (Auth & Firestore)',
      'MySQL',
      'FlutterFlow',
      'Cisco Packet Tracer',
      'Figma',
      'GoHighLevel',
      'Microsoft Office Suite',
    ],
  },
  {
    index: '03',
    title: 'Systems & Security',
    items: [
      'Artificial Intelligence',
      'Cybersecurity Foundations',
      'IT Infrastructure & Strategy',
      'Communication Networking',
      'Technology Management',
      'Technical Support & Services',
    ],
  },
  {
    index: '04',
    title: 'Leadership & Modules',
    items: [
      'Software Engineering',
      'Information Systems',
      'IT Service & Project Management',
      'Guest Lecturing & Tutoring',
      'Entrepreneurship & Strategy',
      'Event & Team Leadership',
    ],
  },
];

export const REFERENCES = [
  {
    name: 'Ms MP Leutle',
    role: 'UMP Lecturer',
    contact: 'Precious.Leutle@ump.ac.za · 013 002 0398',
  },
  {
    name: 'Mr R Hlangwani',
    role: 'UMP Lecturer',
    contact: 'RIVALANI.HLANGWANI@ump.ac.za · 013 002 0143',
  },
  {
    name: 'Mr H Knoetze',
    role: 'HoD Technology',
    contact: 'hennie@bhs.co.za',
  },
  {
    name: 'Mr T.M Bongwe',
    role: 'Manager, Del Forno',
    contact: '073 641 2875',
  },
];
