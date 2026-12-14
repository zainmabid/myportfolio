/**
 * SINGLE SOURCE OF TRUTH FOR ALL PORTFOLIO CONTENT
 *
 * Strongly typed content configuration. To add, edit, or remove any project,
 * certification, brand, skill, or experience entry, update this file only.
 */

export interface PersonInfo {
  name: string;
  headline: string;
  location: string;
  relocationStatus: string;
  email: string;
  phone: string;
  linkedin: string;
  about: string;
  yearsExperience: number;
  avatar?: string;
}

export interface Brand {
  id: string;
  name: string;
  descriptor?: string;
  logo?: string; // Optional image URL for future logo graphics
}

export type ProjectTag =
  | 'All'
  | 'RFID'
  | 'Barcode'
  | 'Asset tracking'
  | 'WIP automation'
  | 'Warehouse'
  | 'ERP';

export interface ProjectBento {
  context: string;
  fix: string;
  reality: string;
}

export interface Project {
  id: string;
  title: string;
  client: string;
  industry: string;
  tags: string[];
  bento: ProjectBento;
  description: string;
  outcomes: string[];
  fullCaseStudy?: {
    challenge: string;
    solution: string;
    hardwareDeployed?: string[];
  };
}

export interface PillarPoint {
  title: string;
  description: string;
}

export interface PillarItem {
  id: string;
  number: string;
  tag: string;
  title: string;
  points: PillarPoint[];
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  iconName: 'Package' | 'GraduationCap' | 'Paintbrush' | 'Factory' | 'Warehouse' | 'Landmark' | 'Building2';
}

export interface SubSectorItem {
  id: string;
  title: string;
  description: string;
  statusTag: 'Active Scope' | 'Deployed Use-Case';
  iconName: 'Building2' | 'Database' | 'GraduationCap' | 'QrCode' | 'Package' | 'Paintbrush' | 'Warehouse';
}

export interface ImpactVertical {
  id: string;
  iconName: 'Shield' | 'Landmark' | 'GraduationCap' | 'Factory';
  title: string;
  description: string;
  tag: string;
  statusTag?: string;
  canExpand?: boolean;
  subSectors?: SubSectorItem[];
}

export interface SkillGroup {
  id: string;
  category: string;
  coreFocus: string;
  skills: string[];
}

export type CertificationGroup = 'Business and project' | 'Cloud, network and security' | 'Sales and marketing' | 'All';

export interface CertificationItem {
  id: string;
  group: 'Business and project' | 'Cloud, network and security' | 'Sales and marketing';
  issuer: string;
  title: string;
  year?: string;
  credentialUrl?: string;
  image?: string;
  issuerLogo?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  badgeTag: string;
  timeline: string;
  coreValue: string;
  badgeStyle?: 'foundation' | 'governance';
  dates?: string;
  status?: string;
}

export type BadgeGroup =
  | 'All'
  | 'CISCO Networking Academy'
  | 'PMI & IBM'
  | 'Google Cloud & Gemini'
  | 'Internet Society (ISOC)'
  | 'Cloud, Security & Agile';

export interface VerifiedBadge {
  id: string;
  title: string;
  shortLabel?: string;
  issuer: string;
  group:
    | 'CISCO Networking Academy'
    | 'PMI & IBM'
    | 'Google Cloud & Gemini'
    | 'Internet Society (ISOC)'
    | 'Cloud, Security & Agile';
  date: string;
  badgeUrl: string;
  image: string;
  category: string;
  verificationType?: string;
  description: string;
}

export interface JourneyMilestone {
  period: string;
  headline: string;
  subhead: string;
  points: string[];
}

export interface JourneyData {
  headline: string;
  paragraphs: string[];
  milestones: JourneyMilestone[];
}

export interface HeroHeadlineConfig {
  staticPrefix: string;
  rotatingStatements: string[];
  rotationIntervalMs?: number;
}

export interface VCardContactConfig {
  fullName: string;
  mobile: string;
  personalEmail: string;
  workEmail: string;
  organization: string;
  website: string;
  title: string;
  qrImage: string;
  vcfFile: string;
  heading: string;
  subline: string;
}

export interface PortfolioData {
  person: PersonInfo;
  vCard: VCardContactConfig;
  heroHeadline: HeroHeadlineConfig;
  journey: JourneyData;
  brands: Brand[];
  pillars: PillarItem[];
  projects: Project[];
  industries: IndustryItem[];
  impactVerticals: ImpactVertical[];
  skillGroups: SkillGroup[];
  googleProfileUrl: string;
  googleDevProfileUrl: string;
  credlyProfileUrl: string;
  isocProfileUrl: string;
  education: EducationItem[];
}

export const PORTFOLIO_DATA: PortfolioData = {
  person: {
    name: 'Zain M. Abid',
    headline: 'Founder & Managing Director, Zaintegrated Solutions | Connecting Physical Operations with Digital ERP',
    location: 'Lahore, Pakistan',
    relocationStatus: 'Open to relocation',
    email: 'info@zaintegrated.com',
    phone: '+92 320 527 0594',
    linkedin: 'https://www.linkedin.com/in/zainmabid/',
    yearsExperience: 10,
    avatar: '/zain-portrait.jpg',
    about:
      'For over a decade, I’ve operated at the intersection of enterprise software, technology leadership, and business scale. Today, I solve one of the most expensive leaks in supply chains: bridging the gap between fast-moving manufacturing floors and central ERP ledgers using custom RFID, barcode tracking, and Industry 4.0 automation.'
  },

  vCard: {
    fullName: 'Zain M. Abid',
    mobile: '+923205270594',
    personalEmail: 'zainmabid@gmail.com',
    workEmail: 'info@zaintegrated.com',
    organization: 'ZAIntegrated Solutions',
    website: 'https://zaintegrated.com',
    title: 'Founder & Managing Director | Solutions Architect & Consultant',
    qrImage: '/zain-vcard-qr.png',
    vcfFile: '/Zain-M-Abid.vcf',
    heading: 'SCAN TO SAVE CONTACT',
    subline: "Let's Connect & Collaborate"
  },

  heroHeadline: {
    staticPrefix: 'I turn business challenges into',
    rotatingStatements: [
      'Technology Leadership & Strategy.',
      'Business Growth & Transformation.',
      'Enterprise Software & Integration.',
      'Digital Transformation & Innovation.',
      'RFID, IoT & Industrial Automation.'
    ],
    rotationIntervalMs: 3800
  },

  journey: {
    headline: 'A Decade of Strategy. Grounded on the Factory Floor.',
    paragraphs: [
      "I didn't start out in tracking hardware. The first 8 years of my career were spent deep inside tech ecosystems—managing high-stakes enterprise sales, architecting complex CRM/ERP software solutions, and aligning business vision with engineering execution.",
      "But as I watched large-scale corporate strategies deploy, I saw a repeating blind spot: beautiful software dashboards completely blind to the chaotic reality of physical production floors.",
      "For the past 2 years, I have focused exclusively on fixing that specific disconnect. By blending my foundational software background with specialized Industry 4.0 operational automation, I design RFID, barcode, and asset tracking systems built for the human operators who actually use them."
    ],
    milestones: [
      {
        period: 'Years 1 – 8',
        headline: 'Enterprise Software, CRM/ERP & Tech Strategy',
        subhead: 'Inside tech ecosystems, systems integration, and business scale',
        points: [
          'High-stakes enterprise technology consulting and solutions architecture',
          'Aligning executive business vision with robust engineering execution',
          'Deploying enterprise CRM, ERP middleware, and scalable tech platforms'
        ]
      },
      {
        period: 'Last 2 Years',
        headline: 'Grounded on the Factory Floor: Industry 4.0 & RFID',
        subhead: 'Eliminating the physical-to-digital disconnect at Zaintegrated Solutions',
        points: [
          'Configuring tracking hardware so managers know where assets are across plant zones instantly',
          'Deploying bulletproof RFID and barcode workflows built for real human operators',
          'Synchronizing fast-moving production floors with central ERP ledgers with zero discrepancy'
        ]
      }
    ]
  },

  brands: [
    {
      id: 'diamond-paints',
      name: 'Diamond Paints',
      descriptor: 'Industrial Manufacturing',
      logo: '/brands/diamond-paints.png'
    },
    {
      id: 'unilever',
      name: 'Unilever',
      descriptor: 'FMCG & Consumer Goods',
      logo: '/brands/unilever.png'
    },
    {
      id: 'bata',
      name: 'Bata',
      descriptor: 'Footwear & Retail Chain',
      logo: '/brands/bata.png'
    },
    {
      id: 'beaconhouse',
      name: 'Beaconhouse',
      descriptor: 'Education Network',
      logo: '/brands/beaconhouse.png'
    },
    {
      id: 'stza',
      name: 'STZA (Govt)',
      descriptor: 'Special Technology Zones Authority',
      logo: '/brands/stza.png'
    },
    {
      id: 'nippon-paint',
      name: 'Nippon Paint',
      descriptor: 'Coatings & Chemical Manufacturing',
      logo: '/brands/nippon-paint.png'
    },
    {
      id: 'parkview-city',
      name: 'ParkView City',
      descriptor: 'Real Estate & Infrastructure',
      logo: '/brands/parkview-city.png'
    },
    {
      id: 'fauji-foods',
      name: 'Fauji Foods',
      descriptor: 'Food & Dairy Processing',
      logo: '/brands/fauji-foods.png'
    },
    {
      id: 'reliance-corp',
      name: 'Reliance Corporation',
      descriptor: 'Importers & IT Consultants',
      logo: '/brands/reliance-corp.png'
    },
    {
      id: 'ptcl',
      name: 'PTCL',
      descriptor: 'Telecommunications Network',
      logo: '/brands/ptcl.png'
    },
    {
      id: 'pmas-arid',
      name: 'PMAS Arid Agriculture University (Govt)',
      descriptor: 'Public Sector University',
      logo: '/brands/pmas-arid.png'
    },
    {
      id: 'iiui',
      name: 'IIUI (Govt)',
      descriptor: 'International Islamic University',
      logo: '/brands/iiui.png'
    },
    {
      id: 'ntu',
      name: 'NTU (Govt)',
      descriptor: 'National Textile University',
      logo: '/brands/ntu.png'
    },
    {
      id: 'dwatson',
      name: 'D. Watson',
      descriptor: 'Retail Pharmacy & Consumer Chain',
      logo: '/brands/dwatson.png'
    },
    {
      id: 'orient',
      name: 'Orient',
      descriptor: 'Electronics & Home Appliances',
      logo: '/brands/orient.png'
    },
    {
      id: 'abhi',
      name: 'Abhi Microfinance Bank',
      descriptor: 'Fintech & Microfinance Banking',
      logo: '/brands/abhi.png'
    },
    {
      id: 'rspn',
      name: 'RSPN',
      descriptor: 'Rural Support Programmes Network',
      logo: '/brands/rspn.png'
    },
    {
      id: 'action-against-hunger',
      name: 'Action Against Hunger',
      descriptor: 'International Humanitarian NGO',
      logo: '/brands/action-against-hunger.png'
    },
    {
      id: 'fao',
      name: 'FAO (United Nations)',
      descriptor: 'Food and Agriculture Organization',
      logo: '/brands/fao.png'
    },
    {
      id: 'unodc',
      name: 'UNODC (United Nations)',
      descriptor: 'Office on Drugs and Crime',
      logo: '/brands/unodc.png'
    },
    {
      id: 'shell',
      name: 'Shell',
      descriptor: 'Energy & Petroleum Multinational',
      logo: '/brands/shell.png'
    },
    {
      id: 'arl',
      name: 'Attock Refinery Limited (ARL)',
      descriptor: 'Crude Oil Refining & Petrochemicals',
      logo: '/brands/arl.png'
    },
    {
      id: 'sazgar',
      name: 'Sazgar Engineering',
      descriptor: 'Automotive & Heavy Manufacturing',
      logo: '/brands/sazgar.png'
    },
    {
      id: 'nccpl',
      name: 'NCCPL',
      descriptor: 'National Clearing Company of Pakistan',
      logo: '/brands/nccpl.png'
    },
    {
      id: 'outfitters',
      name: 'Outfitters',
      descriptor: 'Fashion Apparel & Retail Chain',
      logo: '/brands/outfitters.png'
    },
    {
      id: 'cass',
      name: 'CASS',
      descriptor: 'Center for Aerospace & Security Studies',
      logo: '/brands/cass.png'
    },
    {
      id: 'graana',
      name: 'Graana',
      descriptor: 'PropTech & Real Estate Portal',
      logo: '/brands/graana.png'
    },
    {
      id: 'qau',
      name: 'Quaid-i-Azam University (Govt)',
      descriptor: 'Public Research University',
      logo: '/brands/qau.png'
    },
    {
      id: 'giga-mall',
      name: 'Giga Mall',
      descriptor: 'Retail Mall & Commercial Complex',
      logo: '/brands/giga-mall.png'
    },
    {
      id: 'davis-pharma',
      name: 'Davis Pharma',
      descriptor: 'Pharmaceuticals & Healthcare',
      logo: '/brands/davis-pharma.png'
    },
    {
      id: 'shaukat-khanum',
      name: 'Shaukat Khanum',
      descriptor: 'Memorial Cancer Hospital & Research',
      logo: '/brands/shaukat-khanum.png'
    },
    {
      id: 'xpress-logistics',
      name: 'Xpress Logistics',
      descriptor: 'Supply Chain & Freight Forwarding',
      logo: '/brands/xpress-logistics.png'
    },
    {
      id: 'iwmi',
      name: 'IWMI (International)',
      descriptor: 'Water Management Research Institute',
      logo: '/brands/iwmi.png'
    },
    {
      id: 'colgate-palmolive',
      name: 'Colgate-Palmolive',
      descriptor: 'Consumer Goods & Personal Care',
      logo: '/brands/colgate-palmolive.png'
    },
    {
      id: 'daewoo-express',
      name: 'Daewoo Express',
      descriptor: 'Intercity Transport & Travel',
      logo: '/brands/daewoo-express.png'
    },
    {
      id: 'daewoo-fastex',
      name: 'Daewoo Fastex',
      descriptor: 'Courier & Cargo Logistics',
      logo: '/brands/daewoo-fastex.png'
    },
    {
      id: 'sitara-textile',
      name: 'Sitara Textile',
      descriptor: 'Textile Manufacturing & Exports',
      logo: '/brands/sitara-textile.png'
    },
    {
      id: 'kohinoor-mills',
      name: 'Kohinoor Mills',
      descriptor: 'Composite Textile & Apparel',
      logo: '/brands/kohinoor-mills.png'
    },
    {
      id: 'pak-suzuki',
      name: 'Pak Suzuki Motor Co.',
      descriptor: 'Automotive & Engine Assembly',
      logo: '/brands/pak-suzuki.png'
    },
    {
      id: 'sitara-chemical',
      name: 'Sitara Chemical Industries',
      descriptor: 'Industrial Chlor-Alkali & Chemicals',
      logo: '/brands/sitara-chemical.png'
    },
    {
      id: 'beechtree',
      name: 'Beechtree',
      descriptor: 'Pret Fashion & Apparel Retail',
      logo: '/brands/beechtree.png'
    },
    {
      id: 'paf-iast',
      name: 'Pak-Austria Fachhochschule (PAF-IAST)',
      descriptor: 'Applied Sciences & Technology',
      logo: '/brands/paf-iast.png'
    },
    {
      id: 'paf-hospital',
      name: 'PAF Hospital (Islamabad)',
      descriptor: 'Military Healthcare & Clinical Services',
      logo: '/brands/paf-hospital.png'
    },
    {
      id: 'telenor',
      name: 'Telenor',
      descriptor: 'Telecommunications Network',
      logo: '/brands/telenor.png'
    },
    {
      id: 'ufone',
      name: 'Ufone 4G',
      descriptor: 'Telecommunications Network',
      logo: '/brands/ufone.png'
    },
    {
      id: 'mobilink-bank',
      name: 'Mobilink Microfinance Bank',
      descriptor: 'Digital Banking & Microfinance',
      logo: '/brands/mobilink-bank.png'
    },
    {
      id: 'rwmc',
      name: 'RWMC (Govt)',
      descriptor: 'Rawalpindi Waste Management Company',
      logo: '/brands/rwmc.png'
    },
    {
      id: 'mashmoom',
      name: 'Mashmoom',
      descriptor: 'Food & Beverage Processing',
      logo: '/brands/mashmoom.png'
    },
    {
      id: 'elo',
      name: 'elo (Export Leftovers)',
      descriptor: 'Apparel & E-Commerce Retail',
      logo: '/brands/elo.png'
    },
    {
      id: 'bebejan',
      name: 'Be Be Jan',
      descriptor: 'Hospitality & Healthcare Textiles',
      logo: '/brands/bebejan.png'
    },
    {
      id: 'concordia-colleges',
      name: 'Concordia Colleges',
      descriptor: 'Beaconhouse Higher Education',
      logo: '/brands/concordia-colleges.png'
    },
    {
      id: 'capital-smart-city',
      name: 'Capital Smart City',
      descriptor: 'Smart Urban Development & Infrastructure',
      logo: '/brands/capital-smart-city.png'
    },
    {
      id: 'cpec',
      name: 'CPEC Secretariat (Govt)',
      descriptor: 'China-Pakistan Economic Corridor',
      logo: '/brands/cpec.png'
    },
    {
      id: 'finca',
      name: 'FINCA Microfinance Bank',
      descriptor: 'Banking & Financial Services',
      logo: '/brands/finca.png'
    }
  ],

  pillars: [
    {
      id: 'pillar-industry-4',
      number: '01',
      tag: 'INDUSTRY 4.0 & IOT',
      title: 'Industry 4.0 & IoT Architecture',
      points: [
        {
          title: 'Smart Ecosystems',
          description: 'Designing and deploying IoT-enabled frameworks, automated inventory loops, and real-time tracking systems.'
        },
        {
          title: 'Auto-ID Integration',
          description: 'Bridging operational hardware (RFID, Barcoding, Sensors) seamlessly with backend enterprise layers.'
        },
        {
          title: 'Workflow Automation',
          description: 'Re-engineering manual legacy processes into high-speed, automated digital systems.'
        }
      ]
    },
    {
      id: 'pillar-defense-govtech',
      number: '02',
      tag: 'DEFENSE & GOVTECH',
      title: 'Strategic Defense & GovTech Consulting',
      points: [
        {
          title: 'Mission-Critical Systems',
          description: 'Consulting on high-security software deployments for state enterprises and strategic defense sectors under strict NDAs.'
        },
        {
          title: 'Public Sector Digitization',
          description: 'Modernizing operations for public IT, administrative bodies, and tech/tax compliance institutions.'
        },
        {
          title: 'EdTech Infrastructure',
          description: 'Transforming university management networks, student ERP lifecycles, and institutional workflows.'
        }
      ]
    },
    {
      id: 'pillar-enterprise-erp',
      number: '03',
      tag: 'ENTERPRISE & ERP',
      title: 'Enterprise Solutions & ERP Management',
      points: [
        {
          title: 'System Auditing',
          description: 'Conducting comprehensive diagnostic evaluations of existing corporate and institutional tech stacks.'
        },
        {
          title: 'ERP Deployment',
          description: 'Guiding the selection, customization, and deployment of scalable ERP suites for cross-department synchronization.'
        },
        {
          title: 'Data-Driven Operations',
          description: 'Structuring management systems that turn messy operational data into clean, actionable leadership dashboards.'
        }
      ]
    },
    {
      id: 'pillar-procurement-tenders',
      number: '04',
      tag: 'PROCUREMENT & TENDERS',
      title: 'Procurement Excellence & Tender Bidding',
      points: [
        {
          title: 'PPRA Compliance',
          description: 'Masterful navigation of Pakistan’s public procurement frameworks, handling technical compliance and institutional protocols.'
        },
        {
          title: 'Global Frameworks (UNGM)',
          description: 'Structuring airtight technical proposals aligned with international vetting and United Nations procurement criteria.'
        },
        {
          title: 'End-to-End Bid Management',
          description: 'Managing technical evaluation response documents to capture and win high-stakes public tenders.'
        }
      ]
    }
  ],

  projects: [
    {
      id: 'wip-diamond-paints',
      title: 'WIP Manufacturing Traceability System',
      client: 'Diamond Paints',
      industry: 'Paint & Chemical Manufacturing',
      tags: ['MANUFACTURING', 'AUTOMATION'],
      bento: {
        context: 'Fast-moving production floors with manual inventory tracking leaks.',
        fix: 'Engineered custom RFID layout integrated natively into the central software architecture.',
        reality: 'Real-time physical item ledger updates without human logging delays.'
      },
      description: 'Engineered end-to-end WIP automation for paint chemical blending and tinning gates.',
      outcomes: [
        'Integrated durable RFID tracking checkpoints at each manufacturing gate',
        'Directly synchronized batch progress with central ERP production orders',
        'Eliminated paper travel cards and boosted real-time shop-floor visibility'
      ],
      fullCaseStudy: {
        challenge: 'Chemical blending and tinning stages relied on paper travel cards, preventing real-time production visibility and complicating lot traceability.',
        solution: 'Integrated durable barcode and RFID WIP tracking checkpoints at each manufacturing gate, automatically synchronising batch progress with ERP production orders.',
        hardwareDeployed: ['Chemical-resistant thermal labels', 'Stationary barcode scanners', 'Industrial touch HMI panels']
      }
    },
    {
      id: 'rfid-unilever',
      title: 'Enterprise Physical Asset Intelligence',
      client: 'Unilever',
      industry: 'Consumer Goods (FMCG)',
      tags: ['FMCG', 'ASSET RECOVERY'],
      bento: {
        context: 'High-value enterprise assets dispersed across corporate facilities with fragmented manual logs.',
        fix: 'Structured on-metal passive UHF RFID tagging scheme paired with mobile handheld verification.',
        reality: '100% audit-verified inventory registers with zero manual reconciliations.'
      },
      description: 'Enterprise passive UHF RFID asset tracking system to monitor critical facilities equipment.',
      outcomes: [
        'Formulated enterprise RFID tagging strategy and multi-zone reader deployment plan',
        'Streamlined asset identification, custody transfer and lifecycle verification',
        'Delivered handheld verification protocols and site operational roadmaps'
      ],
      fullCaseStudy: {
        challenge: 'Tracking distributed fixed and movable enterprise assets across facilities with manual reconciliation created inventory discrepancies and audit delays.',
        solution: 'Engineered an end-to-end passive UHF RFID tagging scheme paired with fixed portal readers and handheld mobile terminals, feeding reconciled asset positions directly into corporate registries.',
        hardwareDeployed: ['Passive UHF on-metal & standard tags', 'Handheld RFID terminals', 'Fixed dock door readers']
      }
    },
    {
      id: 'barcode-beaconhouse',
      title: 'High-Throughput Distribution & Asset System',
      client: 'Beaconhouse & Retail Networks',
      industry: 'Education & Commercial Networks',
      tags: ['SUPPLY CHAIN', 'BARCODE'],
      bento: {
        context: 'Multi-site operations lacked standardized physical IDs, causing multi-week audit backlogs.',
        fix: 'Deployed resilient polyester barcode tags with automated batch-printing and mobile scanning pipelines.',
        reality: 'Annual audit cycles reduced from 4 weeks to 48 hours with verified physical reconciliation.'
      },
      description: 'Standardized barcode-based physical asset tracking across multi-site regional facilities.',
      outcomes: [
        'Standardised labelling and barcode scanning workflows for regional field teams',
        'Specced industrial thermal printers and rugged mobile computers',
        'Supervised user acceptance testing and regional deployment support'
      ],
      fullCaseStudy: {
        challenge: 'Multi-campus educational infrastructure lacked standardised physical identification, making annual asset audits time-consuming and error-prone.',
        solution: 'Rolled out resilient polyester 1D/2D asset tags with batch-printing pipelines and handheld scanner audit scripts, drastically reducing audit cycles.',
        hardwareDeployed: ['Industrial thermal transfer barcode printers', '2D rugged handheld scanners', 'Resilient synthetic label stock']
      }
    },
    {
      id: 'hardware-consulting',
      title: 'Turnkey Auto-ID Hardware Architecture',
      client: 'Warehouse & Industrial Operations',
      industry: 'Warehousing & Logistics',
      tags: ['INDUSTRY 4.0', 'HARDWARE EVALUATION'],
      bento: {
        context: 'Extreme RF multipath and metal machinery causing frequent reader blind spots.',
        fix: 'Specced UHF circular antennas, tuned reader profiles, and durable tags for harsh duty cycles.',
        reality: 'Reliable 99.8%+ read rates in extreme industrial and metal-dense zones.'
      },
      description: 'Vendor-agnostic engineering evaluation of UHF tags, portal readers, and industrial scanners.',
      outcomes: [
        'Conducted RF propagation testing and read-rate validations for zero blind spots',
        'Matched industrial mobile computers and thermal printers to harsh warehouse duty cycles',
        'Delivered interoperability validation between Auto-ID edge hardware and host ERPs'
      ],
      fullCaseStudy: {
        challenge: 'Enterprises frequently over-spec or deploy mismatched Auto-ID hardware that fails in high-multipath RF environments or harsh physical conditions.',
        solution: 'Conducted empirical RF propagation testing, read-rate validations and vendor-agnostic hardware appraisals, ensuring zero-blind-spot coverage.',
        hardwareDeployed: ['UHF circular polarized antennas', 'Fixed 4-port RFID readers', 'Forklift-mounted computers & vehicle scanners']
      }
    }
  ],

  industries: [
    {
      id: 'consumer-goods',
      title: 'Consumer goods and FMCG',
      description: 'RFID asset management and enterprise asset visibility',
      iconName: 'Package'
    },
    {
      id: 'education',
      title: 'Education',
      description: 'Barcode asset tracking across distributed campuses',
      iconName: 'GraduationCap'
    },
    {
      id: 'paint-chemicals',
      title: 'Paint and chemical manufacturing',
      description: 'WIP automation and batch production traceability',
      iconName: 'Paintbrush'
    },
    {
      id: 'manufacturing',
      title: 'Manufacturing',
      description: 'Process analysis, ERP alignment and shop-floor automation',
      iconName: 'Factory'
    },
    {
      id: 'warehousing-logistics',
      title: 'Warehousing and logistics',
      description: 'Auto-ID hardware, WMS integration and inventory visibility',
      iconName: 'Warehouse'
    },
    {
      id: 'fintech-services',
      title: 'Financial services and technology',
      description: 'Enterprise solution sales and ERP consulting',
      iconName: 'Landmark'
    },
    {
      id: 'enterprise-gov',
      title: 'Enterprise and government',
      description: 'Solution sales, compliance and technical demonstrations',
      iconName: 'Building2'
    }
  ],

  impactVerticals: [
    {
      id: 'gov-tax',
      iconName: 'Landmark',
      title: 'Government & Tax Authorities',
      description: 'Public tech consultations, data pipeline digitization, and administrative efficiency frameworks.',
      tag: 'GOVTECH // PUBLIC SECTOR',
      canExpand: true,
      subSectors: [
        {
          id: 'gov-sub-a',
          title: 'Enterprise Government Solutions',
          description: 'Solution sales, compliance structures, and technical workflow demonstrations.',
          statusTag: 'Active Scope',
          iconName: 'Building2'
        },
        {
          id: 'gov-sub-b',
          title: 'Public Data Digitization',
          description: 'Engineering structural tech consultations and data pipeline deployments.',
          statusTag: 'Deployed Use-Case',
          iconName: 'Database'
        }
      ]
    },
    {
      id: 'higher-education',
      iconName: 'GraduationCap',
      title: 'Higher Education Institutes',
      description: 'Enterprise resource planning, university management software, and campus-wide systems integration.',
      tag: 'EDTECH // ERP SYSTEMS',
      canExpand: true,
      subSectors: [
        {
          id: 'edu-sub-a',
          title: 'Academic ERP Deployments',
          description: 'Integrating university management software and cross-campus resource planning.',
          statusTag: 'Active Scope',
          iconName: 'GraduationCap'
        },
        {
          id: 'edu-sub-b',
          title: 'Campus Asset Visibility',
          description: 'Implementing barcode tracking and automated inventory workflows for large distributed campuses.',
          statusTag: 'Deployed Use-Case',
          iconName: 'QrCode'
        }
      ]
    },
    {
      id: 'manufacturing-logistics',
      iconName: 'Factory',
      title: 'Manufacturing & Logistics (Industry 4.0)',
      description: 'Industrial IoT applications, enterprise asset optimization, and supply chain automation.',
      tag: 'INDUSTRY 4.0 // AUTOMATION',
      canExpand: true,
      subSectors: [
        {
          id: 'mfg-sub-a',
          title: 'Consumer Goods & FMCG',
          description: 'Deploying RFID asset management and real-time enterprise supply chain visibility.',
          statusTag: 'Deployed Use-Case',
          iconName: 'Package'
        },
        {
          id: 'mfg-sub-b',
          title: 'Paint & Chemical Processing',
          description: 'Engineering Work-in-Progress (WIP) automation and strict batch production traceability loops.',
          statusTag: 'Active Scope',
          iconName: 'Paintbrush'
        },
        {
          id: 'mfg-sub-c',
          title: 'Warehousing & WMS',
          description: 'Integrating operational Auto-ID hardware directly with core Warehouse Management Systems.',
          statusTag: 'Deployed Use-Case',
          iconName: 'Warehouse'
        }
      ]
    },
    {
      id: 'strategic-defense',
      iconName: 'Shield',
      title: 'Strategic & Defense Organizations',
      description: 'High-security infrastructure, zero-trust digital solutions, and secure workflow deployment.',
      tag: 'STRATEGIC // HIGH-SECURITY',
      statusTag: 'Classified Scope',
      canExpand: false
    }
  ],

  skillGroups: [
    {
      id: 'autoid-hardware',
      category: 'Auto-ID & Hardware Engineering',
      coreFocus: 'End-to-end industrial edge device planning and RF physics configuration.',
      skills: [
        'UHF Passive RFID',
        'Fixed RFID Readers',
        'Handheld Scanners',
        'Antenna Beam Tuning',
        'On-Metal Tagging',
        'Forklift Terminals',
        'Industrial Barcode Printers',
        '1D/2D Scanners'
      ]
    },
    {
      id: 'systems-integration',
      category: 'Systems Architecture & Integration',
      coreFocus: 'Middleware engineering and seamless cross-platform enterprise synchronization.',
      skills: [
        'RFID Middleware',
        'WMS Integration',
        'Enterprise ERP',
        'SQL Query Design',
        'Linux/Ubuntu Admin',
        'REST APIs',
        'Webhook Feeds',
        'Network Topologies',
        'Edge Connectivity'
      ]
    },
    {
      id: 'consulting-delivery',
      category: 'Consulting & Enterprise Delivery',
      coreFocus: 'Scaling organizational execution through technical governance and process audits.',
      skills: [
        'Solution Architecture',
        'Process Automation',
        'Workflow Audits',
        'POC Prototyping',
        'Technical SOPs',
        'Vendor Evaluation',
        'Agile Governance',
        'Change Management'
      ]
    }
  ],

  googleProfileUrl: 'https://www.skills.google/public_profiles/14bbe981-af34-4dd0-b317-30eaf266f8e3',
  googleDevProfileUrl: 'https://me.developers.google.com/u/zainmabid',
  credlyProfileUrl: 'https://www.credly.com/users/zain-abid.e89d7497/badges',
  isocProfileUrl: 'https://www.credential.net/profile/zainabid193990/wallet',

  education: [
    {
      id: 'bs-cs',
      degree: 'BS, Computer Science',
      institution: 'University Institute of Information Technology',
      location: 'Rawalpindi, Pakistan',
      badgeTag: 'Engineering Foundation',
      timeline: 'Graduated: 2015',
      badgeStyle: 'foundation',
      coreValue:
        'Specialized in Systems Architecture, Relational Databases, and Network Topologies—forming the technical engineering foundation for complex Auto-ID & Middleware deployments.'
    },
    {
      id: 'ms-pm',
      degree: 'MS, Project Management',
      institution: 'COMSATS University Islamabad',
      location: 'Islamabad, Pakistan',
      badgeTag: 'Enterprise Governance',
      timeline: 'Coursework Completed',
      badgeStyle: 'governance',
      coreValue:
        'Focused on Advanced Procurement Governance, Risk Mitigation, and Agile Methodologies—enabling precise execution of high-stakes public sector (PPRA) and international (UN) compliance bids.'
    }
  ]
};
