import type {
  BibliographyItem,
  LibraryCategoryId,
  LibraryDocument,
  PrintSettings,
  StudyFlashcard,
  VerificationStatus,
} from '../types/mizan';

export const ALLOWED_UPLOAD_EXTENSIONS = ['.pdf', '.doc', '.docx', '.txt', '.md'] as const;
export const MAX_UPLOAD_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

export interface FileValidationResult {
  valid: boolean;
  reason?: 'unsupported_type' | 'file_too_large' | 'empty_file';
  extension: string;
  canReadTextLocally: boolean;
}

export function validateLegalUpload(file: { name: string; size: number }): FileValidationResult {
  const lower = file.name.trim().toLowerCase();
  const dot = lower.lastIndexOf('.');
  const extension = dot >= 0 ? lower.slice(dot) : '';

  if (!(ALLOWED_UPLOAD_EXTENSIONS as readonly string[]).includes(extension)) {
    return { valid: false, reason: 'unsupported_type', extension, canReadTextLocally: false };
  }
  if (file.size <= 0) {
    return { valid: false, reason: 'empty_file', extension, canReadTextLocally: false };
  }
  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return { valid: false, reason: 'file_too_large', extension, canReadTextLocally: false };
  }

  return {
    valid: true,
    extension,
    canReadTextLocally: extension === '.txt' || extension === '.md',
  };
}

export interface LibrarySearchFilter {
  query?: string;
  category?: LibraryCategoryId | 'all';
  status?: VerificationStatus | 'all';
  storageMode?: 'all' | 'full_text_allowed' | 'metadata_link_only';
  yearFrom?: string;
  yearTo?: string;
  referenceCode?: string;
  sortBy?: 'date_desc' | 'date_asc' | 'title';
}

export function filterAndSortDocuments(
  docs: LibraryDocument[],
  filter: LibrarySearchFilter,
  lang: 'fr' | 'ar' | 'en'
): LibraryDocument[] {
  const q = (filter.query || '').trim().toLowerCase();
  const refQ = (filter.referenceCode || '').trim().toLowerCase();
  const yearFromNum = filter.yearFrom ? parseInt(filter.yearFrom, 10) : NaN;
  const yearToNum = filter.yearTo ? parseInt(filter.yearTo, 10) : NaN;

  const matched = docs.filter((doc) => {
    if (filter.category && filter.category !== 'all' && doc.category !== filter.category) {
      return false;
    }
    if (filter.status && filter.status !== 'all' && doc.verificationStatus !== filter.status) {
      return false;
    }
    if (
      filter.storageMode &&
      filter.storageMode !== 'all' &&
      doc.storageMode !== filter.storageMode
    ) {
      return false;
    }
    if (refQ && !doc.referenceCode.toLowerCase().includes(refQ)) {
      return false;
    }
    const docYear = parseInt(doc.dateIssued.slice(0, 4), 10);
    if (!Number.isNaN(yearFromNum) && !Number.isNaN(docYear) && docYear < yearFromNum) {
      return false;
    }
    if (!Number.isNaN(yearToNum) && !Number.isNaN(docYear) && docYear > yearToNum) {
      return false;
    }
    if (q) {
      const haystack = [
        doc.title.fr,
        doc.title.ar,
        doc.title.en,
        doc.summary.fr,
        doc.summary.ar,
        doc.summary.en,
        doc.domain.fr,
        doc.domain.ar,
        doc.domain.en,
        doc.referenceCode,
        doc.issuer.fr,
        doc.issuer.ar,
        doc.issuer.en,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const sortBy = filter.sortBy || 'date_desc';
  return [...matched].sort((a, b) => {
    if (sortBy === 'date_asc') return a.dateIssued.localeCompare(b.dateIssued);
    if (sortBy === 'title') return a.title[lang].localeCompare(b.title[lang], lang);
    return b.dateIssued.localeCompare(a.dateIssued);
  });
}

export function advanceLeitnerCard(
  card: StudyFlashcard,
  remembered: boolean
): StudyFlashcard {
  const nextBox = remembered ? Math.min(5, card.box + 1) : 1;
  const intervals = [0, 1, 3, 7, 14, 30];
  return {
    ...card,
    box: nextBox,
    nextReviewDayOffset: intervals[nextBox] ?? 1,
  };
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function formatAcademicCitation(item: BibliographyItem): string {
  const parts = [
    item.author.trim(),
    `« ${item.title.trim()} »`,
    item.source.trim(),
    item.year.trim(),
  ].filter(Boolean);
  return parts.join(', ') + '.';
}

export function buildPrintPageStyle(settings: PrintSettings): {
  widthMm: number;
  heightMm: number;
  marginMm: number;
  fontSizePt: number;
} {
  const baseSizes: Record<PrintSettings['paperFormat'], [number, number]> = {
    A4: [210, 297],
    Letter: [216, 279],
    Legal: [216, 356],
  };
  const [w, h] = baseSizes[settings.paperFormat];
  const widthMm = settings.orientation === 'landscape' ? h : w;
  const heightMm = settings.orientation === 'landscape' ? w : h;
  const marginMm = Math.max(8, Math.min(40, settings.marginMm));
  const fontSizePt = Math.max(9, Math.min(18, settings.fontSizePt));
  return { widthMm, heightMm, marginMm, fontSizePt };
}

export function detectMissingCitations(content: string): string[] {
  const sentences = content
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 25);

  const triggers = [
    'article',
    'art.',
    'loi n°',
    'décret',
    'ordonnance',
    'constitution',
    'cour suprême',
    'conseil d’état',
    'المادة',
    'قانون',
    'مرسوم',
  ];

  return sentences.filter((s) => {
    const lower = s.toLowerCase();
    const mentionsLegal = triggers.some((t) => lower.includes(t));
    const hasCitationBracket = /\[.*?\]|\(.*?\d{4}.*?\)/.test(s);
    return mentionsLegal && !hasCitationBracket;
  });
}

export function sanitizeExternalUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '#';
  } catch {
    return '#';
  }
}

export function paginateItems<T>(items: T[], page: number, pageSize: number): {
  items: T[];
  totalPages: number;
  currentPage: number;
} {
  const safePageSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(items.length / safePageSize));
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const start = (currentPage - 1) * safePageSize;
  return {
    items: items.slice(start, start + safePageSize),
    totalPages,
    currentPage,
  };
}
