import type { HistoricalMapEpoch } from '../types/timeshift';
import { CREDIBLE_SOURCES } from './sourcesData';

export const HISTORICAL_MAP_EPOCHS: HistoricalMapEpoch[] = [
  {
    id: 'map-indus',
    yearStart: -2600,
    yearEnd: -1900,
    dateLabel: 'c. 2600–1900 BCE',
    title: 'Indus-Saraswati Urban Horizon & Bronze Age contemporaries',
    subtitle: 'Harappan cities, hydraulic towns, and Arabian Sea maritime exchange with Mesopotamia.',
    polities: [
      {
        name: 'Indus Valley Civilisation',
        color: '#f59e0b',
        capital: { name: 'Mohenjo-daro & Harappa', x: 245, y: 185 },
        pathD: 'M175,145 Q235,110 295,145 Q315,215 275,265 Q215,285 180,225 Z',
        description:
          'Mature Harappan urban zone spanning Sindh, Punjab, Gujarat (Dholavira, Lothal), Haryana (Rakhigarhi), and Makran coast.'
      }
    ],
    tradeRoutes: [
      {
        name: 'Arabian Sea Maritime Link (Meluhha–Dilmun–Ur)',
        points: '220,255 155,245 95,215 65,180',
        color: '#38bdf8',
        notes: 'Carnelian, ivory, timber, and etched beads carried from Lothal and Sutkagen-dor to Oman (Magan), Bahrain (Dilmun), and Sumer.'
      }
    ],
    boundaryDisclaimer:
      'Archaeological cultural distribution zone shown schematically over a stylized subcontinent silhouette; modern nation-state borders did not exist.',
    sources: [CREDIBLE_SOURCES.asiHarappa, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    id: 'map-maurya',
    yearStart: -260,
    yearEnd: -230,
    dateLabel: 'c. 260–232 BCE',
    title: 'Mauryan Empire under Emperor Ashoka',
    subtitle: 'Pan-subcontinental administration linked by Pataliputra’s royal road and Dhamma pillars.',
    polities: [
      {
        name: 'Mauryan Empire',
        color: '#d4af37',
        capital: { name: 'Pataliputra', x: 375, y: 215 },
        pathD: 'M155,140 Q245,100 355,135 L430,195 Q420,260 350,350 L285,390 L235,310 Q190,265 160,210 Z',
        description:
          'Extended from Kandahar and the Hindu Kush across the Indo-Gangetic plain, Deccan plateau, and Kalinga; friendly southern border kingdoms (Chola, Pandya, Satyaputra, Keralaputra) named in Ashoka’s edicts.'
      },
      {
        name: 'Southern Tamilakam Polities (Chola, Pandya, Chera)',
        color: '#38bdf8',
        capital: { name: 'Uraiyur / Madurai', x: 300, y: 425 },
        pathD: 'M258,382 L322,380 L306,455 L268,452 Z',
        description: 'Independent southern Sangam-era kingdoms acknowledged as friendly neighbors in Ashoka’s Rock Edict II & XIII.'
      }
    ],
    tradeRoutes: [
      {
        name: 'Uttarapatha (Northern Royal Highway)',
        points: '180,145 255,165 325,195 375,215 415,230',
        color: '#fbbf24',
        notes: 'Arterial highway linking Takshashila, Mathura, Kaushambi, Pataliputra, and Tamralipti port.'
      }
    ],
    boundaryDisclaimer:
      'Approximate imperial sphere reconstructed from Ashokan pillar and rock edict find-spots; internal frontiers were fluid zones of alliance and tribute.',
    sources: [CREDIBLE_SOURCES.ashokaEdicts, CREDIBLE_SOURCES.nationalMuseumIndia]
  },
  {
    id: 'map-gupta',
    yearStart: 375,
    yearEnd: 460,
    dateLabel: 'c. 375–460 CE',
    title: 'Gupta Empire & Vakataka Alliance',
    subtitle: 'Classical flourishing across Magadha, Malwa, and the Deccan alongside Silk Road monsoon exchange.',
    polities: [
      {
        name: 'Gupta Imperial Core & Tributaries',
        color: '#eab308',
        capital: { name: 'Pataliputra / Ujjain', x: 372, y: 218 },
        pathD: 'M205,155 Q310,130 420,175 L435,235 Q365,260 250,255 L205,220 Z',
        description: 'Direct rule across North and Eastern India with western trade ports in Gujarat and Malwa.'
      },
      {
        name: 'Vakataka Kingdom (Deccan Ally)',
        color: '#10b981',
        capital: { name: 'Nandivardhana', x: 300, y: 292 },
        pathD: 'M245,260 L355,258 L345,328 L250,325 Z',
        description: 'Allied with the Guptas via Prabhavatigupta; patrons of the monumental Ajanta cave murals.'
      }
    ],
    tradeRoutes: [
      {
        name: 'Monsoon Maritime Spice & Textile Network',
        points: '215,248 180,320 245,425 340,420 455,395',
        color: '#38bdf8',
        notes: 'Connected Bharuch (Barygaza) and Muziris with Roman-Byzantine Egypt and Southeast Asia.'
      }
    ],
    boundaryDisclaimer:
      'Approximate classical political map; Gupta sovereignty included core provinces plus tributary frontier republics and kingdoms.',
    sources: [CREDIBLE_SOURCES.unescoNalanda, CREDIBLE_SOURCES.nationalMuseumIndia]
  },
  {
    id: 'map-chola',
    yearStart: 1010,
    yearEnd: 1050,
    dateLabel: 'c. 1010–1044 CE',
    title: 'Imperial Cholas & Indian Ocean Sphere',
    subtitle: 'Rajaraja I & Rajendra Chola’s peninsular realm and 1025 CE maritime expedition toward Srivijaya.',
    polities: [
      {
        name: 'Imperial Chola Realm',
        color: '#10b981',
        capital: { name: 'Thanjavur / Gangaikondacholapuram', x: 312, y: 410 },
        pathD: 'M252,330 L345,322 L348,455 L268,456 Z',
        description: 'Controlled Tamilakam, Sri Lanka, and coastal Andhra up to the Godavari and Ganga expedition corridor.'
      },
      {
        name: 'Western Chalukyas & Northern Kingdoms',
        color: '#f59e0b',
        capital: { name: 'Kalyani / Kannauj', x: 270, y: 280 },
        pathD: 'M210,165 L395,180 L365,315 L220,310 Z',
        description: 'Multipolar northern and Deccan kingdoms including Western Chalukyas, Paramaras, Ghaznavid frontier raids, and Palas in Bengal.'
      }
    ],
    tradeRoutes: [
      {
        name: 'Bay of Bengal Naval & Merchant Guild Route (Ayyavole 500)',
        points: '325,412 390,415 470,435 510,455',
        color: '#38bdf8',
        notes: 'Chola naval expeditions and Tamil merchant guilds operated from Nagapattinam across Kedah and Sumatra.'
      }
    ],
    boundaryDisclaimer:
      'Reflects approximate medieval spheres of influence rather than rigid linear borders.',
    sources: [CREDIBLE_SOURCES.unescoChola]
  },
  {
    id: 'map-mughal-maratha',
    yearStart: 1680,
    yearEnd: 1760,
    dateLabel: 'c. 1680–1760 CE',
    title: 'Mughal Empire & Rising Maratha Swarajya',
    subtitle: 'Imperial Delhi-Agra subahs alongside Chhatrapati Shivaji Maharaj’s western hill forts and later Maratha confederacy.',
    polities: [
      {
        name: 'Mughal Empire (Late 17th c. Zenith)',
        color: '#d4af37',
        capital: { name: 'Shahjahanabad (Delhi) / Agra', x: 285, y: 175 },
        pathD: 'M165,130 Q290,105 425,180 L435,245 L335,345 L245,330 L185,220 Z',
        description: 'Controlled northern plains, Bengal, Gujarat, and much of the Deccan under Aurangzeb prior to rapid 18th-century fragmentation.'
      },
      {
        name: 'Maratha Swarajya & Confederacy Core',
        color: '#f97316',
        capital: { name: 'Raigad / Pune', x: 242, y: 318 },
        pathD: 'M222,280 L292,282 L288,365 L230,362 Z',
        description: 'Founded by Shivaji Maharaj (1674) along the Sahyadri forts; expanded dramatically under Peshwa-led confederate chiefs by 1758.'
      }
    ],
    tradeRoutes: [
      {
        name: 'Grand Trunk & Surat Global Textile Route',
        points: '185,140 285,175 375,215 435,235',
        color: '#38bdf8',
        notes: 'Carried Bengal muslins, Gujarat calicoes, indigo, and saltpeter to European and Asian ports.'
      }
    ],
    boundaryDisclaimer:
      'Depicts overlapping late-17th and mid-18th century power centers; Maratha chauth/sardeshmukhi influence expanded dynamically after 1707.',
    sources: [CREDIBLE_SOURCES.unescoTaj, CREDIBLE_SOURCES.naiArchives]
  },
  {
    id: 'map-colonial-1909',
    yearStart: 1858,
    yearEnd: 1947,
    dateLabel: '1858–1947 CE',
    title: 'British Indian Provinces & Princely States',
    subtitle: 'Crown administration directly governing presidencies alongside ~565 princely states until 1947 Independence.',
    polities: [
      {
        name: 'British Indian Presidencies & Princely Mosaic',
        color: '#ef4444',
        capital: { name: 'Calcutta (till 1911) / New Delhi', x: 285, y: 178 },
        pathD: 'M155,135 Q275,95 435,175 L450,245 L320,445 L245,355 L180,235 Z',
        description:
          'Direct Crown provinces (Bengal, Bombay, Madras, United Provinces, Punjab) interwoven with princely states (Hyderabad, Mysore, Baroda, Travancore, Kashmir, Rajputana).'
      }
    ],
    tradeRoutes: [
      {
        name: 'Colonial Rail & Suez Export Trunk',
        points: '230,315 285,178 430,235',
        color: '#f59e0b',
        notes: 'Railway networks built primarily to extract cotton, jute, tea, and grain toward Bombay, Calcutta, and Madras ports.'
      }
    ],
    boundaryDisclaimer:
      'Undivided colonial India prior to the 1947 Partition; displayed strictly as a historical cartographic reference.',
    sources: [CREDIBLE_SOURCES.naiArchives]
  },
  {
    id: 'map-republic-modern',
    yearStart: 1950,
    yearEnd: 2026,
    dateLabel: '1950–Present CE',
    title: 'Republic of India & Global Space-Digital Footprint',
    subtitle: '28 States and 8 Union Territories united under the 1950 Constitution with ISRO spaceports and digital corridors.',
    polities: [
      {
        name: 'Republic of India',
        color: '#38bdf8',
        capital: { name: 'New Delhi', x: 285, y: 175 },
        pathD: 'M252,102 L315,112 L345,172 L428,195 L455,180 L435,245 L395,240 L315,442 L262,405 L215,255 L242,175 Z',
        description:
          'Parliamentary democratic republic with major science, technology, and spaceflight hubs (Bengaluru, Sriharikota, Thiruvananthapuram, Hyderabad, Mumbai, Pune, Ahmedabad).'
      }
    ],
    tradeRoutes: [
      {
        name: 'Digital & Space Innovation Arc (Bengaluru–Sriharikota–Mumbai–Delhi)',
        points: '285,175 232,312 285,392 332,388',
        color: '#22d3ee',
        notes: 'Modern high-tech corridor powering UPI digital public infrastructure, green energy grids, and ISRO deep-space missions.'
      }
    ],
    boundaryDisclaimer:
      'Stylized educational vector map illustrating historical geography; not an authoritative legal survey boundary.',
    sources: [CREDIBLE_SOURCES.constitutionIndia, CREDIBLE_SOURCES.isroMissions]
  }
];
