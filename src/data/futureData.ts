import type { FuturePeriod } from '../types/timeshift';
import { CREDIBLE_SOURCES } from './sourcesData';

export const FUTURE_PERIODS: FuturePeriod[] = [
  {
    id: 'future-2026-2030',
    decadeStart: 2020,
    decadeEnd: 2030,
    label: '2026–2030',
    headline: 'The AI, Clean Grid & Orbital Inflection Window',
    indiaSummary:
      'India scales multilingual AI across digital public infrastructure, expands 500 GW-scale non-fossil electricity capacity targets, deepens domestic semiconductor fabrication, and advances Gaganyaan uncrewed/crewed flight milestones.',
    worldSummary:
      'Global grids wrestle with surging AI data-center power demand alongside plummeting battery and solar costs; NASA Artemis and international partners establish sustained lunar orbital/surface precursors.',
    techOutlook:
      'Domain-specific multimodal AI assistants, sovereign compute clusters, early solid-state EV batteries, and mRNA/CRISPR therapeutic approvals.',
    societyAndLifestyle:
      'Hybrid AI-assisted white-collar workflows, localized vocational upskilling, and rapid UPI-style cross-border instant payments.',
    environmentOutlook:
      'Critical emission-peaking decade determining whether global warming pathways stay closer to 1.5–2.0°C or overshoot earlier.',
    challenges: [
      'Job displacement anxiety & AI misinformation outpacing regulation.',
      'Urban heatwaves and erratic monsoon extremes stressing water tables.'
    ],
    opportunities: [
      'Multilingual AI tutors and rural telemedicine unlocking services in 22+ Indian languages.',
      'Grid-scale solar + storage making clean power cheaper than legacy coal.'
    ],
    indiaDevelopments: [
      {
        domain: 'AI & Digital Governance',
        title: 'Bhasha-Inclusive Digital Public AI Stack',
        description:
          'Public-private AI models integrated with UPI, ONDC, and e-governance portals could allow farmers, MSMEs, and students to access legal, agronomic, and medical guidance by voice in regional languages.',
        confidence: 'Evidence-based projection',
        assumptions: 'Assumes continued IndiaAI compute subsidies, open datasets, and affordable 5G/smartphone penetration.',
        alternativeOutcome: 'Fragmented paywalled AI ecosystems or digital literacy gaps could slow rural adoption.'
      },
      {
        domain: 'Space Exploration',
        title: 'Gaganyaan & Bharatiya Antariksh Station First Modules',
        description:
          'ISRO targets uncrewed orbital tests leading into India’s maiden indigenous human spaceflight mission and initial planning for a modular orbital station.',
        confidence: 'Evidence-based projection',
        assumptions: 'Depends on human-rated LVM3 certification, life-support test validation, and sustained budgetary support.',
        alternativeOutcome: 'Safety-driven schedule slips could shift crewed launch dates into the early 2030s.'
      },
      {
        domain: 'Energy & Water',
        title: 'Solar-Agrivoltaic Parks & Micro-Irrigation Expansion',
        description:
          'Rapid expansion of solar parks, green hydrogen hubs, and sensor-assisted drip irrigation across semi-arid states.',
        confidence: 'Plausible scenario',
        assumptions: 'Requires transmission corridor upgrades and discom financial reform.',
        alternativeOutcome: 'Grid bottlenecks or high capital costs could prolong coal baseload dependence.'
      }
    ],
    worldDevelopments: [
      {
        domain: 'AI & Computing',
        title: 'Agentic Scientific Copilots in Materials & Biotech',
        description:
          'AI systems accelerate protein design, battery electrolyte discovery, and climate modeling across global research consortia.',
        confidence: 'Evidence-based projection',
        assumptions: 'Continued transformer/reasoning efficiency improvements and open scientific benchmarks.',
        alternativeOutcome: 'Compute energy constraints or regulatory lock-ins may throttle frontier deployment.'
      },
      {
        domain: 'Space & Ocean',
        title: 'Cislunar Return & Deep-Ocean Autonomous Mapping',
        description:
          'International and commercial lunar landers map polar water ice while autonomous submersibles complete high-resolution seabed topography.',
        confidence: 'Evidence-based projection',
        assumptions: 'Sustained multilateral aerospace budgets and international launch reliability.',
        alternativeOutcome: 'Geopolitical fragmentation could split space infrastructure into rival standards.'
      }
    ],
    mediaId: 'future-2030',
    sources: [CREDIBLE_SOURCES.nitiAayog, CREDIBLE_SOURCES.ipccProjection, CREDIBLE_SOURCES.isroMissions]
  },
  {
    id: 'future-2030-2040',
    decadeStart: 2030,
    decadeEnd: 2039,
    label: '2030–2040',
    headline: 'Autonomous Robotics, Lunar Outposts & Climate Adaptation Cities',
    indiaSummary:
      'India could approach upper-middle-income industrialization, deploying high-speed rail corridors, smart flood-sponge urban retrofits, advanced biopharma, and a crewed Indian space station.',
    worldSummary:
      'Humanoid and industrial robotics augment aging workforces in East Asia and Europe; semi-permanent lunar polar research bases test closed-loop life support.',
    techOutlook:
      'Humanoid warehouse/construction robotics, early fault-tolerant quantum error correction, personalized cancer vaccines, and sodium-ion/solid-state storage.',
    societyAndLifestyle:
      'Preventive genomic healthcare, continuous lifelong modular degrees, and human-machine co-piloting across surgery and engineering.',
    environmentOutlook:
      'Desalination, precision urban cooling architecture, and drought-tolerant CRISPR crops become vital climate buffers.',
    challenges: [
      'Ensuring India’s youth demographic dividend converts into high-skill employment amid automation.',
      'Managing Himalayan glacier melt variability and coastal storm surges.'
    ],
    opportunities: [
      'India’s clean manufacturing and semiconductor ecosystem integrating into global supply chains.',
      'Affordable robotic assistive tech and AI diagnostics lowering specialist gaps in district hospitals.'
    ],
    indiaDevelopments: [
      {
        domain: 'Healthcare & Biotech',
        title: 'Decentralized AI Diagnostics & Genomic Precision Clinics',
        description:
          'Portable point-of-care diagnostics paired with low-cost Indian biopharma manufacturing could detect cancers, TB, and metabolic risks years earlier.',
        confidence: 'Plausible scenario',
        assumptions: 'Assumes strong health-data privacy protections and public primary-care investment.',
        alternativeOutcome: 'Unequal urban-rural specialist coverage may widen private vs public healthcare disparities.'
      },
      {
        domain: 'Space & Transportation',
        title: 'Bharatiya Antariksh Station & Dedicated High-Speed Rail Corridors',
        description:
          'Operational orbital microgravity research station alongside electrified high-speed rail corridors connecting major Indian economic hubs.',
        confidence: 'Plausible scenario',
        assumptions: 'Sustained capital infrastructure allocation and private Indian spacetech launch cadence.',
        alternativeOutcome: 'Land-acquisition delays or fiscal pressures could scale back multi-corridor rollouts.'
      }
    ],
    worldDevelopments: [
      {
        domain: 'Human-Machine Collaboration',
        title: 'Physical AI & General-Purpose Robotics',
        description:
          'Embodied multimodal robotics take over hazardous mining, deep-sea cable repair, disaster rescue, and elder-care assistance.',
        confidence: 'Plausible scenario',
        assumptions: 'Breakthroughs in dexterous tactile sensors, actuator cost reduction, and safety certification.',
        alternativeOutcome: 'Reliability failures in unstructured homes could confine robots mostly to factories.'
      },
      {
        domain: 'Space Exploration',
        title: 'Sustained Lunar South Pole Research Presence',
        description:
          'Astronauts conduct multi-week stays extracting water ice for propellant and testing far-side radio astronomy.',
        confidence: 'Evidence-based projection',
        assumptions: 'Super-heavy reusable launch vehicles achieving safe, routine cadence.',
        alternativeOutcome: 'Budget shifts may favor robotic lunar observatories over permanent crewed bases.'
      }
    ],
    mediaId: 'future-2040',
    sources: [CREDIBLE_SOURCES.isroMissions, CREDIBLE_SOURCES.ipccProjection]
  },
  {
    id: 'future-2040-2050',
    decadeStart: 2040,
    decadeEnd: 2049,
    label: '2040–2050',
    headline: 'Sponge Metropolises, Clean Grids & Centenary Horizons',
    indiaSummary:
      'Approaching its Independence centenary (2047), India seeks developed-economy per-capita prosperity, massive green-hydrogen steelmaking, resilient river-basin management, and deep-ocean resource research.',
    worldSummary:
      'First commercial fusion pilots potentially feed power onto grids; autonomous oceanic cleanups and global carbon-removal plants scale; initial crewed Mars flybys/landings enter mission planning.',
    techOutlook:
      'Commercial nuclear fission SMRs & compact fusion prototypes, vertical precision agriculture, zero-carbon aviation fuels, and brain-computer medical prosthetics.',
    societyAndLifestyle:
      'Shorter formal workweeks offset by automation dividends; biophilic sponge cities designed around monsoon retention and shade.',
    environmentOutlook:
      'Decisive test of climate adaptation infrastructure in mega-deltas (Sundarbans, Mekong, Nile) and coastal ports.',
    challenges: [
      'Coastal displacement risk without massive mangrove restoration and adaptive zoning.',
      'Geopolitical competition over critical minerals, orbital slots, and freshwater treaties.'
    ],
    opportunities: [
      'Green industrial leadership — producing zero-carbon fertilizer, green steel, and modular solar equipment.',
      'Reclaiming degraded farmland through regenerative soil microbiomes.'
    ],
    indiaDevelopments: [
      {
        domain: 'Smart Cities & Climate Resilience',
        title: '2047 Monsoon-Adaptive Sponge Cities & River Grid',
        description:
          'Indian coastal and riverine cities could integrate restored urban wetlands, permeable streets, district cooling networks, and AI flood early-warning grids.',
        confidence: 'Plausible scenario',
        assumptions: 'Strong municipal governance autonomy and climate-adaptation financing.',
        alternativeOutcome: 'Unchecked concrete sprawl could intensify urban flooding and wet-bulb heat stress.'
      },
      {
        domain: 'Energy & Agriculture',
        title: 'Three-Phase Thorium/SMR Clean Power & Precision Ag',
        description:
          'Small modular nuclear reactors and advanced thorium cycles complement round-the-clock renewables while drone/sensor farming cuts agricultural groundwater extraction.',
        confidence: 'Plausible scenario',
        assumptions: 'Successful commercial SMR licensing and water-pricing/subsidy reforms.',
        alternativeOutcome: 'Groundwater depletion in northwestern aquifers could force abrupt cropping shifts.'
      }
    ],
    worldDevelopments: [
      {
        domain: 'Energy & Physics',
        title: 'First Net-Electric Fusion Demonstration Plants',
        description:
          'Magnetic and inertial confinement projects attempt sustained grid electricity delivery.',
        confidence: 'Speculative possibility',
        assumptions: 'Solving first-wall neutron materials durability and tritium breeding economics.',
        alternativeOutcome: 'Fission SMRs and ultra-cheap solar/geothermal remain dominant if fusion stays costly.'
      },
      {
        domain: 'Space',
        title: 'First Crewed Mars Transit Window Attempt',
        description:
          'A multinational mission could launch toward Mars using orbital propellant depots and closed-loop water recycling.',
        confidence: 'Plausible scenario',
        assumptions: 'Proven deep-space radiation shielding and psychological/biomedical countermeasures.',
        alternativeOutcome: 'Radiation and life-support hurdles may push human Mars landings into the 2050s–2060s.'
      }
    ],
    mediaId: 'future-2050',
    sources: [CREDIBLE_SOURCES.ipccProjection, CREDIBLE_SOURCES.nitiAayog]
  },
  {
    id: 'future-2050-2100',
    decadeStart: 2050,
    decadeEnd: 2099,
    label: '2050–2100',
    headline: 'Demographic Maturity, Ecological Repair & Cislunar Economy',
    indiaSummary:
      'India’s population stabilizes and gradually ages after mid-century; automated wealth, universal longevity healthcare, deep-ocean exploration (Samudrayaan successors), and global scientific leadership define its late-21st-century arc.',
    worldSummary:
      'Humanity navigates post-peak global population, active atmospheric carbon drawdown, orbital manufacturing of ultra-pure fibers and pharmaceuticals, and possible permanent Martian research stations.',
    techOutlook:
      'Molecular nanotechnology, longevity therapeutics targeting cellular senescence, ambient desalination, and intercontinental supersonic/vacuum-tube transit.',
    societyAndLifestyle:
      'Shifts toward care-centered economies, cultural and ecological stewardship, and multi-generational family networks.',
    environmentOutlook:
      'Rewilding of marginal farmland as precision fermentation and vertical farming reduce land footprint.',
    challenges: [
      'Caring equitably for a rapidly aging global demographic.',
      'Governing autonomous bio-engineering and post-human cognitive interfaces responsibly.'
    ],
    opportunities: [
      'Global net-negative emissions if clean energy abundance powers direct-air capture and reforestation.',
      'India emerging as a central hub for Global South scientific collaboration and multilingual knowledge.'
    ],
    indiaDevelopments: [
      {
        domain: 'Global Role & Economy',
        title: 'Stabilized Demographic Era & Knowledge Economy Maturity',
        description:
          'With fertility already near or below replacement levels in most Indian states, late-century India focuses on productivity per citizen, elderly care infrastructure, and deep-science R&D.',
        confidence: 'Evidence-based projection',
        assumptions: 'UN World Population Prospects median fertility/mortality trajectories.',
        alternativeOutcome: 'Severe climate migration or regional skill gaps could strain social safety nets.'
      },
      {
        domain: 'Oceans & Ecology',
        title: 'Blue Economy & Restored River Corridors',
        description:
          'Autonomous deep-ocean observatories across the Indian Ocean monitor climate currents alongside strict Ganga-Godavari-Kaveri ecological restoration.',
        confidence: 'Plausible scenario',
        assumptions: 'Strict industrial effluent enforcement and international ocean-governance treaties.',
        alternativeOutcome: 'Ocean acidification and warming currents could severely disrupt coastal fisheries.'
      }
    ],
    worldDevelopments: [
      {
        domain: 'Space Settlement',
        title: 'Permanent Research Outposts on Moon & Mars',
        description:
          'Pressurized lava-tube and regolith-shielded habitats sustain rotating multi-year crews conducting astrobiology and off-world resource utilization.',
        confidence: 'Plausible scenario',
        assumptions: 'Closed-loop hydroponics and safe artificial-gravity or medical protocols.',
        alternativeOutcome: 'High biomedical risk of low gravity keeps human presence sparse compared to tele-operated robots.'
      },
      {
        domain: 'Medicine',
        title: 'Healthspan Extension & Synthetic Organ Bioprinting',
        description:
          'Patient-derived bioprinted tissues and targeted epigenetic therapies dramatically reduce late-life chronic disability.',
        confidence: 'Plausible scenario',
        assumptions: 'Safe long-term clinical trials and equitable public health distribution.',
        alternativeOutcome: 'Costly therapies could create steep global longevity inequality.'
      }
    ],
    mediaId: 'future-2100',
    sources: [CREDIBLE_SOURCES.ipccProjection]
  },
  {
    id: 'future-2100-2200',
    decadeStart: 2100,
    decadeEnd: 2199,
    label: '2100–2200',
    headline: 'Planetary Stewardship, Orbital Rings & Multi-World Science',
    indiaSummary:
      'Rather than acting merely as a nation-state in isolation, 22nd-century India could participate in planetary climate governance, space-based solar power beaming, and pan-human orbital and Martian science consortia.',
    worldSummary:
      'Speculative expansion into orbital space habitats (O’Neill-scale rotating cylinders), asteroid mineral harvesting to spare Earth’s biosphere, and active Earth-system restoration.',
    techOutlook:
      'Fusion propulsion, orbital launch loops or skyhooks, neural-symbolic collective intelligence, and autonomous self-repairing biosphere sensors.',
    societyAndLifestyle:
      'Earth potentially re-wilded in vast ecological corridors while clean orbital industry relieves mining pressures on terrestrial ecosystems.',
    environmentOutlook:
      'Long-term sea-level inertia from polar ice sheets still shapes coastal heritage architecture over multi-century timescales.',
    challenges: [
      'Preserving shared human cultural identity and ethics across terrestrial and off-world communities.',
      'Preventing catastrophic bio/cyber misuse in high-leverage technologies.'
    ],
    opportunities: [
      'Moving heavy resource extraction off-Earth to heal terrestrial forests and oceans.',
      'Breakthrough astrobiology discoveries around Europa, Enceladus, or exoplanets.'
    ],
    indiaDevelopments: [
      {
        domain: 'Planetary Science & Heritage',
        title: 'Indian Ocean Clean Tech & Off-World Research Contributions',
        description:
          'Future South Asian scientific networks may operate space-solar arrays, regional climate-stabilization stewardship, and digital preservation of India’s vast linguistic and manuscript heritage.',
        confidence: 'Speculative possibility',
        assumptions: 'Unbroken global peace, steady educational investment, and sustainable energy abundance.',
        alternativeOutcome: '21st-century climate or conflict fractures could delay planetary-scale collaboration by generations.'
      }
    ],
    worldDevelopments: [
      {
        domain: 'Space & Propulsion',
        title: 'Martian Biosphere Domes & Asteroid Metallurgy',
        description:
          'Large geodesic habitats in Martian canyons and metallic asteroid refineries supply orbital construction without hauling mass up Earth’s gravity well.',
        confidence: 'Speculative possibility',
        assumptions: 'Breakthroughs in compact fusion thrusters and closed ecological life-support stability.',
        alternativeOutcome: 'Human expansion remains mostly automated robotic probes if biological reproduction in low gravity fails.'
      }
    ],
    mediaId: 'future-2200',
    sources: [CREDIBLE_SOURCES.nasaBigBang, CREDIBLE_SOURCES.ipccProjection]
  },
  {
    id: 'future-2200-2300',
    decadeStart: 2200,
    decadeEnd: 2300,
    label: '2200–2300',
    headline: 'Toward Kardashev Type-I & Interstellar Horizons',
    indiaSummary:
      'Any projection nearly three centuries ahead is deeply speculative: India’s civilisational legacy — thousands of years of philosophy, pluralism, mathematics, and science — becomes part of a planetary human narrative reaching toward the stars.',
    worldSummary:
      'Speculative scenarios envision harnessing planetary-scale solar energy (approaching Kardashev Type I), laser-sail interstellar precursor probes toward Alpha Centauri/Proxima, and deep-time Earth ecological restoration.',
    techOutlook:
      'Directed-energy interstellar sails, megascale solar collector swarms, exascale photonic/quantum networks, and cryo-preserved/synthetic biodiversity banks.',
    societyAndLifestyle:
      'Humanity’s challenges shift from material scarcity to meaning, ecological reverence, and cosmic exploration.',
    environmentOutlook:
      'Multi-century recovery of Earth’s Holocene-like biodiversity corridors if 21st-century decarbonisation succeeded.',
    challenges: [
      'Extreme uncertainty: technologies three centuries ahead are as unimaginable to 2026 as quantum computing was to 1726.',
      'Avoiding technological complacency or loss of historical memory.'
    ],
    opportunities: [
      'Humanity acting consciously as Earth’s guardian and witness across the Solar System and beyond.'
    ],
    indiaDevelopments: [
      {
        domain: 'Civilisational Continuity',
        title: 'Earth-Guardian Stewardship & Deep-Space Observatory Network',
        description:
          'Conceptually, 23rd-century South Asia could host restored monsoonal sanctuaries, heritage cities, and deep-space interferometry nodes linked across the Solar System.',
        confidence: 'Speculative possibility',
        assumptions: 'Long-term ecological stabilization and peaceful planetary cooperation across centuries.',
        alternativeOutcome: 'Unmitigated ecological or geopolitical setbacks in earlier centuries would reshape 2300 dramatically.'
      }
    ],
    worldDevelopments: [
      {
        domain: 'Interstellar Horizons',
        title: 'Solar-System Energy Swarm & First Interstellar Probes',
        description:
          'Proto-Dyson solar collector arrays orbit near the Sun while relativistic laser-pushed probes beam close-up data from neighboring star systems.',
        confidence: 'Speculative possibility',
        assumptions: 'Autonomous orbital self-assembly and ultra-lightweight photonic sail materials.',
        alternativeOutcome: 'Civilisational focus may turn inward toward virtual worlds and steady-state sustainability on Earth.'
      }
    ],
    mediaId: 'future-2300',
    sources: [CREDIBLE_SOURCES.nasaJWST]
  }
];
