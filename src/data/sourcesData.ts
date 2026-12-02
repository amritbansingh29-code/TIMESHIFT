import type { SourceRef } from '../types/timeshift';

export interface VaultEntry {
  id: string;
  title: string;
  category: 'Inscription' | 'Manuscript' | 'Government Archive' | 'Archaeological Record' | 'Museum Collection' | 'Space & Science Agency' | 'Research Publication';
  focus: 'India' | 'World';
  dateLabel: string;
  institution: string;
  description: string;
  significance: string;
  url: string;
  relatedZone: 'before-humanity' | 'four-yugas' | 'india-ages' | 'world-decade' | 'future-earth';
  relatedDecade?: number;
}

export const CREDIBLE_SOURCES: Record<string, SourceRef> = {
  nasaBigBang: {
    label: 'NASA WMAP & Cosmic Microwave Background',
    institution: 'NASA',
    url: 'https://science.nasa.gov/universe/overview/',
    type: 'Space Agency'
  },
  nasaJWST: {
    label: 'James Webb Space Telescope Deep Field',
    institution: 'NASA / ESA / CSA / STScI',
    url: 'https://webbtelescope.org/',
    type: 'Space Agency'
  },
  smithsonianHumanOrigins: {
    label: 'Smithsonian Human Origins Program',
    institution: 'Smithsonian Institution',
    url: 'https://humanorigins.si.edu/',
    type: 'Museum'
  },
  usgsEarthAge: {
    label: 'Age of the Earth Radiometric Evidence',
    institution: 'U.S. Geological Survey',
    url: 'https://pubs.usgs.gov/gip/geotime/age.html',
    type: 'Research'
  },
  nhmDinosaurs: {
    label: 'Dinosaur & Mass Extinction Collections',
    institution: 'Natural History Museum, London',
    url: 'https://www.nhm.ac.uk/discover/dinosaurs.html',
    type: 'Museum'
  },
  unescoBhimbetka: {
    label: 'Rock Shelters of Bhimbetka (World Heritage)',
    institution: 'UNESCO & ASI',
    url: 'https://whc.unesco.org/en/list/925/',
    type: 'Archaeological Record' as unknown as SourceRef['type']
  },
  asiHarappa: {
    label: 'Indus Civilisation Excavations & Dholavira',
    institution: 'Archaeological Survey of India / UNESCO',
    url: 'https://whc.unesco.org/en/list/1645/',
    type: 'Museum'
  },
  nationalMuseumIndia: {
    label: 'National Museum New Delhi Collections',
    institution: 'National Museum of India',
    url: 'https://www.nationalmuseumindia.gov.in/',
    type: 'Museum'
  },
  ashokaEdicts: {
    label: 'Inscriptions of Asoka (Corpus Inscriptionum Indicarum)',
    institution: 'Archaeological Survey of India',
    url: 'https://asi.nic.in/',
    type: 'Inscription'
  },
  unescoNalanda: {
    label: 'Archaeological Site of Nalanda Mahavihara',
    institution: 'UNESCO / ASI',
    url: 'https://whc.unesco.org/en/list/1502/',
    type: 'Museum'
  },
  unescoChola: {
    label: 'Great Living Chola Temples',
    institution: 'UNESCO / ASI',
    url: 'https://whc.unesco.org/en/list/250/',
    type: 'Museum'
  },
  unescoHampi: {
    label: 'Group of Monuments at Hampi',
    institution: 'UNESCO / ASI',
    url: 'https://whc.unesco.org/en/list/241/',
    type: 'Museum'
  },
  unescoTaj: {
    label: 'Taj Mahal Mughal Architecture Dossier',
    institution: 'UNESCO / ASI',
    url: 'https://whc.unesco.org/en/list/252/',
    type: 'Museum'
  },
  naiArchives: {
    label: 'National Archives of India — Abhilekh Patal',
    institution: 'National Archives of India',
    url: 'https://www.abhilekh-patal.in/',
    type: 'Archive'
  },
  constitutionIndia: {
    label: 'Constitution of India & Constituent Assembly Debates',
    institution: 'Legislative Department / Parliament of India',
    url: 'https://www.constitutionofindia.net/',
    type: 'Archive'
  },
  isroMissions: {
    label: 'ISRO Space Missions Archive (Aryabhata to Aditya-L1)',
    institution: 'Indian Space Research Organisation',
    url: 'https://www.isro.gov.in/',
    type: 'Space Agency'
  },
  metIndia: {
    label: 'South Asian Art & Manuscripts Collection',
    institution: 'The Metropolitan Museum of Art',
    url: 'https://www.metmuseum.org/',
    type: 'Museum'
  },
  britishMuseum: {
    label: 'World History & Rosetta / Mesopotamian Collections',
    institution: 'The British Museum',
    url: 'https://www.britishmuseum.org/',
    type: 'Museum'
  },
  unCharter: {
    label: 'United Nations Charter & Decolonisation Records',
    institution: 'United Nations Archives',
    url: 'https://www.un.org/en/about-us/un-charter',
    type: 'Archive'
  },
  ipccProjection: {
    label: 'IPCC Sixth Assessment Synthesis & Climate Scenarios',
    institution: 'IPCC / United Nations',
    url: 'https://www.ipcc.ch/',
    type: 'Research'
  },
  nitiAayog: {
    label: 'India Energy, AI & Long-Term Development Outlooks',
    institution: 'NITI Aayog / Government of India',
    url: 'https://www.niti.gov.in/',
    type: 'Archive'
  },
  cernArchive: {
    label: 'CERN History & Large Hadron Collider Physics',
    institution: 'CERN',
    url: 'https://home.cern/',
    type: 'Research'
  }
};

export const VAULT_ENTRIES: VaultEntry[] = [
  {
    id: 'vault-bhimbetka',
    title: 'Bhimbetka Rock Shelters Archaeological Record',
    category: 'Archaeological Record',
    focus: 'India',
    dateLabel: 'c. 30,000–10,000 BCE (Upper Paleolithic–Mesolithic layers)',
    institution: 'Archaeological Survey of India & UNESCO',
    description: 'Over 700 rock shelters in the Vindhya foothills of Madhya Pradesh preserving continuous stratigraphic stone-tool evidence and red-ochre and white mineral rock paintings.',
    significance: 'Demonstrates unbroken prehistoric human creativity, hunting scenes, communal dance, and ecology in central India.',
    url: 'https://whc.unesco.org/en/list/925/',
    relatedZone: 'before-humanity',
    relatedDecade: -10000
  },
  {
    id: 'vault-indus-seals',
    title: 'Steatite Seals & Urban Hydraulic Records of Harappa and Dholavira',
    category: 'Archaeological Record',
    focus: 'India',
    dateLabel: 'c. 2600–1900 BCE (Mature Harappan)',
    institution: 'Archaeological Survey of India / National Museum',
    description: 'Standardized burnt-brick drainage networks, stepped stone reservoirs at Dholavira, Lothal tidal basin, and carved steatite seals bearing the undeciphered Indus script.',
    significance: 'Provides primary material evidence for South Asia’s earliest urban civilisation and maritime exchange with Mesopotamia.',
    url: 'https://whc.unesco.org/en/list/1645/',
    relatedZone: 'india-ages',
    relatedDecade: -2500
  },
  {
    id: 'vault-rigveda-manuscript',
    title: 'Rigveda Samhita & Vedic Oral/Manuscript Heritage',
    category: 'Manuscript',
    focus: 'India',
    dateLabel: 'Composed c. 1500–1000 BCE; surviving birch-bark/paper codices later',
    institution: 'Bhandarkar Oriental Research Institute / UNESCO Memory of the World',
    description: 'The oldest extant layer of Sanskrit literature, transmitted for millennia through rigorous mnemonic recitational systems (Shruti) before written transcription.',
    significance: 'UNESCO Memory of the World register entry anchoring early Indo-Aryan linguistic, philosophical, and cosmological inquiry.',
    url: 'https://www.unesco.org/en/memory-world/rigveda',
    relatedZone: 'india-ages',
    relatedDecade: -1500
  },
  {
    id: 'vault-ashoka-edicts',
    title: 'Major & Minor Rock Edicts of Emperor Ashoka',
    category: 'Inscription',
    focus: 'India',
    dateLabel: 'c. 258–237 BCE',
    institution: 'Archaeological Survey of India',
    description: 'Prakrit inscriptions in Brahmi and Kharosthi scripts (plus Greek and Aramaic in Kandahar) carved across stone pillars and boulders from Afghanistan to Karnataka.',
    significance: 'Among the earliest deciphered royal epigraphic proclamations in South Asia, documenting Dhamma, medical welfare, religious tolerance, and Ashoka’s remorse after Kalinga.',
    url: 'https://asi.nic.in/',
    relatedZone: 'india-ages',
    relatedDecade: -260
  },
  {
    id: 'vault-arthashastra',
    title: 'Kautilya’s Arthashastra (Mysore Manuscript Discovery)',
    category: 'Manuscript',
    focus: 'India',
    dateLabel: 'Core tradition c. 4th century BCE–3rd century CE',
    institution: 'Oriental Research Institute, Mysore',
    description: 'Comprehensive Sanskrit treatise on statecraft, taxation, irrigation, trade regulations, diplomacy (Mandala theory), and espionage rediscovered on palm leaves by R. Shamasastry in 1905.',
    significance: 'Illuminates the administrative sophistication of early Indian polities.',
    url: 'https://www.nationalmuseumindia.gov.in/',
    relatedZone: 'india-ages',
    relatedDecade: -320
  },
  {
    id: 'vault-gita-purana',
    title: 'Bhagavad Gita, Ramayana & Puranic Manuscript Collections',
    category: 'Manuscript',
    focus: 'India',
    dateLabel: 'Compiled/Redacted c. 500 BCE–500 CE (manuscripts 11th–19th c.)',
    institution: 'National Mission for Manuscripts / Met Museum',
    description: 'Sanskrit epic and Puranic manuscripts preserving India’s philosophical traditions and the traditional four-Yuga cosmological framework.',
    significance: 'Essential textual evidence for traditional Hindu cosmology and narrative heritage (explicitly distinguished from empirical archaeology).',
    url: 'https://www.metmuseum.org/',
    relatedZone: 'four-yugas'
  },
  {
    id: 'vault-aryabhatiya',
    title: 'Aryabhatiya & Surya Siddhanta Astronomical Treatises',
    category: 'Manuscript',
    focus: 'India',
    dateLabel: '499 CE (Aryabhatiya)',
    institution: 'Indian National Science Academy / Classical Sanskrit Archives',
    description: 'Aryabhata’s concise 121-verse astronomical and mathematical text introducing trigonometric sines (jya), an accurate approximation of pi, Earth’s axial rotation, and eclipse geometry.',
    significance: 'Cornerstone of classical Indian mathematics and also a primary source calculating the traditional astronomical Kali Yuga epoch (3102 BCE).',
    url: 'https://insaindia.res.in/',
    relatedZone: 'india-ages',
    relatedDecade: 490
  },
  {
    id: 'vault-chola-inscriptions',
    title: 'Uttaramerur & Brihadisvara Chola Copper-Plate & Stone Inscriptions',
    category: 'Inscription',
    focus: 'India',
    dateLabel: '10th–11th Century CE',
    institution: 'Archaeological Survey of India / UNESCO',
    description: 'Grantha and Tamil epigraphs recording village assembly (Sabha) election qualifications by lot (Kudavolai), temple endowments, and Chola maritime campaigns.',
    significance: 'Primary epigraphic proof of structured local self-governance and imperial administration in medieval South India.',
    url: 'https://whc.unesco.org/en/list/250/',
    relatedZone: 'india-ages',
    relatedDecade: 1010
  },
  {
    id: 'vault-ain-i-akbari',
    title: 'Ain-i-Akbari & Akbarnama Chronicles (Abu’l-Fazl)',
    category: 'Manuscript',
    focus: 'India',
    dateLabel: '1590–1598 CE',
    institution: 'Victoria & Albert Museum / British Library / National Museum',
    description: 'Monumental Persian gazetteer and administrative ledger of Emperor Akbar’s empire recording crop prices, revenue districts (Subahs), court workshops, and cultural dialogues.',
    significance: 'One of the richest empirical statistical and administrative records of the 16th-century early modern world.',
    url: 'https://www.vam.ac.uk/',
    relatedZone: 'india-ages',
    relatedDecade: 1590
  },
  {
    id: 'vault-1857-files',
    title: 'Mutiny Papers & 1857 Uprising Archival Dispatches',
    category: 'Government Archive',
    focus: 'India',
    dateLabel: '1857–1858 CE',
    institution: 'National Archives of India (Abhilekh Patal)',
    description: 'Persian, Urdu, and English proclamations, Delhi court letters of Bahadur Shah Zafar, and colonial military correspondence preserved in New Delhi.',
    significance: 'Captures both indigenous proclamations (such as the Azamgarh Proclamation) and the transfer of rule from the East India Company to the British Crown.',
    url: 'https://www.abhilekh-patal.in/',
    relatedZone: 'india-ages',
    relatedDecade: 1850
  },
  {
    id: 'vault-constitution-1950',
    title: 'Illuminated Original Calligraphed Constitution of India',
    category: 'Government Archive',
    focus: 'India',
    dateLabel: 'Adopted 26 Nov 1949; In Force 26 Jan 1950',
    institution: 'Parliament Library of India / Legislative Dept.',
    description: 'Hand-calligraphed by Prem Behari Narain Raizada in italic script and illuminated by Nandalal Bose and artists of Santiniketan, chaired through drafting by Dr. B.R. Ambedkar.',
    significance: 'Foundational democratic charter establishing universal adult franchise, fundamental rights, and republican sovereignty.',
    url: 'https://www.constitutionofindia.net/',
    relatedZone: 'india-ages',
    relatedDecade: 1940
  },
  {
    id: 'vault-isro-chandrayaan',
    title: 'ISRO Chandrayaan-3, Mangalyaan & Aditya-L1 Technical Dossiers',
    category: 'Space & Science Agency',
    focus: 'India',
    dateLabel: '2013–2024 CE',
    institution: 'Indian Space Research Organisation (ISRO)',
    description: 'Orbital telemetry, lunar south pole descent logs (Shiv Shakti Point, 23 August 2023), and solar L1 Lagrange coronagraph mission archives.',
    significance: 'Establishes India as the fourth nation to soft-land on the Moon and the first near the lunar south polar region.',
    url: 'https://www.isro.gov.in/',
    relatedZone: 'india-ages',
    relatedDecade: 2020
  },
  {
    id: 'vault-rosetta-ur',
    title: 'Standard of Ur & Rosetta Stone Museum Dossiers',
    category: 'Museum Collection',
    focus: 'World',
    dateLabel: 'c. 2600 BCE & 196 BCE',
    institution: 'The British Museum',
    description: 'Cuneiform tablets and Sumerian royal artifacts from Mesopotamia alongside the trilingual Ptolemaic decree that unlocked Egyptian hieroglyphs.',
    significance: 'Keystones of world writing systems and ancient Near Eastern historiography.',
    url: 'https://www.britishmuseum.org/',
    relatedZone: 'world-decade',
    relatedDecade: -2500
  },
  {
    id: 'vault-nasa-wmap-jwst',
    title: 'WMAP 9-Year CMB Sky Map & JWST Deep Field Catalog',
    category: 'Space & Science Agency',
    focus: 'World',
    dateLabel: '2012 & 2022–Present',
    institution: 'NASA / ESA / STScI',
    description: 'Precision astrophysical measurements establishing the ~13.8-billion-year age of the observable universe and early galaxy formation within the first 500 million years.',
    significance: 'Provides empirical cosmological anchors for Zone 01: Before Humanity.',
    url: 'https://science.nasa.gov/universe/overview/',
    relatedZone: 'before-humanity'
  },
  {
    id: 'vault-un-charter',
    title: 'Charter of the United Nations & Universal Declaration of Human Rights',
    category: 'Government Archive',
    focus: 'World',
    dateLabel: '1945 & 1948 CE',
    institution: 'United Nations Dag Hammarskjöld Archive',
    description: 'Post-WWII multilateral founding treaty (with India as an original signatory, and Hansa Mehta shaping "All human beings" in Article 1 of the UDHR).',
    significance: 'Reshaped post-1945 international law, decolonisation advocacy, and global governance.',
    url: 'https://www.un.org/en/about-us/un-charter',
    relatedZone: 'world-decade',
    relatedDecade: 1940
  },
  {
    id: 'vault-ipcc-ar6',
    title: 'IPCC AR6 Synthesis Report & Global Energy Projections',
    category: 'Research Publication',
    focus: 'World',
    dateLabel: '2023–2026 Research Baseline',
    institution: 'Intergovernmental Panel on Climate Change (IPCC)',
    description: 'Peer-reviewed multi-scenario climate and decarbonisation pathways (SSP1–SSP5) informing 2030–2100 environmental outlooks.',
    significance: 'Supplies transparent model assumptions and uncertainty ranges for Zone 05 Future Earth projections.',
    url: 'https://www.ipcc.ch/',
    relatedZone: 'future-earth',
    relatedDecade: 2030
  }
];
