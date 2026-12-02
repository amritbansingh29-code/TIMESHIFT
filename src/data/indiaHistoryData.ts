import type { HistoricalEvent, IndiaEraId } from '../types/timeshift';
import { CREDIBLE_SOURCES } from './sourcesData';

export interface IndiaEraMeta {
  id: IndiaEraId;
  code: string;
  name: string;
  span: string;
  accentHex: string;
  tagline: string;
  overview: string;
}

export const INDIA_ERAS: IndiaEraMeta[] = [
  {
    id: 'prehistoric',
    code: 'ERA A',
    name: 'Prehistoric & Early India',
    span: 'c. 30,000 BCE – 1500 BCE',
    accentHex: '#38bdf8',
    tagline: 'From Vindhya rock shelters and Neolithic villages to the engineered cities of the Indus Valley.',
    overview:
      'Long before written Sanskrit records, hunter-gatherers painted vivid scenes at Bhimbetka, early agriculturalists farmed barley and tended zebu cattle at Mehrgarh, and Harappan engineers laid out grid-planned cities with brick drainage, standardized weights, and maritime trade across the Arabian Sea.'
  },
  {
    id: 'vedic-ancient',
    code: 'ERA B',
    name: 'Vedic & Classical Ancient India',
    span: 'c. 1500 BCE – 650 CE',
    accentHex: '#d4af37',
    tagline: 'Philosophical ferment, Mahajanapadas, Ashoka’s Dharma edicts, Gupta science, and Nalanda’s halls of learning.',
    overview:
      'Oral Vedic hymns evolved alongside Upanishadic inquiry, the urban Second Urbanisation of the 16 Mahajanapadas, Gautama Buddha and Vardhamana Mahavira’s ethical movements, pan-Indian Mauryan statecraft, and classical Gupta breakthroughs in astronomy, zero/place-value mathematics, medicine, and metallurgy.'
  },
  {
    id: 'medieval',
    code: 'ERA C',
    name: 'Medieval & Early Modern Kingdoms',
    span: 'c. 650 CE – 1750 CE',
    accentHex: '#10b981',
    tagline: 'Chola maritime voyages, Hampi stone artistry, Mughal chronicles, Sikh Gurus, and Maratha Swarajya.',
    overview:
      'India flourished as a multi-polar mosaic of powerful dynasties: Pallavas and Chalukyas carving rock-cut shrines, Cholas projecting naval influence across Southeast Asia, the Delhi Sultanate and Vijayanagara Empire reshaping urban craft, the Mughal Empire linking India to global silver trade, Sikh Gurus founding an egalitarian spiritual tradition, and Shivaji Maharaj establishing the Maratha state.'
  },
  {
    id: 'colonial',
    code: 'ERA D',
    name: 'Colonial Rule & Freedom Struggle',
    span: '1757 – 1947 CE',
    accentHex: '#f59e0b',
    tagline: 'From the Battle of Plassey and 1857 uprising to Gandhian Satyagraha, revolutionaries, INA, and Independence.',
    overview:
      'European trading companies escalated from coastal factories to territorial conquest after Plassey (1757), precipitating economic deindustrialisation and the sweeping 1857 Rebellion. Social reformers, the Indian National Congress, revolutionary networks, Mahatma Gandhi’s mass movements, and Netaji Subhas Chandra Bose’s INA forged independence amid the trauma of Partition in 1947.'
  },
  {
    id: 'independent',
    code: 'ERA E',
    name: 'Independent Republic of India',
    span: '1947 – 2026 CE',
    accentHex: '#60a5fa',
    tagline: 'Constitutional democracy, Green & White Revolutions, 1991 liberalisation, digital public goods, and lunar exploration.',
    overview:
      'Adopting a sovereign democratic Constitution in 1950 and conducting the world’s largest democratic elections, India built foundational scientific institutes, achieved food and dairy self-reliance, opened its economy in 1991, pioneered population-scale digital infrastructure (Aadhaar, UPI), and reached Mars and the lunar south pole via ISRO.'
  }
];

export const INDIA_HISTORICAL_EVENTS: HistoricalEvent[] = [
  // ERA A: PREHISTORIC & EARLY INDIA
  {
    id: 'in-bhimbetka',
    eraId: 'prehistoric',
    yearStart: -10000,
    dateDisplay: 'c. 30,000–4,000 BCE (Mesolithic peak c. 10,000 BCE)',
    title: 'Bhimbetka Rock Shelters & Early Habitation',
    summary: 'UNESCO-listed prehistoric sandstone shelters preserving continuous human stone-tool layers and ochre art.',
    detailedExplanation:
      'Located in the Vindhya Range of Madhya Pradesh, Bhimbetka documents a remarkable span of human life from Lower Paleolithic Acheulean tools through vibrant Mesolithic hunting, honey-gathering, and rhythmic group-dance paintings rendered in iron-oxide hematite and chalk.',
    historicalImportance:
      'Demonstrates continuous prehistoric artistic symbolism and ecological memory on the Indian subcontinent.',
    keyPeople: ['Prehistoric Vindhya Communities', 'Dr. V.S. Wakankar (1957 site identification)'],
    datingNote: 'Stratigraphic archaeology confirms antiquity; direct radiocarbon dating of mineral pigments remains approximate.',
    badge: 'Archaeologically supported',
    mediaId: 'bhimbetka-rock-art',
    sources: [CREDIBLE_SOURCES.unescoBhimbetka, CREDIBLE_SOURCES.asiHarappa],
    decadeAnchor: -10000
  },
  {
    id: 'in-mehrgarh',
    eraId: 'prehistoric',
    yearStart: -7000,
    dateDisplay: 'c. 7000–2500 BCE (approximate radiocarbon span)',
    title: 'Mehrgarh & Early Agricultural Communities',
    summary: 'Early Neolithic farming village pioneering barley cultivation, zebu cattle herding, granaries, and beadwork.',
    detailedExplanation:
      'Situated on the Kacchi Plain near the Bolan Pass, Mehrgarh marks the shift from mobile foraging to permanent mud-brick architecture. Inhabitants cultivated barley and wheat, domesticated humped zebu cattle, imported turquoise and lapis lazuli, and practiced early bow-drill dental procedures.',
    historicalImportance:
      'Laid the agricultural, metallurgical, and craft foundations leading into the Indus Valley Civilisation.',
    keyPeople: ['Neolithic Mehrgarh Farming Communities', 'Jean-François Jarrige (excavation team)'],
    datingNote: 'Period I radiocarbon estimates fall roughly between 7000 and 5500 BCE, subject to ongoing calibration refinement.',
    badge: 'Archaeologically supported',
    mediaId: 'mehrgarh-pottery',
    sources: [CREDIBLE_SOURCES.asiHarappa],
    decadeAnchor: -7000
  },
  {
    id: 'in-indus-mature',
    eraId: 'prehistoric',
    yearStart: -2500,
    yearEnd: -1900,
    dateDisplay: 'c. 2600–1900 BCE (Mature Harappan Phase)',
    title: 'Indus Valley Civilisation: Harappa, Mohenjo-daro, Dholavira & Lothal',
    summary: 'South Asia’s first urban civilisation featuring orthogonal city grids, covered brick drains, water reservoirs, and maritime dockyards.',
    detailedExplanation:
      'Spanning over a million square kilometers across the Indus and Ghaggar-Hakra basins, cities like Mohenjo-daro (Great Bath, multi-story baked-brick houses), Harappa, Dholavira (monumental stone rainwater reservoirs in Rann of Kutch), and Lothal (tidal brick dockyard in Gujarat) achieved extraordinary municipal engineering, standardized chert cube weights, carnelian bead workshops, and trade seals found as far away as Mesopotamia ("Meluhha").',
    historicalImportance:
      'One of the ancient world’s four foundational urban Bronze Age civilisations, notable for civic sanitation and absence of ostentatious royal tombs.',
    keyPeople: ['Daya Ram Sahni', 'Rakhaldas Banerji', 'S.R. Rao (Lothal)', 'R.S. Bisht (Dholavira)'],
    originalDocumentRef: 'Indus steatite seals (undeciphered script) & Mesopotamian cuneiform references to Meluhha',
    datingNote: 'Radiocarbon dating establishes Mature urban zenith between c. 2600 and 1900 BCE; Indus script remains undeciphered.',
    badge: 'Archaeologically supported',
    mediaId: 'mohenjo-daro',
    sources: [CREDIBLE_SOURCES.asiHarappa, CREDIBLE_SOURCES.nationalMuseumIndia],
    decadeAnchor: -2500
  },

  // ERA B: VEDIC & ANCIENT INDIA
  {
    id: 'in-vedic-tradition',
    eraId: 'vedic-ancient',
    yearStart: -1500,
    dateDisplay: 'c. 1500–600 BCE (Early to Later Vedic strata, approximate)',
    title: 'Vedic Literature, Oral Tradition & Upanishadic Philosophy',
    summary: 'Composition of the four Vedas, Brahmanas, and Upanishads shaping Sanskrit thought, ritual, and philosophical inquiry.',
    detailedExplanation:
      'Preserved with extraordinary phonetic precision through oral recitation traditions (Shruti), the Rigveda, Samaveda, Yajurveda, and Atharvaveda reflect pastoral-to-agrarian societies across Sapta Sindhu and the Ganga valley. Later Upanishads shifted inquiry inward toward Brahman, Atman, ethics, and cosmic unity.',
    historicalImportance:
      'Established foundational philosophical concepts (Dharma, Karma, Moksha, Rta) and linguistic structures of South Asian civilisation.',
    keyPeople: ['Vedic Rsis (Vishvamitra, Gargi, Maitreyi, Yajnavalkya)'],
    originalDocumentRef: 'Rigveda Samhita (UNESCO Memory of the World register)',
    datingNote: 'Absolute dates are inferred via comparative linguistics and archaeology (PGW layers) and remain approximate.',
    badge: 'Approximate date',
    mediaId: 'kali-manuscript-art',
    sources: [CREDIBLE_SOURCES.nationalMuseumIndia, CREDIBLE_SOURCES.metIndia],
    decadeAnchor: -1500
  },
  {
    id: 'in-buddha-mahavira-mahajanapadas',
    eraId: 'vedic-ancient',
    yearStart: -560,
    dateDisplay: 'c. 6th–5th Century BCE (Second Urbanisation)',
    title: 'Mahajanapadas, Rise of Magadha, Gautama Buddha & Mahavira',
    summary: 'Sixteen republics and monarchies emerge across North India alongside the transformative teachings of Buddhism and Jainism.',
    detailedExplanation:
      'Iron agriculture and silver punch-marked coinage fueled cities like Rajagriha, Vaishali, Varanasi, and Takshashila among the 16 Mahajanapadas (including early oligarchic Gana-Sanghas like the Vajji confederacy). Amid intense philosophical debate (Shramana movements), Siddhartha Gautama (Buddha) articulated the Middle Path and Four Noble Truths, while Vardhamana Mahavira revitalized Jainism’s rigorous doctrine of Ahimsa (non-violence) and Anekantavada.',
    historicalImportance:
      'Permanently reshaped ethics, compassion, monastic education, and Asian cultural heritage across the continent.',
    keyPeople: ['Gautama Buddha', 'Vardhamana Mahavira', 'King Bimbisara of Magadha'],
    datingNote: 'Scholars debate exact birth/parinirvana decades (c. 563–483 BCE vs "short chronology" c. 480–400 BCE).',
    badge: 'Scholarly debate',
    mediaId: 'sanchi-stupa',
    sources: [CREDIBLE_SOURCES.nationalMuseumIndia, CREDIBLE_SOURCES.unescoNalanda],
    decadeAnchor: -560
  },
  {
    id: 'in-mauryan-ashoka',
    eraId: 'vedic-ancient',
    yearStart: -320,
    yearEnd: -232,
    dateDisplay: 'c. 321–185 BCE (Ashoka r. c. 268–232 BCE)',
    title: 'Nanda Transition, Mauryan Empire & Ashoka’s Dhamma Edicts',
    summary: 'Chandragupta Maurya unifies most of the subcontinent; Ashoka transforms statecraft after Kalinga through stone edicts.',
    detailedExplanation:
      'Succeeding the wealthy Nanda dynasty of Magadha, Chandragupta Maurya (advised by Kautilya) founded an empire stretching from Afghanistan to Karnataka, documented by Greek envoy Megasthenes. His grandson Ashoka turned away from conquest after the devastating Kalinga War (~261 BCE), engraving humane Brahmi and Kharosthi rock and pillar edicts promoting religious tolerance, wildlife protection, botanical hospitals, and diplomatic missions across Eurasia.',
    historicalImportance:
      'Created South Asia’s first pan-subcontinental administrative empire and gave modern India its National Emblem (Sarnath Lion Capital).',
    keyPeople: ['Chandragupta Maurya', 'Kautilya (Chanakya)', 'Emperor Ashoka', 'Megasthenes'],
    originalDocumentRef: 'Ashokan Major Rock Edict XIII (Kalinga remorse) & Sarnath Pillar Inscription',
    badge: 'Historically documented',
    mediaId: 'ashoka-lion-capital',
    sources: [CREDIBLE_SOURCES.ashokaEdicts, CREDIBLE_SOURCES.nationalMuseumIndia],
    decadeAnchor: -260
  },
  {
    id: 'in-gupta-nalanda',
    eraId: 'vedic-ancient',
    yearStart: 320,
    yearEnd: 550,
    dateDisplay: 'c. 320–550 CE (Nalanda founded c. 5th century CE)',
    title: 'Gupta Empire, Classical Science & Nalanda Mahavihara',
    summary: 'Milestone breakthroughs in decimal place-value math, Aryabhata’s astronomy, rust-resistant iron metallurgy, and Nalanda’s international university.',
    detailedExplanation:
      'Under Chandragupta I, Samudragupta, and Chandragupta II, stability encouraged flourishing Sanskrit literature (Kalidasa), rock-cut murals at Ajanta, rust-resistant Delhi Iron Pillar metallurgy, Sushruta/Charaka medical compilations, and Aryabhata’s Aryabhatiya (499 CE) introducing sine tables, Earth’s axial rotation, and scientific eclipse explanations. Kumaragupta I founded Nalanda Mahavihara in Bihar, attracting thousands of international scholars including Xuanzang.',
    historicalImportance:
      'Transmitted Hindu-Arabic decimal numeracy globally and created an enduring model of residential international higher learning.',
    keyPeople: ['Samudragupta', 'Chandragupta II', 'Aryabhata', 'Kalidasa', 'Varahamihira', 'Xuanzang'],
    originalDocumentRef: 'Allahabad Pillar Inscription (Prayaga Prashasti) & Aryabhatiya (499 CE)',
    badge: 'Historically documented',
    mediaId: 'nalanda-ruins',
    sources: [CREDIBLE_SOURCES.unescoNalanda, CREDIBLE_SOURCES.ashokaEdicts],
    decadeAnchor: 490
  },

  // ERA C: MEDIEVAL INDIA
  {
    id: 'in-pallava-chalukya-chola',
    eraId: 'medieval',
    yearStart: 985,
    yearEnd: 1044,
    dateDisplay: 'c. 6th–13th Century CE (Chola zenith 985–1044 CE)',
    title: 'Pallavas, Chalukyas & Imperial Chola Maritime Realm',
    summary: 'Monumental stone architecture at Mamallapuram, Badami, and Thanjavur alongside Indian Ocean naval diplomacy.',
    detailedExplanation:
      'Building on Pallava monolithic rathas and Chalukyan temples at Pattadakal, Rajaraja Chola I built the colossal granite Brihadisvara Temple (1010 CE) at Thanjavur, while Uttaramerur inscriptions documented ballot-lot local village governance (Sabha). Rajendra Chola I extended campaigns to the Ganga and mounted a 1025 CE naval expedition to Srivijaya across Southeast Asia.',
    historicalImportance:
      'Forged monumental Dravidian bronze and temple architecture and connected South India to maritime Southeast Asian trade.',
    keyPeople: ['Narasimhavarman I (Pallava)', 'Pulakeshin II (Chalukya)', 'Rajaraja Chola I', 'Rajendra Chola I'],
    originalDocumentRef: 'Uttaramerur Inscriptions & Leiden Copper Plates',
    badge: 'Historically documented',
    mediaId: 'brihadisvara-temple',
    sources: [CREDIBLE_SOURCES.unescoChola, CREDIBLE_SOURCES.ashokaEdicts],
    decadeAnchor: 1010
  },
  {
    id: 'in-sultanate-vijayanagara',
    eraId: 'medieval',
    yearStart: 1336,
    yearEnd: 1565,
    dateDisplay: '1206–1526 CE (Delhi Sultanate) & 1336–1565 CE (Vijayanagara)',
    title: 'Delhi Sultanate & The Vijayanagara Empire of Hampi',
    summary: 'Indo-Islamic architectural synthesis, Sufi-Bhakti poetry, and Vijayanagara’s flourishing southern cosmopolitan capital.',
    detailedExplanation:
      'The Delhi Sultanate introduced arcuate domes, Persian court historiography, and new administrative systems while repelling Mongol incursions in the north; poets like Amir Khusrau enriched Hindustani music and Hindavi verse. Simultaneously in the Deccan, Harihara and Bukka founded the Vijayanagara Empire (1336), reaching an artistic and economic apex under Krishnadevaraya (r. 1509–1529), whose capital Hampi impressed Portuguese and Persian travelers alike.',
    historicalImportance:
      'Deepened India’s pluralistic musical, literary, and hydraulic traditions while sustaining major diamond, textile, and spice markets.',
    keyPeople: ['Amir Khusrau', 'Iltutmish & Alauddin Khalji', 'Harihara & Bukka', 'Krishnadevaraya'],
    originalDocumentRef: 'Amuktamalyada (Krishnadevaraya) & Abdur Razzaq / Domingo Paes travelogues',
    badge: 'Historically documented',
    mediaId: 'hampi-vittala',
    sources: [CREDIBLE_SOURCES.unescoHampi, CREDIBLE_SOURCES.nationalMuseumIndia],
    decadeAnchor: 1510
  },
  {
    id: 'in-mughal-sikh-maratha',
    eraId: 'medieval',
    yearStart: 1556,
    yearEnd: 1707,
    dateDisplay: '1526–1707 CE (Mughal height); 1469–1708 CE (Ten Sikh Gurus); 1674 CE (Maratha Coronation)',
    title: 'Mughal Empire, Sikh Gurus & Chhatrapati Shivaji Maharaj’s Maratha State',
    summary: 'Akbar’s imperial synthesis and Taj Mahal artistry; Guru Nanak to Guru Gobind Singh’s Khalsa; Shivaji’s Swarajya.',
    detailedExplanation:
      'Babur’s victory at Panipat (1526) initiated the Mughal Empire, consolidated under Akbar (1556–1605) with Mansabdari governance, Sulh-i-Kul dialogue, and monumental architecture culminating in Shah Jahan’s Taj Mahal (~1632–1653). Across Punjab, Guru Nanak Dev Ji founded Sikhism, Guru Arjan Dev Ji compiled the Adi Granth (1604) at Harmandir Sahib, and Guru Gobind Singh Ji established the Khalsa in 1699. In Maharashtra, Chhatrapati Shivaji Maharaj forged Swarajya using nimble hill-fort strategy and naval defenses, crowned at Raigad in 1674.',
    historicalImportance:
      'Made India an estimated ~22–25% share of global manufacturing output in the 17th century while catalyzing enduring traditions of civic resilience and egalitarian devotion.',
    keyPeople: [
      'Emperor Akbar',
      'Shah Jahan & Ustad Ahmad Lahori',
      'Guru Nanak Dev Ji',
      'Guru Arjan Dev Ji',
      'Guru Gobind Singh Ji',
      'Chhatrapati Shivaji Maharaj'
    ],
    originalDocumentRef: 'Ain-i-Akbari, Guru Granth Sahib Ji, & Sabhasad Bakhar / Raigad Coronation records',
    badge: 'Historically documented',
    mediaId: 'taj-mahal',
    sources: [CREDIBLE_SOURCES.unescoTaj, CREDIBLE_SOURCES.nationalMuseumIndia],
    decadeAnchor: 1670
  },

  // ERA D: COLONIAL INDIA
  {
    id: 'in-plassey-colonial',
    eraId: 'colonial',
    yearStart: 1757,
    dateDisplay: '23 June 1757 CE',
    title: 'European Companies & Battle of Plassey: Rise of British EIC',
    summary: 'Following Portuguese, Dutch, and French trading rivalries, the British East India Company gains territorial hegemony in Bengal.',
    detailedExplanation:
      'After Vasco da Gama reached Calicut (1498) and European factories competed along Indian coasts, Robert Clive’s East India Company forces defeated Nawab Siraj-ud-Daulah at Plassey in 1757 through political defection (Mir Jafar). Combined with Buxar (1764) and Diwani revenue rights, a mercantile corporation transformed into a continental tax-collecting power.',
    historicalImportance:
      'Marked the decisive onset of British colonial rule in India and redirected Bengal’s wealth toward British industrial expansion.',
    keyPeople: ['Siraj-ud-Daulah', 'Robert Clive', 'Mir Jafar', 'Shah Alam II'],
    originalDocumentRef: 'Treaty of Allahabad (1765) & East India Company Revenue Records',
    badge: 'Historically documented',
    mediaId: 'revolt-1857',
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.britishMuseum],
    decadeAnchor: 1750
  },
  {
    id: 'in-revolt-1857-reform',
    eraId: 'colonial',
    yearStart: 1857,
    dateDisplay: '1857–1885 CE',
    title: 'The Revolt of 1857, Social Reformers & Birth of the Indian National Congress',
    summary: 'Subcontinental uprising ends Company rule; reformers pioneer education and social equality; INC forms in 1885.',
    detailedExplanation:
      'Ignited at Meerut and Barrackpore in May 1857, sepoys, peasants, and displaced rulers (Bahadur Shah Zafar, Rani Lakshmibai of Jhansi, Nana Sahib, Tatya Tope, Begum Hazrat Mahal, Kunwar Singh) mounted a massive challenge to British rule, prompting the Crown takeover of 1858. Concurrently, reformers including Raja Ram Mohan Roy, Ishwar Chandra Vidyasagar, Jyotirao and Savitribai Phule (pioneering girls’ education in Pune), and Swami Vivekananda catalyzed social awakening, culminating in the Indian National Congress (1885).',
    historicalImportance:
      'Transformed anticolonial resistance from regional rebellions into an organized national political and social reform movement.',
    keyPeople: ['Rani Lakshmibai', 'Mangal Pandey', 'Savitribai Phule', 'Raja Ram Mohan Roy', 'Dadabhai Naoroji'],
    originalDocumentRef: 'Azamgarh Proclamation (1857) & Government of India Act 1858',
    badge: 'Historically documented',
    mediaId: 'revolt-1857',
    sources: [CREDIBLE_SOURCES.naiArchives],
    decadeAnchor: 1850
  },
  {
    id: 'in-freedom-1930-1947',
    eraId: 'colonial',
    yearStart: 1930,
    yearEnd: 1947,
    dateDisplay: '1930–1947 CE (Independence: 15 August 1947)',
    title: 'Gandhian Satyagraha, Revolutionaries, INA & Independence',
    summary: 'From the 1930 Dandi Salt March and Quit India (1942) to Azad Hind Fauj and Independence amid Partition.',
    detailedExplanation:
      'Mahatma Gandhi mobilized millions through Champaran, Non-Cooperation, the 1930 Dandi Salt March, and the 1942 Quit India Movement ("Do or Die"). Parallel revolutionary sacrifices by Bhagat Singh, Sukhdev, Rajguru, Chandrashekhar Azad, and Surya Sen inspired fierce courage, while Netaji Subhas Chandra Bose led the Azad Hind Fauj (INA) militarily from Southeast Asia. On 15 August 1947, India attained independence — shadowed by the tragic mass displacement and violence of Partition.',
    historicalImportance:
      'Ended nearly two centuries of British imperial rule and inspired anti-colonial liberation movements across Asia and Africa.',
    keyPeople: [
      'Mahatma Gandhi',
      'Jawaharlal Nehru',
      'Sardar Vallabhbhai Patel',
      'Subhas Chandra Bose',
      'Bhagat Singh',
      'Maulana Abul Kalam Azad'
    ],
    originalDocumentRef: 'Purna Swaraj Declaration (1930), Quit India Resolution (1942), Indian Independence Act 1947',
    badge: 'Historically documented',
    mediaId: 'dandi-march',
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.constitutionIndia],
    decadeAnchor: 1940
  },

  // ERA E: INDEPENDENT INDIA
  {
    id: 'in-constitution-republic',
    eraId: 'independent',
    yearStart: 1949,
    yearEnd: 1952,
    dateDisplay: '26 Nov 1949 / 26 Jan 1950 & 1951–52 Elections',
    title: 'Constitution of India & First General Elections',
    summary: 'India adopts a sovereign secular democratic Republic Constitution with universal adult suffrage for 173 million voters.',
    detailedExplanation:
      'Drafted over nearly three years by the Constituent Assembly (Drafting Committee chaired by Dr. B.R. Ambedkar), the Constitution took full effect on 26 January 1950. Defying global skeptics who doubted democracy in a newly independent nation, India conducted its first general election in 1951–52 with universal adult franchise regardless of caste, gender, religion, or wealth.',
    historicalImportance:
      'Anchored the world’s largest constitutional democracy and laid institutional guardrails for fundamental rights and federalism.',
    keyPeople: ['Dr. B.R. Ambedkar', 'Dr. Rajendra Prasad', 'Jawaharlal Nehru', 'Sardar Patel', 'Sukumar Sen (1st CEC)'],
    originalDocumentRef: 'Original Calligraphed Constitution of India (Parliament Library)',
    badge: 'Historically documented',
    mediaId: 'constitution-india',
    sources: [CREDIBLE_SOURCES.constitutionIndia, CREDIBLE_SOURCES.naiArchives],
    decadeAnchor: 1950
  },
  {
    id: 'in-green-white-space-1960s',
    eraId: 'independent',
    yearStart: 1966,
    yearEnd: 1975,
    dateDisplay: '1965–1975 CE',
    title: 'Green & White Revolutions, ISRO Birth & Aryabhata Satellite',
    summary: 'Food and dairy self-reliance transforms rural India as Vikram Sarabhai’s ISRO launches India’s first satellite.',
    detailedExplanation:
      'Guided by Dr. M.S. Swaminathan, high-yielding wheat varieties ended chronic food import dependency, while Dr. Verghese Kurien’s Operation Flood turned India into the world’s top milk producer through village cooperatives. Concurrently, Dr. Vikram Sarabhai founded INCOSPAR (1962) and ISRO (1969), culminating in India’s first satellite Aryabhata (1975) alongside IITs, BARC, and Pokhran-I (1974).',
    historicalImportance:
      'Secured national food security and launched India’s indigenous low-cost space and scientific infrastructure.',
    keyPeople: ['Dr. M.S. Swaminathan', 'Dr. Verghese Kurien', 'Dr. Vikram Sarabhai', 'Dr. Homi Bhabha', 'Satish Dhawan'],
    originalDocumentRef: 'ISRO Aryabhata Technical Archive & Operation Flood Cooperative Records',
    badge: 'Historically documented',
    mediaId: 'mangalyaan',
    sources: [CREDIBLE_SOURCES.isroMissions, CREDIBLE_SOURCES.naiArchives],
    decadeAnchor: 1970
  },
  {
    id: 'in-1991-digital-revolution',
    eraId: 'independent',
    yearStart: 1991,
    yearEnd: 2016,
    dateDisplay: '1991–2020s CE',
    title: '1991 Economic Liberalisation & Digital Public Infrastructure',
    summary: 'Market reforms trigger rapid IT and telecom growth, evolving into Aadhaar, UPI, and global AI/startup ecosystems.',
    detailedExplanation:
      'Facing a severe balance-of-payments crisis in 1991, Prime Minister P.V. Narasimha Rao and Finance Minister Dr. Manmohan Singh dismantled industrial licensing ("Licence Raj"), opened trade, and catalyzed India’s software and services boom. In the 2010s–2020s, Aadhaar digital identity and UPI real-time payments transformed financial inclusion for hundreds of millions.',
    historicalImportance:
      'Lifted hundreds of millions out of extreme poverty and established India as a global technology and digital-governance pioneer.',
    keyPeople: ['P.V. Narasimha Rao', 'Dr. Manmohan Singh', 'F.C. Kohli', 'Nandan Nilekani'],
    originalDocumentRef: 'Union Budget Speech of 24 July 1991 & NPCI UPI Architecture',
    badge: 'Historically documented',
    mediaId: 'india-independence-1947',
    sources: [CREDIBLE_SOURCES.nitiAayog, CREDIBLE_SOURCES.constitutionIndia],
    decadeAnchor: 1990
  },
  {
    id: 'in-space-modern-2023',
    eraId: 'independent',
    yearStart: 2008,
    yearEnd: 2026,
    dateDisplay: '2008–2026 CE (Chandrayaan-3: 23 August 2023)',
    title: 'Mangalyaan, Chandrayaan-3 Lunar South Pole Landing, Aditya-L1 & Gaganyaan',
    summary: 'India makes spaceflight history at Mars, lands softly near the lunar south pole, studies the Sun at L1, and prepares human spaceflight.',
    detailedExplanation:
      'After Chandrayaan-1 confirmed lunar water molecules (2008), ISRO’s Mars Orbiter Mission (Mangalyaan, 2013–14) became the first Asian spacecraft to reach Martian orbit on its maiden attempt. On 23 August 2023, Chandrayaan-3’s Vikram lander and Pragyan rover executed humanity’s first soft landing near the lunar south pole ("Shiv Shakti Point"), followed closely by solar observatory Aditya-L1 (2023–24) and astronaut preparations for Gaganyaan alongside a burgeoning spacetech and IndiaAI startup ecosystem.',
    historicalImportance:
      'Demonstrated frugal, high-reliability aerospace engineering on the global frontier.',
    keyPeople: ['Dr. A.P.J. Abdul Kalam (earlier PSLV/SLV pioneer)', 'K. Radhakrishnan', 'K. Sivan', 'S. Somanath', 'P. Veeramuthuvel'],
    originalDocumentRef: 'ISRO Chandrayaan-3 & Aditya-L1 Mission Dossiers',
    badge: 'Historically documented',
    mediaId: 'chandrayaan-3',
    sources: [CREDIBLE_SOURCES.isroMissions],
    decadeAnchor: 2020
  }
];
