import type { QuizQuestion, JourneyStop } from '../types/timeshift';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-pre-1',
    eraTag: 'Before Humanity',
    difficulty: 'Explorer',
    question: 'Approximately how old is planet Earth based on radiometric lead-isotope dating of meteorites and ancient zircons?',
    options: ['c. 13.8 billion years', 'c. 4.54 billion years', 'c. 66 million years', 'c. 300,000 years'],
    correctIndex: 1,
    explanation: 'While the universe formed ~13.8 billion years ago, Earth coalesced around 4.54 ± 0.05 billion years ago.',
    sourceLabel: 'U.S. Geological Survey / NASA',
    relatedDecade: -10000
  },
  {
    id: 'q-pre-2',
    eraTag: 'Before Humanity',
    difficulty: 'Scholar',
    question: 'Which archaeological site in Madhya Pradesh preserves continuous stone-tool sequences alongside prehistoric ochre rock paintings?',
    options: ['Dholavira', 'Bhimbetka Rock Shelters', 'Nalanda Mahavihara', 'Hampi'],
    correctIndex: 1,
    explanation: 'The Bhimbetka rock shelters in the Vindhya foothills preserve Paleolithic-to-Mesolithic layers and mineral rock art dating back millennia.',
    sourceLabel: 'UNESCO World Heritage / ASI',
    relatedDecade: -10000
  },
  {
    id: 'q-yuga-1',
    eraTag: 'Four Yugas',
    difficulty: 'Explorer',
    question: 'In traditional Hindu cosmology, what is the traditional ratio of lengths across Satya, Treta, Dwapara, and Kali Yuga?',
    options: ['1 : 2 : 3 : 4', '4 : 3 : 2 : 1', '10 : 5 : 2 : 1', 'Equal lengths of 100,000 years'],
    correctIndex: 1,
    explanation: 'Satya (1,728,000 yrs), Treta (1,296,000 yrs), Dwapara (864,000 yrs), and Kali (432,000 yrs) follow a 4:3:2:1 progression mirroring the four legs of Dharma.',
    sourceLabel: 'Manusmriti / Puranic Cosmology'
  },
  {
    id: 'q-yuga-2',
    eraTag: 'Four Yugas',
    difficulty: 'Archivist',
    question: 'Which 5th-century CE Indian astronomer used 3102 BCE as a mathematical zero-epoch for the start of Kali Yuga in planetary calculations?',
    options: ['Aryabhata', 'Megasthenes', 'Kautilya', 'Bhaskara II'],
    correctIndex: 0,
    explanation: 'Aryabhata’s Aryabhatiya (499 CE) referenced the 3102 BCE Kali Yuga astronomical epoch, a calculation tradition later also cited in the 634 CE Aihole inscription.',
    sourceLabel: 'Aryabhatiya / Historical Astronomy Archives'
  },
  {
    id: 'q-indus-1',
    eraTag: 'India Through the Ages',
    difficulty: 'Explorer',
    question: 'Which Mature Harappan city in Gujarat is celebrated for its monumental stone water reservoirs and rainwater-harvesting channels?',
    options: ['Pataliputra', 'Dholavira', 'Thanjavur', 'Takshashila'],
    correctIndex: 1,
    explanation: 'Dholavira on Khadir Bet island in the Rann of Kutch engineered sophisticated stone-lined reservoirs to store scarce monsoon water.',
    sourceLabel: 'UNESCO / Archaeological Survey of India',
    relatedDecade: -2500
  },
  {
    id: 'q-maurya-1',
    eraTag: 'India Through the Ages',
    difficulty: 'Scholar',
    question: 'Which Ashokan inscription explicitly expresses the emperor’s remorse over the devastation of the Kalinga War and prioritizes conquest by Dhamma?',
    options: ['Major Rock Edict XIII', 'Allahabad Pillar Inscription', 'Uttaramerur Inscription', 'Aihole Inscription'],
    correctIndex: 0,
    explanation: 'Major Rock Edict XIII records Ashoka’s profound sorrow after the Kalinga campaign (~261 BCE) and his turn toward non-violence and civic welfare.',
    sourceLabel: 'Archaeological Survey of India',
    relatedDecade: -260
  },
  {
    id: 'q-medieval-1',
    eraTag: 'India Through the Ages',
    difficulty: 'Scholar',
    question: 'What do the 10th-century Chola inscriptions at Uttaramerur uniquely document?',
    options: [
      'A naval expedition to Europe',
      'Qualifications and ballot-lot (Kudavolai) election procedures for village assemblies (Sabha)',
      'The first printed Tamil newspaper',
      'Treaties with the Ming dynasty'
    ],
    correctIndex: 1,
    explanation: 'The Uttaramerur inscriptions detail structured civic rules, transparency norms, and lot-selection procedures for local self-governing village committees.',
    sourceLabel: 'ASI Epigraphy / UNESCO Great Living Chola Temples',
    relatedDecade: 1010
  },
  {
    id: 'q-colonial-1',
    eraTag: 'India Through the Ages',
    difficulty: 'Explorer',
    question: 'Which 1930 campaign led by Mahatma Gandhi sparked nationwide civil disobedience by manufacturing salt on the Gujarat coast?',
    options: ['Quit India Movement', 'Dandi Salt March', 'Champaran Satyagraha', 'Swadeshi Boycott'],
    correctIndex: 1,
    explanation: 'From 12 March to 6 April 1930, Gandhi walked ~390 km from Sabarmati Ashram to Dandi to defy the colonial salt monopoly peacefully.',
    sourceLabel: 'National Archives of India',
    relatedDecade: 1930
  },
  {
    id: 'q-world-1',
    eraTag: 'World Timeline',
    difficulty: 'Scholar',
    question: 'During the 1940s decade when India won Independence (1947) and drafted its Constitution, what major global institution was founded in 1945?',
    options: ['League of Nations', 'United Nations', 'European Union', 'World Trade Organization'],
    correctIndex: 1,
    explanation: 'The United Nations was founded in 1945 following World War II; India was an original signatory and Indian delegate Hansa Mehta helped shape inclusive wording in the 1948 Universal Declaration of Human Rights.',
    sourceLabel: 'United Nations Archives',
    relatedDecade: 1940
  },
  {
    id: 'q-modern-1',
    eraTag: 'India Through the Ages',
    difficulty: 'Explorer',
    question: 'On 23 August 2023, ISRO’s Chandrayaan-3 mission made India the first nation to achieve a soft landing near which lunar region?',
    options: ['Mare Tranquillitatis', 'Lunar South Polar Region', 'Olympus Mons', 'Oceanus Procellarum'],
    correctIndex: 1,
    explanation: 'Chandrayaan-3’s Vikram lander touched down safely at Shiv Shakti Point near the lunar south pole, deploying the Pragyan rover.',
    sourceLabel: 'ISRO Official Mission Archive',
    relatedDecade: 2020
  },
  {
    id: 'q-modern-2',
    eraTag: 'World Timeline',
    difficulty: 'Archivist',
    question: 'Which pair of synchronous structural shifts defined the 1990–1999 decade for India and the wider world?',
    options: [
      'Battle of Plassey and Industrial Steam Engine',
      'India’s 1991 Economic Liberalisation alongside the end of the Cold War & expansion of the World Wide Web',
      'Green Revolution and Apollo 11 landing',
      'Founding of Nalanda and Fall of Western Rome'
    ],
    correctIndex: 1,
    explanation: 'In 1991 India dismantled industrial licensing and opened global trade just as the Soviet Union dissolved and Tim Berners-Lee released the World Wide Web.',
    sourceLabel: 'Government of India Budget 1991 / CERN Archive',
    relatedDecade: 1990
  },
  {
    id: 'q-future-1',
    eraTag: 'Future Earth',
    difficulty: 'Explorer',
    question: 'According to TIMESHIFT’s accuracy standard, why are events in 2026–2300 never presented as guaranteed facts?',
    options: [
      'Because historical records have not happened yet and depend on human policy, climate, and scientific uncertainties',
      'Because computers cannot calculate dates past 2050',
      'Because future decades are based on Puranic poetry',
      'Because space agencies prohibit predictions'
    ],
    correctIndex: 0,
    explanation: 'Responsible foresight classifies items as Evidence-based projections, Plausible scenarios, or Speculative possibilities while making assumptions transparent.',
    sourceLabel: 'IPCC / NITI Aayog Foresight Methodology',
    relatedDecade: 2050
  }
];

export const JOURNEY_STOPS: JourneyStop[] = [
  {
    id: 'stop-1',
    stepNumber: 1,
    yearDisplay: '13.8 Billion Years Ago',
    numericYear: -10000,
    zone: 'before-humanity',
    title: 'Dawn of Space, Time & Stardust',
    narration: 'Every atom of iron in our blood and silicon in our microchips began inside ancient exploding stars after the Big Bang.',
    indiaHighlight: 'Before continents drifted, cosmic elements seeded the cloud that would form Earth.',
    worldHighlight: 'The Cosmic Microwave Background preserves the afterglow of the infant universe.',
    mediaId: 'big-bang-cmb'
  },
  {
    id: 'stop-2',
    stepNumber: 2,
    yearDisplay: 'c. 10,000 BCE',
    numericYear: -10000,
    zone: 'before-humanity',
    decadeStart: -10000,
    title: 'Ochre Stories on Vindhya Stone',
    narration: 'At Bhimbetka in central India, Mesolithic communities paint dancers, bison, and hunts onto sandstone shelters as Holocene monsoons bloom.',
    indiaHighlight: 'Bhimbetka shelters & Ganga-basin camps anchor deep prehistoric South Asia.',
    worldHighlight: 'Early Anatolian sanctuaries (Göbekli Tepe) and post-glacial farming seeds emerge in West Asia.',
    mediaId: 'bhimbetka-rock-art'
  },
  {
    id: 'stop-3',
    stepNumber: 3,
    yearDisplay: 'c. 2500 BCE',
    numericYear: -2500,
    zone: 'world-decade',
    decadeStart: -2500,
    title: 'Bricks, Drains & Pyramids',
    narration: 'While Giza’s Great Pyramids rise along the Nile and Sumerians stamp cuneiform clay, Harappans engineer covered street drainage and stone reservoirs.',
    indiaHighlight: 'Mohenjo-daro, Harappa, Dholavira & Lothal thrive across the Indus basin.',
    worldHighlight: 'Old Kingdom Egypt builds Giza; Sumerian cities flourish in Mesopotamia.',
    mediaId: 'mohenjo-daro'
  },
  {
    id: 'stop-4',
    stepNumber: 4,
    yearDisplay: 'c. 260 BCE',
    numericYear: -260,
    zone: 'india-ages',
    decadeStart: -260,
    title: 'Stone Edicts of Compassion',
    narration: 'After the horror of the Kalinga War, Mauryan Emperor Ashoka inscribes pillars of Dhamma across the subcontinent in stone.',
    indiaHighlight: 'Sarnath Lion Capital & Rock Edicts proclaim welfare, tolerance, and medical care.',
    worldHighlight: 'Qin unification looms in China; Rome and Carthage clash in the First Punic War.',
    mediaId: 'ashoka-lion-capital'
  },
  {
    id: 'stop-5',
    stepNumber: 5,
    yearDisplay: '490–499 CE',
    numericYear: 499,
    zone: 'world-decade',
    decadeStart: 490,
    title: 'Aryabhata & Halls of Nalanda',
    narration: 'At age 23, Aryabhata authors the Aryabhatiya, explaining Earth’s rotation and eclipses geometrically as scholars gather at Nalanda.',
    indiaHighlight: 'Gupta-era astronomy, Ajanta murals, and Nalanda’s residential university.',
    worldHighlight: 'Byzantine Constantinople flourishes while Mesoamerican Teotihuacan peaks.',
    mediaId: 'nalanda-ruins'
  },
  {
    id: 'stop-6',
    stepNumber: 6,
    yearDisplay: '1010–1025 CE',
    numericYear: 1010,
    zone: 'world-decade',
    decadeStart: 1010,
    title: 'Chola Granite & Song Compass',
    narration: 'Rajaraja Chola’s Thanjavur temple reaches skyward while Tamil merchant guilds and Chola fleets navigate the Bay of Bengal.',
    indiaHighlight: 'Brihadisvara Temple & Uttaramerur local assembly charters in South India.',
    worldHighlight: 'Song Dynasty China pioneers movable type and gunpowder; Ibn Sina writes medical canons in Persia.',
    mediaId: 'brihadisvara-temple'
  },
  {
    id: 'stop-7',
    stepNumber: 7,
    yearDisplay: '1947 CE',
    numericYear: 1947,
    zone: 'world-decade',
    decadeStart: 1940,
    title: 'Midnight Tryst with Destiny',
    narration: 'After decades of Satyagraha, revolutionary sacrifice, and the INA, India wins freedom in 1947 amid the sorrow of Partition and launches a new Republic.',
    indiaHighlight: 'Quit India (1942), Independence (15 Aug 1947), and Constitution drafting.',
    worldHighlight: 'WWII ends, United Nations founded (1945), Cold War and global decolonisation begin.',
    mediaId: 'dandi-march'
  },
  {
    id: 'stop-8',
    stepNumber: 8,
    yearDisplay: '1991 CE',
    numericYear: 1991,
    zone: 'world-decade',
    decadeStart: 1990,
    title: 'Opening Gates & The Connected Web',
    narration: 'As the Cold War ends and the World Wide Web opens to the public, India’s 1991 economic reforms unleash software, telecom, and entrepreneurial energy.',
    indiaHighlight: 'Economic liberalisation of 1991 catalyzes IT, telecom, and global integration.',
    worldHighlight: 'Dissolution of USSR, Maastricht treaty, and explosion of the Internet.',
    mediaId: 'cern-lhc'
  },
  {
    id: 'stop-9',
    stepNumber: 9,
    yearDisplay: '2023 CE',
    numericYear: 2023,
    zone: 'world-decade',
    decadeStart: 2020,
    title: 'Touchdown at Shiv Shakti Point',
    narration: 'Vikram lander settles gently onto lunar south polar soil as India’s digital public goods and clean solar transitions reshape the 2020s.',
    indiaHighlight: 'Chandrayaan-3 lunar south pole landing, Aditya-L1, and global UPI adoption.',
    worldHighlight: 'JWST peers toward cosmic dawn while generative AI transforms global science.',
    mediaId: 'chandrayaan-3'
  },
  {
    id: 'stop-10',
    stepNumber: 10,
    yearDisplay: '2050 CE (Projection)',
    numericYear: 2050,
    zone: 'future-earth',
    decadeStart: 2050,
    title: 'The Next Chapter Belongs to Us',
    narration: 'Unlike stone edicts or archival films, 2050 is uncarved. Clean energy, climate resilience, and human ethics depend on choices made now.',
    indiaHighlight: 'Plausible scenario: monsoon-resilient sponge cities, clean grids, and orbital labs.',
    worldHighlight: 'Plausible scenario: fusion pilots, climate adaptation, and lunar polar research outposts.',
    mediaId: 'future-2050'
  }
];
