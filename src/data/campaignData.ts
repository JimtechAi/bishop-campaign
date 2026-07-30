import { Pillar, Testimonial, GalleryItem, Milestone, FAQItem } from '../types';

import aboutPortrait from '../assets/images/about_image_1784927092848.jpg';
import backgroundImage from '../assets/images/background_image_1784927109917.jpg';
import bishopPortrait from '../assets/images/bishop_portrait_1784923760885.jpg';
import campaignLogo from '../assets/images/campaign_logo_1784927060405.jpg';
import clubGalaEvent from '../assets/images/club_gala_event_1784923790283.jpg';
import heroPortrait from '../assets/images/hero_portrait_1784927041038.jpg';
import ikejaClubCrest from '../assets/images/ikeja_club_crest_1784923747693.jpg';
import ikejaClubLogo from '../assets/images/ikeja_club_logo_1784927077520.jpg';

export const ASSETS = {
  heroPortrait,
  bishopPortrait,
  heroBg: backgroundImage,
  campaignLogo,
  ikejaCrest: ikejaClubCrest,
  ikejaLogo: ikejaClubLogo,
  aboutPortrait,
  clubGala: clubGalaEvent,
  gallery01: '/gallery-01.webp',
  gallery02: '/gallery-02.webp',
  gallery03: '/gallery-03.webp',
  gallery04: '/gallery-04.webp',
  gallery05: '/gallery5.webp',
  gallery06: '/gallery6.webp',
  gallery07: '/gallery7.webp',
  gallery08: '/gallery8.webp',
  gallery09: '/gallery9.webp',
  gallery10: '/gallery10.webp',
};

export const CANDIDATE_INFO = {
  name: 'Engr. Tolulope Oredope',
  alias: 'Bishop',
  fullTitle: 'Engr. Tolulope Oredope (Bishop)',
  position: 'Candidate for Social Secretary',
  organization: 'Ikeja Club',
  estYear: 'Est. 1966',
  electionYear: '2026',
  tagline: 'Building Connections. Creating Memorable Experiences. Strengthening Our Community.',
  motto: 'Excellence in Service, Innovation in Entertainment, Warmth in Fellowship.',
  aboutSummary: `Engr. Tolulope Oredope, affectionately known across the prestigious corridors of Ikeja Club as "Bishop", is a seasoned Registered Engineer, visionary administrator, and passionate community builder. An active member of Ikeja Club for over 8 years, Bishop has consistently demonstrated an unwavering commitment to elevating the club's social, recreational, and cultural tapestry.`,
  biography: `Engr. Tolulope Oredope holds a Master's degree in Engineering and Project Management, bringing structured precision, financial accountability, and creative flair to executive leadership. An active member of Ikeja Club in good standing for over 8 years, his involvement spans major sub-committees, sports sections, and event planning drives. As Social Secretary, Bishop aims to transform Ikeja Club into the premier luxury social hub in Lagos State — blending rich traditional fellowship with modern world-class hospitality for every member, spouse, and youth.`,
  contact: {
    address: 'Ikeja Club Complex, 23 Obafemi Awolowo Way, Ikeja, Lagos, Nigeria',
    phone: '+234 706 811 4518',
    altPhone: '+234 706 811 4518',
    whatsapp: 'https://wa.me/2347068114518',
  },
  stats: [
    { label: 'Active Club Member', value: '8+ Yrs' },
    { label: 'Major Events Supported', value: '45+' },
    { label: 'Member Satisfaction', value: '98%' },
    { label: 'Key Pillars of Vision', value: '5' },
  ],
};

export const ACHIEVEMENTS = [
  {
    id: '1',
    title: '8+ Years Active Club Member',
    subtitle: 'Unbroken loyalty and active committee participation as an active Ikeja Club member for over 8 years.',
    icon: 'Award',
  },
  {
    id: '2',
    title: '100% Event Execution Track Record',
    subtitle: 'Engineered high-profile galas, end-of-year dances, and inter-club tournaments with zero budget overruns.',
    icon: 'Sparkles',
  },
  {
    id: '3',
    title: 'Lounge & Hospitality Modernization',
    subtitle: 'Championed modern acoustic upgrades, VIP lounge comfort, and hygiene standardizations.',
    icon: 'GlassWater',
  },
  {
    id: '4',
    title: 'Inclusion & Family Welfare First',
    subtitle: 'Pioneered inclusive family fun fairs and youth engagement programs within the club.',
    icon: 'Users',
  },
];

export const MANIFESTO_PILLARS: Pillar[] = [
  {
    id: 'pillar-1',
    number: '01',
    title: 'World-Class Social & Cultural Calendar',
    shortDesc: 'Re-energizing Ikeja Club with themed galas, vintage highlife nights, family Sunday brunches, and quarterly cultural festivals.',
    fullDesc: 'We will curate an elevated, well-publicized annual social calendar featuring signature monthly events that cater to all demographics. From nostalgia-rich Highlife & Afrobeat Vintage Nights for senior members to energetic Friday Night Mixers and quarterly Family Fun Fairs.',
    iconName: 'CalendarCheck',
    badge: 'Entertainment & Culture',
    keyActionPoints: [
      'Publish a 12-Month Interactive Digital Event Calendar on day one of inauguration.',
      'Introduce the Annual Ikeja Club Heritage Gala & Awards Night.',
      'Revive Friday Night Club Live Band & Suya Evenings with top-tier live musicians.',
      'Establish quarterly Children & Family Sports & Cultural Fairs.',
    ],
    expectedImpact: 'Increased member turnout by over 60% and higher social vibrancy across all sections of the club.',
  },
  {
    id: 'pillar-2',
    number: '02',
    title: 'Hospitality, Lounge & Dining Revolution',
    shortDesc: 'Upgrading lounge aesthetics, VIP bar services, acoustics, and introducing digital table reservations.',
    fullDesc: 'The social pulse of Ikeja Club 1966 is its lounges and dining sections. We will implement engineering-backed upgrades to acoustic insulation, ambient lighting, ergonomics, bar speed, and catering hygiene standards.',
    iconName: 'UtensilsCrossed',
    badge: 'Hospitality Upgrade',
    keyActionPoints: [
      'Upgrade main lounge sound and ambient lighting with low-glare luxury LED fixtures.',
      'Institute a regular audit of food quality, drink pricing, and bartender training.',
      'Implement a digital lounge ordering & table reservation system via smartphone.',
      'Create an exclusive Executive VIP Corner for quiet business networking and hosting guests.',
    ],
    expectedImpact: 'Reduced bar wait times, premium culinary variety, and enhanced comfort for discerning members.',
  },
  {
    id: 'pillar-3',
    number: '03',
    title: 'Family, Youth & Women Inclusion',
    shortDesc: 'Creating dedicated programs for member spouses, children, and young professionals to make Ikeja Club a true home.',
    fullDesc: 'A great private members club thrives on intergenerational warmth. Engr. Tolulope Oredope (Bishop) will champion structured programs to ensure wives, children, and young members feel deeply valued and engaged.',
    iconName: 'HeartHandshake',
    badge: 'Community & Family',
    keyActionPoints: [
      'Establish the Ikeja Club Spouses & Ladies Social Circle with dedicated quarterly wellness events.',
      'Organize youth summer coding, chess, and sports bootcamps during school vacations.',
      'Introduce Young Professionals Networking Hours to foster mentorship among members.',
      'Ensure family-friendly facilities and child safety protocols during all major weekend events.',
    ],
    expectedImpact: 'Stronger family bond with Ikeja Club, making it a multi-generational legacy.',
  },
  {
    id: 'pillar-4',
    number: '04',
    title: 'Strategic Brand Partnerships & Sponsorships',
    shortDesc: 'Securing corporate sponsorships from premium beverage, telecom, and automotive brands to subsidize event costs.',
    fullDesc: 'Leveraging professional networks to forge strategic corporate partnerships. By securing high-value brand sponsorships for major club events, we will deliver world-class entertainment without overburdening the club’s treasury or members’ dues.',
    iconName: 'Briefcase',
    badge: 'Financial Sustainability',
    keyActionPoints: [
      'Partner with top beverage, banking, and luxury lifestyle brands for co-funded event sponsorships.',
      'Secure corporate discounts and exclusive member perks at partner hotels and resorts.',
      'Introduce a transparent corporate sponsorship framework with formal reporting.',
      'Maintain an emergency Social Event Stabilization Fund.',
    ],
    expectedImpact: 'Higher quality entertainment at reduced operational cost to Ikeja Club 1966.',
  },
  {
    id: 'pillar-5',
    number: '05',
    title: 'Transparent Governance & Member Welfare',
    shortDesc: 'Implementing quarterly social financial reports, automated birthday/anniversary recognitions, and welfare support.',
    fullDesc: 'Social governance must be anchored on trust, transparency, and empathy. Engr. Tolulope Oredope (Bishop) promises total transparency in all social directorate accounts alongside a proactive member welfare system.',
    iconName: 'ShieldCheck',
    badge: 'Integrity & Welfare',
    keyActionPoints: [
      'Publish quarterly itemized expenditure reports for all social functions.',
      'Launch automated Birthday & Milestone Anniversary celebration broadcasts for members.',
      'Establish a dedicated Member Social Concierge & Feedback Helpline.',
      'Instituting prompt welfare visits and honor functions for celebrating or bereaved members.',
    ],
    expectedImpact: 'Unmatched trust in social directorate management and heightened feeling of belonging.',
  },
];

export const VISION_PILLARS = MANIFESTO_PILLARS;

export const MILESTONES: Milestone[] = [
  {
    title: 'Former Assistant Social Secretary of Ikeja Club',
    category: 'Executive Leadership',
    description: 'Served as Assistant Social Secretary of Ikeja Club, organizing high-profile social functions, fostering member fellowship, and supporting executive directorate initiatives.',
    impact: 'Elevated event management standards and member satisfaction across club activities.',
  },
  {
    title: 'Former Chairman of Swimming Pool Section',
    category: 'Sectional Leadership',
    description: 'Led the Swimming Pool Section as Chairman, overseeing facility maintenance, recreational competitions, and section member welfare.',
    impact: 'Upgraded pool section standards, safety protocols, and member participation.',
  },
  {
    title: 'Former Secretary of Swimming Pool Section',
    category: 'Sectional Governance',
    description: 'Managed administrative records, member correspondence, and event schedules as Secretary of the Swimming Pool Section.',
    impact: 'Ensured efficient section administration and smooth operational communication.',
  },
  {
    title: '8+ Years Active Ikeja Club Member',
    category: 'Club Membership',
    description: 'Active member of Ikeja Club in good standing for over 8 years, consistently contributing to sports, sub-committees, and social drives.',
    impact: 'Long-standing dedication, unbroken loyalty, and active fellowship across sections.',
  },
  {
    title: 'Golden Jubilee & Anniversary Events Support',
    category: 'Event Execution',
    description: 'Contributed technical, engineering, and logistics support for major club celebrations, galas, and inter-club tournaments.',
    impact: 'Delivered flawless lighting, stage setup, and guest comfort for dignitaries.',
  },
  {
    title: 'Lounge & Facilities Refurbishment Drive',
    category: 'Infrastructure',
    description: 'Provided pro-bono engineering oversight for the renovation of club lounge areas, acoustic upgrades, and court lighting.',
    impact: 'Enhanced member comfort and saved significant operational costs for the club.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Chief O. A. Adebayo',
    role: 'Past President / Life Patron',
    membershipYears: 'Member since 1982',
    quote: 'Engr. Tolulope Oredope (Bishop) represents the exact blend of traditional respect, engineering precision, and social warmth that Ikeja Club 1966 needs right now. His vision for our social directorate is rock solid.',
    verifiedMember: true,
  },
  {
    id: 't2',
    name: 'Dr. Mrs. Folake Enitan',
    role: 'Member & Spouses Forum Convener',
    membershipYears: 'Member since 2014',
    quote: 'Bishop has always been a champion for family inclusion. His plan to introduce structured ladies wellness sessions and family Sunday galas will make Ikeja Club a second home for all our households.',
    verifiedMember: true,
  },
  {
    id: 't3',
    name: 'Otunba Segun Okunola',
    role: 'Sports Section Chairman',
    membershipYears: 'Member since 2008',
    quote: 'Whenever Bishop handles an event or project, you can sleep with both eyes closed. He pays attention to sound quality, security, food warmth, and member comfort. He has my 100% vote!',
    verifiedMember: true,
  },
  {
    id: 't4',
    name: 'Pharm. Chidi Nwachukwu',
    role: 'Executive Member',
    membershipYears: 'Member since 2017',
    quote: 'His nickname "Bishop" is well-earned — he brings peace, harmony, and joy wherever he steps. As Social Secretary, Ikeja Club will experience an unprecedented golden era of entertainment.',
    verifiedMember: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Ikeja Club 1966 Gala Night',
    category: 'club_events',
    categoryLabel: 'Club Events',
    imageUrl: ASSETS.gallery01,
    date: 'December 2025',
    description: 'Members celebrating during the annual End of Year President’s Ball in GRA Ikeja.',
  },
  {
    id: 'g2',
    title: 'Executive Fellowship Lounge',
    category: 'fellowship',
    categoryLabel: 'Fellowship & Lounges',
    imageUrl: ASSETS.gallery02,
    date: 'November 2025',
    description: 'Warm evening networking and camaraderie inside the newly upgraded Ikeja Club VIP Lounge.',
  },
  {
    id: 'g3',
    title: 'Candidate Town Hall Engagement',
    category: 'campaign',
    categoryLabel: 'Campaign Trail',
    imageUrl: ASSETS.gallery03,
    date: 'January 2026',
    description: 'Engr. Tolulope Oredope engaging members during the candidate town hall meeting.',
  },
  {
    id: 'g4',
    title: 'Senior Members Highlife & Vintage Night',
    category: 'club_events',
    categoryLabel: 'Club Events',
    imageUrl: ASSETS.gallery04,
    date: 'October 2025',
    description: 'Celebrating club traditions with classic live highlife music and traditional cuisine.',
  },
  {
    id: 'g5',
    title: 'Community Outreach & Youth Sports Tournament',
    category: 'community',
    categoryLabel: 'Community Impact',
    imageUrl: ASSETS.gallery05,
    date: 'August 2025',
    description: 'Ikeja Club youth sports tournament organized to foster community bonding and athletic spirit.',
  },
  {
    id: 'g6',
    title: 'Sectional Chairman Consultation Meeting',
    category: 'campaign',
    categoryLabel: 'Campaign Trail',
    imageUrl: ASSETS.gallery06,
    date: 'February 2026',
    description: 'Bishop consulting with sports and social sub-committee leads to align campaign pillars.',
  },
  {
    id: 'g7',
    title: 'Club Fellowship Networking Moment',
    category: 'fellowship',
    categoryLabel: 'Fellowship & Lounges',
    imageUrl: ASSETS.gallery07,
    date: 'September 2025',
    description: 'Members connecting over shared values and lively conversations in an evening fellowship session.',
  },
  {
    id: 'g8',
    title: 'Campaign Strategy Meet-Up',
    category: 'campaign',
    categoryLabel: 'Campaign Trail',
    imageUrl: ASSETS.gallery08,
    date: 'March 2026',
    description: 'Campaign volunteers and members aligning on next steps for a high-participation election day.',
  },
  {
    id: 'g9',
    title: 'Family & Community Celebration',
    category: 'community',
    categoryLabel: 'Community Impact',
    imageUrl: ASSETS.gallery09,
    date: 'July 2025',
    description: 'A family-focused social day that strengthened intergenerational ties within the club community.',
  },
  {
    id: 'g10',
    title: 'Post-Event Appreciation Session',
    category: 'club_events',
    categoryLabel: 'Club Events',
    imageUrl: ASSETS.gallery10,
    date: 'April 2026',
    description: 'A celebratory wrap-up moment recognizing volunteers, section leads, and supporting members.',
  },
];

export const FAQS: FAQItem[] = [
  {
    category: 'election',
    question: 'When and where is the Ikeja Club 1966 Election holding?',
    answer: 'The Ikeja Club 1966 Annual General Meeting & Executive Elections will hold at the Main Banquet Hall, Ikeja Club Complex, 23 Obafemi Awolowo Way, Ikeja, Lagos, Nigeria. Accreditation begins early morning.',
  },
  {
    category: 'election',
    question: 'Who is eligible to vote for Social Secretary?',
    answer: 'All financial members of Ikeja Club 1966 in good standing who have completed accreditation on or before election day are eligible to cast their votes.',
  },
  {
    category: 'vision',
    question: 'How will Engr. Tolulope Oredope (Bishop) fund the ambitious social calendar?',
    answer: 'Through a dual strategy: 1) Securing high-value corporate brand sponsorships (beverages, banks, luxury brands) to offset costs, and 2) Eliminating middleman markups through direct engineering event project management.',
  },
  {
    category: 'vision',
    question: 'What plans are in place for member spouses and children?',
    answer: 'Pillar 03 guarantees quarterly Spouse Wellness & Social Fairs, holiday youth bootcamps, and dedicated family Sunday brunches where wives and children feel celebrated as full stakeholders.',
  },
  {
    category: 'membership',
    question: 'How can I volunteer or contribute to the Bishop Campaign Committee?',
    answer: 'You can pledge your vote and sign up via the Contact section on this website, or reach out directly to the Campaign Coordinator via WhatsApp at +234 803 300 1966.',
  },
];
