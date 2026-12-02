import type { DecadeRecord, SourceRef } from '../types/timeshift';
import { CREDIBLE_SOURCES } from './sourcesData';
import { FUTURE_PERIODS } from './futureData';
import { formatDecadeRange, snapToDecade } from '../utils/chrono';

function inferMapEpochId(decadeStart: number): string {
  if (decadeStart < -600) return 'map-indus';
  if (decadeStart < 300) return 'map-maurya';
  if (decadeStart < 750) return 'map-gupta';
  if (decadeStart < 1300) return 'map-chola';
  if (decadeStart < 1850) return 'map-mughal-maratha';
  if (decadeStart < 1950) return 'map-colonial-1909';
  return 'map-republic-modern';
}

interface BroadHorizonBand {
  start: number;
  end: number;
  eraLabel: string;
  precisionLevel: 'millennium-horizon' | 'century-horizon';
  precisionNote: string;
  mapEpochId: string;
  india: DecadeRecord['india'];
  world: DecadeRecord['world'];
  mediaIds: string[];
  sources: SourceRef[];
}

export const CURATED_DECADES: DecadeRecord[] = [
  {
    decadeStart: -10000,
    title: 'Post-Glacial Dawn & Early Rock Art',
    eraLabel: 'Mesolithic Transition (Broad Archaeological Horizon)',
    precisionLevel: 'millennium-horizon',
    precisionNote:
      'Dates around 10,000 BCE are approximate archaeological horizons derived from stratigraphy and radiocarbon ranges; individual 10-year intervals cannot be isolated.',
    mapEpochId: 'map-indus',
    featured: true,
    india: {
      headline: 'Bhimbetka Shelters & Holocene Monsoon Hunters',
      summary:
        'As Pleistocene ice sheets retreated and Indian monsoons strengthened, Mesolithic communities across the Vindhyas, Gujarat dunes, and Ganga plain created geometric microliths and mineral ochre art.',
      politicsAndRulers: ['Egalitarian kin-based foraging bands; no centralized state structures or rulers existed.'],
      scienceAndTech: ['Composite microlith arrowheads/sickles, bone needles, natural hematite & manganese pigment preparation.'],
      cultureAndSociety: ['Group dance, deer hunts, and ecological symbolism painted on Bhimbetka sandstone shelters.'],
      economyAndInfra: ['Broad-spectrum foraging, wild grass harvesting, river fishing, and seasonal rock-shelter camps.'],
      conflictsAndMovements: ['Human adaptation across receding coastal plains and expanding riverine wetlands.'],
      keyPersonalities: ['Prehistoric Vindhya & Ganga-valley communities (anonymous archaeological cultures)']
    },
    world: {
      headline: 'Göbekli Tepe Megaliths & Early Natufian Villages',
      summary:
        'Across the Fertile Crescent, East Asia, and the Americas, post-glacial communities built early stone sanctuaries and began tending wild grains.',
      politicsAndRulers: ['Mobile and semi-sedentary hunter-gatherer communities worldwide.'],
      scienceAndTech: ['Wild einkorn/rye cultivation trials in Levant; early ceramic pottery traditions in Jōmon Japan and South China.'],
      cultureAndSociety: ['Carved T-shaped limestone pillars at Göbekli Tepe (Anatolia); Jericho early settlement foundations.'],
      economyAndInfra: ['Obsidian exchange across Anatolia; early dog domestication and wild herd management.'],
      conflictsAndMovements: ['Human groups well established across every inhabited continent including the Americas.'],
      keyPersonalities: ['Natufian & Jōmon prehistoric artisans (anonymous cultures)']
    },
    mediaIds: ['bhimbetka-rock-art', 'early-settlement-catalhoyuk'],
    sources: [CREDIBLE_SOURCES.unescoBhimbetka, CREDIBLE_SOURCES.smithsonianHumanOrigins]
  },
  {
    decadeStart: -7000,
    title: 'Mehrgarh Granaries & Early World Farming',
    eraLabel: 'Neolithic Agricultural Horizon (Approximate)',
    precisionLevel: 'millennium-horizon',
    precisionNote:
      'Neolithic settlement spans calibrated radiocarbon ranges across centuries (~7000–5500 BCE) rather than single-decade milestones.',
    mapEpochId: 'map-indus',
    featured: true,
    india: {
      headline: 'Mehrgarh Neolithic Farming on the Kacchi Plain',
      summary:
        'Mud-brick villages on the northwestern borderlands of the Indian subcontinent cultivate barley and wheat, domesticate humped zebu cattle, and store surplus grain.',
      politicsAndRulers: ['Village-level elder and kin-group organization without state hierarchies.'],
      scienceAndTech: ['Compartmented mud-brick granaries, flint micro-drills, early bitumen waterproofing, and proto-dental drilling.'],
      cultureAndSociety: ['Ochre-dusted burials with turquoise, marine shell, and lapis lazuli ornaments.'],
      economyAndInfra: ['Shift from wild hunting to domesticated cattle, goat, sheep, and barley-wheat farming; early cotton traces appear in later layers.'],
      conflictsAndMovements: ['Parallel early farming also emerging in the middle Ganga plain (Lahuradewa rice horizons, debated chronology).'],
      keyPersonalities: ['Early Mehrgarh Neolithic farmers & craftspeople']
    },
    world: {
      headline: 'Çatalhöyük Town Life & Yangtze Rice Villages',
      summary:
        'Anatolian proto-towns, Levant farming villages, and Chinese Yellow/Yangtze River settlements domesticate rice, millet, pigs, and linen.',
      politicsAndRulers: ['Dense egalitarian settlements such as Çatalhöyük (Anatolia) lacking royal palaces.'],
      scienceAndTech: ['Fired clay pottery across West Asia; early textile weaving and plaster wall paintings.'],
      cultureAndSociety: ['Ancestor veneration and rooftop-entry mud-brick housing clusters.'],
      economyAndInfra: ['Anatolian obsidian networks; irrigation experiments in Mesopotamia’s margins.'],
      conflictsAndMovements: ['Spread of Neolithic agriculture into southeastern Europe begins shortly afterward.'],
      keyPersonalities: ['Early Anatolian, Levantine & Chinese Neolithic villagers']
    },
    mediaIds: ['mehrgarh-pottery', 'early-settlement-catalhoyuk'],
    sources: [CREDIBLE_SOURCES.asiHarappa]
  },
  {
    decadeStart: -2500,
    title: 'Harappan Cities, Giza Pyramids & Sumer',
    eraLabel: 'Bronze Age Urban Zenith (Approximate Centuries)',
    precisionLevel: 'century-horizon',
    precisionNote:
      'Radiocarbon dates anchor the Mature Harappan phase and Old Kingdom Egypt within centuries (~2600–2450 BCE), not exact 10-year snapshots.',
    mapEpochId: 'map-indus',
    featured: true,
    india: {
      headline: 'Mohenjo-daro, Harappa & Dholavira Urban Engineering',
      summary:
        'Mature Indus Valley cities reach monumental civic complexity with standardized baked bricks, covered street sewers, reservoirs, and overseas trade.',
      politicsAndRulers: ['Civic councils or merchant-priest elites inferred; no royal palaces or monumental ruler statues identified.'],
      scienceAndTech: ['Standardized binary/decimal chert weights, lost-wax bronze casting ("Dancing Girl"), urban grid sanitation, and Lothal tidal dockyard.'],
      cultureAndSociety: ['Undeciphered Indus steatite seals, terracotta figurines, carnelian etched beads, and Great Bath ritual space.'],
      economyAndInfra: ['Maritime trade connecting Gujarat and Sindh ("Meluhha" in Mesopotamian texts) to Oman, Bahrain, and Ur.'],
      conflictsAndMovements: ['Remarkably low archaeological evidence of large-scale urban warfare compared to Bronze Age peers.'],
      keyPersonalities: ['Harappan urban engineers, seal-carvers & mariners']
    },
    world: {
      headline: 'Great Pyramids of Giza & Sumerian City-States',
      summary:
        'Old Kingdom Egypt erects Khufu’s Great Pyramid while Sumerian city-states of Ur and Uruk write cuneiform law and trade across the Near East; Caral-Supe thrives in Peru.',
      politicsAndRulers: ['Pharaoh Khufu/Khafre (4th Dynasty Egypt); Sumerian Lugals (kings) of Ur & Lagash; Caral-Supe leaders in Andes.'],
      scienceAndTech: ['Sumerian cuneiform accounting, bronze metallurgy, spoked/solid-wheel carts, and precise Egyptian stone alignment.'],
      cultureAndSociety: ['Royal Standard of Ur; Pyramid Texts; Liangzhu jade culture in China.'],
      economyAndInfra: ['Nile flood-basin agriculture and Mesopotamian canal irrigation linking to Indus "Meluhha" ships.'],
      conflictsAndMovements: ['Inter-city rivalries between Sumerian Lagash and Umma.'],
      keyPersonalities: ['Pharaoh Khufu', 'Hemiunu (Vizier/Architect)', 'Early Sumerian scribes of Ur']
    },
    mediaIds: ['mohenjo-daro', 'giza-pyramids', 'mesopotamia-ur'],
    sources: [CREDIBLE_SOURCES.asiHarappa, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    decadeStart: -560,
    title: 'Age of Awakening: Buddha, Mahavira, Confucius & Cyrus',
    eraLabel: 'Axial Age / Second Urbanisation (Approximate)',
    precisionLevel: 'century-horizon',
    precisionNote:
      'Exact birth/death decades of Siddhartha Gautama and Mahavira remain subjects of scholarly chronological debate (6th vs early 5th century BCE).',
    mapEpochId: 'map-maurya',
    featured: true,
    india: {
      headline: '16 Mahajanapadas, Magadha & Shramana Philosophy',
      summary:
        'Urban fortified cities flourish across the Ganga plains as Gautama Buddha and Vardhamana Mahavira challenge ritual orthodoxy with ethical awakening and Ahimsa.',
      politicsAndRulers: ['Monarchies (Magadha under Bimbisara, Kosala, Avanti) & Gana-Sangha republics (Vajji/Licchavi, Shakya).'],
      scienceAndTech: ['Widespread iron plowshares, Northern Black Polished Ware ceramics, and silver punch-marked coins (Karshapanas).'],
      cultureAndSociety: ['Upanishadic debates, birth of Buddhism & Jainism, and Panini’s linguistic milieu in Gandhara (approximate era).'],
      economyAndInfra: ['Guild (Shreni) trade routes linking Rajagriha, Varanasi, Ujjain, and Takshashila.'],
      conflictsAndMovements: ['Magadha’s expansion under Bimbisara absorbing Anga.'],
      keyPersonalities: ['Gautama Buddha', 'Vardhamana Mahavira', 'King Bimbisara']
    },
    world: {
      headline: 'Achaemenid Persia, Greek Philosophy & Chinese Spring-Autumn',
      summary:
        'Cyrus the Great founds the Achaemenid Persian Empire; Confucius teaches ethics in China; Athenian democracy and Ionian natural science emerge in Greece.',
      politicsAndRulers: ['Cyrus the Great (Persia); Cleisthenes & Pisistratus (Athens); Zhou/Spring-Autumn states (China); Chavín culture (Peru).'],
      scienceAndTech: ['Ionian geometry and natural philosophy (Thales, Pythagoras); early iron-casting furnaces in China.'],
      cultureAndSociety: ['Confucian Analects traditions, Laozi/Daoism, Cyrus Cylinder tolerance edict (539 BCE), Greek tragic theatre.'],
      economyAndInfra: ['Persian Royal Road & standardized gold Daric currency; Mediterranean olive/wine trade.'],
      conflictsAndMovements: ['Cyrus conquers Babylon (539 BCE) and extends Achaemenid influence toward Gandhara.'],
      keyPersonalities: ['Cyrus the Great', 'Confucius (Kong Fuzi)', 'Pythagoras', 'Sappho']
    },
    mediaIds: ['sanchi-stupa', 'persia-persepolis'],
    sources: [CREDIBLE_SOURCES.nationalMuseumIndia, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    decadeStart: -260,
    title: 'Ashoka’s Dhamma Edicts & Qin/Punic Turning Point',
    eraLabel: 'Classical Antiquity',
    precisionLevel: 'exact-decade',
    precisionNote:
      'Ashoka’s coronation (~268 BCE), Kalinga War (~261 BCE), and Mediterranean Punic War events fall reliably within this decade (± a few years).',
    mapEpochId: 'map-maurya',
    featured: true,
    india: {
      headline: 'Kalinga Transformation & Stone Pillars of Dhamma',
      summary:
        'Following the devastating Kalinga War (~261 BCE), Mauryan Emperor Ashoka embraces Buddhist ethics and inscribes public edicts promoting peace, welfare, and pluralism.',
      politicsAndRulers: ['Emperor Ashoka (Mauryan Empire); independent Chola, Pandya, Satyaputra & Keralaputra kingdoms in the south.'],
      scienceAndTech: ['Monolithic mirror-polished Chunar sandstone pillars; herbal hospitals for humans and animals; highway wells & rest houses.'],
      cultureAndSociety: ['Brahmi & Kharosthi script inscriptions; envoys sent to Sri Lanka (Mahinda & Sanghamitta), Syria, Egypt, and Macedonia.'],
      economyAndInfra: ['State-managed mines, irrigation reservoirs (Sudarshana Lake), and Grand Uttarapatha highway.'],
      conflictsAndMovements: ['Kalinga War (~261 BCE) triggers Ashoka’s historic renunciation of aggressive conquest.'],
      keyPersonalities: ['Emperor Ashoka', 'Sanghamitta & Mahinda', 'Tishyaraksha']
    },
    world: {
      headline: 'Warring States Climax in China & Rome vs Carthage',
      summary:
        'The First Punic War pits Rome against Carthage for Sicily while the Kingdom of Qin prepares China’s imperial unification; Great Library of Alexandria thrives.',
      politicsAndRulers: ['Ptolemy II/III in Alexandria; King Zheng (future Qin Shi Huang) era nears; Roman Republic & Carthaginian generals (Hamilcar Barca).'],
      scienceAndTech: ['Archimedes of Syracuse pioneers hydrostatics and levers; Eratosthenes measures Earth’s circumference shortly after in Alexandria.'],
      cultureAndSociety: ['Hellenistic scholarship at Alexandria’s Mouseion; Meroitic Kingdom flourishing in Nubia (Sudan).'],
      economyAndInfra: ['Mediterranean maritime grain trade; standardized iron weaponry in Qin China.'],
      conflictsAndMovements: ['First Punic War (264–241 BCE); Qin unification campaigns across China.'],
      keyPersonalities: ['Archimedes', 'Hamilcar Barca', 'Ptolemy II Philadelphus']
    },
    mediaIds: ['ashoka-lion-capital', 'ashoka-edict', 'parthenon-athens'],
    sources: [CREDIBLE_SOURCES.ashokaEdicts, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    decadeStart: 320,
    title: 'Gupta Empire Rise, Constantine & Aksum',
    eraLabel: 'Late Antiquity / Classical Age',
    precisionLevel: 'exact-decade',
    precisionNote: '320 CE marks the foundational Gupta Era (Chandragupta I), verified by epigraphic dating.',
    mapEpochId: 'map-gupta',
    india: {
      headline: 'Chandragupta I Founds Gupta Era (320 CE)',
      summary:
        'Through alliance with the Licchavis, Chandragupta I launches the Gupta Empire from Pataliputra, inaugurating classical India’s golden age of science and art.',
      politicsAndRulers: ['Chandragupta I & Queen Kumaradevi; Vakatakas in Deccan; early Pallavas in Kanchipuram.'],
      scienceAndTech: ['Maturing decimal arithmetic and Sanskrit astronomical manuals (Siddhantas).'],
      cultureAndSociety: ['Early structural stone/brick Hindu temples and flourishing Prakrit-to-Sanskrit court poetry.'],
      economyAndInfra: ['Gold Dinara coinage and vibrant overland/oceanic textile and spice exports.'],
      conflictsAndMovements: ['Consolidation of Magadha and Prayaga river corridors.'],
      keyPersonalities: ['Chandragupta I', 'Kumaradevi']
    },
    world: {
      headline: 'Council of Nicaea, Constantinople & Aksumite Empire',
      summary:
        'Roman Emperor Constantine establishes Constantinople; King Ezana of Aksum (Ethiopia) rises as a Red Sea Christian power; Eastern Jin dynasty rules southern China.',
      politicsAndRulers: ['Emperor Constantine I (Rome); King Ezana (Aksum); Emperor Yuan of Jin (China).'],
      scienceAndTech: ['Early codex books replacing papyrus scrolls across Mediterranean libraries.'],
      cultureAndSociety: ['First Council of Nicaea (325 CE); Classic Maya city-states rising in Mesoamerica (Tikal).'],
      economyAndInfra: ['Aksumite gold trade connecting East Africa, Rome, and western Indian ports.'],
      conflictsAndMovements: ['Roman civil wars end with Constantine’s sole rule (324 CE).'],
      keyPersonalities: ['Constantine I', 'King Ezana of Aksum']
    },
    mediaIds: ['ajanta-caves', 'great-wall-china'],
    sources: [CREDIBLE_SOURCES.nationalMuseumIndia, CREDIBLE_SOURCES.unescoNalanda]
  },
  {
    decadeStart: 490,
    title: 'Aryabhata’s Revolution (499 CE) & Post-Roman Transitions',
    eraLabel: 'Classical Golden Sunset',
    precisionLevel: 'exact-decade',
    precisionNote: 'Aryabhata explicitly dated his Aryabhatiya to 499 CE (3,600 years into the Kali epoch at age 23).',
    mapEpochId: 'map-gupta',
    featured: true,
    india: {
      headline: 'Aryabhata Composes Aryabhatiya (499 CE) & Nalanda Thrives',
      summary:
        'At Kusumapura (Patna), 23-year-old Aryabhata writes Aryabhatiya, explaining Earth’s axial rotation, lunar/solar eclipses via shadow geometry, and trigonometric sines.',
      politicsAndRulers: ['Budhagupta and late Gupta rulers; Vakatakas completing Ajanta murals; Alchon Hun frontier raids.'],
      scienceAndTech: ['Aryabhatiya (π ≈ 3.1416, place-value alphabetic notation, Earth rotation); flourishing metallurgy & medicine.'],
      cultureAndSociety: ['Nalanda Mahavihara expands into an international monastic campus; Ajanta Cave paintings complete under Harishena.'],
      economyAndInfra: ['Indian Ocean maritime trade continues via Gujarat and Konkan ports.'],
      conflictsAndMovements: ['Toramana’s Hunnic incursions test northwestern Gupta defenses.'],
      keyPersonalities: ['Aryabhata', 'Harishena (Vakataka)', 'Budhagupta']
    },
    world: {
      headline: 'Byzantine Code, Frankish Clovis & Chinese Northern Wei',
      summary:
        'Byzantine Constantinople flourishes as Ostrogoths rule Italy and Clovis consolidates Gaul; China’s Northern Wei sculpts the Longmen Grottoes.',
      politicsAndRulers: ['Byzantine Emperor Anastasius I; Theodoric the Great (Italy); Clovis I (Franks); Emperor Xiaowen of Northern Wei.'],
      scienceAndTech: ['Zui Chongzhi in China achieves high-precision π calculation (355/113) around this era; Byzantine hydraulic defenses.'],
      cultureAndSociety: ['Sinicization reforms of Northern Wei; early Nestorian and Monophysite theological synthesis; Teotihuacan zenith in Mexico.'],
      economyAndInfra: ['Silk Road caravans linking Chang’an, Central Asia, Sasanian Persia, and Constantinople.'],
      conflictsAndMovements: ['Byzantine–Sasanian tensions loom; Ostrogothic conquest of Italy (493 CE).'],
      keyPersonalities: ['Theodoric the Great', 'Clovis I', 'Zu Chongzhi']
    },
    mediaIds: ['nalanda-ruins', 'ajanta-caves'],
    sources: [CREDIBLE_SOURCES.unescoNalanda, CREDIBLE_SOURCES.nationalMuseumIndia]
  },
  {
    decadeStart: 1010,
    title: 'Brihadisvara Consecration, Ibn Sina & Song Dynasty',
    eraLabel: 'High Medieval World',
    precisionLevel: 'exact-decade',
    precisionNote: '1010 CE marks completion of Brihadisvara Temple; rich contemporaneous records exist in India, Persia, China, and Europe.',
    mapEpochId: 'map-chola',
    featured: true,
    india: {
      headline: 'Rajaraja Chola I Dedicates Brihadisvara Temple (1010 CE)',
      summary:
        'Chola granite engineering crowns Thanjavur as Tamil merchant guilds flourish; in the northwest, Mahmud of Ghazni raids northern temple cities accompanied by scholar Al-Biruni.',
      politicsAndRulers: ['Rajaraja Chola I & Crown Prince Rajendra I; Western Chalukyas; Mahmud of Ghazni raids North India; Paramara King Bhoja.'],
      scienceAndTech: ['66-meter granite Brihadisvara vimana; Chola lost-wax bronze metallurgy; Al-Biruni studies Sanskrit astronomy & Indian numerals.'],
      cultureAndSociety: ['Tamil Shaiva hymn compilations (Tirumurai); Abhinavagupta’s aesthetics and philosophy in Kashmir.'],
      economyAndInfra: ['Ayyavole 500 & Manigramam overseas guild commerce across the Bay of Bengal.'],
      conflictsAndMovements: ['Ghaznavid raids on Nagarkot and Thanesar (1009–1014); Chola–Chalukya Deccan rivalry.'],
      keyPersonalities: ['Rajaraja Chola I', 'Rajendra Chola I', 'Abhinavagupta', 'Al-Biruni']
    },
    world: {
      headline: 'Song Dynasty China, Ibn Sina’s Canon & Viking Vinland',
      summary:
        'Northern Song China experiences a commercial and print renaissance; Ibn Sina (Avicenna) pioneers clinical medicine in Persia; Murasaki Shikibu finishes The Tale of Genji in Japan.',
      politicsAndRulers: ['Emperor Zhenzong (Northern Song); Fatimid Caliphate in Cairo; Cnut the Great in England/Denmark; Fujiwara Michinaga (Japan).'],
      scienceAndTech: ['Ibn al-Haytham’s experiments on optics in Cairo; Song dynasty iron production, paper money precursors, and movable woodblock printing.'],
      cultureAndSociety: ['Murasaki Shikibu’s Tale of Genji (c. 1008–1010); Ibn Sina’s Canon of Medicine; Ferdowsi completes Shahnameh (1010).'],
      economyAndInfra: ['Trans-Saharan gold trade fueling Ghana Empire in West Africa; vibrant Silk Road & Indian Ocean trade.'],
      conflictsAndMovements: ['Norse voyages reach Newfoundland (L’Anse aux Meadows); Liao–Song border diplomacy (Chanyuan Treaty).'],
      keyPersonalities: ['Ibn Sina (Avicenna)', 'Ibn al-Haytham', 'Murasaki Shikibu', 'Ferdowsi']
    },
    mediaIds: ['brihadisvara-temple', 'great-zimbabwe'],
    sources: [CREDIBLE_SOURCES.unescoChola, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    decadeStart: 1490,
    title: 'Bhakti Awakening & Global Oceanic Turning Point',
    eraLabel: 'Age of Exploration & Early Modern Dawn',
    precisionLevel: 'exact-decade',
    precisionNote: 'Exactly documented decade including 1492 (Columbus) and 1498 (Vasco da Gama at Calicut).',
    mapEpochId: 'map-mughal-maratha',
    featured: true,
    india: {
      headline: 'Guru Nanak’s Mission & Vasco da Gama Lands at Kozhikode (1498)',
      summary:
        'While Bhakti and Sufi poets (Kabir, Guru Nanak Dev Ji) preach human equality across North India, Portuguese navigator Vasco da Gama arrives in Calicut in May 1498, opening direct European sea routes to India.',
      politicsAndRulers: ['Sikandar Lodi (Delhi Sultanate); Saluva/Tuluva transition in Vijayanagara; Zamorin (Samoothiri) of Calicut; Bengal Sultan Alauddin Husain Shah.'],
      scienceAndTech: ['Kerala School of Astronomy & Mathematics (Nilakantha Somayaji writes Tantrasangraha around 1500, pioneering infinite series!).'],
      cultureAndSociety: ['Guru Nanak Dev Ji begins his spiritual journeys (Udasis); Kabir & Ravidas inspire vernacular devotional egalitarianism.'],
      economyAndInfra: ['Calicut, Cambay, and Pulicat remain premier Indian Ocean spice and cotton hubs.'],
      conflictsAndMovements: ['Early friction between Portuguese fleets and Zamorin’s Arab-Malabar maritime merchants.'],
      keyPersonalities: ['Guru Nanak Dev Ji', 'Kabir', 'Nilakantha Somayaji', 'Vasco da Gama', 'Zamorin of Calicut']
    },
    world: {
      headline: 'Columbian Exchange (1492), Songhai Empire & High Renaissance',
      summary:
        'Columbus crosses the Atlantic in 1492 linking Old and New Worlds; Askia Muhammad rises to rule the Songhai Empire in West Africa; Leonardo da Vinci paints The Last Supper in Milan.',
      politicsAndRulers: ['Isabella & Ferdinand (Spain); Askia Muhammad I (Songhai Empire); Henry VII (England); Ming Emperor Hongzhi; Inca Huayna Capac.'],
      scienceAndTech: ['Caravel navigation, astrolabe cartography, European movable type explosion (~20 million books printed by 1500).'],
      cultureAndSociety: ['Leonardo da Vinci & Michelangelo; Timbuktu Sankore scholarship flourishes in Mali; Aldus Manutius italics in Venice.'],
      economyAndInfra: ['Beginning of the Columbian Exchange transferring maize, potatoes, tomatoes, horses, and devastating Old World epidemics across continents.'],
      conflictsAndMovements: ['Fall of Granada (1492); Treaty of Tordesillas (1494) claims to divide the non-European world between Spain and Portugal.'],
      keyPersonalities: ['Askia Muhammad I', 'Leonardo da Vinci', 'Christopher Columbus', 'Huayna Capac']
    },
    mediaIds: ['harmandir-sahib', 'machu-picchu', 'gutenberg-bible'],
    sources: [CREDIBLE_SOURCES.nationalMuseumIndia, CREDIBLE_SOURCES.unescoHampi]
  },
  {
    decadeStart: 1550,
    title: 'Akbar’s Consolidation, Hampi Peak & Global Silver Trade',
    eraLabel: 'Early Modern Imperial Zenith',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Akbar Ascends Mughal Throne (1556) & Sur Dynasty Reforms',
      summary:
        'After Humayun’s brief return and death, 13-year-old Akbar defeats Hemu at Second Battle of Panipat (1556), while in the south Vijayanagara maintains vast architectural and mercantile brilliance prior to 1565.',
      politicsAndRulers: ['Akbar & Regent Bairam Khan (Mughals); Aliya Rama Raya (Vijayanagara); Rana Udai Singh II (Mewar).'],
      scienceAndTech: ['Sher Shah Suri’s legacy silver Rupiya currency and Grand Trunk road infrastructure; Mughal miniature atelier beginnings.'],
      cultureAndSociety: ['Tulsidas’s Ramcharitmanas era approaches; Surdas & Mirabai’s devotional lyrics spread across North India.'],
      economyAndInfra: ['Bengal and Gujarat textiles dominate Asian ocean trade networks.'],
      conflictsAndMovements: ['Second Battle of Panipat (1556); Deccan Sultanate coalitions forming against Vijayanagara.'],
      keyPersonalities: ['Emperor Akbar', 'Bairam Khan', 'Hemu', 'Mirabai']
    },
    world: {
      headline: 'Safavid Persia, Ming Silver Boom & Scientific Stirrings',
      summary:
        'Suleiman the Magnificent rules the Ottoman peak; Elizabeth I ascends in England (1558); Spanish mines at Potosí flood global silver supply linking Americas, Europe, and Ming China.',
      politicsAndRulers: ['Suleiman the Magnificent (Ottomans); Shah Tahmasp I (Safavid Persia); Elizabeth I (England); Ivan IV (Russia); Ming Jiajing Emperor.'],
      scienceAndTech: ['Copernicus’s heliocentric book circulates; Agricola publishes De Re Metallica (1556) on mining/metallurgy.'],
      cultureAndSociety: ['Suleymaniye Mosque built in Istanbul (1557); Bruegel’s Flemish realism; Japanese Sengoku period.'],
      economyAndInfra: ['Global silver trade integrates Lima/Acapulco, Seville, Amsterdam, Surat, and Zhangzhou.'],
      conflictsAndMovements: ['European Wars of Religion begin; Ottoman–Habsburg Mediterranean struggle.'],
      keyPersonalities: ['Suleiman the Magnificent', 'Elizabeth I', 'Sinan (Architect)']
    },
    mediaIds: ['hampi-vittala', 'taj-mahal'],
    sources: [CREDIBLE_SOURCES.unescoHampi, CREDIBLE_SOURCES.unescoTaj]
  },
  {
    decadeStart: 1600,
    title: 'Adi Granth (1604), EIC Charter (1600) & Tokugawa Japan',
    eraLabel: 'Early Modern Crossroads',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Guru Arjan Dev Ji Compiles Adi Granth & Jahangir’s Court',
      summary:
        'In 1604 Guru Arjan Dev Ji installs the Adi Granth in Harmandir Sahib (Amritsar); Emperor Akbar dies (1605) succeeded by Jahangir, as English (1600) and Dutch (1602) East India Companies seek Surat trading permits.',
      politicsAndRulers: ['Akbar (d. 1605), Jahangir (r. 1605–1627); Malik Ambar leading Ahmadnagar defense in Deccan; Venkatapati Raya (Vijayanagara).'],
      scienceAndTech: ['Fathullah Shirazi & Mughal astronomical/mechanical craftsmanship; Malik Ambar’s underground Neher irrigation in Aurangabad.'],
      cultureAndSociety: ['Compilation of Adi Granth (1604); Mughal natural-history painting (Ustad Mansur); Construction of Charminar era in Hyderabad.'],
      economyAndInfra: ['India produces ~22–25% of estimated global GDP; European bullion flows into Surat and Masulipatnam for cotton and indigo.'],
      conflictsAndMovements: ['Martyrdom of Guru Arjan Dev Ji (1606); English ships reach Surat (William Hawkins, 1608).'],
      keyPersonalities: ['Guru Arjan Dev Ji', 'Emperor Akbar', 'Jahangir', 'Malik Ambar']
    },
    world: {
      headline: 'Tokugawa Shogunate (1603), Galileo’s Telescope & Shakespeare',
      summary:
        'Tokugawa Ieyasu unifies Japan after Sekigahara (1600); Galileo turns the telescope toward Jupiter’s moons (1609); Dutch VOC pioneers joint-stock finance; Jamestown founded (1607).',
      politicsAndRulers: ['Tokugawa Ieyasu (Japan); Shah Abbas I (Safavid Persia); Ming Wanli Emperor; James I (Britain); Henry IV (France).'],
      scienceAndTech: ['Galileo Galilei’s astronomical telescope (1609) & Johannes Kepler’s laws of planetary motion (1609).'],
      cultureAndSociety: ['Shakespeare stages Hamlet, Othello & Macbeth; Cervantes publishes Don Quixote (1605); Isfahan’s Naqsh-e Jahan Square rises.'],
      economyAndInfra: ['Dutch East India Company (VOC, 1602) & English EIC (1600) transform global corporate capitalism and naval competition.'],
      conflictsAndMovements: ['Battle of Sekigahara (1600); Founding of Quebec (1608) & Jamestown (1607).'],
      keyPersonalities: ['Tokugawa Ieyasu', 'Galileo Galilei', 'William Shakespeare', 'Shah Abbas I']
    },
    mediaIds: ['harmandir-sahib', 'taj-mahal'],
    sources: [CREDIBLE_SOURCES.nationalMuseumIndia, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    decadeStart: 1670,
    title: 'Shivaji’s Coronation (1674), Guru Tegh Bahadur & Scientific Age',
    eraLabel: 'Late 17th Century Transition',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Chhatrapati Shivaji Maharaj Crowned at Raigad (1674)',
      summary:
        'Shivaji Maharaj establishes sovereign Maratha Swarajya with Ashtapradhan council and Konkan navy; Guru Tegh Bahadur sacrifices his life defending religious conscience (1675), succeeded by Guru Gobind Singh Ji.',
      politicsAndRulers: ['Chhatrapati Shivaji Maharaj (Maratha Empire); Mughal Emperor Aurangzeb; Ahom King Chakradhwaj / Lachit Borphukan (Battle of Saraighat 1671!).'],
      scienceAndTech: ['Maratha hill-fort architecture (Raigad, Sindhudurg sea fort) and Ahom naval tactics on the Brahmaputra.'],
      cultureAndSociety: ['Marathi administrative lexicon (Rajyavyavaharakosha); Guru Tegh Bahadur’s hymns included in Guru Granth Sahib.'],
      economyAndInfra: ['Bombay ceded to British EIC (1668) develops fortified port; Surat remains booming western entrepôt.'],
      conflictsAndMovements: ['Ahom victory at Saraighat (1671) under Lachit Borphukan; Shivaji’s Dakshin Digvijaya campaign (1677–78).'],
      keyPersonalities: ['Chhatrapati Shivaji Maharaj', 'Guru Tegh Bahadur Ji', 'Lachit Borphukan', 'Aurangzeb']
    },
    world: {
      headline: 'Newton’s Optics, Leeuwenhoek’s Microbes & Qing Consolidation',
      summary:
        'Antonie van Leeuwenhoek discovers microorganisms under single-lens microscopes; Kangxi Emperor consolidates Qing China; King Philip’s War reshapes New England.',
      politicsAndRulers: ['Kangxi Emperor (Qing China); Louis XIV (France); Charles II (England); Osei Tutu rising in Ashanti (West Africa).'],
      scienceAndTech: ['Leeuwenhoek observes bacteria & protozoa (1674–76); Ole Rømer measures finite speed of light (1676); Royal Observatory Greenwich (1675).'],
      cultureAndSociety: ['Construction of Versailles; Spinoza’s Ethics (1677); Matsuo Bashō shapes Japanese haiku.'],
      economyAndInfra: ['Expansion of Atlantic triangular trade and Dutch/English mercantile banking.'],
      conflictsAndMovements: ['Franco-Dutch War; Revolt of the Three Feudatories in Qing China.'],
      keyPersonalities: ['Kangxi Emperor', 'Antonie van Leeuwenhoek', 'Isaac Newton', 'Louis XIV']
    },
    mediaIds: ['raigad-fort', 'harmandir-sahib'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    decadeStart: 1750,
    title: 'Battle of Plassey (1757) & Dawn of Mechanized Industry',
    eraLabel: 'Colonial Turning Point',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Plassey (1757) Reshapes Bengal & Maratha Power Peaks',
      summary:
        'While the Maratha Confederacy pushes borders toward Attock (1758), the British East India Company defeats Bengal Nawab Siraj-ud-Daulah at Plassey (1757), marking the geopolitical hinge toward British colonial rule.',
      politicsAndRulers: ['Siraj-ud-Daulah & Robert Clive (Bengal); Balaji Baji Rao Peshwa (Marathas); Ahmad Shah Durrani; Maharaja Ranjit Singh’s misl precursors in Punjab.'],
      scienceAndTech: ['Jantar Mantar legacy astronomical tables in Jaipur/Delhi; Mysorean iron-cased rocket precursors under Hyder Ali.'],
      cultureAndSociety: ['Late Mughal & Kangra/Pahari miniature painting schools flourish in Himachal courts.'],
      economyAndInfra: ['Bengal textile dominance begins suffering Company monopoly distortion and revenue extraction post-1757.'],
      conflictsAndMovements: ['Battle of Plassey (23 June 1757); Carnatic Wars between British and French companies; Durrani invasions.'],
      keyPersonalities: ['Nawab Siraj-ud-Daulah', 'Robert Clive', 'Balaji Baji Rao', 'Rani Ahilyabai Holkar (early Indore administration)']
    },
    world: {
      headline: 'Seven Years’ War, Enlightenment & Qianlong China',
      summary:
        'The global Seven Years’ War unfolds across Europe, North America, the Caribbean, and India; Diderot publishes the Encyclopédie; Benjamin Franklin proves lightning is electrical.',
      politicsAndRulers: ['Qianlong Emperor (Qing peak); Frederick the Great (Prussia); Louis XV (France); George II (Britain).'],
      scienceAndTech: ['Benjamin Franklin’s lightning rod (1752); Linnaeus’s Systema Naturae binomial taxonomy (1758).'],
      cultureAndSociety: ['Diderot & d’Alembert’s Encyclopédie; Voltaire’s Candide (1759); British Museum opens to the public (1759).'],
      economyAndInfra: ['Early mechanization in British cotton spinning approaches; Qing agricultural boom with New World crops.'],
      conflictsAndMovements: ['Seven Years’ War (1756–1763) — arguably history’s first transcontinental global conflict.'],
      keyPersonalities: ['Benjamin Franklin', 'Voltaire', 'Qianlong Emperor', 'Carl Linnaeus']
    },
    mediaIds: ['satya-bhagavata-art', 'revolt-1857'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    decadeStart: 1760,
    title: 'Third Panipat (1761), Buxar (1764) & Steam Power',
    eraLabel: 'Colonial Consolidation & Industrial Takeoff',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Panipat, Buxar & East India Company Diwani of Bengal',
      summary:
        'Ahmad Shah Durrani and the Marathas suffer massive losses at the Third Battle of Panipat (1761), while British victory at Buxar (1764) secures Bengal-Bihar-Odisha revenue rights (1765).',
      politicsAndRulers: ['Madhavrao I (Maratha revival); Shah Alam II; Hyder Ali rises in Mysore; British Governor Robert Clive.'],
      scienceAndTech: ['Hyder Ali deploys iron-tube military rockets in Mysore; James Rennell surveys Bengal rivers.'],
      cultureAndSociety: ['Ahilyabai Holkar begins exemplary public works, wells, and ghats across Malwa & Varanasi (1767).'],
      economyAndInfra: ['Extraction of Bengal tax revenues precipitates vulnerability leading into the devastating 1770 Bengal famine.'],
      conflictsAndMovements: ['Third Battle of Panipat (1761); Battle of Buxar (1764); First Anglo-Mysore War (1767–69).'],
      keyPersonalities: ['Madhavrao Peshwa', 'Rani Ahilyabai Holkar', 'Hyder Ali', 'Shah Alam II']
    },
    world: {
      headline: 'Watt’s Steam Condenser (1769) & Spinning Jenny',
      summary:
        'James Watt patents the separate-condenser steam engine (1769) and Arkwright/Hargreaves invent spinning machines, launching Britain’s Industrial Revolution.',
      politicsAndRulers: ['Catherine the Great (Russia); George III (Britain); Qianlong Emperor (China).'],
      scienceAndTech: ['James Watt’s steam engine patent (1769); James Hargreaves’ Spinning Jenny (1764); James Cook’s Pacific Transit of Venus voyage (1768–69).'],
      cultureAndSociety: ['Jean-Jacques Rousseau’s Social Contract (1762); Mozart’s early European tours.'],
      economyAndInfra: ['Factory textile manufacturing begins displacing hand-spun global competition.'],
      conflictsAndMovements: ['End of Seven Years’ War (Treaty of Paris, 1763); Rising taxation friction in American colonies.'],
      keyPersonalities: ['James Watt', 'Catherine the Great', 'Jean-Jacques Rousseau', 'James Cook']
    },
    mediaIds: ['steam-locomotive', 'revolt-1857'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    decadeStart: 1770,
    title: 'Regulating Act (1773) & American Independence (1776)',
    eraLabel: 'Age of Revolutions',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Bengal Famine (1770) & First Governor-General Warren Hastings',
      summary:
        'A catastrophic famine wipes out up to a third of Bengal’s population; Parliament passes the Regulating Act (1773) naming Warren Hastings Governor-General in Calcutta.',
      politicsAndRulers: ['Warren Hastings; Nana Phadnavis & Mahadji Shinde (Maratha Confederacy); Hyder Ali & young Tipu Sultan.'],
      scienceAndTech: ['Early Asiatic Society precursors and Calcutta Mint/Survey operations; Tipu/Hyder Mysore artillery advances.'],
      cultureAndSociety: ['Early Sannyasi-Fakir resistance in Bengal; first Indian English printing experiments begin near Calcutta.'],
      economyAndInfra: ['Severe rural agrarian distress under Company revenue squeezing; Calcutta becomes British administrative capital (1772).'],
      conflictsAndMovements: ['First Anglo-Maratha War (1775–82); Sannyasi Rebellion in Bengal.'],
      keyPersonalities: ['Warren Hastings', 'Mahadji Shinde', 'Nana Phadnavis', 'Hyder Ali']
    },
    world: {
      headline: 'U.S. Declaration of Independence (1776) & Oxygen Chemistry',
      summary:
        'Thirteen American colonies declare independence (1776); Adam Smith publishes Wealth of Nations (1776); Joseph Priestley & Antoine Lavoisier isolate oxygen and transform chemistry.',
      politicsAndRulers: ['George Washington & Thomas Jefferson (USA); Louis XVI (France); Catherine the Great (Russia).'],
      scienceAndTech: ['Discovery of oxygen (1774); Iron Bridge at Coalbrookdale (1779) — world’s first major cast-iron bridge.'],
      cultureAndSociety: ['Adam Smith’s Wealth of Nations (1776); Enlightenment constitutionalism spreads.'],
      economyAndInfra: ['British textile machinery scales up, fueled by Indian/Caribbean cotton and colonial capital.'],
      conflictsAndMovements: ['American Revolutionary War (1775–1783); Pugachev’s peasant rebellion in Russia.'],
      keyPersonalities: ['George Washington', 'Thomas Jefferson', 'Adam Smith', 'Antoine Lavoisier']
    },
    mediaIds: ['steam-locomotive'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    decadeStart: 1780,
    title: 'Asiatic Society (1784) & French Revolution (1789)',
    eraLabel: 'Age of Revolutions',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Hicky’s Bengal Gazette (1780), Asiatic Society & Mysore Resistance',
      summary:
        'India’s first printed newspaper (Bengal Gazette, 1780) launches; Tipu Sultan succeeds Hyder Ali (1782) deploying Mysorean rockets against British forces; William Jones founds the Asiatic Society in 1784.',
      politicsAndRulers: ['Tipu Sultan (Mysore); Mahadji Shinde restores Mughal Shah Alam II protection in Delhi; Lord Cornwallis arrives (1786).'],
      scienceAndTech: ['Mysore iron-cased rockets outrange European artillery; William Jones demonstrates Indo-European linguistic kinship (1786).'],
      cultureAndSociety: ['Asiatic Society translations introduce Shakuntala and Gita to Europe; Charles Wilkins prints Bengali/Sanskrit types.'],
      economyAndInfra: ['Cornwallis prepares Permanent Settlement shifts while Indian handloom exports face growing British tariff barriers.'],
      conflictsAndMovements: ['Second Anglo-Mysore War (1780–84, Treaty of Mangalore); Pitt’s India Act (1784).'],
      keyPersonalities: ['Tipu Sultan', 'Sir William Jones', 'James Augustus Hicky', 'Mahadji Shinde']
    },
    world: {
      headline: 'French Revolution (1789), U.S. Constitution & Hot-Air Flight',
      summary:
        'The storming of the Bastille (1789) ignites the French Revolution and Declaration of the Rights of Man; the U.S. Constitution is ratified (1787–88); Montgolfier brothers achieve human flight (1783).',
      politicsAndRulers: ['Louis XVI & National Assembly (France); George Washington elected first U.S. President (1789).'],
      scienceAndTech: ['Montgolfier hot-air balloon flight (1783); William Herschel discovers Uranus (1781); Cartwright’s power loom (1785).'],
      cultureAndSociety: ['Declaration of the Rights of Man and of the Citizen (1789); Mozart composes Don Giovanni & Figaro.'],
      economyAndInfra: ['France’s fiscal crisis drives revolutionary upheaval; First Fleet reaches Australia (1788).'],
      conflictsAndMovements: ['French Revolution begins (1789); Dutch Patriot revolt.'],
      keyPersonalities: ['Maximilien Robespierre (early deputy)', 'George Washington', 'William Herschel', 'Olympe de Gouges']
    },
    mediaIds: ['steam-locomotive'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    decadeStart: 1790,
    title: 'Permanent Settlement, Seringapatam (1799) & Haitian/French Wars',
    eraLabel: 'Imperial Expansion & Revolutionary Era',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Fall of Tipu Sultan (1799) & Maharaja Ranjit Singh Takes Lahore',
      summary:
        'Cornwallis imposes Bengal’s Permanent Settlement (1793); Tipu Sultan falls defending Seringapatam (1799), while young Maharaja Ranjit Singh captures Lahore (1799), uniting Punjab’s Sikh Misls.',
      politicsAndRulers: ['Maharaja Ranjit Singh (Sikh Empire starts 1799); Tipu Sultan (d. 1799); Lord Wellesley expands Subsidiary Alliance system.'],
      scienceAndTech: ['British capture Mysorean rockets — inspiring William Congreve’s European military rockets; Serampore printing press (1799).'],
      cultureAndSociety: ['Jonathan Duncan founds Sanskrit College at Banaras (1791); growth of Bengali printing & early prose.'],
      economyAndInfra: ['Permanent Settlement (1793) turns zamindars into hereditary tax-collectors, increasing peasant debt.'],
      conflictsAndMovements: ['Third & Fourth Anglo-Mysore Wars (1790–99); Pazhassi Raja guerrilla resistance begins in Malabar.'],
      keyPersonalities: ['Tipu Sultan', 'Maharaja Ranjit Singh', 'Lord Cornwallis', 'Pazhassi Raja']
    },
    world: {
      headline: 'Haitian Revolution (1791), Vaccination (1796) & Rosetta Stone (1799)',
      summary:
        'Toussaint Louverture leads enslaved people to victory in Haiti; Edward Jenner pioneers smallpox vaccination (1796); French soldiers unearth the Rosetta Stone (1799); Napoleon rises in France.',
      politicsAndRulers: ['Toussaint Louverture (Saint-Domingue/Haiti); Napoleon Bonaparte (First Consul, 1799); George Washington & John Adams (USA).'],
      scienceAndTech: ['Edward Jenner’s smallpox vaccine (1796); Alessandro Volta invents the electric battery (1799/1800); Eli Whitney’s cotton gin (1793).'],
      cultureAndSociety: ['Mary Wollstonecraft’s Vindication of the Rights of Woman (1792); Rosetta Stone discovery (1799).'],
      economyAndInfra: ['Metric system standardized in revolutionary France (1795–99).'],
      conflictsAndMovements: ['French Revolutionary Wars; Haitian Revolution; White Lotus Rebellion in Qing China.'],
      keyPersonalities: ['Toussaint Louverture', 'Edward Jenner', 'Napoleon Bonaparte', 'Mary Wollstonecraft']
    },
    mediaIds: ['harmandir-sahib'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    decadeStart: 1800,
    title: 'Maratha Wars, Sikh Empire Rise & Napoleonic Europe',
    eraLabel: 'Early 19th Century',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Fort William College (1800), Second Maratha War & Treaty of Amritsar (1809)',
      summary:
        'British forces defeat Maratha armies at Assaye (1803) and enter Delhi; Ranjit Singh consolidates a powerful secular Sikh Empire across Punjab, signing the 1809 Sutlej treaty.',
      politicsAndRulers: ['Maharaja Ranjit Singh; Yashwantrao Holkar & Daulat Rao Scindia; Velu Thampi Dalawa (Travancore); Lord Wellesley.'],
      scienceAndTech: ['Great Trigonometrical Survey of India launched (1802) by William Lambton in Madras; Fort William vernacular dictionaries.'],
      cultureAndSociety: ['Raja Ram Mohan Roy writes Tuhfat-ul-Muwahhidin (1803–04), pioneering rational religious reform.'],
      economyAndInfra: ['Indian handloom weavers begin facing severe tariffs in Britain while raw cotton exports increase.'],
      conflictsAndMovements: ['Second Anglo-Maratha War (1803–05); Vellore Sepoy Mutiny (1806); Velu Thampi’s Travancore uprising (1809).'],
      keyPersonalities: ['Maharaja Ranjit Singh', 'Yashwantrao Holkar', 'Velu Thampi Dalawa', 'Raja Ram Mohan Roy']
    },
    world: {
      headline: 'Haitian Republic (1804), Abolition Act (1807) & Steam Locomotives',
      summary:
        'Haiti proclaims independence (1804) as the world’s first Black-led free republic; Britain abolishes the transatlantic slave trade (1807); Napoleonic Code reshapes European law; Trevithick builds first steam rail locomotive (1804).',
      politicsAndRulers: ['Napoleon Bonaparte (Emperor, 1804); Jean-Jacques Dessalines (Haiti); Thomas Jefferson (USA); Usman dan Fodio (Sokoto Caliphate, 1804).'],
      scienceAndTech: ['Richard Trevithick’s steam locomotive (1804); John Dalton’s modern atomic theory (1808); Humboldt’s ecological geography.'],
      cultureAndSociety: ['Beethoven’s Fifth Symphony (1808); Goethe’s Faust Part I (1808).'],
      economyAndInfra: ['Louisiana Purchase (1803) doubles U.S. territory; Continental System reshapes European trade.'],
      conflictsAndMovements: ['Napoleonic Wars (Austerlitz 1805, Trafalgar 1805); Foundation of Sokoto Caliphate in West Africa.'],
      keyPersonalities: ['Napoleon Bonaparte', 'Usman dan Fodio', 'John Dalton', 'Ludwig van Beethoven']
    },
    mediaIds: ['steam-locomotive'],
    sources: [CREDIBLE_SOURCES.naiArchives]
  },
  {
    decadeStart: 1810,
    title: 'Bengal Renaissance Seeds, British Hegemony & Latin American Liberty',
    eraLabel: 'Early 19th Century',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Hindu College Calcutta (1817), Paika Rebellion & Maratha Fall (1818)',
      summary:
        'The Third Anglo-Maratha War (1817–18) makes Britain paramount across most of India (bar Punjab and Sindh); Odisha’s Paika Rebellion (1817) resists taxation; Hindu College (1817) ignites Bengal’s modern educational renaissance.',
      politicsAndRulers: ['Marquess of Hastings; Maharaja Ranjit Singh conquers Multan (1818) & Kashmir (1819); Baji Rao II deposed (1818).'],
      scienceAndTech: ['William Lambton & George Everest expand the Great Trigonometrical Survey northward; Samachar Darpan Bengali paper (1818).'],
      cultureAndSociety: ['Raja Ram Mohan Roy launches Atmiya Sabha (1815) & campaigns against Sati; Hindu College (Presidency University) opens (1817).'],
      economyAndInfra: ['Charter Act of 1813 ends EIC India trade monopoly, opening Indian markets to duty-free British factory textiles.'],
      conflictsAndMovements: ['Paika Rebellion (1817) led by Bakshi Jagabandhu in Odisha; Third Anglo-Maratha War (1817–18).'],
      keyPersonalities: ['Raja Ram Mohan Roy', 'Bakshi Jagabandhu', 'Maharaja Ranjit Singh', 'David Hare']
    },
    world: {
      headline: 'Waterloo (1815), Latin American Independence & Stethoscope (1816)',
      summary:
        'Napoleon is defeated at Waterloo (1815); Simón Bolívar and José de San Martín liberate South America; Shaka Zulu builds the Zulu Kingdom in Southern Africa; Mary Shelley publishes Frankenstein (1818).',
      politicsAndRulers: ['Simón Bolívar & José de San Martín; Shaka Zulu (Zulu Kingdom); Congress of Vienna powers (Metternich); James Monroe (USA).'],
      scienceAndTech: ['Laennec invents the stethoscope (1816); first steamship Atlantic crossing (SS Savannah, 1819); Year Without a Summer (1816 Tambora volcano!).'],
      cultureAndSociety: ['Jane Austen (Pride and Prejudice, 1813); Mary Shelley (Frankenstein, 1818); Grimm’s Fairy Tales.'],
      economyAndInfra: ['Post-Napoleonic industrial surge in Britain and Belgium; Raffles establishes Singapore trading post (1819).'],
      conflictsAndMovements: ['War of 1812; Battle of Waterloo (1815); Argentine, Chilean & Gran Colombian independence wars.'],
      keyPersonalities: ['Simón Bolívar', 'Shaka Zulu', 'Mary Shelley', 'Jane Austen']
    },
    mediaIds: ['steam-locomotive'],
    sources: [CREDIBLE_SOURCES.naiArchives]
  },
  {
    decadeStart: 1820,
    title: 'Abolition of Sati (1829), Brahmo Samaj & Stephenson’s Rocket',
    eraLabel: 'Reform & Steam Revolution',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Brahmo Samaj (1828), Sati Abolished (1829) & Kittur Rani Chennamma',
      summary:
        'Raja Ram Mohan Roy’s relentless advocacy supports Governor-General William Bentinck’s 1829 ban on Sati; Kittur Rani Chennamma leads early armed resistance in Karnataka (1824); Young Bengal movement sparks rational critique.',
      politicsAndRulers: ['Lord Amherst & Lord William Bentinck; Maharaja Ranjit Singh’s Sikh Empire peak; Kittur Rani Chennamma (1824).'],
      scienceAndTech: ['First steamboat navigates the Hooghly (1823); Calcutta Medical & Physical Society founded.'],
      cultureAndSociety: ['Brahmo Samaj founded (1828); Henry Vivian Derozio inspires Young Bengal; early vernacular journalism flourishes.'],
      economyAndInfra: ['Tea plants observed growing wild in Assam (Robert Bruce, 1823); first Anglo-Burmese War expands British eastern frontier.'],
      conflictsAndMovements: ['Kittur Rebellion (1824); First Anglo-Burmese War (1824–26); Khasi resistance under Tirot Sing begins (1829).'],
      keyPersonalities: ['Raja Ram Mohan Roy', 'Kittur Rani Chennamma', 'Henry Derozio', 'Tirot Sing']
    },
    world: {
      headline: 'Stephenson’s Rocket (1829), Niepce’s Photograph & Greek Independence',
      summary:
        'Nicéphore Niépce captures the world’s first surviving photograph (1826); Stephenson’s Rocket triumphs at Rainhill (1829) launching passenger rail; Greece wins independence; Beethoven completes Ninth Symphony.',
      politicsAndRulers: ['John Quincy Adams & Andrew Jackson (USA); Nicholas I (Russia); Muhammad Ali Pasha modernizes Egypt.'],
      scienceAndTech: ['First camera photograph (1826); George Stephenson’s Rocket locomotive (1829); Ohm’s Law (1827); Faraday’s early electromagnetic rotation (1821).'],
      cultureAndSociety: ['Sequoyah creates the Cherokee syllabary (1821); Louis Braille invents tactile reading script (1824–29).'],
      economyAndInfra: ['Erie Canal opens (1825) transforming North American trade; Stockton–Darlington public railway (1825).'],
      conflictsAndMovements: ['Greek War of Independence (1821–29); Bolívarian victories liberate Peru & Bolivia (1824–25).'],
      keyPersonalities: ['George Stephenson', 'Nicéphore Niépce', 'Louis Braille', 'Michael Faraday']
    },
    mediaIds: ['steam-locomotive'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    decadeStart: 1830,
    title: 'Macaulay’s Minute (1835), Kol/Santhal Resistance & Opium Crisis',
    eraLabel: 'Imperial Restructuring & Electromagnetism',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'English Education Shift (1835), Kol Uprising & End of EIC Commerce',
      summary:
        'Charter Act of 1833 strips EIC of commercial monopoly, turning it solely into British administrative machinery; Bentinck and Macaulay institute English higher education (1835); Kol tribal uprising resists land alienation in Chota Nagpur (1831–32).',
      politicsAndRulers: ['William Bentinck & Lord Auckland; Maharaja Ranjit Singh passes away (1839); Bhonsle/Scindia states under British treaties.'],
      scienceAndTech: ['Calcutta Medical College opens (1835) — Madhusudan Gupta performs India’s first modern anatomical dissection (1836); James Prinsep deciphers Brahmi & Ashokan script (1837)!'],
      cultureAndSociety: ['James Prinsep’s 1837 decipherment unlocks Ashoka’s lost Mauryan inscriptions; Dwarkanath Tagore pioneers Indian modern banking/industry.'],
      economyAndInfra: ['Assam Tea Company formed (1839); indentured Indian labor migration begins after British slave emancipation (1834).'],
      conflictsAndMovements: ['Kol Uprising (1831–32); Titumir’s peasant resistance in Bengal (1831); First Anglo-Afghan War begins (1839).'],
      keyPersonalities: ['James Prinsep', 'Dwarkanath Tagore', 'Madhusudan Gupta', 'Budhu Bhagat']
    },
    world: {
      headline: 'Faraday’s Induction (1831), Abolition Act (1833) & Telegraph',
      summary:
        'Michael Faraday discovers electromagnetic induction (1831) making electric generators possible; Britain passes Slavery Abolition Act (1833); Charles Darwin sails on HMS Beagle (1831–36); First Opium War erupts in China (1839).',
      politicsAndRulers: ['Queen Victoria ascends British throne (1837); Daoguang Emperor & Lin Zexu resist opium trade (1839); Abd al-Qadir resists French in Algeria.'],
      scienceAndTech: ['Faraday’s electromagnetic dynamo (1831); Charles Babbage designs the Analytical Engine (1837); Ada Lovelace’s era begins; Daguerreotype photography announced (1839).'],
      cultureAndSociety: ['Charles Dickens’ Oliver Twist (1837); Rise of Chartist democratic movement in Britain.'],
      economyAndInfra: ['First major European & American railway trunk networks expand rapidly; Samuel Morse demonstrates electric telegraph (1837).'],
      conflictsAndMovements: ['First Opium War begins (1839); Texan Revolution (1836); Chartist rallies.'],
      keyPersonalities: ['Michael Faraday', 'Charles Darwin', 'Charles Babbage', 'Lin Zexu']
    },
    mediaIds: ['ashoka-edict', 'steam-locomotive'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.ashokaEdicts]
  },
  {
    decadeStart: 1840,
    title: 'Savitribai Phule’s School (1848), Punjab Annexation & 1848 Revolutions',
    eraLabel: 'Mid-19th Century Turning Point',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Phule Girls’ School in Pune (1848) & Anglo-Sikh Wars',
      summary:
        'Savitribai and Jyotirao Phule open India’s first indigenous school for girls in Pune (1848), challenging caste and gender barriers; fierce Anglo-Sikh Wars culminate in British annexation of Punjab (1849).',
      politicsAndRulers: ['Maharaja Duleep Singh & Maharani Jind Kaur (Punjab); Lord Hardinge & Lord Dalhousie arrive (1848, Doctrine of Lapse).'],
      scienceAndTech: ['Roorkee College of Civil Engineering (now IIT Roorkee!) founded in 1847 — Asia’s oldest engineering college.'],
      cultureAndSociety: ['Savitribai Phule becomes India’s first modern female teacher (1848); Ishwar Chandra Vidyasagar champions widow remarriage & Bengali prose.'],
      economyAndInfra: ['Great Indian Peninsula Railway incorporated (1849); Upper Ganges Canal engineering underway.'],
      conflictsAndMovements: ['First & Second Anglo-Sikh Wars (1845–49); Annexation of Sindh (1843) and Satara (1848).'],
      keyPersonalities: ['Savitribai Phule', 'Jyotirao Phule', 'Maharani Jind Kaur', 'Ishwar Chandra Vidyasagar']
    },
    world: {
      headline: '1848 European Revolutions, Telegraph & Anesthesia',
      summary:
        'Democratic revolutions sweep Europe in 1848 alongside the Communist Manifesto and Seneca Falls Women’s Rights Convention; Irish Potato Famine kills over a million; Morse sends the first public telegram (1844).',
      politicsAndRulers: ['1848 Revolutions across France, Germany, Italy, Austria; James K. Polk (USA); Qing Empire weakens.'],
      scienceAndTech: ['Ether surgical anesthesia (1846); Discovery of Neptune by math prediction (1846); Ada Lovelace publishes first computer algorithm note (1843)!'],
      cultureAndSociety: ['Seneca Falls Convention (1848); Marx & Engels (1848); Brontë sisters (Jane Eyre, Wuthering Heights, 1847).'],
      economyAndInfra: ['California Gold Rush (1848–49); Electric telegraph lines cross continents.'],
      conflictsAndMovements: ['Mexican-American War (1846–48); Taiping Rebellion precursors gather in China.'],
      keyPersonalities: ['Ada Lovelace', 'Frederick Douglass', 'Lucretia Mott', 'Karl Marx']
    },
    mediaIds: ['harmandir-sahib'],
    sources: [CREDIBLE_SOURCES.naiArchives]
  },
  {
    decadeStart: 1850,
    title: 'Revolt of 1857, First Indian Railway (1853) & Origin of Species',
    eraLabel: '1857 Watershed Decade',
    precisionLevel: 'exact-decade',
    featured: true,
    india: {
      headline: 'Railways (1853), Santhal Hul (1855) & Great Uprising of 1857',
      summary:
        'India’s first passenger train runs from Bombay to Thane (1853) and universities open in Calcutta, Bombay, and Madras (1857), even as the Santhal Hul (1855) and the massive 1857 Revolt shatter East India Company rule.',
      politicsAndRulers: ['Bahadur Shah Zafar (proclaimed Delhi leader in 1857); British Crown takes direct control under Queen Victoria’s 1858 Proclamation; Lord Canning (1st Viceroy).'],
      scienceAndTech: ['First Bombay–Thane train (16 April 1853); Calcutta–Agra electric telegraph (1854); Mount Everest ("Peak XV") measured at 29,002 ft by Radhanath Sikdar & Survey (1852–56).'],
      cultureAndSociety: ['Widow Remarriage Act (1856) championed by Vidyasagar; Calcutta, Bombay & Madras Universities founded (1857).'],
      economyAndInfra: ['First Indian cotton mill (Bombay, 1854) & jute mill (Rishra, 1855) signal indigenous industrial beginnings despite colonial tariffs.'],
      conflictsAndMovements: ['Santhal Hul led by Sidhu & Kanhu Murmu (1855–56); Revolt of 1857 led by Mangal Pandey, Rani Lakshmibai, Nana Sahib, Kunwar Singh & Begum Hazrat Mahal.'],
      keyPersonalities: ['Rani Lakshmibai', 'Mangal Pandey', 'Begum Hazrat Mahal', 'Radhanath Sikdar', 'Sidhu & Kanhu Murmu']
    },
    world: {
      headline: 'Darwin’s Origin of Species (1859), Taiping War & Crimea',
      summary:
        'Charles Darwin publishes On the Origin of Species (1859); the Taiping Civil War devastates Qing China; Florence Nightingale pioneers modern nursing during the Crimean War; Commodore Perry reaches Japan (1853).',
      politicsAndRulers: ['Napoleon III (France); Taiping Heavenly Kingdom vs Qing; Abraham Lincoln rises in U.S. debates; Emperor Meiji’s father Kōmei (Japan).'],
      scienceAndTech: ['Darwin’s natural selection (1859); Bessemer steel converter (1856); Pasteur refutes spontaneous generation; Drake’s oil well (1859).'],
      cultureAndSociety: ['Florence Nightingale’s statistical epidemiology; Harriet Beecher Stowe’s Uncle Tom’s Cabin; Baudelaire & Flaubert.'],
      economyAndInfra: ['First transatlantic telegraph cable attempted (1858); Suez Canal excavation begins (1859).'],
      conflictsAndMovements: ['Taiping Rebellion (1850–64); Crimean War (1853–56); Bleeding Kansas.'],
      keyPersonalities: ['Charles Darwin', 'Florence Nightingale', 'Louis Pasteur', 'Hong Xiuquan']
    },
    mediaIds: ['revolt-1857'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.smithsonianHumanOrigins]
  },
  {
    decadeStart: 1860,
    title: 'ASI Founded (1861), Indigo Revolt & Civil War / Meiji',
    eraLabel: 'Crown Raj & Global Reconstruction',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Archaeological Survey (1861), IPC/High Courts & Social Reform',
      summary:
        'Alexander Cunningham founds the Archaeological Survey of India (1861); Indigo farmers win solidarity in Bengal (Nil Darpan); Dadabhai Naoroji articulates the "Drain of Wealth" critique (1867).',
      politicsAndRulers: ['Viceroys Canning, Elgin, Lawrence & Mayo; Indian Councils Act (1861); High Courts at Calcutta, Bombay, Madras (1862).'],
      scienceAndTech: ['Archaeological Survey of India (1861); India Meteorological precursors; Bombay–London telegraph completed via Indo-European line.'],
      cultureAndSociety: ['Rabindranath Tagore born (1861), Mahatma Gandhi & Kasturba Gandhi born (1869); Prarthana Samaj (Bombay, 1867); Keshub Chandra Sen tours India.'],
      economyAndInfra: ['Cotton boom in Bombay/Gujarat during U.S. Civil War followed by crash; Odisha famine (1866) exposes colonial laissez-faire neglect.'],
      conflictsAndMovements: ['Indigo Revolt (1859–61); Wahhabi & Kuka resistance currents begin in Punjab.'],
      keyPersonalities: ['Dadabhai Naoroji', 'Alexander Cunningham', 'Dinabandhu Mitra', 'Mahatma Gandhi (b. 1869)']
    },
    world: {
      headline: 'U.S. Emancipation, Meiji Restoration (1868) & Periodic Table (1869)',
      summary:
        'Abraham Lincoln preserves the Union and ends U.S. slavery; Japan’s Meiji Restoration (1868) triggers rapid modernization; Suez Canal opens (1869); Mendeleev formulates the Periodic Table (1869).',
      politicsAndRulers: ['Abraham Lincoln (USA); Emperor Meiji (Japan); Otto von Bismarck (Prussia); Alexander II frees Russian serfs (1861).'],
      scienceAndTech: ['Mendeleev’s Periodic Table (1869); Gregor Mendel’s genetics papers (1865); Maxwell’s electromagnetic equations (1864); Dynamite (1867).'],
      cultureAndSociety: ['Tolstoy’s War and Peace (1869); Dostoevsky’s Crime and Punishment (1866); Marx’s Das Kapital Vol. 1 (1867).'],
      economyAndInfra: ['First U.S. Transcontinental Railroad & Suez Canal both completed in 1869 (cutting Europe–India sea voyage in half!).'],
      conflictsAndMovements: ['American Civil War (1861–65); Boshin War in Japan; Austro-Prussian War.'],
      keyPersonalities: ['Abraham Lincoln', 'Dmitri Mendeleev', 'Gregor Mendel', 'Emperor Meiji']
    },
    mediaIds: ['mohenjo-daro', 'steam-locomotive'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.asiHarappa]
  },
  {
    decadeStart: 1870,
    title: 'Arya Samaj, Satyashodhak Samaj & Telephone/Electric Age',
    eraLabel: 'Reform Organisations & Second Industrial Revolution',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Satyashodhak (1873), Arya Samaj (1875), Vernacular Press & Deccan Riots',
      summary:
        'Jyotirao Phule founds Satyashodhak Samaj (1873) and writes Gulamgiri; Swami Dayananda Saraswati founds Arya Samaj (1875); Surendranath Banerjea launches the Indian Association (1876) just before Lord Lytton’s repressive Vernacular Press Act (1878).',
      politicsAndRulers: ['Viceroys Northbrook & Lytton; Queen Victoria proclaimed Empress of India at 1877 Delhi Durbar amidst catastrophic southern famine.'],
      scienceAndTech: ['Mahendralal Sircar founds Indian Association for the Cultivation of Science (IACS, 1876) — India’s oldest indigenous science research body!'],
      cultureAndSociety: ['Aligarh College founded by Sir Syed Ahmad Khan (1875); Vernacular Press Act (1878) sparks press solidarity; Amrita Bazar Patrika converts overnight to English.'],
      economyAndInfra: ['Great Famine of 1876–78 kills ~5.5+ million in South/Western India while grain exports continue; Empress Mills opens in Nagpur (1877, Jamsetji Tata).'],
      conflictsAndMovements: ['Deccan Agrarian Riots (1875); Vasudev Balwant Phadke’s armed uprising in Maharashtra (1879).'],
      keyPersonalities: ['Jyotirao Phule', 'Swami Dayananda Saraswati', 'Sir Syed Ahmad Khan', 'Mahendralal Sircar', 'Surendranath Banerjea']
    },
    world: {
      headline: 'Telephone (1876), Light Bulb (1879) & Scramble for Africa Begins',
      summary:
        'Alexander Graham Bell patents the telephone (1876) and Thomas Edison demonstrates practical incandescent lighting (1879); Germany and Italy unify; Impressionist art bursts onto Paris.',
      politicsAndRulers: ['Otto von Bismarck (German Empire unified 1871); Ulysses S. Grant (USA); Empress Dowager Cixi (Qing China); Leopold II targets Congo.'],
      scienceAndTech: ['Bell’s telephone (1876); Edison’s phonograph (1877) & light bulb (1879); Pasteur & Koch germ theory breakthroughs.'],
      cultureAndSociety: ['Paris Commune (1871); First Impressionist Exhibition (Monet, Renoir, 1874); Henrik Ibsen’s A Doll’s House (1879).'],
      economyAndInfra: ['Long Depression (1873); European steel and chemical industries surge in Germany and the United States.'],
      conflictsAndMovements: ['Franco-Prussian War (1870–71); Anglo-Zulu War (1879, Battle of Isandlwana); Reconstruction ends in U.S. South (1877).'],
      keyPersonalities: ['Alexander Graham Bell', 'Thomas Edison', 'Robert Koch', 'Claude Monet']
    },
    mediaIds: ['revolt-1857'],
    sources: [CREDIBLE_SOURCES.naiArchives]
  },
  {
    decadeStart: 1880,
    title: 'Indian National Congress (1885), Ilbert Bill & Berlin Conference',
    eraLabel: 'Rise of Organised Nationalism',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Founding of Indian National Congress (1885) & Reform Awakening',
      summary:
        'Following the Ilbert Bill controversy (1883), 72 delegates from across India meet in Bombay in December 1885 to form the Indian National Congress, while Pandita Ramabai champions women’s education and Swami Vivekananda meets Ramakrishna Paramahamsa.',
      politicsAndRulers: ['Viceroys Ripon (local self-government reforms) & Dufferin; Womesh Chandra Bonnerjee (1st INC President, 1885); Dadabhai Naoroji.'],
      scienceAndTech: ['J.C. Bose joins Presidency College (1885) and begins electromagnetic wave research; Bombay Natural History Society founded (1883).'],
      cultureAndSociety: ['Pandita Ramabai publishes The High-Caste Hindu Woman (1887) and founds Sharada Sadan (1889); Anandibai Joshi earns MD in 1886 (first Indian woman physician trained in Western medicine!).'],
      economyAndInfra: ['Factories Act (1881); Indian labour organizing precursors (N.M. Lokhande in Bombay textile mills).'],
      conflictsAndMovements: ['Third Anglo-Burmese War (1885); Early agrarian and artisan petitions through INC’s moderate phase.'],
      keyPersonalities: ['Dadabhai Naoroji', 'W.C. Bonnerjee', 'Pandita Ramabai', 'Dr. Anandibai Joshi', 'Pherozeshah Mehta']
    },
    world: {
      headline: 'Berlin Conference (1884–85), Automobile & Eiffel Tower',
      summary:
        'European powers partition Africa without African representation at the Berlin Conference (1884–85); Karl Benz patents the modern gasoline automobile (1886); Eiffel Tower opens for the 1889 Paris World’s Fair.',
      politicsAndRulers: ['Bismarck hosts Berlin Conference; Menelik II unites Ethiopia (1889); Meiji Constitution enacted in Japan (1889).'],
      scienceAndTech: ['Benz Patent-Motorwagen (1886); Heinrich Hertz proves radio waves (1887); Tesla’s AC induction motor (1888); Kodak roll-film camera (1888).'],
      cultureAndSociety: ['Vincent van Gogh paints Starry Night (1889); Nietzsche’s Thus Spoke Zarathustra; Statue of Liberty dedicated (1886).'],
      economyAndInfra: ['Electrification grids begin in New York and London; First skyscrapers rise in Chicago.'],
      conflictsAndMovements: ['Mahdist War in Sudan; Scramble for Africa intensifies; First Sino-French War.'],
      keyPersonalities: ['Karl Benz', 'Nikola Tesla', 'Heinrich Hertz', 'Vincent van Gogh']
    },
    mediaIds: ['steam-locomotive'],
    sources: [CREDIBLE_SOURCES.naiArchives]
  },
  {
    decadeStart: 1890,
    title: 'Vivekananda (1893), J.C. Bose’s Wireless & X-Rays/Radio',
    eraLabel: 'Fin de Siècle Science & Swaraj Seeds',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Vivekananda at Chicago (1893), J.C. Bose Millimeter Radio & Birsa Munda',
      summary:
        'Swami Vivekananda electrifies the 1893 Chicago Parliament of Religions; Jagadish Chandra Bose pioneers millimeter-wave radio transmission in Calcutta (1895); Tilak sparks Ganeshotsav mass nationalism; Birsa Munda leads tribal Ulgulan (1899–1900).',
      politicsAndRulers: ['Bal Gangadhar Tilak ("Swaraj is my birthright"); Gopal Krishna Gokhale; Lord Curzon arrives (1899).'],
      scienceAndTech: ['J.C. Bose demonstrates wireless millimeter waves and horn antenna in 1895 — ahead of Marconi’s commercial patents; Prafulla Chandra Ray isolates mercurous nitrite (1896).'],
      cultureAndSociety: ['Swami Vivekananda founds Ramakrishna Mission (1897); Sri Aurobindo returns to Baroda; Rabindranath Tagore’s short stories transform Bengali literature.'],
      economyAndInfra: ['Severe 1896–1900 famines & bubonic plague outbreak in Bombay-Pune prompt Chapekar brothers’ 1897 action.'],
      conflictsAndMovements: ['Birsa Munda’s Ulgulan movement in Jharkhand (1899–1900); Gandhi initiates Natal Indian Congress in South Africa (1894).'],
      keyPersonalities: ['Swami Vivekananda', 'Jagadish Chandra Bose', 'Bal Gangadhar Tilak', 'Birsa Munda', 'Prafulla Chandra Ray']
    },
    world: {
      headline: 'X-Rays (1895), Radioactivity (1896), Cinema & Adwa Victory',
      summary:
        'Röntgen discovers X-rays, Becquerel and Marie & Pierre Curie pioneer radioactivity, Lumière brothers project cinema (1895), and Ethiopia’s Menelik II defeats Italy at the Battle of Adwa (1896) — inspiring anti-colonial confidence worldwide!',
      politicsAndRulers: ['Emperor Menelik II & Empress Taytu (Ethiopia); Queen Victoria; William McKinley (USA); Guangxu Emperor’s 1898 Hundred Days’ Reform (Qing).'],
      scienceAndTech: ['Röntgen X-rays (1895); J.J. Thomson discovers the electron (1897); Marie & Pierre Curie isolate polonium & radium (1898); Aspirin synthesized (1897).'],
      cultureAndSociety: ['First modern Olympic Games in Athens (1896); Lumière cinema debut (1895); New Zealand becomes first country granting national women’s suffrage (1893).'],
      economyAndInfra: ['Trans-Siberian Railway construction; Expansion of electric trams and urban metros.'],
      conflictsAndMovements: ['Battle of Adwa (1896); First Sino-Japanese War (1894–95); Spanish-American War (1898); Second Boer War begins (1899).'],
      keyPersonalities: ['Marie Curie', 'Emperor Menelik II', 'J.J. Thomson', 'Wilhelm Röntgen']
    },
    mediaIds: ['cern-lhc'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.cernArchive]
  },
  {
    decadeStart: 1900,
    title: 'Swadeshi Movement (1905), Einstein’s Miraculous Year & Flight',
    eraLabel: 'Early 20th Century Dawn',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Partition of Bengal (1905), Swadeshi-Boycott & Tata Steel (1907)',
      summary:
        'Lord Curzon’s 1905 Partition of Bengal ignites the massive Swadeshi and Boycott movement, national education, and Vande Mataram solidarity; TISCO is founded in Jamshedpur (1907); Surat Split divides Moderates and Extremists.',
      politicsAndRulers: ['Lal-Bal-Pal (Lala Lajpat Rai, Tilak, Bipin Chandra Pal); Aurobindo Ghosh; All-India Muslim League formed (1906); Morley-Minto Reforms (1909).'],
      scienceAndTech: ['Tata Iron & Steel Company (TISCO, 1907) & Indian Institute of Science (IISc Bengaluru, 1909) founded via Jamsetji Tata’s vision & Swami Vivekananda’s encouragement.'],
      cultureAndSociety: ['Abanindranath Tagore’s Bharat Mata & Bengal School of Art; Subramania Bharati’s fiery Tamil nationalist poetry; Gandhi writes Hind Swaraj (1909).'],
      economyAndInfra: ['Swadeshi indigenous soap, textile, shipping (V.O. Chidambaram Pillai’s Swadeshi Steam Navigation Co.), and banking enterprises sprout.'],
      conflictsAndMovements: ['Anushilan Samiti & Jugantar revolutionaries (Khudiram Bose & Prafulla Chaki, 1908); Alipore Bomb Case.'],
      keyPersonalities: ['Bal Gangadhar Tilak', 'Sri Aurobindo', 'V.O. Chidambaram Pillai', 'Khudiram Bose', 'Jamsetji Tata']
    },
    world: {
      headline: 'Wright Brothers’ Flight (1903), Special Relativity (1905) & Quantum Birth',
      summary:
        'Max Planck introduces energy quanta (1900); the Wright brothers achieve powered flight (1903); Albert Einstein revolutionizes physics in 1905 (relativity, E=mc², photoelectric effect); Japan defeats Russia (1905).',
      politicsAndRulers: ['Theodore Roosevelt (USA); Emperor Meiji (Japan); Tsar Nicholas II (1905 Russian Revolution); Young Turks Revolution (1908).'],
      scienceAndTech: ['Wright Flyer (1903); Einstein’s Annus Mirabilis (1905); Haber-Bosch ammonia process (1909); Ford Model T (1908).'],
      cultureAndSociety: ['Picasso pioneers Cubism; Suffragette activism surges in Britain; first Nobel Prizes awarded (1901).'],
      economyAndInfra: ['Mass automobile assembly transforms global oil, rubber, and steel demand.'],
      conflictsAndMovements: ['Russo-Japanese War (1904–05 — first modern defeat of a European power by an Asian nation); Iranian Constitutional Revolution (1905).'],
      keyPersonalities: ['Albert Einstein', 'Wilbur & Orville Wright', 'Max Planck', 'Marie Curie (1903 Nobel)']
    },
    mediaIds: ['cern-lhc'],
    sources: [CREDIBLE_SOURCES.naiArchives]
  },
  {
    decadeStart: 1910,
    title: 'Tagore’s Nobel (1913), WWI, Champaran & Jallianwala Bagh (1919)',
    eraLabel: 'World War I & Mass Satyagraha Dawn',
    precisionLevel: 'exact-decade',
    featured: true,
    india: {
      headline: 'Capital Shifts to Delhi (1911), WWI Sacrifice, Gandhi Returns (1915) & 1919',
      summary:
        'Bengal Partition is annulled (1911); Rabindranath Tagore wins Asia’s first Nobel Prize (1913); over 1.3 million Indian soldiers serve in WWI; Mahatma Gandhi returns (1915) leading Champaran & Kheda; 1919 sees the brutal Jallianwala Bagh massacre.',
      politicsAndRulers: ['Viceroys Hardinge & Chelmsford; Lucknow Pact (1916); Home Rule Leagues (Tilak & Annie Besant); Montagu-Chelmsford Act (1919).'],
      scienceAndTech: ['Srinivasa Ramanujan’s extraordinary mathematical collaboration with G.H. Hardy at Cambridge (1914–19); J.C. Bose founds Bose Institute (1917).'],
      cultureAndSociety: ['Rabindranath Tagore wins Nobel Prize for Gitanjali (1913) and renounces knighthood after Jallianwala Bagh (1919); Dadasaheb Phalke releases Raja Harishchandra (1913 — Indian cinema birth!).'],
      economyAndInfra: ['WWI wartime shortages and inflation strain Indian towns while domestic steel and cotton mills briefly expand.'],
      conflictsAndMovements: ['Ghadar Movement (1913–15); Champaran (1917) & Kheda (1918) Satyagrahas; Rowlatt Satyagraha & Jallianwala Bagh massacre (13 April 1919).'],
      keyPersonalities: ['Mahatma Gandhi', 'Rabindranath Tagore', 'Srinivasa Ramanujan', 'Annie Besant', 'Lala Har Dayal']
    },
    world: {
      headline: 'Xinhai China (1911), World War I (1914–18), Russian Revolution (1917) & 1918 Flu',
      summary:
        'Qing Empire falls in China’s 1911 Xinhai Revolution; World War I claims ~20 million lives; the 1917 Bolshevik Revolution creates Soviet Russia; Einstein’s General Relativity is confirmed (1919) amid the devastating 1918 influenza pandemic.',
      politicsAndRulers: ['Sun Yat-sen (China); Woodrow Wilson (USA); Georges Clemenceau; Vladimir Lenin (Russia); Ottoman dissolution begins.'],
      scienceAndTech: ['Einstein’s General Relativity confirmed by 1919 eclipse expedition; Rutherford splits the atomic nucleus (1919); military aviation, tanks & sonar.'],
      cultureAndSociety: ['Women win voting rights in several nations post-WWI; May Fourth Movement sparks intellectual renewal in China (1919); Harlem Renaissance starts.'],
      economyAndInfra: ['Europe’s pre-1914 financial dominance passes toward the United States; Treaty of Versailles (1919) reshapes borders and mandates.'],
      conflictsAndMovements: ['World War I (1914–18); Russian Revolution (1917); Mexican Revolution (1910–20); 1918–19 Global Influenza Pandemic.'],
      keyPersonalities: ['Sun Yat-sen', 'Vladimir Lenin', 'Albert Einstein', 'Woodrow Wilson']
    },
    mediaIds: ['cern-lhc'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.unCharter]
  },
  {
    decadeStart: 1920,
    title: 'Non-Cooperation, Raman Effect (1928) & Roaring Twenties Crash',
    eraLabel: 'Interwar Nationalism & Quantum Physics',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Non-Cooperation, Harappa Excavated, Raman Effect (1928) & Purna Swaraj (1929)',
      summary:
        'Gandhi’s Non-Cooperation Movement sweeps India (1920–22); archaeologists uncover Harappa and Mohenjo-daro, pushing Indian urban history back 3,000 years; C.V. Raman discovers light scattering (1928); Bhagat Singh & youth rise; Lahore Congress declares Purna Swaraj (1929).',
      politicsAndRulers: ['Mahatma Gandhi; Motilal & Jawaharlal Nehru; C.R. Das (Swaraj Party); Dr. B.R. Ambedkar launches Mahad Satyagraha (1927) & Bahishkrit Hitakarini Sabha.'],
      scienceAndTech: ['C.V. Raman discovers the Raman Effect (28 Feb 1928 — Nobel 1930!); S.N. Bose co-develops Bose-Einstein statistics (1924)!; Meghnad Saha’s ionization equation (1920)!'],
      cultureAndSociety: ['Mohenjo-daro & Harappa excavations (1921–24) reveal Indus Civilisation; Visva-Bharati founded (1921); early All India Radio precursors (1927).'],
      economyAndInfra: ['Early Swadeshi textile protections and trade union federation (AITUC, 1920).'],
      conflictsAndMovements: ['Non-Cooperation & Chauri Chaura (1922); Kakori Conspiracy (1925); Bardoli Satyagraha (1928); Simon Commission Boycott ("Simon Go Back", Lala Lajpat Rai 1928); Bhagat Singh’s Assembly protest (1929).'],
      keyPersonalities: ['C.V. Raman', 'Satyendra Nath Bose', 'Dr. B.R. Ambedkar', 'Bhagat Singh', 'Sardar Vallabhbhai Patel']
    },
    world: {
      headline: 'Quantum Mechanics, Penicillin (1928), Hubble’s Expanding Universe & 1929 Crash',
      summary:
        'Heisenberg and Schrödinger formulate quantum mechanics; Alexander Fleming discovers penicillin (1928); Edwin Hubble proves galaxies are receding in an expanding universe (1929); Wall Street crashes in October 1929.',
      politicsAndRulers: ['Mustafa Kemal Atatürk establishes Republic of Turkey (1923); Joseph Stalin consolidates USSR power; Benito Mussolini in Italy; Chinese Civil War begins (1927).'],
      scienceAndTech: ['Quantum mechanics (1925–27); Penicillin (1928); Hubble’s expanding universe (1929); John Logie Baird’s early television (1926); Lindbergh’s transatlantic flight (1927).'],
      cultureAndSociety: ['Sound films ("talkies", 1927); Art Deco; Virginia Woolf, Franz Kafka & Langston Hughes.'],
      economyAndInfra: ['1929 Wall Street Crash triggers the global Great Depression; electrification & radio transform households.'],
      conflictsAndMovements: ['Rise of fascism in Italy; Northern Expedition in China; Mexican Cristero War.'],
      keyPersonalities: ['Alexander Fleming', 'Edwin Hubble', 'Mustafa Kemal Atatürk', 'Erwin Schrödinger']
    },
    mediaIds: ['mohenjo-daro', 'cern-lhc'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.asiHarappa]
  },
  {
    decadeStart: 1930,
    title: 'Dandi Salt March (1930), 1935 Act & Global Depression / WWII Eve',
    eraLabel: 'Civil Disobedience & Global Crisis',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Dandi March (1930), Gandhi-Irwin Pact, Congress Ministries & Netaji',
      summary:
        'Gandhi’s 24-day Dandi Salt March galvanizes the world; C.V. Raman wins Nobel Prize (1930); Bhagat Singh, Rajguru & Sukhdev are executed (1931); Dr. Ambedkar & Gandhi sign Poona Pact (1932); Government of India Act (1935) precedes provincial elections (1937).',
      politicsAndRulers: ['Mahatma Gandhi; Jawaharlal Nehru; Subhas Chandra Bose elected INC President (1938–39); Maulana Azad; Sardar Patel; Muhammad Ali Jinnah reorganizes Muslim League.'],
      scienceAndTech: ['Tata Airlines (India’s first commercial airline, J.R.D. Tata, 1932); Reserve Bank of India established (1935); All India Radio formally named (1936).'],
      cultureAndSociety: ['First Indian talkie film Alam Ara (1931); Kamaladevi Chattopadhyay & Sarojini Naidu lead women’s mobilization; Munshi Premchand’s Godaan (1936).'],
      economyAndInfra: ['Great Depression halves Indian agricultural crop prices while fixed colonial land taxes crush peasants.'],
      conflictsAndMovements: ['Dandi Salt Satyagraha (1930); Chittagong Armoury Raid (Surya Sen, 1930); Execution of Bhagat Singh, Sukhdev & Rajguru (23 March 1931).'],
      keyPersonalities: ['Mahatma Gandhi', 'Bhagat Singh', 'Subhas Chandra Bose', 'Dr. B.R. Ambedkar', 'J.R.D. Tata']
    },
    world: {
      headline: 'Great Depression, Rise of Totalitarianism, Nuclear Fission (1938) & WWII (1939)',
      summary:
        'Economic depression sparks FDR’s New Deal in the U.S. alongside Hitler’s rise in Germany; Japan invades Manchuria & China; Lise Meitner and Otto Hahn discover nuclear fission (1938); World War II erupts in September 1939.',
      politicsAndRulers: ['Franklin D. Roosevelt (USA); Adolf Hitler (Germany); Joseph Stalin (USSR); Chiang Kai-shek & Mao Zedong (China Long March 1934–35).'],
      scienceAndTech: ['Discovery of the neutron (Chadwick, 1932); Alan Turing’s universal computation paper (1936); Nuclear fission (Meitner & Hahn, 1938); Nylon & Jet engine prototypes.'],
      cultureAndSociety: ['Picasso paints Guernica (1937); Golden Age of Cinema; Dust Bowl migrations documented by Dorothea Lange.'],
      economyAndInfra: ['Keynesian public infrastructure works (Hoover Dam, Autobahns) combat mass unemployment.'],
      conflictsAndMovements: ['Italian invasion of Ethiopia (1935); Spanish Civil War (1936–39); Second Sino-Japanese War (1937); Outbreak of WWII (1 Sep 1939).'],
      keyPersonalities: ['Franklin D. Roosevelt', 'Lise Meitner', 'Alan Turing', 'Haile Selassie']
    },
    mediaIds: ['dandi-march'],
    sources: [CREDIBLE_SOURCES.naiArchives]
  },
  {
    decadeStart: 1940,
    title: 'Quit India (1942), Independence (1947), WWII & UN Founding',
    eraLabel: 'Freedom & Global Reordering',
    precisionLevel: 'exact-decade',
    featured: true,
    india: {
      headline: 'Quit India (1942), Azad Hind Fauj, 1947 Independence & Constitution (1949)',
      summary:
        'Over 2.5 million Indian troops serve in WWII alongside tragedy in the 1943 Bengal Famine; Gandhi launches Quit India (1942); Netaji’s INA marches toward Imphal; India wins Independence on 15 August 1947 amid Partition trauma, integrates 560+ princely states, and adopts its Constitution (26 Nov 1949).',
      politicsAndRulers: ['Jawaharlal Nehru (1st PM); Sardar Vallabhbhai Patel; Mahatma Gandhi (assassinated Jan 1948); Dr. B.R. Ambedkar (Constitution Drafting Chair); Subhas Chandra Bose; C. Rajagopalachari.'],
      scienceAndTech: ['Homi Bhabha establishes TIFR (1945) & Atomic Energy Commission (1948); CSIR founded (1942); First Indian-built ships at Scindia Shipyard (1948).'],
      cultureAndSociety: ['Constituent Assembly debates (1946–49) feature 15 pioneering women framers including Hansa Mehta, Dakshayani Velayudhan & Durgabai Deshmukh; IPTA arts movement.'],
      economyAndInfra: ['Post-Partition refugee rehabilitation and industrial policy foundations (1948) alongside Hirakud/Bhakra dam beginnings.'],
      conflictsAndMovements: ['Quit India (1942); Bengal Famine (1943); INA campaigns (1943–45); Royal Indian Navy Mutiny (1946); Partition & 1947–48 Kashmir War.'],
      keyPersonalities: ['Mahatma Gandhi', 'Jawaharlal Nehru', 'Sardar Patel', 'Subhas Chandra Bose', 'Dr. B.R. Ambedkar']
    },
    world: {
      headline: 'World War II, Atomic Age (1945), United Nations & Cold War Dawn',
      summary:
        'WWII devastates Eurasia and claims ~70–85 million lives including the Holocaust; nuclear weapons detonate at Hiroshima & Nagasaki (1945); the United Nations forms (1945) and adopts the UDHR (1948) as Cold War divisions harden and Chinese Revolution concludes (1949).',
      politicsAndRulers: ['Winston Churchill & Clement Attlee (UK); FDR & Harry Truman (USA); Joseph Stalin (USSR); Mao Zedong (PRC 1949).'],
      scienceAndTech: ['Penicillin mass production; ENIAC electronic computer (1945); Bell Labs Transistor (1947); Nuclear fission energy/weapons; Rocketry (V-2).'],
      cultureAndSociety: ['Universal Declaration of Human Rights (1948 — shaped by Eleanor Roosevelt & India’s Hansa Mehta); George Orwell’s 1984 (1949).'],
      economyAndInfra: ['Bretton Woods institutions (IMF & World Bank, 1944); Marshall Plan rebuilds Western Europe.'],
      conflictsAndMovements: ['World War II (1939–45); Berlin Airlift (1948–49); Chinese Civil War (PRC 1949); Decolonisation surge in South/SE Asia.'],
      keyPersonalities: ['Winston Churchill', 'Eleanor Roosevelt', 'Hansa Mehta', 'Alan Turing (Bletchley Park)']
    },
    mediaIds: ['india-independence-1947', 'subhas-bose-ina', 'constitution-india', 'un-founding-1945'],
    sources: [CREDIBLE_SOURCES.naiArchives, CREDIBLE_SOURCES.constitutionIndia, CREDIBLE_SOURCES.unCharter]
  },
  {
    decadeStart: 1950,
    title: 'Republic of India (1950), Bandung, DNA & Sputnik (1957)',
    eraLabel: 'Early Cold War & Nation Building',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Republic Enacted (1950), First Elections (1951–52), IITs & Linguistic States',
      summary:
        'India inaugurates its Republic on 26 Jan 1950, conducts universal-suffrage elections (1951–52), builds Bhilai/Rourkela steel plants, Bhakra Nangal dam, IIT Kharagpur (1951) & Apsara nuclear research reactor (1956), and reorganizes linguistic states (1956).',
      politicsAndRulers: ['Dr. Rajendra Prasad (1st President); PM Jawaharlal Nehru; Chief Election Commissioner Sukumar Sen; Non-Aligned Movement precursors (Bandung 1955).'],
      scienceAndTech: ['IIT Kharagpur (1951) & IIT Bombay/Madras/Kanpur; Apsara — Asia’s first nuclear research reactor outside USSR (1956); Mahalanobis & Indian Statistical Institute computing.'],
      cultureAndSociety: ['Satyajit Ray’s Pather Panchali (1955) wins global acclaim; Sahitya & Sangeet Natak Akademis founded; Mother India (1957).'],
      economyAndInfra: ['First & Second Five-Year Plans prioritize heavy industry, dams, and public sector steel; Decimal Rupee coinage introduced (1957).'],
      conflictsAndMovements: ['Panchsheel Agreement (1954); States Reorganisation (1956); Dalai Lama granted refuge in India (1959).'],
      keyPersonalities: ['Dr. Rajendra Prasad', 'Jawaharlal Nehru', 'Homi J. Bhabha', 'Satyajit Ray', 'P.C. Mahalanobis']
    },
    world: {
      headline: 'DNA Double Helix (1953), Sputnik (1957) & African Decolonisation Starts',
      summary:
        'Watson, Crick, Rosalind Franklin & Wilkins reveal DNA’s structure (1953); USSR launches Sputnik 1 (1957) opening the Space Age; Ghana leads sub-Saharan decolonisation (1957); Rosa Parks & Montgomery Bus Boycott advance U.S. Civil Rights.',
      politicsAndRulers: ['Dwight D. Eisenhower (USA); Nikita Khrushchev (USSR); Gamal Abdel Nasser (Egypt); Kwame Nkrumah (Ghana 1957); Mao Zedong (China).'],
      scienceAndTech: ['DNA structure (1953); Salk Polio Vaccine (1955); Sputnik 1 (1957); NASA founded (1958); First commercial nuclear power & microchip (Kilby/Noyce, 1958–59).'],
      cultureAndSociety: ['Bandung Asian-African Conference (1955); Rock ’n’ Roll youth culture; Chinua Achebe’s Things Fall Apart (1958).'],
      economyAndInfra: ['European Economic Community Treaty of Rome (1957); Post-war economic miracles in Japan and West Germany.'],
      conflictsAndMovements: ['Korean War (1950–53); Suez Crisis (1956); Cuban Revolution (1959).'],
      keyPersonalities: ['Rosalind Franklin', 'Kwame Nkrumah', 'Sergei Korolev', 'Rosa Parks']
    },
    mediaIds: ['constitution-india'],
    sources: [CREDIBLE_SOURCES.constitutionIndia, CREDIBLE_SOURCES.unCharter]
  },
  {
    decadeStart: 1960,
    title: 'Green Revolution, ISRO (1969), Civil Rights & Moon Landing (1969)',
    eraLabel: 'Space Race & Transformation',
    precisionLevel: 'exact-decade',
    featured: true,
    india: {
      headline: 'Goa Liberation (1961), Wars of 1962/65, Green Revolution & ISRO Birth (1969)',
      summary:
        'India integrates Goa (1961), navigates conflicts in 1962 and 1965 alongside leadership transitions to Lal Bahadur Shastri and Indira Gandhi, launches the life-saving Green Revolution (1966–68), and founds ISRO (1969) after sounding rockets at Thumba (1963).',
      politicsAndRulers: ['Jawaharlal Nehru (d. 1964); Lal Bahadur Shastri ("Jai Jawan Jai Kisan"); Indira Gandhi (PM from 1966).'],
      scienceAndTech: ['INCOSPAR founded (1962) & first sounding rocket launched from Thumba (1963); ISRO formally established on 15 Aug 1969; M.S. Swaminathan leads Green Revolution wheat breakthroughs.'],
      cultureAndSociety: ['Amul / NDDB foundations laid by Verghese Kurien (1965); National Film Development & vibrant regional cinema.'],
      economyAndInfra: ['Bank nationalization (1969); severe 1965–67 drought overcome through high-yield irrigation agriculture.'],
      conflictsAndMovements: ['1962 Sino-Indian War; 1965 India-Pakistan War & Tashkent; Naxalbari uprising begins (1967).'],
      keyPersonalities: ['Lal Bahadur Shastri', 'Indira Gandhi', 'Dr. Vikram Sarabhai', 'Dr. M.S. Swaminathan', 'Verghese Kurien']
    },
    world: {
      headline: 'Apollo 11 Moon Landing (1969), Civil Rights & African Liberation',
      summary:
        'Yuri Gagarin becomes the first human in space (1961) and Apollo 11 lands Neil Armstrong & Buzz Aldrin on the Moon (20 July 1969); 1960 is the "Year of Africa" as 17 nations gain independence; Martin Luther King Jr. leads U.S. Civil Rights breakthroughs.',
      politicsAndRulers: ['John F. Kennedy & Lyndon B. Johnson (USA); Martin Luther King Jr.; Patrice Lumumba; Nelson Mandela imprisoned (1964); Charles de Gaulle.'],
      scienceAndTech: ['Gagarin (1961) & Apollo 11 (1969); ARPANET first message (1969 — Internet birth!); Laser (1960); First human heart transplant (Christiaan Barnard, 1967).'],
      cultureAndSociety: ['Rachel Carson’s Silent Spring (1962) launches environmentalism; The Beatles; Civil Rights Act (1964); 1968 global youth protests.'],
      economyAndInfra: ['Global jet air travel expands; East Asian "Tiger" industrial growth begins in South Korea, Taiwan, Singapore.'],
      conflictsAndMovements: ['Cuban Missile Crisis (1962); Vietnam War escalates; Six-Day War (1967); Cultural Revolution in China (1966).'],
      keyPersonalities: ['Neil Armstrong', 'Yuri Gagarin', 'Martin Luther King Jr.', 'Rachel Carson']
    },
    mediaIds: ['apollo-11', 'mangalyaan'],
    sources: [CREDIBLE_SOURCES.isroMissions, CREDIBLE_SOURCES.nasaBigBang]
  },
  {
    decadeStart: 1970,
    title: '1971 Liberation, Aryabhata (1975), Emergency & Microprocessors',
    eraLabel: 'Geopolitical Shifts & Silicon Age',
    precisionLevel: 'exact-decade',
    india: {
      headline: '1971 Victory, Pokhran-I (1974), Aryabhata (1975) & Democratic Resilience',
      summary:
        'India supports the liberation of Bangladesh (1971), conducts peaceful nuclear test Pokhran-I (1974), launches satellite Aryabhata (1975), endures the 1975–77 Emergency before voters restore democratic alternation (1977), and expands Operation Flood.',
      politicsAndRulers: ['Indira Gandhi; Field Marshal Sam Manekshaw; Jayaprakash Narayan; Morarji Desai (first non-Congress PM, 1977).'],
      scienceAndTech: ['Aryabhata satellite (19 April 1975); SITE educational satellite TV experiment reaches 2,400 villages (1975–76); Pokhran-I ("Smiling Buddha", 1974); Kolkata Metro construction starts (1972).'],
      cultureAndSociety: ['Chipko Movement (1973, Sundarlal Bahuguna & Gaura Devi) pioneers grassroots forest conservation!; Sholay & parallel cinema flourish.'],
      economyAndInfra: ['Operation Flood White Revolution makes rural dairy cooperatives transformative; Privy purses abolished (1971).'],
      conflictsAndMovements: ['1971 Indo-Pak War & Liberation of Bangladesh; JP Movement & Emergency (1975–77); Sikkim merges as 22nd State (1975).'],
      keyPersonalities: ['Indira Gandhi', 'Sam Manekshaw', 'Jayaprakash Narayan', 'Gaura Devi (Chipko)', 'Satish Dhawan']
    },
    world: {
      headline: 'Oil Shock (1973), Microprocessors, Climate Science & Voyager',
      summary:
        'Intel’s 4004 microprocessor (1971) and Apple/Microsoft spark personal computing; OPEC oil shock triggers stagflation; Nixon visits China (1972) and Deng Xiaoping launches Chinese economic reforms (1978); Voyager spacecraft launch toward the outer planets (1977).',
      politicsAndRulers: ['Richard Nixon & Jimmy Carter (USA); Deng Xiaoping (China reforms 1978); Anwar Sadat; Margaret Thatcher elected (1979); Iranian Revolution (1979).'],
      scienceAndTech: ['Intel 4004 (1971); MRI imaging; Recombinant DNA; First test-tube baby IVF (1978); Voyager 1 & 2 launch (1977); Smallpox globally eradicated (1977–79)!'],
      cultureAndSociety: ['First Earth Day (1970); Stockholm UN Environment Conference (1972); Star Wars (1977) & Hip-Hop origins in NYC.'],
      economyAndInfra: ['End of Bretton Woods gold convertibility (1971); Rise of Japan’s precision electronics and automotive exports.'],
      conflictsAndMovements: ['End of Vietnam War (1975); Iranian Revolution (1979); Soviet invasion of Afghanistan (1979).'],
      keyPersonalities: ['Deng Xiaoping', 'Carl Sagan (Voyager)', 'Wangari Maathai (Green Belt 1977)', 'Margaret Thatcher']
    },
    mediaIds: ['earth-blue-marble', 'apollo-11'],
    sources: [CREDIBLE_SOURCES.isroMissions, CREDIBLE_SOURCES.naiArchives]
  },
  {
    decadeStart: 1980,
    title: 'SLV-3 Orbit (1980), Telecom/IT Seeds & Chernobyl / Berlin Wall (1989)',
    eraLabel: 'Late Cold War & Computing Dawn',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Rohini Satellite (1980), Rakesh Sharma (1984), Bhopal Tragedy & Telecom Revolution',
      summary:
        'A.P.J. Abdul Kalam’s team puts Rohini in orbit on SLV-3 (1980) and Rakesh Sharma flies to space (1984); India wins the 1983 Cricket World Cup; Sam Pitroda’s C-DOT wires rural telecoms as voting age drops to 18 (1988); overshadowed by Punjab crisis, Indira Gandhi’s assassination (1984), and the 1984 Bhopal gas tragedy.',
      politicsAndRulers: ['Indira Gandhi (assassinated 1984); Rajiv Gandhi (PM 1984–89); V.P. Singh becomes PM (1989); Jyoti Basu; N.T. Rama Rao.'],
      scienceAndTech: ['SLV-3 Rohini launch (1980); Wing Commander Rakesh Sharma ("Saare Jahan Se Achha", 1984); C-DOT rural PCO booths; PARAM supercomputer program initiated (1988).'],
      cultureAndSociety: ['Color Doordarshan TV arrives (1982 Asian Games); 1983 Cricket World Cup triumph (Kapil Dev); Panchayati Raj & anti-defection frameworks.'],
      economyAndInfra: ['Early software export beginnings (TCS, Infosys founded 1981) and Maruti 800 revolution (1983); Delhi/Kolkata Metro opens (1984).'],
      conflictsAndMovements: ['Operation Blue Star & 1984 anti-Sikh pogroms; Bhopal Union Carbide disaster (Dec 1984); Sri Lanka IPKF intervention (1987).'],
      keyPersonalities: ['Dr. A.P.J. Abdul Kalam', 'Rakesh Sharma', 'Rajiv Gandhi', 'Sam Pitroda', 'Kapil Dev']
    },
    world: {
      headline: 'Personal Computers, HIV/AIDS Crisis, Chernobyl (1986) & Fall of Berlin Wall (1989)',
      summary:
        'IBM PC and Apple Macintosh democratize computing while Tim Berners-Lee proposes the World Wide Web at CERN (1989); Gorbachev’s Glasnost/Perestroika leads to the peaceful fall of the Berlin Wall (Nov 1989); Montreal Protocol (1987) saves Earth’s ozone layer.',
      politicsAndRulers: ['Mikhail Gorbachev (USSR); Ronald Reagan (USA); Margaret Thatcher (UK); Deng Xiaoping (China); Nelson Mandela nears release.'],
      scienceAndTech: ['IBM PC (1981); Polymerase Chain Reaction (PCR, 1983); Hole in Ozone discovered (1985) -> Montreal Protocol (1987); Tim Berners-Lee invents WWW proposal (1989).'],
      cultureAndSociety: ['Live Aid (1985); CNN 24-hour satellite news; Compact Discs & Walkman culture.'],
      economyAndInfra: ['Plaza Accord & Japanese asset boom; Rise of globalization and financial deregulation.'],
      conflictsAndMovements: ['Chernobyl nuclear disaster (1986); Tiananmen Square protests (1989); Fall of Berlin Wall (9 Nov 1989); Iran-Iraq War (1980–88).'],
      keyPersonalities: ['Mikhail Gorbachev', 'Tim Berners-Lee', 'Kary Mullis', 'Ronald Reagan']
    },
    mediaIds: ['cern-lhc', 'chandrayaan-3'],
    sources: [CREDIBLE_SOURCES.isroMissions, CREDIBLE_SOURCES.cernArchive]
  },
  {
    decadeStart: 1990,
    title: '1991 Economic Liberalisation, Cold War End & Internet Era',
    eraLabel: 'Globalisation & Digital Dawn',
    precisionLevel: 'exact-decade',
    featured: true,
    india: {
      headline: '1991 Economic Reforms, IT Software Surge, Pokhran-II (1998) & Kargil (1999)',
      summary:
        'India transforms its economy in July 1991 under P.V. Narasimha Rao and Dr. Manmohan Singh, unleashing IT exports, telecom, and consumer growth; 73rd/74th Amendments empower Panchayats; India demonstrates full nuclear capability at Pokhran-II (1998) and defends Kargil heights (1999).',
      politicsAndRulers: ['P.V. Narasimha Rao; Atal Bihari Vajpayee; H.D. Deve Gowda; I.K. Gujral; Dr. Manmohan Singh (Finance Minister 1991–96); K.R. Narayanan (President).'],
      scienceAndTech: ['PARAM 8000 supercomputer (Vijay Bhatkar, 1991); PSLV operationalized (1994); VSNL launches public Internet in India (15 Aug 1995); Pokhran-II (May 1998).'],
      cultureAndSociety: ['Sushmita Sen & Aishwarya Rai global crowns (1994); Satellite cable TV transforms media; Mandal reservations upheld (1992); Arundhati Roy wins Booker Prize (1997).'],
      economyAndInfra: ['Abolition of Licence Raj, NSE launch (1992/94), mobile phones debut (1995), Bengaluru & Hyderabad emerge as global software hubs.'],
      conflictsAndMovements: ['Assassination of Rajiv Gandhi (1991); Babri Masjid demolition & communal riots (1992); Kargil War victory (1999).'],
      keyPersonalities: ['P.V. Narasimha Rao', 'Dr. Manmohan Singh', 'Atal Bihari Vajpayee', 'Vijay Bhatkar', 'Dr. A.P.J. Abdul Kalam']
    },
    world: {
      headline: 'USSR Dissolution (1991), World Wide Web, Apartheid Ends (1994) & Euro',
      summary:
        'The Soviet Union dissolves (Dec 1991) ending the Cold War; Nelson Mandela becomes President of post-apartheid South Africa (1994); Tim Berners-Lee’s World Wide Web opens globally; Dolly the Sheep is cloned (1996); Euro currency launches (1999).',
      politicsAndRulers: ['Nelson Mandela (South Africa, 1994); Bill Clinton (USA); Boris Yeltsin (Russia); Tony Blair (UK); Jiang Zemin (China).'],
      scienceAndTech: ['World Wide Web opens (1991–93); Hubble Space Telescope repairs & Deep Field (1995); Dolly the Sheep cloned (1996); GPS fully operational; Google founded (1998).'],
      cultureAndSociety: ['Globalization of pop culture & internet forums; Kyoto Protocol climate treaty adopted (1997); Harry Potter debuts (1997).'],
      economyAndInfra: ['WTO founded (1995); NAFTA & EU Maastricht Treaty (1992–93); Asian Financial Crisis (1997).'],
      conflictsAndMovements: ['Dissolution of USSR (1991); Gulf War (1991); Rwandan Genocide (1994); Yugoslav Wars.'],
      keyPersonalities: ['Nelson Mandela', 'Tim Berners-Lee', 'Bill Clinton', 'Wangari Maathai']
    },
    mediaIds: ['cern-lhc', 'mangalyaan'],
    sources: [CREDIBLE_SOURCES.nitiAayog, CREDIBLE_SOURCES.cernArchive, CREDIBLE_SOURCES.unCharter]
  },
  {
    decadeStart: 2000,
    title: 'Chandrayaan-1 (2008), Delhi Metro, Human Genome & 2008 Crisis',
    eraLabel: '21st Century Digital Rise',
    precisionLevel: 'exact-decade',
    india: {
      headline: 'Golden Quadrilateral, RTI (2005), Chandrayaan-1 Water Discovery (2008) & Smartphones',
      summary:
        'India sustains rapid GDP growth, opens the Delhi Metro (2002), enacts the landmark Right to Information Act (2005) & MGNREGA, links cities via the Golden Quadrilateral, establishes Aadhaar (2009), and confirms water molecules on the Moon with Chandrayaan-1 (2008).',
      politicsAndRulers: ['PM Atal Bihari Vajpayee (1999–2004); President Dr. A.P.J. Abdul Kalam ("People’s President", 2002–07); PM Dr. Manmohan Singh (2004–14); Pratibha Patil (1st woman President, 2007).'],
      scienceAndTech: ['Chandrayaan-1 (Oct 2008) Moon Impact Probe confirms lunar water; BrahMos & indigenous defense; IT/BPO services boom globally.'],
      cultureAndSociety: ['RTI Act (2005) & Right to Education (2009); Indian diaspora CEOs & global Bollywood recognition; A.R. Rahman wins two Oscars (2009); IPL launches (2008).'],
      economyAndInfra: ['India becomes a trillion-dollar economy (2007); Golden Quadrilateral highways & Delhi Metro transform infrastructure; 2008 Mumbai attacks test resilience.'],
      conflictsAndMovements: ['2001 Parliament attack; 2004 Indian Ocean Tsunami; 2008 Mumbai terror attacks; Indo-U.S. Civil Nuclear Deal (2008).'],
      keyPersonalities: ['Dr. A.P.J. Abdul Kalam', 'Atal Bihari Vajpayee', 'Dr. Manmohan Singh', 'Mylswamy Annadurai', 'A.R. Rahman']
    },
    world: {
      headline: 'Human Genome Mapped (2003), 9/11, Social Media, iPhone (2007) & 2008 Crash',
      summary:
        'The Human Genome Project completes sequencing (2003); the 9/11 attacks reshape global geopolitics; Wikipedia, Facebook, YouTube, and the 2007 iPhone launch the mobile social era; the 2008 Global Financial Crisis rocks world markets as China enters WTO and hosts the 2008 Olympics.',
      politicsAndRulers: ['George W. Bush & Barack Obama (inaugurated 2009, USA); Hu Jintao (China); Vladimir Putin (Russia); Angela Merkel (Germany).'],
      scienceAndTech: ['Human Genome Project (2003); LHC inaugurated at CERN (2008); iPhone (2007) & Android (2008); Mars Spirit & Opportunity rovers; SpaceX Falcon 1 reaches orbit (2008).'],
      cultureAndSociety: ['Rise of Wikipedia (2001), YouTube (2005), social networking; Avatar & global streaming dawn.'],
      economyAndInfra: ['China becomes world manufacturing hub; 2008 Lehman Brothers collapse sparks G20 coordination & Great Recession.'],
      conflictsAndMovements: ['9/11 Attacks (2001); Afghanistan & Iraq Wars (2001, 2003); 2004 Asian Tsunami.'],
      keyPersonalities: ['Barack Obama', 'Jennifer Doudna (early CRISPR origins)', 'Steve Jobs', 'Hu Jintao']
    },
    mediaIds: ['chandrayaan-3', 'cern-lhc'],
    sources: [CREDIBLE_SOURCES.isroMissions, CREDIBLE_SOURCES.cernArchive]
  },
  {
    decadeStart: 2010,
    title: 'Mangalyaan (2013), UPI Revolution, CRISPR, Higgs & Paris Accord',
    eraLabel: 'Connected Planetary Decade',
    precisionLevel: 'exact-decade',
    featured: true,
    india: {
      headline: 'Mangalyaan Orbit (2014), UPI Digital Public Goods, GST & Renewable Surge',
      summary:
        'ISRO’s Mars Orbiter Mission (Mangalyaan) reaches Mars on its maiden attempt (2014) followed by record 104-satellite launch (2017); Aadhaar & UPI (2016) revolutionize real-time financial inclusion alongside Jio mobile data; GST (2017), International Solar Alliance, and Decriminalisation of Sec. 377 (2018) mark social-economic change.',
      politicsAndRulers: ['PM Dr. Manmohan Singh (till 2014); PM Narendra Modi (2014–Present); Presidents Pranab Mukherjee & Ram Nath Kovind.'],
      scienceAndTech: ['Mangalyaan (2013–14); NavIC navigation constellation; UPI & India Stack; Polio-free certification (2014)!; Bhadla Solar Park expands; Chandrayaan-2 orbiter (2019).'],
      cultureAndSociety: ['2011 Cricket World Cup triumph; 2012 Nirbhaya legal reforms; Right to Privacy affirmed (Puttaswamy 2017) & Sec. 377 reading down (2018).'],
      economyAndInfra: ['India becomes world’s 5th-largest nominal economy by late decade; Startup India ecosystem explodes with unicorns across Bengaluru, NCR & Mumbai; Swachh Bharat sanitation drive.'],
      conflictsAndMovements: ['2011 India Against Corruption movement; Uri & Balakot security crises; Demonetisation (2016) & GST rollout (2017); Abrogation of Art. 370 (2019).'],
      keyPersonalities: ['Narendra Modi', 'Dr. K. Radhakrishnan', 'Ritu Karidhal', 'Nandan Nilekani', 'Kailash Satyarthi (2014 Nobel Peace)']
    },
    world: {
      headline: 'Higgs Boson (2012), CRISPR, Gravitational Waves (2015), Paris Accord & AI Deep Learning',
      summary:
        'CERN confirms the Higgs boson (2012); LIGO detects gravitational waves from colliding black holes (2015); Doudna & Charpentier pioneer CRISPR gene editing (2012); 196 nations sign the Paris Climate Agreement (2015); Deep neural networks ("Transformer", 2017) catalyze the modern AI era.',
      politicsAndRulers: ['Barack Obama & Donald Trump (USA); Xi Jinping (China); Angela Merkel (Germany); Emmanuel Macron (France); António Guterres (UN).'],
      scienceAndTech: ['Higgs Boson (2012); CRISPR-Cas9 (2012); LIGO gravitational waves (2015); First Black Hole image (EHT, 2019); Transformer AI architecture (2017); Reusable SpaceX boosters.'],
      cultureAndSociety: ['Arab Spring (2011); Malala Yousafzai & Kailash Satyarthi Nobel (2014); #MeToo global movement; Youth climate strikes.'],
      economyAndInfra: ['Belt and Road Initiative; Smartphone ubiquity (~4B+ online); Solar & lithium-ion battery costs fall ~80% in ten years!'],
      conflictsAndMovements: ['Syrian Civil War & refugee crisis; Brexit vote (2016); Rise in global climate extremes.'],
      keyPersonalities: ['Jennifer Doudna & Emmanuelle Charpentier', 'Malala Yousafzai', 'Fabiola Gianotti (CERN)', 'Kip Thorne']
    },
    mediaIds: ['mangalyaan', 'cern-lhc'],
    sources: [CREDIBLE_SOURCES.isroMissions, CREDIBLE_SOURCES.cernArchive, CREDIBLE_SOURCES.ipccProjection]
  },
  {
    decadeStart: 2020,
    title: 'COVID-19 Resilience, Chandrayaan-3 (2023), Aditya-L1 & Generative AI',
    eraLabel: 'The Present Decade (Up to 2026)',
    precisionLevel: 'exact-decade',
    featured: true,
    india: {
      headline: 'Chandrayaan-3 South Pole Landing (2023), Digital Scale & 5th-Largest Economy Awakening',
      summary:
        'Navigating the COVID-19 pandemic with 2.2B+ vaccine doses (CoWIN) and rapid economic rebound, India surpasses China as the world’s most populous nation, executes the historic Chandrayaan-3 lunar south pole touchdown (23 Aug 2023), launches Aditya-L1 to Sun-Earth L1, unveils New Parliament & Women’s Reservation Act, and scales UPI & IndiaAI.',
      politicsAndRulers: ['President Droupadi Murmu (elected 2022 — first tribal woman President); PM Narendra Modi (3rd term, 2024); India hosts 2023 G20 Summit (African Union admitted!).'],
      scienceAndTech: ['Chandrayaan-3 Vikram & Pragyan at Shiv Shakti Point (2023); Aditya-L1 solar observatory (2023–24); SpaDeX orbital docking & Gaganyaan preparations; India Semiconductor & IndiaAI Missions; 5G rollout.'],
      cultureAndSociety: ['Neeraj Chopra Olympic gold (2021) & Paralympic surge; RRR / Elephant Whisperers Oscars (2023); D. Gukesh becomes youngest World Chess Champion (2024)!'],
      economyAndInfra: ['UPI processes over 14+ billion monthly transactions; Massive expressway, Vande Bharat rail, and >200 GW non-fossil power milestones; ONDC & Digital Public Infrastructure diplomacy.'],
      conflictsAndMovements: ['COVID-19 waves (2020–21); Galwan Valley border tensions (2020); Farmers’ movement & policy shifts; Global South G20 bridge-building.'],
      keyPersonalities: ['President Droupadi Murmu', 'PM Narendra Modi', 'S. Somanath & P. Veeramuthuvel', 'Neeraj Chopra', 'D. Gukesh']
    },
    world: {
      headline: 'COVID-19 & mRNA Vaccines, JWST Cosmic Dawn & Generative AI Inflection',
      summary:
        'The COVID-19 pandemic triggers unprecedented mRNA vaccine speed; the James Webb Space Telescope reveals the earliest known galaxies (2022–); Generative AI transforms software, science, and education; clean solar & EV growth accelerates amidst wars in Ukraine and the Middle East.',
      politicsAndRulers: ['Joe Biden & Donald Trump (USA); Xi Jinping (China); Ursula von der Leyen (EU); Keir Starmer (UK); Lula da Silva (Brazil); African Union joins G20 (2023 in New Delhi!).'],
      scienceAndTech: ['mRNA COVID vaccines (Katalin Karikó & Drew Weissman, Nobel 2023); JWST Deep Field; AlphaFold protein structure breakthroughs (Nobel 2024!); Large Language & Multimodal AI; NIF fusion ignition milestone (2022).'],
      cultureAndSociety: ['Remote/hybrid work transformation; Debate over AI ethics, deepfakes, and copyright; Global youth climate awareness.'],
      economyAndInfra: ['Supply-chain diversification ("China+1" & semiconductors); Clean electricity exceeds 30% globally for first time; Inflation & sovereign debt pressures.'],
      conflictsAndMovements: ['COVID-19 pandemic (2020–22); Russia–Ukraine War (2022–); Gaza & Middle East crisis (2023–); Sudan conflict; COP climate accords.'],
      keyPersonalities: ['Katalin Karikó', 'Demis Hassabis (AlphaFold)', 'Volodymyr Zelenskyy', 'Sam Altman / Fei-Fei Li']
    },
    mediaIds: ['chandrayaan-3', 'jwst-deep-field'],
    sources: [CREDIBLE_SOURCES.isroMissions, CREDIBLE_SOURCES.nasaJWST, CREDIBLE_SOURCES.ipccProjection]
  }
];

/**
 * Broad Period Horizons covering every year between 10,000 BCE and 1749 CE
 * so users stepping across ANY 10-year interval get historically responsible,
 * non-fabricated archaeological/historical context.
 */
const BROAD_HORIZON_BANDS: BroadHorizonBand[] = [
  {
    start: -10000,
    end: -7001,
    eraLabel: 'Mesolithic Foraging & Post-Glacial Dawn',
    precisionLevel: 'millennium-horizon',
    precisionNote: 'Archaeological horizon spanning millennia; individual 10-year intervals cannot be isolated from surviving evidence.',
    mapEpochId: 'map-indus',
    india: CURATED_DECADES[0].india,
    world: CURATED_DECADES[0].world,
    mediaIds: ['bhimbetka-rock-art'],
    sources: [CREDIBLE_SOURCES.unescoBhimbetka]
  },
  {
    start: -7000,
    end: -3301,
    eraLabel: 'Neolithic Farming Villages (Mehrgarh Era)',
    precisionLevel: 'millennium-horizon',
    precisionNote: 'Broad Neolithic radiocarbon horizon (~7000–3300 BCE); dates reflect multi-century village strata.',
    mapEpochId: 'map-indus',
    india: CURATED_DECADES[1].india,
    world: CURATED_DECADES[1].world,
    mediaIds: ['mehrgarh-pottery', 'early-settlement-catalhoyuk'],
    sources: [CREDIBLE_SOURCES.asiHarappa]
  },
  {
    start: -3300,
    end: -2601,
    eraLabel: 'Early Harappan Regionalisation & Bronze Age Dawn',
    precisionLevel: 'century-horizon',
    precisionNote: 'Archaeological horizon (~3300–2600 BCE): Early Indus towns (Kot Diji, Kalibangan I) alongside Early Dynastic Egypt & Sumer.',
    mapEpochId: 'map-indus',
    india: {
      headline: 'Early Harappan Fortified Towns & Craft Networks',
      summary: 'Planned mud-brick towns emerge at Kot Diji, Kalibangan, Rakhigarhi, and Ravi-phase Harappa, standardizing wheel-thrown pottery and copper metallurgy ahead of the Mature urban boom.',
      politicsAndRulers: ['Regional chiefdoms or town councils inferred across Punjab, Sindh, and Haryana.'],
      scienceAndTech: ['Potter’s wheel, copper smelting, bullock-cart transport models, and early potters’ marks.'],
      cultureAndSociety: ['Horned-deity painted pottery motifs and regional bead industries.'],
      economyAndInfra: ['Inter-regional exchange of lapis lazuli, conch shell, and copper ores.'],
      conflictsAndMovements: ['Gradual demographic coalescence into Indus floodplains.'],
      keyPersonalities: ['Early Harappan proto-urban communities']
    },
    world: {
      headline: 'Invention of Cuneiform, Hieroglyphs & Unified Egypt',
      summary: 'Mesopotamian Uruk invents cuneiform writing (~3200 BCE) while Narmer unifies Upper and Lower Egypt (~3100 BCE) and Stonehenge begins in Britain.',
      politicsAndRulers: ['Early Dynastic Pharaohs (Narmer, Djer); Sumerian temple-cities (Uruk, Kish).'],
      scienceAndTech: ['Cuneiform script, Egyptian hieroglyphs, bronze alloying, and Nile calendar tracking.'],
      cultureAndSociety: ['Early ziggurat temples; Cycladic marble art; Yangshao painted pottery in China.'],
      economyAndInfra: ['State grain accounting on clay tablets; cedar trade from Lebanon to Egypt.'],
      conflictsAndMovements: ['Bronze-age urban consolidation across Tigris-Euphrates and Nile.'],
      keyPersonalities: ['Pharaoh Narmer (approximate c. 3100 BCE)', 'Early Uruk scribes']
    },
    mediaIds: ['mesopotamia-ur', 'harappa-seal'],
    sources: [CREDIBLE_SOURCES.asiHarappa, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    start: -2600,
    end: -1901,
    eraLabel: 'Mature Indus Valley & Old Kingdom / Sumerian Age',
    precisionLevel: 'century-horizon',
    precisionNote: 'Broad Bronze Age radiocarbon span (~2600–1900 BCE) when Mohenjo-daro, Harappa, Egypt’s Pyramids, and Mesopotamia flourished.',
    mapEpochId: 'map-indus',
    india: CURATED_DECADES[2].india,
    world: CURATED_DECADES[2].world,
    mediaIds: ['mohenjo-daro', 'dholavira', 'giza-pyramids'],
    sources: [CREDIBLE_SOURCES.asiHarappa, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    start: -1900,
    end: -601,
    eraLabel: 'Post-Harappan Transition & Vedic / Iron Age Horizon',
    precisionLevel: 'century-horizon',
    precisionNote: 'Spanning ~1900–600 BCE: Late Harappan shifts, Rigvedic-to-Upanishadic compositions, and early Iron Age settlements worldwide.',
    mapEpochId: 'map-indus',
    india: {
      headline: 'Late Harappan De-Urbanisation & Vedic Literary Heritage',
      summary:
        'Following monsoon aridification shifts around 1900 BCE, large Indus cities disperse eastward into rural Ganga-Yamuna and Gujarat settlements while oral Vedic hymns (Rigveda through Upanishads) and Painted Grey Ware Iron Age cultures take root.',
      politicsAndRulers: ['Tribal Jana polities (Bharatas, Purus, Kurus, Panchalas) transitioning toward territorial Janapadas.'],
      scienceAndTech: ['Early Indian iron smelting (c. 1200–1000 BCE), Sulba Sutra geometric altars, and phonetic grammar precursors.'],
      cultureAndSociety: ['Composition & oral preservation of Rigveda, Samaveda, Yajurveda, Atharvaveda & early Upanishads; Megalithic stone circles in South India.'],
      economyAndInfra: ['Shift from Harappan urban trade to pastoral-agrarian rice, barley, and iron tool economies.'],
      conflictsAndMovements: ['Cultural interaction across north, central, and peninsular India.'],
      keyPersonalities: ['Vedic philosopher-sages (Yajnavalkya, Gargi, Maitreyi — literary tradition)']
    },
    world: {
      headline: 'Shang & Zhou China, Code of Hammurabi, New Kingdom Egypt & Olmec',
      summary:
        'Babylon’s Hammurabi issues legal codes (~1750 BCE); Egypt’s New Kingdom (Hatshepsut, Tutankhamun, Ramesses II) thrives; Shang China inscribes oracle bones (~1250 BCE); Phoenicians spread the alphabet; Olmec civilization carves colossal heads in Mexico.',
      politicsAndRulers: ['Hammurabi; Pharaohs Hatshepsut & Ramesses II; Shang & Zhou Kings (China); Neo-Assyrian Empire.'],
      scienceAndTech: ['Phoenician alphabetic script, horse-drawn spoked chariots, Zhou iron casting, astronomical eclipse logs in Babylon & China.'],
      cultureAndSociety: ['Homer’s Iliad & Odyssey traditions, Book of Songs (Shijing), Olmec jade/basalt art, Kingdom of Kush in Nubia.'],
      economyAndInfra: ['Late Bronze Age Mediterranean tin-copper network followed by c. 1200 BCE collapse and Iron Age recovery.'],
      conflictsAndMovements: ['Battle of Kadesh (1274 BCE); Late Bronze Age Collapse (~1177 BCE); Rise of Neo-Assyrian empire.'],
      keyPersonalities: ['Hammurabi', 'Ramesses II', 'Wu Ding / Fu Hao (Shang China)', 'Homer (tradition)']
    },
    mediaIds: ['kali-manuscript-art', 'persia-persepolis'],
    sources: [CREDIBLE_SOURCES.nationalMuseumIndia, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    start: -600,
    end: -181,
    eraLabel: 'Mahajanapadas, Shramana Movements & Mauryan Empire',
    precisionLevel: 'century-horizon',
    precisionNote: 'Exact decade records exist mainly around Alexander’s invasion (326 BCE) & Ashoka’s reign (268–232 BCE); broader centuries follow literary/epigraphic consensus.',
    mapEpochId: 'map-maurya',
    india: CURATED_DECADES[4].india,
    world: CURATED_DECADES[4].world,
    mediaIds: ['ashoka-lion-capital', 'sanchi-stupa', 'parthenon-athens'],
    sources: [CREDIBLE_SOURCES.ashokaEdicts, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    start: -180,
    end: 319,
    eraLabel: 'Shunga, Satavahana, Kushana & Classical Sangam Era',
    precisionLevel: 'century-horizon',
    precisionNote: 'Spans c. 180 BCE–319 CE: Sangam Tamilakam, Satavahanas, Indo-Greeks, Kushanas (Kanishka), and Indo-Roman monsoon trade.',
    mapEpochId: 'map-maurya',
    india: {
      headline: 'Sangam Literature, Satavahana Guilds & Kushana Silk Road Bridge',
      summary:
        'Southern Sangam poets immortalize Tamil life in Puhar and Madurai while Chera ports like Muziris export black pepper to Rome; Satavahanas carve Karle/Amaravati stupas; Kushana Emperor Kanishka links northern India to Central Asia and Gandharan art.',
      politicsAndRulers: ['Pushyamitra Shunga; Kharavela of Kalinga; Gautamiputra Satakarni (Satavahanas); Kanishka I (Kushanas); Sangam Chera, Chola & Pandya rulers.'],
      scienceAndTech: ['Charaka Samhita & Sushruta Samhita medical traditions compiled; Nagarjuna’s early chemical/Madhyamaka texts; Monsoon wind trade navigation.'],
      cultureAndSociety: ['Gandhara & Mathura sculptural schools pioneer Buddha imagery; Sangam classics (Purananuru, Tirukkural era); Mahayana Buddhism spreads via Silk Road to China.'],
      economyAndInfra: ['Massive influx of Roman gold/silver coins into Kerala and Tamil Nadu in exchange for pepper, beryl, steel (wootz), and muslins.'],
      conflictsAndMovements: ['Shaka-Satavahana struggles; Shaka Era begins 78 CE (still India’s national civil calendar!).'],
      keyPersonalities: ['Emperor Kanishka', 'Gautamiputra Satakarni', 'Kharavela', 'Charaka', 'Nagarjuna']
    },
    world: {
      headline: 'Han Dynasty China, Roman Empire & Paper Invention (105 CE)',
      summary:
        'Han China opens the Silk Road and invents papermaking (Cai Lun, 105 CE) plus seismoscopes; Rome expands from Britain to Mesopotamia (Augustus, Pax Romana); Aksum, Parthia, and early Teotihuacan rise.',
      politicsAndRulers: ['Emperor Wu of Han; Augustus & Trajan (Rome); Parthian & Sasanian Persian Shahs; Kush & Aksum monarchs.'],
      scienceAndTech: ['Cai Lun’s papermaking (105 CE); Zhang Heng’s seismoscope (132 CE); Roman concrete domes (Pantheon) & aqueducts; Ptolemy’s astronomy.'],
      cultureAndSociety: ['Spread of Christianity across Roman Empire; Buddhism enters Han China along Silk Road corridors; Meroitic & Teotihuacan urban art.'],
      economyAndInfra: ['Trans-Eurasian Silk Road connects Chang’an, Takshashila, Ctesiphon, and Rome; Red Sea–Muziris pepper maritime link.'],
      conflictsAndMovements: ['Roman civil wars & Jewish-Roman wars; Fall of Han (220 CE) & Three Kingdoms era in China.'],
      keyPersonalities: ['Cai Lun', 'Augustus Caesar', 'Zhang Heng', 'Cleopatra (earlier 30s BCE)']
    },
    mediaIds: ['sanchi-stupa', 'great-wall-china'],
    sources: [CREDIBLE_SOURCES.nationalMuseumIndia, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    start: 320,
    end: 749,
    eraLabel: 'Classical Gupta, Harsha, Pallava & Chalukya Horizon',
    precisionLevel: 'century-horizon',
    precisionNote: 'Spans 320–749 CE: Gupta Golden Age, Harshavardhana (606–647), Pulakeshin II, and Pallava Mamallapuram.',
    mapEpochId: 'map-gupta',
    india: {
      headline: 'Gupta Renaissance, Harsha of Kannauj & Southern Chalukya-Pallava Splendor',
      summary:
        'From Gupta breakthroughs (Aryabhata, Brahmagupta defining zero arithmetic in 628 CE!) to Harshavardhana’s patronage at Kannauj and Nalanda, while Pulakeshin II (Badami) and Narasimhavarman I (Mamallapuram) shape Deccan and Tamil temple architecture.',
      politicsAndRulers: ['Samudragupta & Chandragupta II; Harshavardhana (606–647); Pulakeshin II (Chalukya); Mahendravarman & Narasimhavarman I (Pallava).'],
      scienceAndTech: ['Brahmagupta’s Brahmasphutasiddhanta (628 CE) formalizes zero and negative numbers!; Iron Pillar of Delhi; Ajanta & Ellora rock-cut engineering.'],
      cultureAndSociety: ['Kalidasa’s dramas; Nalanda Mahavihara draws Xuanzang & Yijing; Alvars and Nayanmars spark South Indian Bhakti poetry!'],
      economyAndInfra: ['Indian decimal numerals travel westward toward Persia and Baghdad; maritime contacts with Sriwijaya and Tang China.'],
      conflictsAndMovements: ['Defeat of Alchon Huns; Narmada clash between Harsha & Pulakeshin II; Arab arrival in Sindh (712 CE).'],
      keyPersonalities: ['Aryabhata', 'Brahmagupta', 'Harshavardhana', 'Pulakeshin II', 'Kalidasa']
    },
    world: {
      headline: 'Tang Dynasty China, Byzantine Empire, Islamic Golden Dawn & Classic Maya',
      summary:
        'Justinian builds Hagia Sophia in Constantinople; Tang Dynasty China thrives in poetry, woodblock printing, and cosmopolitan Chang’an; Islam rises in Arabia (7th c.) followed by Umayyad & Abbasid scholarship; Classic Maya cities (Palenque, Tikal) flourish.',
      politicsAndRulers: ['Emperor Justinian & Theodora (Byzantium); Tang Taizong & Empress Wu Zetian (China); Prophet Muhammad & Rashidun/Umayyad Caliphs; Pakal the Great (Maya Palenque).'],
      scienceAndTech: ['Early Tang woodblock printing & porcelain; Byzantine Greek fire; Mayan mathematical zero & Venus calendars.'],
      cultureAndSociety: ['Hagia Sophia (537 CE); Tang Golden Age poetry (Li Bai, Du Fu); Kufic Quranic calligraphy; Nara period in Japan.'],
      economyAndInfra: ['Grand Canal in China; Trans-Saharan camel trade; Silk Road at zenith under Tang stability.'],
      conflictsAndMovements: ['Fall of Western Rome (476); Arab conquests transform Mediterranean & Persia; Battle of Talas (751) just ahead.'],
      keyPersonalities: ['Emperor Justinian', 'Wu Zetian', 'Pakal the Great', 'Xuanzang']
    },
    mediaIds: ['nalanda-ruins', 'ajanta-caves', 'great-wall-china'],
    sources: [CREDIBLE_SOURCES.unescoNalanda, CREDIBLE_SOURCES.metIndia]
  },
  {
    start: 750,
    end: 1205,
    eraLabel: 'Tripartite Kannauj, Imperial Cholas & Medieval World Horizon',
    precisionLevel: 'century-horizon',
    precisionNote: 'Spans 750–1205 CE across Palas, Pratiharas, Rashtrakutas, Cholas, Hoysalas, and northern frontier transformations.',
    mapEpochId: 'map-chola',
    india: {
      headline: 'Ellora Kailasa, Chola Thalassocracy & Pala-Pratihara-Rashtrakuta Triangle',
      summary:
        'Rashtrakutas carve Ellora’s monolithic Kailasa temple; Palas patronize Vikramashila & bronze art in Bengal-Bihar; Cholas build Thanjavur & sail across Southeast Asia; Basavanna’s Virashaiva Vachana movement champions equality in Karnataka.',
      politicsAndRulers: ['Amoghavarsha I (Rashtrakuta); Dharmapala (Pala); Mihira Bhoja (Pratihara); Rajaraja & Rajendra Chola; Prithviraj Chauhan.'],
      scienceAndTech: ['Bhaskara II writes Siddhanta Shiromani & Lilavati (1150 CE — algebra & early calculus concepts!); Hoysala lathe-turned soapstone pillars.'],
      cultureAndSociety: ['Khajuraho & Konark antecedents; Jayadeva’s Gita Govinda; Basavanna & Akka Mahadevi’s Kannada Vachanas; Al-Biruni’s Tahqiq ma li’l-Hind (c. 1030).'],
      economyAndInfra: ['Vibrant South Indian temple economies and merchant guilds (Manigramam, Ayyavole); Indian mathematics translated into Arabic in Baghdad.'],
      conflictsAndMovements: ['Tripartite struggle for Kannauj; Ghaznavid & Ghurid invasions (Battles of Tarain 1191–92).'],
      keyPersonalities: ['Rajaraja Chola I', 'Bhaskara II', 'Basavanna', 'Prithviraj Chauhan', 'Amoghavarsha I']
    },
    world: {
      headline: 'Abbasid House of Wisdom, Song Innovation, Angkor Wat & Great Zimbabwe',
      summary:
        'Baghdad’s House of Wisdom synthesizes Indian numerals, Greek geometry, and Persian astronomy (Al-Khwarizmi); Song China pioneers compasses, gunpowder, and paper currency; Khmer Empire builds Angkor Wat; Great Zimbabwe rises in Southern Africa.',
      politicsAndRulers: ['Harun al-Rashid & Al-Ma’mun (Abbasid); Song Emperors; Suryavarman II (Khmer); Charlemagne (Europe); Mansa precursors in Ghana/Mali.'],
      scienceAndTech: ['Al-Khwarizmi’s Algebra (using Indian numerals!); Song magnetic compass, gunpowder & movable type; Ibn al-Haytham’s optics.'],
      cultureAndSociety: ['Angkor Wat (12th c.); Great Zimbabwe stone masonry; Notre-Dame de Paris begins; Heian literature in Japan.'],
      economyAndInfra: ['Song maritime porcelain exports; Trans-Saharan gold & salt caravans; Italian maritime republics (Venice, Genoa).'],
      conflictsAndMovements: ['Viking voyages to Iceland, Greenland & Vinland; Crusades in Levant; Rise of Genghis Khan looms by 1206.'],
      keyPersonalities: ['Al-Khwarizmi', 'Ibn Sina', 'Suryavarman II', 'Hildegard of Bingen']
    },
    mediaIds: ['brihadisvara-temple', 'great-zimbabwe'],
    sources: [CREDIBLE_SOURCES.unescoChola, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    start: 1206,
    end: 1525,
    eraLabel: 'Delhi Sultanate, Vijayanagara & Bhakti-Sufi Synthesis',
    precisionLevel: 'century-horizon',
    precisionNote: 'Spans 1206–1525 CE across Sultanate dynasties, Vijayanagara, Ahoms, Kakatiyas, Bahmanis, and regional Bhakti movements.',
    mapEpochId: 'map-mughal-maratha',
    india: {
      headline: 'Razia Sultan, Amir Khusrau, Vijayanagara Hampi & Bhakti Saints',
      summary:
        'From Razia Sultan (1236, Delhi’s sole female monarch) and Alauddin Khalji’s market controls (repelling Mongol invasions) to Vijayanagara’s southern brilliance under Krishnadevaraya, India weaves Persian, Sanskrit, and vernacular cultures through Kabir, Mirabai, Guru Nanak, and Sant Tukaram’s precursors.',
      politicsAndRulers: ['Iltutmish & Razia Sultan; Alauddin Khalji; Muhammad bin Tughluq; Rudrama Devi (Kakatiya!); Harihara, Bukka & Krishnadevaraya (Vijayanagara); Rana Kumbha (Mewar).'],
      scienceAndTech: ['Madhava of Sangamagrama (c. 1340–1425, Kerala School!) discovers trigonometric Taylor-like infinite series for π and sine — centuries before Newton/Leibniz!; Persian wheel & paper expansion.'],
      cultureAndSociety: ['Amir Khusrau enriches Hindustani sitar/tabla/qawwali roots; Konark Sun Temple (c. 1250); Kabir, Guru Nanak, Namdev, Chaitanya Mahaprabhu & Mirabai’s devotion.'],
      economyAndInfra: ['Thriving ports of Calicut, Cambay, Sonargaon & Vijayanagara’s diamond-spice markets visited by Ibn Battuta and Marco Polo.'],
      conflictsAndMovements: ['Repulse of Chagatai Mongol raids; Timur’s sack of Delhi (1398); Deccan Sultanates emerge post-Bahmani; Vasco da Gama arrives 1498.'],
      keyPersonalities: ['Krishnadevaraya', 'Razia Sultan', 'Madhava of Sangamagrama', 'Amir Khusrau', 'Kabir', 'Rudrama Devi']
    },
    world: {
      headline: 'Mongol Pax, Mansa Musa’s Mali, Ming Treasure Fleets & Renaissance',
      summary:
        'Mongol Empire links Eurasia from Beijing to Poland; Mansa Musa’s Mali turns Timbuktu into a center of learning; Black Death reshapes Europe/Middle East (1347–51); Ming Admiral Zheng He sails giant fleets to Calicut (1405–33); Gutenberg printing & Machu Picchu rise.',
      politicsAndRulers: ['Genghis & Kublai Khan; Mansa Musa (Mali Empire); Zheng He & Yongle Emperor (Ming); Pachacuti (Inca); Mehmed II (Ottomans); Medici (Florence).'],
      scienceAndTech: ['Gutenberg movable-type metal printing (~1450); Zheng He’s giant magnetic-compass treasure junks; Brunelleschi’s Florence Dome.'],
      cultureAndSociety: ['Timbuktu Sankore University; Ibn Khaldun’s Muqaddimah (history/sociology); Inca quipu record-keeping & Machu Picchu; Renaissance humanism.'],
      economyAndInfra: ['Malacca, Calicut, Cairo & Venice link Eurasian luxury trade prior to 1492/1498 oceanic shifts.'],
      conflictsAndMovements: ['Black Death (1347–51); Hundred Years’ War; Fall of Constantinople (1453); Spanish conquest precursors.'],
      keyPersonalities: ['Mansa Musa', 'Zheng He', 'Ibn Khaldun', 'Johannes Gutenberg', 'Pachacuti']
    },
    mediaIds: ['hampi-vittala', 'machu-picchu', 'gutenberg-bible'],
    sources: [CREDIBLE_SOURCES.unescoHampi, CREDIBLE_SOURCES.britishMuseum]
  },
  {
    start: 1526,
    end: 1749,
    eraLabel: 'Mughal Empire, Sikh Gurus & Maratha Expansion',
    precisionLevel: 'century-horizon',
    precisionNote: 'Spans 1526–1749 CE across early modern India: Babur to Akbar to Shah Jahan, the Ten Sikh Gurus, Shivaji Maharaj, and early European trading factories.',
    mapEpochId: 'map-mughal-maratha',
    india: {
      headline: 'Mughal Architecture, Khalsa (1699), Maratha Confederacy & Global Textile Boom',
      summary:
        'Spanning Panipat (1526), Akbar’s pluralistic governance, Shah Jahan’s Taj Mahal, Guru Gobind Singh Ji’s founding of the Khalsa (1699), Shivaji’s Maratha Swarajya (1674), and Sawai Jai Singh’s Jantar Mantar observatories, early modern India stood as one of Earth’s greatest manufacturing hubs.',
      politicsAndRulers: ['Babur, Akbar, Jahangir, Shah Jahan, Aurangzeb; Chhatrapati Shivaji Maharaj, Tarabai & Bajirao I; Guru Hargobind to Guru Gobind Singh Ji; Sawai Jai Singh II.'],
      scienceAndTech: ['Sawai Jai Singh’s Jantar Mantar masonry observatories (Delhi/Jaipur, 1720s–30s); Mughal seamless celestial globes; Damascus-crucible Wootz steel.'],
      cultureAndSociety: ['Taj Mahal, Red Fort, Harmandir Sahib; Guru Granth Sahib Ji finalized (1708); Tulsidas, Sant Tukaram, Waris Shah & Bulleh Shah.'],
      economyAndInfra: ['Surat, Dhaka, Masulipatnam & Calcutta trade links supply world textiles, indigo, saltpeter, and spices for New World silver.'],
      conflictsAndMovements: ['Battles of Panipat & Haldighati; Maratha-Mughal 27-year Deccan war; Nadir Shah’s sack of Delhi (1739); Early European factory rivalries.'],
      keyPersonalities: ['Emperor Akbar', 'Chhatrapati Shivaji Maharaj', 'Guru Gobind Singh Ji', 'Sawai Jai Singh II', 'Bajirao I']
    },
    world: {
      headline: 'Scientific Revolution, Tokugawa Peace, Enlightenment & Safavid/Ottoman Era',
      summary:
        'Copernicus, Galileo, Kepler, and Newton transform physics and astronomy; Tokugawa Japan fosters urban peace and woodblock art; Qing China expands under Kangxi & Qianlong; European coffeehouses debate Enlightenment philosophy while Atlantic slave-plantation empires expand.',
      politicsAndRulers: ['Tokugawa Shoguns; Qing Emperors Kangxi/Qianlong; Queen Elizabeth I; Louis XIV; Peter the Great; Nader Shah.'],
      scienceAndTech: ['Newton’s Principia (1687 calculus & gravity); Leeuwenhoek microscope; Newcomen steam pump (1712); Harrison’s marine chronometer beginnings.'],
      cultureAndSociety: ['Shakespeare, Molière, Bashō, Rembrandt, Bach; Enlightenment salons in Paris, London, and Edinburgh.'],
      economyAndInfra: ['Joint-stock companies (EIC, VOC); Global triangle of silver, sugar, textiles, and tea.'],
      conflictsAndMovements: ['Thirty Years’ War (1618–48); English Civil War & 1688 Bill of Rights; War of Spanish Succession.'],
      keyPersonalities: ['Isaac Newton', 'Galileo Galilei', 'Kangxi Emperor', 'Johann Sebastian Bach']
    },
    mediaIds: ['taj-mahal', 'raigad-fort', 'harmandir-sahib'],
    sources: [CREDIBLE_SOURCES.unescoTaj, CREDIBLE_SOURCES.metIndia]
  }
];

export function getDecadeSnapshot(rawYear: number): DecadeRecord {
  const decadeStart = snapToDecade(rawYear);

  // 1. Check future projections (>= 2030 or 2026+ future horizon)
  if (decadeStart >= 2030) {
    const matchedFuture =
      FUTURE_PERIODS.find((fp) => decadeStart >= fp.decadeStart && decadeStart <= fp.decadeEnd) ||
      FUTURE_PERIODS[FUTURE_PERIODS.length - 1];

    return {
      decadeStart,
      title: `${formatDecadeRange(decadeStart)} — ${matchedFuture.headline}`,
      eraLabel: `Future Projection (${matchedFuture.label} Horizon)`,
      precisionLevel: 'future-projection',
      precisionNote:
        'Future scenarios are NOT established facts. Items inside this horizon are projections, plausible scenarios, or speculative possibilities based on current demographic, technological, and climate trajectories.',
      mapEpochId: 'map-republic-modern',
      india: {
        headline: `Future India Scenario (${matchedFuture.label})`,
        summary: matchedFuture.indiaSummary,
        politicsAndRulers: ['No specific future leaders or elections are invented; governance pathways remain open to democratic choice.'],
        scienceAndTech: matchedFuture.indiaDevelopments.map((d) => `[${d.confidence}] ${d.title}: ${d.description}`),
        cultureAndSociety: [matchedFuture.societyAndLifestyle],
        economyAndInfra: matchedFuture.opportunities,
        conflictsAndMovements: matchedFuture.challenges,
        keyPersonalities: ['Shaped by future scientists, citizens, educators & communities']
      },
      world: {
        headline: `Future World Scenario (${matchedFuture.label})`,
        summary: matchedFuture.worldSummary,
        politicsAndRulers: ['Global outcomes depend on multilateral climate, AI-governance, and peaceful space treaties.'],
        scienceAndTech: matchedFuture.worldDevelopments.map((d) => `[${d.confidence}] ${d.title}: ${d.description}`),
        cultureAndSociety: [matchedFuture.techOutlook],
        economyAndInfra: [matchedFuture.environmentOutlook],
        conflictsAndMovements: matchedFuture.challenges,
        keyPersonalities: ['Future planetary generations']
      },
      mediaIds: [matchedFuture.mediaId],
      sources: matchedFuture.sources
    };
  }

  // 2. Exact match in CURATED_DECADES
  const exact = CURATED_DECADES.find((d) => d.decadeStart === decadeStart);
  if (exact) {
    return {
      ...exact,
      mapEpochId: exact.mapEpochId || inferMapEpochId(exact.decadeStart),
      precisionNote:
        exact.precisionNote ||
        `Historically documented decade (${formatDecadeRange(
          exact.decadeStart
        )}): primary archival records, chronicles, and verified dates support decade-level accuracy.`
    };
  }

  // 3. Broad historical/archaeological horizon match
  const band = BROAD_HORIZON_BANDS.find((b) => decadeStart >= b.start && decadeStart <= b.end);
  if (band) {
    return {
      decadeStart,
      title: `${formatDecadeRange(decadeStart)} — ${band.eraLabel}`,
      eraLabel: band.eraLabel,
      precisionLevel: band.precisionLevel,
      precisionNote: band.precisionNote,
      mapEpochId: band.mapEpochId,
      india: band.india,
      world: band.world,
      mediaIds: band.mediaIds,
      sources: band.sources
    };
  }

  // Fallback to nearest curated decade
  return CURATED_DECADES[CURATED_DECADES.length - 1];
}

export const QUICK_JUMP_DECADES: { decadeStart: number; label: string; tag: string }[] = [
  { decadeStart: -10000, label: 'c. 10,000 BCE', tag: 'Bhimbetka Dawn' },
  { decadeStart: -2500, label: 'c. 2500 BCE', tag: 'Indus Cities & Giza' },
  { decadeStart: -560, label: 'c. 560 BCE', tag: 'Buddha & Mahavira' },
  { decadeStart: -260, label: '260 BCE', tag: 'Ashoka Edicts' },
  { decadeStart: 490, label: '490s CE', tag: 'Aryabhata & Nalanda' },
  { decadeStart: 1010, label: '1010s CE', tag: 'Chola & Song' },
  { decadeStart: 1490, label: '1490s CE', tag: 'Guru Nanak & 1498' },
  { decadeStart: 1670, label: '1670s CE', tag: 'Shivaji Coronation' },
  { decadeStart: 1750, label: '1750s CE', tag: 'Plassey 1757' },
  { decadeStart: 1850, label: '1850s CE', tag: 'Revolt of 1857' },
  { decadeStart: 1930, label: '1930s CE', tag: 'Dandi & Raman' },
  { decadeStart: 1940, label: '1940s CE', tag: '1947 Freedom & UN' },
  { decadeStart: 1960, label: '1960s CE', tag: 'ISRO & Apollo 11' },
  { decadeStart: 1990, label: '1990s CE', tag: '1991 Reforms & Web' },
  { decadeStart: 2020, label: '2020s CE', tag: 'Chandrayaan-3 & AI' },
  { decadeStart: 2050, label: '2050s CE', tag: 'Future Horizon' },
  { decadeStart: 2200, label: '2200s CE', tag: 'Deep Future' }
];
