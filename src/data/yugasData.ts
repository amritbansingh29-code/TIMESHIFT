import type { YugaEntry } from '../types/timeshift';
import { CREDIBLE_SOURCES } from './sourcesData';

export const FOUR_YUGAS: YugaEntry[] = [
  {
    id: 'satya',
    order: 1,
    name: 'Satya Yuga (Krita Yuga)',
    sanskritName: 'सत्य युग / कृत युग',
    theme: 'The Age of Truth, Harmony & Unbroken Dharma',
    dharmaLegs: 4,
    divineYears: 4800,
    humanYears: 1728000,
    colorHex: '#f59e0b',
    glowClass: 'shadow-amber-500/25 border-amber-400/40',
    visualThemeDescription:
      'Radiant golden landscapes, serene Himalayan hermitages, crystal rivers, and cosmic stillness symbolizing spiritual clarity.',
    mediaId: 'satya-bhagavata-art',
    traditionalAccounts: [
      'Known also as Krita Yuga ("the completed/perfect age"), described in Puranic and Dharma-shastra texts as an era governed wholly by truth (Satya), austerity (Tapas), compassion, and spiritual equilibrium.',
      'Symbolically portrayed as the sacred Bull of Dharma (Vrishabha) standing firmly upon all four legs — truth, purity, compassion, and austerity.',
      'Traditional narratives describe long-lived human beings free from malice, scarcity, or organized warfare, living in natural harmony with cosmic order (Rta / Dharma).'
    ],
    philosophicalIdeas: [
      'Self-realization through contemplative meditation (Dhyana) as the primary spiritual path.',
      'Unity between individual conscience and universal cosmic order without coercive law.',
      'Ethical ideal of non-deception and inner stillness against which later ages measure moral decline.'
    ],
    keyTextsAndFigures: [
      { title: 'Manusmriti (Ch. 1) & Mahabharata (Vana Parva)', role: 'Codifies the 4-leg Dharma metaphor and Yuga duration ratios (4:3:2:1).' },
      { title: 'Vishnu Purana & Bhagavata Purana', role: 'Describes cosmic cycles (Kalpa, Manvantara, Mahayuga) and early Rishis.' },
      { title: 'Matsya, Kurma, Varaha & Narasimha Narratives', role: 'Dashavatara traditions traditionally place the earliest cosmic avatars within Krita Yuga.' }
    ],
    epistemicSections: {
      traditionalAccounts:
        'Hindu Puranic and epic traditions describe Satya Yuga as lasting 1,728,000 human years (4,800 divine years), representing peak cosmic harmony.',
      literaryEvidence:
        'Detailed descriptions appear in Mahabharata (Book 3 Vana Parva, Book 12 Shanti Parva), Manusmriti, Vishnu Purana, and Bhagavata Purana (Canto 12).',
      archaeologicalEvidence:
        'There is no archaeological or geological evidence corresponding to a 1.728-million-year human civilization; in empirical archaeology, 1.7 million years ago corresponds to Pleistocene hominin evolution.',
      scholarlyDebates:
        'Indologists and historians of religion view Satya Yuga as a philosophical and cosmological Golden Age archetype — comparable conceptually to Hesiod’s Ages of Man — expressing cyclical moral psychology rather than literal radiocarbon history.'
    },
    sources: [CREDIBLE_SOURCES.metIndia, CREDIBLE_SOURCES.nationalMuseumIndia]
  },
  {
    id: 'treta',
    order: 2,
    name: 'Treta Yuga',
    sanskritName: 'त्रेता युग',
    theme: 'The Age of Dharma, Duty & Ideal Kingship',
    dharmaLegs: 3,
    divineYears: 3600,
    humanYears: 1296000,
    colorHex: '#eab308',
    glowClass: 'shadow-yellow-500/25 border-yellow-400/40',
    visualThemeDescription:
      'Gilded sandstone palaces of Ayodhya, sacred forest ashramas, royal processions, and twilight ritual fires.',
    mediaId: 'treta-ramayana-art',
    traditionalAccounts: [
      'Dharma is symbolized as standing on three of its four legs; virtue remains dominant (75%), yet ambition, pride, and moral dilemmas begin entering kingdoms and society.',
      'Traditionally associated with the sacred narrative of the Ramayana — Prince Rama of Ayodhya, Sita, Lakshmana, Bharata, and Hanuman — illustrating Rajadharma (ethical governance), filial loyalty, and sacrifice.',
      'Sacred yajnas (Vedic rituals) and disciplined duty (Kartavya) become the primary means of sustaining cosmic and civic order.'
    ],
    philosophicalIdeas: [
      'Maryada — upholding moral boundaries and civic responsibility even at great personal cost.',
      'Tension between personal affection and public duty (Rajadharma) in leadership.',
      'Devotion, courage, and alliance across diverse communities symbolized by Rama’s forest exile.'
    ],
    keyTextsAndFigures: [
      { title: 'Valmiki Ramayana (Adikavya)', role: 'Foundational Sanskrit epic tradition recounting Rama’s exile, ethical trials, and governance.' },
      { title: 'Rama, Sita & Hanuman', role: 'Enduring cultural archetypes of righteousness, resilience, and selfless devotion across India and Southeast Asia.' },
      { title: 'Vamana & Parashurama Traditions', role: 'Traditionally placed within Treta Yuga in Puranic chronology.' }
    ],
    epistemicSections: {
      traditionalAccounts:
        'Traditional cosmology assigns 1,296,000 human years (3,600 divine years) to Treta Yuga and places Rama’s reign in Ayodhya near its climax.',
      literaryEvidence:
        'Valmiki’s Sanskrit Ramayana (redacted over centuries, core layers commonly dated by scholars around mid-to-late 1st millennium BCE), later regional retellings by Kamban, Tulsidas, and Southeast Asian Ramakien traditions.',
      archaeologicalEvidence:
        'Excavations along the Ganga plain (including Ayodhya, Shringaverapura, and Kaushambi) reveal Iron Age Northern Black Polished Ware (NBPW) and Painted Grey Ware (PGW) settlements (c. 1st millennium BCE) — far later than Puranic multi-hundred-thousand-year figures.',
      scholarlyDebates:
        'Scholars debate whether an early Iron Age Kosala-kingdom memory inspired the epic core that expanded across centuries into its grand poetic and philosophical form.'
    },
    sources: [CREDIBLE_SOURCES.metIndia, CREDIBLE_SOURCES.nationalMuseumIndia]
  },
  {
    id: 'dwapara',
    order: 3,
    name: 'Dwapara Yuga',
    sanskritName: 'द्वापर युग',
    theme: 'The Age of Conflict, Complexity & Philosophical Transformation',
    dharmaLegs: 2,
    divineYears: 2400,
    humanYears: 864000,
    colorHex: '#38bdf8',
    glowClass: 'shadow-sky-500/25 border-sky-400/40',
    visualThemeDescription:
      'Grand fortified ancient citadels, royal assemblies, chariot wheels at twilight, and deep lapis-and-gold illumination.',
    mediaId: 'dwapara-gita-art',
    traditionalAccounts: [
      'Dharma stands evenly balanced on two legs (50% truth, 50% strife), marked by complex statecraft, fierce dynastic rivalries, and intense intellectual questioning.',
      'Traditionally associated with the Mahabharata — the vast dynastic conflict between the Pandavas and Kauravas culminating on the field of Kurukshetra.',
      'Krishna serves as counselor, philosopher, and spiritual guide, delivering the Bhagavad Gita on the eve of battle.'
    ],
    philosophicalIdeas: [
      'Nishkama Karma (selfless action without attachment to personal reward) articulated in the Bhagavad Gita.',
      'Synthesis of Karma Yoga (action), Jnana Yoga (knowledge), and Bhakti Yoga (devotion).',
      'Moral ambiguity in human politics — exploring how ethical choices operate inside imperfect, conflicted societies.'
    ],
    keyTextsAndFigures: [
      { title: 'Vyasa’s Mahabharata & Bhagavad Gita', role: 'Monumental 100,000-verse epic encyclopedia of statecraft, ethics, and the Gita’s 700-verse dialogue.' },
      { title: 'Krishna & Arjuna', role: 'Central philosophical dialogue grappling with duty, conscience, and cosmic reality.' },
      { title: 'Vedavyasa Tradition', role: 'Credited in tradition with organizing Vedic compilations and epic-Puranic knowledge.' }
    ],
    epistemicSections: {
      traditionalAccounts:
        'Traditional calculations allocate 864,000 human years (2,400 divine years) to Dwapara Yuga, ending with Krishna’s departure and the onset of Kali Yuga.',
      literaryEvidence:
        'The Sanskrit Mahabharata (critical edition compiled by Bhandarkar Oriental Research Institute) and Harivamsha; earliest textual nuclei and later encyclopedic expansions span roughly c. 400 BCE–400 CE.',
      archaeologicalEvidence:
        'Excavations at Hastinapura, Kurukshetra, and Indraprastha (Purana Qila) by ASI archaeologists (notably B.B. Lal) uncovered Painted Grey Ware (PGW) layers (~1200–600 BCE), though linking specific layers directly to literary characters remains unproven epigraphically.',
      scholarlyDebates:
        'Historians differentiate between an early Iron Age Kuru-Panchala chiefdom context (c. 1000–800 BCE) and multi-century poetic and philosophical layers compiled through the Gupta period.'
    },
    sources: [CREDIBLE_SOURCES.metIndia, CREDIBLE_SOURCES.asiHarappa]
  },
  {
    id: 'kali',
    order: 4,
    name: 'Kali Yuga',
    sanskritName: 'कलि युग',
    theme: 'The Present Age in Traditional Hindu Cosmology',
    dharmaLegs: 1,
    divineYears: 1200,
    humanYears: 432000,
    colorHex: '#a855f7',
    glowClass: 'shadow-purple-500/25 border-purple-400/40',
    visualThemeDescription:
      'Ancient temple carvings and Sanskrit palm-leaf codices dissolving into glowing modern cities, satellites, and digital India.',
    mediaId: 'kali-manuscript-art',
    traditionalAccounts: [
      'Dharma rests on a single pillar (25%), symbolizing an era where material ambition, rapid change, fragmentation, and distraction test human ethics.',
      'Traditional astronomical and Puranic reckonings (famously calculated by Aryabhata in 499 CE and referenced in the 634 CE Aihole inscription of Pulakeshin II) place the epochal start of Kali Yuga around 3102 BCE.',
      'Paradoxically, Puranic texts also teach that spiritual growth in Kali Yuga requires less rigid ritual and is accessible to all through sincerity, compassion, and devotion (Bhakti).'
    ],
    philosophicalIdeas: [
      'Critical self-reflection: diagnosing ecological greed, ego, and social disharmony as tests of collective character.',
      'Democratization of spirituality — Bhakti poets (Alvars, Nayanmars, Kabir, Mirabai, Guru Nanak) emphasized inner integrity over birth or ritual exclusivism.',
      'Hope of renewal: cyclical cosmology reminds humanity that every dark phase eventually turns toward conscience and awakening.'
    ],
    keyTextsAndFigures: [
      { title: 'Aryabhatiya (499 CE) & Surya Siddhanta', role: 'Used the 3102 BCE Kaliyuga epoch as an astronomical reference zero-point for planetary longitudes.' },
      { title: 'Bhagavata Purana (Canto 12) & Vishnu Purana', role: 'Poetic diagnoses of Kali Yuga social disruption alongside the spiritual remedy of sincere devotion.' },
      { title: 'Aihole Inscription (634 CE)', role: 'Earliest dated epigraph explicitly recording years elapsed since the "Bharata war" / Kali epoch alongside the Shaka era.' }
    ],
    epistemicSections: {
      traditionalAccounts:
        'Traditional texts specify 432,000 human years (1,200 divine years) for Kali Yuga, starting conventionally at midnight 17/18 February 3102 BCE (~5,127 years elapsed by 2026 CE).',
      literaryEvidence:
        'Documented across Puranic literature, Dharma-shastras, Bhakti poetry, and classical Siddhantic astronomy manuals (Surya Siddhanta, Aryabhatiya).',
      archaeologicalEvidence:
        'In 3102 BCE, archaeology across South Asia shows Early Harappan / Regionalisation villages (e.g., Kot Diji, Ravi phase) — not a recorded pan-Indian Iron Age empire. The 3102 BCE planetary conjunction was back-calculated mathematically by early-first-millennium CE astronomers.',
      scholarlyDebates:
        'Historians of science (e.g. David Pingree, Kim Plofker) recognize 3102 BCE as a mathematical zero-epoch chosen by Siddhanta astronomers for orbital computation, while cultural thinkers interpret Kali Yuga ethically as a mirror for modern technological disruption.'
    },
    sources: [CREDIBLE_SOURCES.ashokaEdicts, CREDIBLE_SOURCES.nationalMuseumIndia]
  }
];

export const YUGA_TIME_MATH = {
  humanYearToDivineDay: '1 divine day-and-night (Ahoratra) = 1 human year (traditional Siddhantic equivalence)',
  divineYearToHuman: '1 divine year = 360 human years',
  mahayugaTotalDivineYears: 12000,
  mahayugaTotalHumanYears: 4320000,
  manvantaraFormula: '71 Mahayugas (+ transitional Sandhyas) = 1 Manvantara (~306.72 million human years)',
  kalpaFormula: '1,000 Mahayugas (14 Manvantaras) = 1 Kalpa ("One Day of Brahma" = 4.32 billion human years)'
};
