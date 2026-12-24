import React, { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { STRUCTURAL_DOCUMENTS } from '../data/seed';
import { CATEGORY_LABELS, STATUS_LABELS, UI } from '../i18n/translations';
import { filterAndSortDocuments, paginateItems, sanitizeExternalUrl } from '../utils/logic';
import { EmptyState, PageHeader, Part2Notice } from '../components/ui';
import type { LibraryCategoryId } from '../types/mizan';

const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as LibraryCategoryId[];

export const LegalSearchPage: React.FC = () => {
  const { language, setPage, setSelectedDocumentId, recordHistory } = useMizan();

  const [query, setQuery] = useState('');
  const [referenceCode, setReferenceCode] = useState('');
  const [articleNumber, setArticleNumber] = useState('');
  const [category, setCategory] = useState<LibraryCategoryId | 'all'>('all');
  const [yearFrom, setYearFrom] = useState('');
  const [yearTo, setYearTo] = useState('');
  const [sortBy, setSortBy] = useState<'date_desc' | 'date_asc' | 'title'>('date_desc');
  const [pageNum, setPageNum] = useState(1);

  const results = useMemo(
    () =>
      filterAndSortDocuments(
        STRUCTURAL_DOCUMENTS,
        { query, referenceCode, category, yearFrom, yearTo, sortBy },
        language
      ),
    [query, referenceCode, category, yearFrom, yearTo, sortBy, language]
  );

  const paged = paginateItems(results, pageNum, 6);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPageNum(1);
    if (query.trim() || referenceCode.trim() || articleNumber.trim()) {
      recordHistory({
        type: 'search',
        label: [query.trim(), referenceCode.trim(), articleNumber.trim() && `Art. ${articleNumber}`]
          .filter(Boolean)
          .join(' · '),
        page: 'search',
      });
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={language === 'ar' ? 'محرك مستقل عن البحث الشامل' : language === 'en' ? 'Dedicated engine separate from global search' : 'Moteur spécialisé distinct de la recherche globale'}
        title={language === 'ar' ? 'البحث في النصوص القانونية' : language === 'en' ? 'Legal Text Search' : 'Recherche juridique spécialisée'}
        subtitle={
          language === 'ar'
            ? 'البحث حسب الاسم، الرقم، التاريخ، رقم المادة، الكلمات المفتاحية ونوع النص مع الترتيب وتعدد الصفحات.'
            : language === 'en'
            ? 'Search by title, reference number, date, article number, keywords, and text type with sorting and pagination.'
            : 'Recherche multicritères par nom, numéro, date, numéro d’article, mots-clés, domaine et période avec tri et pagination.'
        }
      />

      <Part2Notice
        lang={language}
        message={
          language === 'ar'
            ? 'الفهرسة الكاملة للنصوص ومحتوى المواد غير متصلة بعد. تعمل المرشحات والترتيب والتصفح حالياً على البطاقات الهيكلية والروابط الرسمية المفهرسة محلياً.'
            : language === 'en'
            ? 'Full-text article indexing is not yet connected. Filters, sorting, and pagination currently run across locally structured template records and official portal entries.'
            : 'L’indexation plein texte des articles officiels sera connectée en Partie 2. Les filtres, le tri et la pagination fonctionnent actuellement sur les fiches structurées et portails officiels locaux.'
        }
      />

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5"
      >
        <div className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-6">
            <label htmlFor="ls-q" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
              {language === 'ar' ? 'كلمات مفتاحية أو عنوان النص' : language === 'en' ? 'Keywords or text title' : 'Nom du texte ou mots-clés'}
            </label>
            <input
              id="ls-q"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPageNum(1);
              }}
              placeholder={language === 'ar' ? 'مثال: الدستور، الجريدة الرسمية، إداري...' : 'Ex. Constitution, administratif, jurisprudence...'}
              className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--ink-primary)]"
            />
          </div>
          <div className="md:col-span-3">
            <label htmlFor="ls-ref" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
              {language === 'ar' ? 'رقم المرجع' : language === 'en' ? 'Reference number' : 'Numéro de référence'}
            </label>
            <input
              id="ls-ref"
              type="text"
              value={referenceCode}
              onChange={(e) => {
                setReferenceCode(e.target.value);
                setPageNum(1);
              }}
              placeholder="SRC-JORADP"
              className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-mono-ref text-[var(--ink-primary)]"
            />
          </div>
          <div className="md:col-span-3">
            <label htmlFor="ls-art" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
              {language === 'ar' ? 'رقم المادة (المرحلة 2)' : language === 'en' ? 'Article no. (Part 2)' : 'Numéro d’article (Partie 2)'}
            </label>
            <input
              id="ls-art"
              type="text"
              value={articleNumber}
              onChange={(e) => setArticleNumber(e.target.value)}
              placeholder="ex. 12"
              className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-mono-ref text-[var(--ink-primary)]"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="ls-cat" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
              {language === 'ar' ? 'نوع النص' : language === 'en' ? 'Text type' : 'Type de texte'}
            </label>
            <select
              id="ls-cat"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value as LibraryCategoryId | 'all');
                setPageNum(1);
              }}
              className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--ink-primary)]"
            >
              <option value="all">{language === 'ar' ? 'الكل' : language === 'en' ? 'All types' : 'Tous les types'}</option>
              {ALL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {CATEGORY_LABELS[c][language]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ls-from" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
              {language === 'ar' ? 'من سنة' : language === 'en' ? 'Year from' : 'Période (de)'}
            </label>
            <input
              id="ls-from"
              type="number"
              min="1962"
              max="2030"
              value={yearFrom}
              onChange={(e) => {
                setYearFrom(e.target.value);
                setPageNum(1);
              }}
              placeholder="1962"
              className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm tabular-nums text-[var(--ink-primary)]"
            />
          </div>
          <div>
            <label htmlFor="ls-to" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
              {language === 'ar' ? 'إلى سنة' : language === 'en' ? 'Year to' : 'Période (à)'}
            </label>
            <input
              id="ls-to"
              type="number"
              min="1962"
              max="2030"
              value={yearTo}
              onChange={(e) => {
                setYearTo(e.target.value);
                setPageNum(1);
              }}
              placeholder="2026"
              className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm tabular-nums text-[var(--ink-primary)]"
            />
          </div>
          <div>
            <label htmlFor="ls-sort" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
              {language === 'ar' ? 'الترتيب' : language === 'en' ? 'Sort by' : 'Trier par'}
            </label>
            <select
              id="ls-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'date_desc' | 'date_asc' | 'title')}
              className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--ink-primary)]"
            >
              <option value="date_desc">{language === 'ar' ? 'الأحدث أولاً' : language === 'en' ? 'Newest first' : 'Plus récent'}</option>
              <option value="date_asc">{language === 'ar' ? 'الأقدم أولاً' : language === 'en' ? 'Oldest first' : 'Plus ancien'}</option>
              <option value="title">{language === 'ar' ? 'حسب العنوان' : language === 'en' ? 'Title (A–Z)' : 'Titre (A–Z)'}</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-hairline)]">
          <p className="text-xs text-[var(--ink-muted)] tabular-nums">
            {results.length} {language === 'ar' ? 'نتيجة' : language === 'en' ? 'result(s)' : 'résultat(s) indexé(s) localement'}
            {articleNumber.trim()
              ? ` · ${language === 'ar' ? 'البحث برقم المادة يُفعّل في المرحلة 2' : 'filtre par article actif en Partie 2'}`
              : ''}
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setReferenceCode('');
                setArticleNumber('');
                setCategory('all');
                setYearFrom('');
                setYearTo('');
                setPageNum(1);
              }}
              className="px-4 py-2 rounded-md border border-[var(--border-hairline)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              {UI.resetFilters[language]}
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-hover)]"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              {language === 'ar' ? 'بحث' : language === 'en' ? 'Search' : 'Rechercher'}
            </button>
          </div>
        </div>
      </form>

      {/* Results */}
      {paged.items.length === 0 ? (
        <EmptyState
          title={UI.noResults[language]}
          description={language === 'ar' ? 'قم بتوسيع نطاق البحث أو مسح الفلاتر.' : 'Élargissez vos critères ou réinitialisez les filtres.'}
        />
      ) : (
        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {paged.items.map((doc) => (
            <div key={doc.id} className="py-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 max-w-3xl">
                <p className="text-xs text-[var(--ink-muted)] tabular-nums">
                  {CATEGORY_LABELS[doc.category][language]} · {STATUS_LABELS[doc.verificationStatus][language]} · {doc.referenceCode} · {doc.dateIssued}
                </p>
                <h2 className="mt-1 font-serif-display text-lg font-semibold text-[var(--ink-primary)]">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDocumentId(doc.id);
                      setPage('library');
                    }}
                    className="text-start hover:text-[var(--accent)] transition-colors"
                  >
                    {doc.title[language]}
                  </button>
                </h2>
                <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {doc.summary[language]}
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0 text-xs pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDocumentId(doc.id);
                    setPage('library');
                  }}
                  className="font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
                >
                  {language === 'ar' ? 'فتح البطاقة' : language === 'en' ? 'Open record' : 'Ouvrir'}
                </button>
                <a
                  href={sanitizeExternalUrl(doc.officialUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap"
                >
                  {language === 'ar' ? 'الأصل' : language === 'en' ? 'Official' : 'Source'}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {paged.totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-[var(--ink-secondary)]">
          <button
            type="button"
            disabled={paged.currentPage <= 1}
            onClick={() => setPageNum((n) => Math.max(1, n - 1))}
            className="px-3.5 py-2 rounded-md border border-[var(--border-hairline)] disabled:opacity-40 hover:bg-[var(--bg-subtle)]"
          >
            {language === 'ar' ? 'السابق' : language === 'en' ? 'Previous' : 'Précédent'}
          </button>
          <span className="tabular-nums">
            {paged.currentPage} / {paged.totalPages}
          </span>
          <button
            type="button"
            disabled={paged.currentPage >= paged.totalPages}
            onClick={() => setPageNum((n) => Math.min(paged.totalPages, n + 1))}
            className="px-3.5 py-2 rounded-md border border-[var(--border-hairline)] disabled:opacity-40 hover:bg-[var(--bg-subtle)]"
          >
            {language === 'ar' ? 'التالي' : language === 'en' ? 'Next' : 'Suivant'}
          </button>
        </div>
      )}
    </div>
  );
};
