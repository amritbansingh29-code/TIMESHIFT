export type ZoneId =
  | 'home'
  | 'before-humanity'
  | 'four-yugas'
  | 'india-ages'
  | 'world-decade'
  | 'future-earth'
  | 'vault'
  | 'gallery'
  | 'maps';

export type EpistemicBadge =
  | 'Historically documented'
  | 'Archaeologically supported'
  | 'Scientific consensus'
  | 'Approximate date'
  | 'Traditional account'
  | 'Scholarly debate'
  | 'Uncertain attribution'
  | 'Evidence-based projection'
  | 'Plausible scenario'
  | 'Speculative possibility';

export interface SourceRef {
  label: string;
  institution: string;
  url: string;
  type?: 'Archive' | 'Inscription' | 'Manuscript' | 'Museum' | 'Research' | 'Space Agency';
}

export interface MediaAsset {
  id: string;
  src: string;
  title: string;
  caption: string;
  dateLabel: string;
  creatorOrInstitution: string;
  license: string;
  sourceUrl: string;
  category:
    | 'Before Humanity'
    | 'Four Yugas'
    | 'Ancient India'
    | 'Medieval India'
    | 'Colonial India'
    | 'Independent India'
    | 'World History'
    | 'Future Concept Art';
  authenticityTag:
    | 'Authentic Archival Photograph'
    | 'Authentic Museum / Heritage Photograph'
    | 'NASA / Scientific Imagery'
    | 'Authentic Classical Manuscript / Artwork'
    | 'Scientific Reconstruction'
    | 'Artistic Visualisation (Traditional Narrative)'
    | 'AI-Generated Conceptual Projection';
}

export interface PrehistoryStage {
  id: string;
  order: number;
  title: string;
  approxDate: string;
  yearsAgoNumeric: number; // for comparative timeline bar
  whatHappened: string;
  scientificExplanation: string;
  whyItMattered: string;
  indiaConnection?: string;
  badge: EpistemicBadge;
  mediaId: string;
  sources: SourceRef[];
}

export interface PrehistoricIndiaSite {
  id: string;
  name: string;
  region: string;
  approxDateRange: string;
  significance: string;
  archaeologicalEvidence: string;
  datingNote: string;
  badge: EpistemicBadge;
  mediaId?: string;
  sources: SourceRef[];
}

export interface YugaEntry {
  id: 'satya' | 'treta' | 'dwapara' | 'kali';
  order: number;
  name: string;
  sanskritName: string;
  theme: string;
  dharmaLegs: number; // 4, 3, 2, 1
  divineYears: number;
  humanYears: number;
  colorHex: string;
  glowClass: string;
  visualThemeDescription: string;
  mediaId: string;
  traditionalAccounts: string[];
  philosophicalIdeas: string[];
  keyTextsAndFigures: { title: string; role: string }[];
  epistemicSections: {
    traditionalAccounts: string;
    literaryEvidence: string;
    archaeologicalEvidence: string;
    scholarlyDebates: string;
  };
  sources: SourceRef[];
}

export type IndiaEraId = 'prehistoric' | 'vedic-ancient' | 'medieval' | 'colonial' | 'independent';

export interface HistoricalEvent {
  id: string;
  eraId: IndiaEraId;
  yearStart: number; // negative for BCE, positive for CE
  yearEnd?: number;
  dateDisplay: string;
  title: string;
  summary: string;
  detailedExplanation: string;
  historicalImportance: string;
  keyPeople: string[];
  originalDocumentRef?: string;
  datingNote?: string;
  badge: EpistemicBadge;
  mediaId: string;
  sources: SourceRef[];
  decadeAnchor: number; // nearest decade start e.g. 1940, -260
}

export interface DecadeSidePanel {
  headline: string;
  summary: string;
  politicsAndRulers: string[];
  scienceAndTech: string[];
  cultureAndSociety: string[];
  economyAndInfra: string[];
  conflictsAndMovements: string[];
  keyPersonalities: string[];
}

export interface DecadeRecord {
  decadeStart: number; // e.g. 1940 means 1940-1949; -260 means 269-260 BCE or -260..-251
  title: string;
  eraLabel: string;
  precisionLevel: 'exact-decade' | 'century-horizon' | 'millennium-horizon' | 'future-projection';
  precisionNote?: string;
  mapEpochId?: string;
  india: DecadeSidePanel;
  world: DecadeSidePanel;
  mediaIds: string[];
  sources: SourceRef[];
  featured?: boolean;
}

export type FutureConfidence =
  | 'Evidence-based projection'
  | 'Plausible scenario'
  | 'Speculative possibility';

export interface FutureTopicItem {
  domain: string;
  title: string;
  description: string;
  confidence: FutureConfidence;
  assumptions: string;
  alternativeOutcome: string;
}

export interface FuturePeriod {
  id: string;
  decadeStart: number;
  decadeEnd: number;
  label: string;
  headline: string;
  indiaSummary: string;
  worldSummary: string;
  techOutlook: string;
  societyAndLifestyle: string;
  environmentOutlook: string;
  challenges: string[];
  opportunities: string[];
  indiaDevelopments: FutureTopicItem[];
  worldDevelopments: FutureTopicItem[];
  mediaId: string;
  sources: SourceRef[];
}

export interface HistoricalMapEpoch {
  id: string;
  yearStart: number;
  yearEnd: number;
  dateLabel: string;
  title: string;
  subtitle: string;
  polities: {
    name: string;
    color: string;
    capital: { name: string; x: number; y: number };
    pathD: string;
    description: string;
  }[];
  tradeRoutes: {
    name: string;
    points: string;
    color: string;
    notes: string;
  }[];
  boundaryDisclaimer: string;
  sources: SourceRef[];
}

export interface QuizQuestion {
  id: string;
  eraTag: string;
  difficulty: 'Explorer' | 'Scholar' | 'Archivist';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceLabel: string;
  relatedDecade?: number;
}

export interface BookmarkItem {
  id: string;
  type: 'decade' | 'event' | 'yuga' | 'future' | 'prehistory';
  title: string;
  dateLabel: string;
  zone: ZoneId;
  decadeStart?: number;
  savedAt: string;
}

export interface JourneyStop {
  id: string;
  stepNumber: number;
  yearDisplay: string;
  numericYear: number;
  zone: ZoneId;
  decadeStart?: number;
  title: string;
  narration: string;
  indiaHighlight: string;
  worldHighlight: string;
  mediaId: string;
}
