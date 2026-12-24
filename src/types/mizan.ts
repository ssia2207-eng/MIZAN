export type Language = 'ar' | 'fr' | 'en';
export type ThemeMode = 'light' | 'dark' | 'system';

export type PageId =
  | 'home'
  | 'library'
  | 'search'
  | 'assistant'
  | 'analysis'
  | 'study'
  | 'research'
  | 'dictionary'
  | 'sources'
  | 'history'
  | 'collaboration'
  | 'admin'
  | 'settings';

export type UserRole =
  | 'owner'
  | 'admin'
  | 'moderator'
  | 'tech_supervisor'
  | 'teacher'
  | 'student'
  | 'researcher'
  | 'professional'
  | 'general';

export type VerificationStatus =
  | 'official'
  | 'verified'
  | 'unverified'
  | 'template';

export type ReliabilityState = 'confirmed' | 'needs_review' | 'no_source';

export type LifecycleEventType =
  | 'original'
  | 'modification'
  | 'amendment'
  | 'abrogation'
  | 'complement';

export interface LocalizedText {
  fr: string;
  ar: string;
  en: string;
}

export type LibraryCategoryId =
  | 'constitution'
  | 'laws'
  | 'ordinances'
  | 'decrees'
  | 'orders'
  | 'official_gazette'
  | 'jurisprudence'
  | 'books'
  | 'theses'
  | 'treaties'
  | 'regulations'
  | 'doctrine'
  | 'journals'
  | 'courses'
  | 'comparative';

export interface DocumentLifecycleVersion {
  id: string;
  date: string;
  type: LifecycleEventType;
  label: LocalizedText;
  summary: LocalizedText;
  contentPreview: LocalizedText;
  referenceNote: string;
}

export interface LibraryDocument {
  id: string;
  category: LibraryCategoryId;
  title: LocalizedText;
  referenceCode: string;
  issuer: LocalizedText;
  dateIssued: string;
  domain: LocalizedText;
  verificationStatus: VerificationStatus;
  storageMode: 'full_text_allowed' | 'metadata_link_only';
  officialUrl: string;
  summary: LocalizedText;
  articlesCount?: number;
  excerptOrNote: LocalizedText;
  lifecycle: DocumentLifecycleVersion[];
  isIllustrativeStructure: boolean;
}

export interface OfficialSourceRecord {
  id: string;
  name: LocalizedText;
  organization: LocalizedText;
  url: string;
  accessType: 'public_web' | 'manual_review' | 'restricted';
  cadence: LocalizedText;
  statusNote: LocalizedText;
  verificationQueueCount: number;
}

export interface DictionaryEntry {
  id: string;
  terms: LocalizedText;
  domain: LocalizedText;
  definition: LocalizedText;
  simplified: LocalizedText;
  example: LocalizedText;
  closeTerms: LocalizedText[];
  referenceNote: LocalizedText;
}

export interface StudyFlashcard {
  id: string;
  pathwayId: StudyPathwayId;
  prompt: LocalizedText;
  answer: LocalizedText;
  sourceNote: LocalizedText;
  box: number; // Leitner spaced repetition box 1..5
  nextReviewDayOffset: number;
}

export interface StudyQuizQuestion {
  id: string;
  type: 'mcq' | 'true_false' | 'essay';
  pathwayId: StudyPathwayId;
  question: LocalizedText;
  options?: LocalizedText[];
  correctIndex?: number;
  explanation: LocalizedText;
  referenceNote: LocalizedText;
}

export type StudyPathwayId =
  | 'foundations'
  | 'exams'
  | 'methodology'
  | 'memorization'
  | 'comprehension';

export interface ResearchChapter {
  id: string;
  title: string;
  content: string;
}

export interface BibliographyItem {
  id: string;
  author: string;
  title: string;
  year: string;
  source: string;
  type: 'text' | 'book' | 'article' | 'case';
  verified: boolean;
}

export interface ResearchProject {
  id: string;
  title: string;
  field: string;
  updatedAt: string;
  chapters: ResearchChapter[];
  bibliography: BibliographyItem[];
  versions: Array<{ id: string; savedAt: string; note: string; wordCount: number }>;
}

export interface FavoriteFolder {
  id: string;
  name: string;
  documentIds: string[];
}

export interface HistoryEntry {
  id: string;
  type: 'search' | 'library' | 'dictionary' | 'assistant' | 'document';
  label: string;
  page: PageId;
  timestamp: string;
}

export interface AppNotification {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  date: string;
  read: boolean;
  kind: 'info' | 'backend' | 'study';
}

export interface PrintSettings {
  pageSelection: 'all' | 'current' | 'custom';
  customRange: string;
  paperFormat: 'A4' | 'Letter' | 'Legal';
  orientation: 'portrait' | 'landscape';
  marginMm: number;
  fontSizePt: number;
}

export interface ApprovalRequest {
  id: string;
  title: LocalizedText;
  author: string;
  role: UserRole;
  proposedChange: LocalizedText;
  decision: 'pending' | 'approved' | 'rejected';
  executedBy?: string;
  timestamp: string;
}

export interface AccessibilitySettings {
  largeText: boolean;
  highContrast: boolean;
  reduceMotion: boolean;
}

export interface LocalUserProfile {
  displayName: string;
  role: UserRole;
  institution: string;
  interests: string[];
}

export interface CollaborationInvite {
  id: string;
  projectTitle: string;
  email: string;
  permission: 'read' | 'comment' | 'edit';
  status: 'pending' | 'accepted' | 'revoked';
  createdAt: string;
}
