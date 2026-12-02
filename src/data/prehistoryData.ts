import type { PrehistoryStage, PrehistoricIndiaSite } from '../types/timeshift';
import { CREDIBLE_SOURCES } from './sourcesData';

export const PREHISTORY_STAGES: PrehistoryStage[] = [
  {
    id: 'stage-big-bang',
    order: 1,
    title: 'The Early Universe & Big Bang',
    approxDate: 'c. 13.8 Billion Years Ago (approximate cosmological estimate)',
    yearsAgoNumeric: 13800000000,
    whatHappened:
      'Space, time, energy, and fundamental matter expanded rapidly from an extremely hot, dense initial state, cooling over hundreds of thousands of years until light could travel freely.',
    scientificExplanation:
      'Observations of cosmic expansion, primordial element abundances (hydrogen and helium), and the Cosmic Microwave Background (CMB) — mapped in high detail by COBE, WMAP, and ESA Planck — confirm an expanding universe ~13.79 ± 0.02 billion years old.',
    whyItMattered:
      'Set the physical constants, forces, and primordial hydrogen-helium inventory from which every star, galaxy, and carbon-based organism would eventually emerge.',
    badge: 'Scientific consensus',
    mediaId: 'big-bang-cmb',
    sources: [CREDIBLE_SOURCES.nasaBigBang]
  },
  {
    id: 'stage-galaxies-stars',
    order: 2,
    title: 'Formation of First Stars & Galaxies',
    approxDate: 'c. 13.6–13.0 Billion Years Ago (approximate)',
    yearsAgoNumeric: 13400000000,
    whatHappened:
      'Gravity drew pockets of hydrogen and dark matter together to ignite Population III stars and assemble the earliest protogalaxies.',
    scientificExplanation:
      'Deep-infrared surveys by the James Webb Space Telescope (JWST) detect galaxies already glowing within 300–500 million years after the Big Bang. Massive early stars forged heavier elements (carbon, oxygen, silicon, iron) via nuclear fusion and dispersed them in supernovae.',
    whyItMattered:
      'Without stellar nucleosynthesis and supernova seeding, rocky planets like Earth and biochemical elements like carbon and iron could not exist.',
    badge: 'Scientific consensus',
    mediaId: 'jwst-deep-field',
    sources: [CREDIBLE_SOURCES.nasaJWST]
  },
  {
    id: 'stage-solar-system',
    order: 3,
    title: 'Formation of the Solar System',
    approxDate: 'c. 4.6 Billion Years Ago (approximate)',
    yearsAgoNumeric: 4600000000,
    whatHappened:
      'A rotating molecular cloud collapsed into a spinning protoplanetary disk, igniting our Sun at the center while dust grains accreted into planetesimals.',
    scientificExplanation:
      'Radiometric dating of calcium-aluminum-rich inclusions (CAIs) in primitive chondrite meteorites constrains the birth of the Solar System to ~4.567 billion years ago; millimeter observations of young disks like HL Tauri confirm this accretion architecture.',
    whyItMattered:
      'Established Earth’s orbital habitable zone where liquid surface water could remain stable for billions of years.',
    badge: 'Scientific consensus',
    mediaId: 'solar-system-proto',
    sources: [CREDIBLE_SOURCES.nasaBigBang, CREDIBLE_SOURCES.usgsEarthAge]
  },
  {
    id: 'stage-earth-formation',
    order: 4,
    title: 'Formation of Earth & The Moon',
    approxDate: 'c. 4.54 Billion Years Ago (approximate)',
    yearsAgoNumeric: 4540000000,
    whatHappened:
      'Proto-Earth coalesced amid intense asteroid bombardment, endured a giant impact that likely formed the Moon, cooled a solid crust, and condensed vast oceans.',
    scientificExplanation:
      'Lead-isotope geochronology on ancient meteorites and terrestrial zircons (Jack Hills, ~4.4 Byr) establishes Earth’s formation around 4.54 ± 0.05 billion years ago. Early outgassing and icy impacts supplied Earth’s oceans.',
    whyItMattered:
      'The Moon stabilized Earth’s axial tilt and drove ocean tides, helping create temperate seasonal cycles favorable to chemistry and life.',
    indiaConnection:
      'India’s oldest continental cratons (Singhbhum and Dharwar) preserve geological roots dating back ~3.5–3.2 billion years, among Earth’s earliest preserved crusts.',
    badge: 'Scientific consensus',
    mediaId: 'earth-blue-marble',
    sources: [CREDIBLE_SOURCES.usgsEarthAge]
  },
  {
    id: 'stage-early-life',
    order: 5,
    title: 'Origins of Early Life & Oxygenation',
    approxDate: 'c. 3.8–2.4 Billion Years Ago (approximate)',
    yearsAgoNumeric: 3700000000,
    whatHappened:
      'Single-celled anaerobic microbes arose in primordial waters; later, photosynthetic cyanobacteria formed layered stromatolites and triggered the Great Oxidation Event.',
    scientificExplanation:
      'Carbon-isotope signatures and microbial mats (stromatolites up to ~3.5 billion years old) record early prokaryotic metabolism. Oxygen released by cyanobacteria gradually transformed Earth’s atmosphere and formed the protective ozone layer.',
    whyItMattered:
      'Invented biological inheritance, photosynthesis, and an oxygen-rich atmosphere capable of powering energetic multicellular organisms.',
    indiaConnection:
      'Ancient Proterozoic stromatolite beds preserved in Rajasthan (Jhamarkotra) and Vindhyan rocks record early microbial reefs on the Indian shield.',
    badge: 'Archaeologically supported',
    mediaId: 'stromatolites',
    sources: [CREDIBLE_SOURCES.smithsonianHumanOrigins]
  },
  {
    id: 'stage-complex-organisms',
    order: 6,
    title: 'Evolution of Complex Multicellular Life',
    approxDate: 'c. 600–520 Million Years Ago (approximate)',
    yearsAgoNumeric: 541000000,
    whatHappened:
      'Soft-bodied Ediacaran fauna gave way to the Cambrian Explosion, rapidly diversifying shells, eyes, segmented bodies, and marine ecosystems.',
    scientificExplanation:
      'Eukaryotic cells combined energy-rich mitochondria with genetic regulation (Hox genes), enabling specialized tissues and complex predator-prey food webs preserved in Lagerstätten fossil beds like the Burgess Shale.',
    whyItMattered:
      'Laid down almost every major modern animal body plan, including early chordates — the distant ancestors of vertebrates.',
    badge: 'Scientific consensus',
    mediaId: 'trilobite-fossil',
    sources: [CREDIBLE_SOURCES.nhmDinosaurs]
  },
  {
    id: 'stage-dinosaurs',
    order: 7,
    title: 'Age of Dinosaurs & Gondwanan India',
    approxDate: 'c. 252–66 Million Years Ago (Mesozoic Era)',
    yearsAgoNumeric: 150000000,
    whatHappened:
      'Dinosaurs dominated terrestrial ecosystems across the breakup of supercontinent Pangaea until the Chicxulub asteroid impact and massive volcanism ended non-avian dinosaurs 66 million years ago.',
    scientificExplanation:
      'Radiometric and iridium-layer stratigraphy pinpoint the Cretaceous–Paleogene (K–Pg) extinction at ~66 Ma. In India, vast Deccan Traps flood basalts erupted concurrently as the Indian plate rafted northward across the Tethys Ocean.',
    whyItMattered:
      'India preserves rich dinosaur nesting grounds (such as Balasinor in Gujarat and Pisdura in Maharashtra), and the K–Pg extinction opened ecological space for mammals to radiate.',
    indiaConnection:
      'Rajasaurus narmadensis (Narmada valley) and massive titanosaur nesting sites in Gujarat-Madhya Pradesh document India’s Mesozoic fauna before India collided with Eurasia.',
    badge: 'Scientific consensus',
    mediaId: 'dinosaur-fossil',
    sources: [CREDIBLE_SOURCES.nhmDinosaurs]
  },
  {
    id: 'stage-mammals',
    order: 8,
    title: 'Evolution & Radiation of Mammals',
    approxDate: 'c. 66–15 Million Years Ago (approximate)',
    yearsAgoNumeric: 50000000,
    whatHappened:
      'Small nocturnal mammals rapidly diversified into primates, whales, ungulates, and carnivores across forests and newly emerging grasslands.',
    scientificExplanation:
      'Placental and marsupial lineages adapted warm-bloodedness, larger neocortex-to-body ratios, and specialized dentition as shifting continents altered global monsoon and climate regimes.',
    whyItMattered:
      'Produced early primates with forward-facing binocular vision, grasping hands, and expanded social brains.',
    indiaConnection:
      'Around ~50 million years ago, the Indian plate collided with Eurasia, uplifting the Himalayas and creating South Asia’s monsoon climate system. Kutch Eocene fossils even preserve early whale ancestors (Indohyus / Pakicetus).',
    badge: 'Scientific consensus',
    mediaId: 'mammal-fossil',
    sources: [CREDIBLE_SOURCES.smithsonianHumanOrigins]
  },
  {
    id: 'stage-early-hominins',
    order: 9,
    title: 'Early Hominins & Bipedalism',
    approxDate: 'c. 7–1.5 Million Years Ago (approximate)',
    yearsAgoNumeric: 3200000,
    whatHappened:
      'Hominins in Africa evolved upright bipedal walking (e.g. Australopithecus afarensis, "Lucy", ~3.2 Ma), followed by Homo habilis and Homo erectus crafting stone tools and mastering fire.',
    scientificExplanation:
      'Fossil pelvis, femur, and footprint tracks (Laetoli) alongside Oldowan and Acheulean hand-axe tool industries reveal evolutionary trade-offs between locomotion, manual dexterity, and brain expansion.',
    whyItMattered:
      'Freeing the hands enabled systematic toolmaking, food transport, and cooperative foraging.',
    indiaConnection:
      'Excavations at Attirampakkam (Tamil Nadu) and the Narmada Valley (Hathnora hominin calvaria, Middle Pleistocene) demonstrate archaic hominin presence in South Asia well before anatomically modern humans.',
    badge: 'Archaeologically supported',
    mediaId: 'lucy-hominin',
    sources: [CREDIBLE_SOURCES.smithsonianHumanOrigins]
  },
  {
    id: 'stage-homo-sapiens',
    order: 10,
    title: 'Emergence of Homo sapiens',
    approxDate: 'c. 300,000 Years Ago (approximate)',
    yearsAgoNumeric: 300000,
    whatHappened:
      'Anatomically modern Homo sapiens emerged across a pan-African evolutionary network, later developing complex symbolic language, ochre pigments, finely retouched microliths, and cumulative culture.',
    scientificExplanation:
      'Fossils at Jebel Irhoud (Morocco, thermoluminescence-dated ~315 ± 34 kya) and Omo Kibish alongside genomic clocks confirm African origins with later subtle admixture with archaic groups like Neanderthals and Denisovans.',
    whyItMattered:
      'Gave rise to symbolic thought, abstract art, storytelling, and intergenerational knowledge transmission.',
    badge: 'Scientific consensus',
    mediaId: 'homo-sapiens-skull',
    sources: [CREDIBLE_SOURCES.smithsonianHumanOrigins]
  },
  {
    id: 'stage-migration',
    order: 11,
    title: 'Global Human Dispersal & Indian Crossroad',
    approxDate: 'c. 70,000–45,000 Years Ago (range under scholarly debate)',
    yearsAgoNumeric: 65000,
    whatHappened:
      'Modern human populations dispersed out of Africa along southern coastal and northern corridors across Asia, Sahul (Australia), Europe, and eventually the Americas.',
    scientificExplanation:
      'Mitochondrial DNA, Y-chromosome lineages, and stone-tool stratigraphy indicate major expansion waves ~60–50 kya, while archaeologists actively debate whether earlier Homo sapiens pulses reached South Asia and Arabia prior to 74 kya (Toba super-eruption layers at Jwalapuram).',
    whyItMattered:
      'South Asia became one of the earliest and richest demographic crossroads outside Africa, carrying deep ancient genetic lineages still reflected in modern Indian populations.',
    indiaConnection:
      'Sites like Jwalapuram (Andhra Pradesh) and Patne (Maharashtra, engraved ostrich eggshell beads c. 25,000 BCE) mark South Asia’s pivotal place in global dispersal.',
    badge: 'Scholarly debate',
    mediaId: 'bhimbetka-rock-art',
    sources: [CREDIBLE_SOURCES.smithsonianHumanOrigins, CREDIBLE_SOURCES.unescoBhimbetka]
  },
  {
    id: 'stage-settlements',
    order: 12,
    title: 'Early Semi-Sedentary Settlements & Rock Art',
    approxDate: 'c. 12,000–8,000 BCE (approximate Mesolithic transition)',
    yearsAgoNumeric: 12000,
    whatHappened:
      'As the Last Glacial Maximum ended and Holocene monsoons stabilized, foraging communities built seasonal camps near river valleys and caves, creating vivid rock art and microlithic tools.',
    scientificExplanation:
      'Warmer Holocene climates expanded wild grasses and riverine resources across the Fertile Crescent, East Asia, and the Ganga-Vindhya basins, encouraging longer seasonal stays.',
    whyItMattered:
      'Fostered shared ritual spaces, geometric tool standardization, and intensified botanical observation that preceded farming.',
    indiaConnection:
      'Bhimbetka (Madhya Pradesh) and Lahuradewa / Sarai Nahar Rai / Damdama in the Ganga plain preserve vivid Mesolithic rock paintings and early sedentary burials.',
    badge: 'Approximate date',
    mediaId: 'bhimbetka-rock-art',
    sources: [CREDIBLE_SOURCES.unescoBhimbetka]
  },
  {
    id: 'stage-agriculture',
    order: 13,
    title: 'Early Agricultural & Pastoral Communities',
    approxDate: 'c. 10,000–6,000 BCE (independent centres worldwide)',
    yearsAgoNumeric: 9000,
    whatHappened:
      'Human societies independently domesticated wheat, barley, rice, millets, pulses, cattle, sheep, and goats, constructing mud-brick granaries and ceramic vessels.',
    scientificExplanation:
      'Archaeobotanical charred seeds and zooarchaeological bone measurements show multi-regional domestication across West Asia, China (Yangtze/Yellow River), Mesoamerica, and the Indian subcontinent (Mehrgarh in Balochistan & early rice landscapes in the middle Ganga basin).',
    whyItMattered:
      'Agricultural food surpluses enabled rising population densities, craft specialization, trade networks, and ultimately the world’s first cities.',
    indiaConnection:
      'At Mehrgarh (c. 7000 BCE, NW Indian subcontinent), villagers cultivated barley and wheat, tended humped zebu cattle, built mud-brick compartmented granaries, and crafted early beadwork.',
    badge: 'Archaeologically supported',
    mediaId: 'mehrgarh-pottery',
    sources: [CREDIBLE_SOURCES.asiHarappa, CREDIBLE_SOURCES.unescoBhimbetka]
  }
];

export const PREHISTORIC_INDIA_SITES: PrehistoricIndiaSite[] = [
  {
    id: 'site-attirampakkam',
    name: 'Attirampakkam (Kortallayar Basin)',
    region: 'Tamil Nadu, Southern India',
    approxDateRange: 'c. 1.5 Million – 385,000 Years Ago (multi-layer luminescence/cosmogenic estimates)',
    significance:
      'One of South Asia’s most meticulously excavated Lower-to-Middle Paleolithic sequences, demonstrating prolonged early hominin toolmaking across ancient river terraces.',
    archaeologicalEvidence:
      'Thousands of Acheulean quartzite hand-axes and cleavers, later transitioning into Middle Paleolithic Levallois flake technology reported in peer-reviewed studies (2011, 2018).',
    datingNote: 'Dated via cosmogenic nuclide (26Al/10Be) and post-IR IRSL luminescence methods; exact hominin species remains unassigned without skeletal fossils.',
    badge: 'Archaeologically supported',
    sources: [CREDIBLE_SOURCES.smithsonianHumanOrigins]
  },
  {
    id: 'site-hathnora',
    name: 'Hathnora (Narmada Hominin Fossil)',
    region: 'Sehore District, Madhya Pradesh',
    approxDateRange: 'c. 500,000 – 200,000 Years Ago (Middle Pleistocene, approximate)',
    significance:
      'Discovered in 1982 by Dr. Arun Sonakia (Geological Survey of India), Hathnora yielded the only well-preserved pre-modern archaic hominin cranial fossil found in India.',
    archaeologicalEvidence:
      'Fossilized partial cranium (calvaria) and clavicle associated with Late Acheulean stone implements in Narmada alluvial gravels.',
    datingNote: 'Taxonomic classification (evolved Homo erectus vs archaic Homo sapiens) remains a subject of active paleoanthropological scholarly debate.',
    badge: 'Scholarly debate',
    sources: [CREDIBLE_SOURCES.smithsonianHumanOrigins]
  },
  {
    id: 'site-bhimbetka',
    name: 'Rock Shelters of Bhimbetka',
    region: 'Raisen District, Madhya Pradesh (Vindhya Range)',
    approxDateRange: 'c. 30,000 BCE – 1000 CE (Mesolithic peak c. 10,000–4,000 BCE, approximate)',
    significance:
      'A UNESCO World Heritage landscape of over 700 sandstone rock shelters documenting prehistoric Indian hunting, communal dancing, wild fauna, and early pastoral transitions.',
    archaeologicalEvidence:
      'Stratified Acheulean to Mesolithic microliths alongside multi-layered natural hematite (red ochre) and lime paintings, plus Auditorium Cave cupules.',
    datingNote: 'Radiocarbon dating on rock pigment directly is limited; chronological phases are reconstructed via superposition of painting styles and excavated trench floors.',
    badge: 'Approximate date',
    mediaId: 'bhimbetka-rock-art',
    sources: [CREDIBLE_SOURCES.unescoBhimbetka]
  },
  {
    id: 'site-mehrgarh',
    name: 'Mehrgarh Neolithic Settlement',
    region: 'Kacchi Plain, Balochistan (Northwestern Indian Subcontinent)',
    approxDateRange: 'c. 7000 – 2500 BCE (Neolithic to Chalcolithic)',
    significance:
      'Crucial precursor to the Indus Valley Civilisation, revealing how semi-nomadic herders transitioned into permanent mud-brick farming towns.',
    archaeologicalEvidence:
      'Aceramic Neolithic levels (Period I) with six-row barley, domesticated zebu cattle (Bos indicus), flint drills, lapis lazuli beads, and even the earliest known evidence of proto-dentistry drilling on human molars.',
    datingNote: 'Radiocarbon dates span c. 7000–5500 BCE for earliest levels, though scholars continue refining calibrated radiocarbon curves for South Asian Neolithic beginnings.',
    badge: 'Archaeologically supported',
    mediaId: 'mehrgarh-pottery',
    sources: [CREDIBLE_SOURCES.asiHarappa]
  }
];
