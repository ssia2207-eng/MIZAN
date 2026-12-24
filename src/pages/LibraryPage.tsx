import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  ExternalLink,
  GitCompare,
  History,
  X,
} from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { STRUCTURAL_DOCUMENTS } from '../data/seed';
import { CATEGORY_LABELS, STATUS_LABELS, UI } from '../i18n/translations';
import { filterAndSortDocuments, sanitizeExternalUrl } from '../utils/logic';
import { EmptyState, PageHeader, Part2Notice } from '../components/ui';
import type { LibraryCategoryId, VerificationStatus } from '../types/mizan';

const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as LibraryCategoryId[];

export const LibraryPage: React.FC = () => {
  const {
    language,
    selectedDocumentId,
    setSelectedDocumentId,
    isDocumentFavorite,
    toggleFavorite,
    favoriteFolders,
    recordHistory,
  } = useMizan();

  const [category, setCategory] = useState<LibraryCategoryId | 'all'>('all');
  const [status, setStatus] = useState<VerificationStatus | 'all'>('all');
  const [storageMode, setStorageMode] = useState<'all' | 'full_text_allowed' | 'metadata_link_only'>('all');
  const [query, setQuery] = useState('');
  const [compareOpen, setCompareOpen] = useState(false);
  const [targetFolderId, setTargetFolderId] = useState(favoriteFolders[0]?.id || 'fld-general');

  const filtered = useMemo(
    () =>
      filterAndSortDocuments(
        STRUCTURAL_DOCUMENTS,
        { query, category, status, storageMode, sortBy: 'date_desc' },
        language
      ),
    [query, category, status, storageMode, language]
  );

  const selectedDoc = useMemo(
    () => STRUCTURAL_DOCUMENTS.find((d) => d.id === selectedDocumentId) || null,
    [selectedDocumentId]
  );

  const handleOpenDoc = (id: string) => {
    setSelectedDocumentId(id);
    setCompareOpen(false);
    const found = STRUCTURAL_DOCUMENTS.find((d) => d.id === id);
    if (found) {
      recordHistory({
        type: 'library',
        label: found.title[language],
        page: 'library',
      });
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={language === 'ar' ? 'المكتبة القانونية الهجينة' : language === 'en' ? 'Hybrid Legal Library' : 'Bibliothèque juridique hybride'}
        title={language === 'ar' ? 'المكتبة القانونية' : language === 'en' ? 'Legal Library' : 'Bibliothèque juridique'}
        subtitle={
          language === 'ar'
            ? 'تصنيف من 15 فئة مع التمييز الواضح بين النصوص الرسمية والبيانات الوصفية المحمية والنماذج الهيكلية.'
            : language === 'en'
            ? '15 structured categories clearly distinguishing official portals, metadata-only protected works, and template records.'
            : '15 catégories structurées distinguant les portails officiels, les références protégées (métadonnées + lien) et les fiches modèles.'
        }
      />

      <Part2Notice
        lang={language}
        message={
          language === 'ar'
            ? 'لم تُربط قاعدة النصوص الرسمية بعد. البطاقات النموذجية لا تحتوي على قوانين وهمية، والروابط المؤسساتية (الجريدة الرسمية، المحكمة العليا، مجلس الدولة، ASJP) حقيقية.'
            : language === 'en'
            ? 'The official full-text database is not yet connected. Template records contain no fabricated statutes; institutional links (JORADP, Supreme Court, Council of State, ASJP) are real.'
            : 'La base officielle des textes intégraux n’est pas encore connectée. Aucune loi fictive n’est présentée : seules les structures de fiches et les vrais liens institutionnels (JORADP, Cour suprême, Conseil d’État, ASJP) sont affichés.'
        }
      />

      {/* Filter toolbar */}
      <div className="grid gap-4 md:grid-cols-12 items-end pb-6 border-b border-[var(--border-hairline)]">
        <div className="md:col-span-4">
          <label htmlFor="lib-q" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
            {language === 'ar' ? 'تصفية سريعة' : language === 'en' ? 'Quick filter' : 'Filtrer la bibliothèque'}
          </label>
          <input
            id="lib-q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={language === 'ar' ? 'عنوان، مرجع أو مجال...' : language === 'en' ? 'Title, code, or field...' : 'Titre, référence ou domaine...'}
            className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
        </div>
        <div className="md:col-span-3">
          <label htmlFor="lib-cat" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
            {language === 'ar' ? 'الفئة' : language === 'en' ? 'Category' : 'Catégorie'}
          </label>
          <select
            id="lib-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value as LibraryCategoryId | 'all')}
            className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm text-[var(--ink-primary)]"
          >
            <option value="all">{language === 'ar' ? 'جميع الفئات (15)' : language === 'en' ? 'All categories (15)' : 'Toutes les catégories (15)'}</option>
            {ALL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_LABELS[cat][language]}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="lib-status" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
            {language === 'ar' ? 'الحالة' : language === 'en' ? 'Verification' : 'Statut'}
          </label>
          <select
            id="lib-status"
            value={status}
            onChange={(e) => setStatus(e.target.value as VerificationStatus | 'all')}
            className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm text-[var(--ink-primary)]"
          >
            <option value="all">{language === 'ar' ? 'الكل' : language === 'en' ? 'All' : 'Tous'}</option>
            <option value="official">{STATUS_LABELS.official[language]}</option>
            <option value="verified">{STATUS_LABELS.verified[language]}</option>
            <option value="unverified">{STATUS_LABELS.unverified[language]}</option>
            <option value="template">{STATUS_LABELS.template[language]}</option>
          </select>
        </div>
        <div className="md:col-span-3">
          <label htmlFor="lib-mode" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1.5">
            {language === 'ar' ? 'نظام الحفظ' : language === 'en' ? 'Storage mode' : 'Mode de conservation'}
          </label>
          <select
            id="lib-mode"
            value={storageMode}
            onChange={(e) =>
              setStorageMode(e.target.value as 'all' | 'full_text_allowed' | 'metadata_link_only')
            }
            className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm text-[var(--ink-primary)]"
          >
            <option value="all">{language === 'ar' ? 'النظام الهجين (الكل)' : language === 'en' ? 'Hybrid (all)' : 'Hybride (tous)'}</option>
            <option value="full_text_allowed">{language === 'ar' ? 'نص كامل مرخص' : language === 'en' ? 'Authorized full text' : 'Texte autorisé'}</option>
            <option value="metadata_link_only">{language === 'ar' ? 'بيانات وصفية + رابط' : language === 'en' ? 'Metadata + link only' : 'Métadonnées + lien'}</option>
          </select>
        </div>
      </div>

      {/* Category quick row (interactive filter buttons) */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory('all')}
          className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap ${
            category === 'all'
              ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          }`}
        >
          {language === 'ar' ? 'الكل' : language === 'en' ? 'All' : 'Toutes'}
        </button>
        {ALL_CATEGORIES.slice(0, 8).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap ${
              category === cat
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {CATEGORY_LABELS[cat][language]}
          </button>
        ))}
      </div>

      {/* List + detail layout */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className={selectedDoc ? 'lg:col-span-6 space-y-3' : 'lg:col-span-12 grid gap-4 md:grid-cols-2'}>
          {filtered.length === 0 ? (
            <div className="md:col-span-2">
              <EmptyState
                title={UI.noResults[language]}
                description={
                  language === 'ar'
                    ? 'جرّب تغيير الفئة أو إزالة كلمة البحث.'
                    : 'Essayez de modifier la catégorie ou les filtres sélectionnés.'
                }
                action={
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setCategory('all');
                      setStatus('all');
                      setStorageMode('all');
                    }}
                    className="px-4 py-2 rounded-md border border-[var(--border-strong)] text-sm font-medium text-[var(--ink-primary)]"
                  >
                    {UI.resetFilters[language]}
                  </button>
                }
              />
            </div>
          ) : (
            filtered.map((doc) => {
              const active = doc.id === selectedDocumentId;
              const fav = isDocumentFavorite(doc.id);
              const statusColor =
                doc.verificationStatus === 'official' || doc.verificationStatus === 'verified'
                  ? 'text-[var(--status-confirmed)]'
                  : doc.verificationStatus === 'unverified'
                  ? 'text-[var(--status-missing)]'
                  : 'text-[var(--status-review)]';

              return (
                <article
                  key={doc.id}
                  className={`p-5 rounded-xl border bg-[var(--bg-surface)] transition-colors ${
                    active ? 'border-[var(--accent)]' : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-[var(--ink-muted)] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span>{CATEGORY_LABELS[doc.category][language]}</span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-medium ${statusColor}`}>
                          {STATUS_LABELS[doc.verificationStatus][language]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-ref">{doc.referenceCode}</span>
                      </p>
                      <h2 className="mt-2 font-serif-display text-lg font-semibold text-[var(--ink-primary)]">
                        <button
                          type="button"
                          onClick={() => handleOpenDoc(doc.id)}
                          className="text-start hover:text-[var(--accent)] transition-colors"
                        >
                          {doc.title[language]}
                        </button>
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(doc.id, targetFolderId)}
                      aria-label={`${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'} : ${doc.title[language]}`}
                      aria-pressed={fav}
                      className={`p-2 rounded-md border shrink-0 transition-colors ${
                        fav
                          ? 'border-[var(--brass)] text-[var(--brass)] bg-[var(--brass-soft)]'
                          : 'border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <Bookmark className="h-4 w-4" fill={fav ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {doc.summary[language]}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-[var(--ink-muted)]">
                      {doc.storageMode === 'metadata_link_only'
                        ? language === 'ar'
                          ? 'بيانات وصفية + رابط خارجي'
                          : language === 'en'
                          ? 'Metadata + external link'
                          : 'Métadonnées + lien source'
                        : language === 'ar'
                        ? 'موضع نص مرخص'
                        : language === 'en'
                        ? 'Authorized full-text slot'
                        : 'Emplacement texte autorisé'}
                    </span>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => handleOpenDoc(doc.id)}
                        className="font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
                      >
                        {language === 'ar' ? 'عرض التفاصيل' : language === 'en' ? 'Details' : 'Consulter la fiche'}
                      </button>
                      <a
                        href={sanitizeExternalUrl(doc.officialUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap"
                      >
                        {language === 'ar' ? 'المصدر' : language === 'en' ? 'Source' : 'Source'}
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Detail / Lifecycle panel */}
        {selectedDoc && (
          <aside className="lg:col-span-6 lg:sticky lg:top-24 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <p className="text-xs text-[var(--ink-muted)]">
                  {CATEGORY_LABELS[selectedDoc.category][language]} · {selectedDoc.referenceCode}
                </p>
                <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[var(--ink-primary)]">
                  {selectedDoc.title[language]}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDocumentId(null)}
                className="p-1.5 rounded-md text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]"
                aria-label={UI.close[language]}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <dl className="grid gap-3 sm:grid-cols-2 text-sm border-b border-[var(--border-hairline)] pb-5">
              <div>
                <dt className="text-xs text-[var(--ink-muted)]">
                  {language === 'ar' ? 'الجهة المصدرة' : language === 'en' ? 'Issuing body' : 'Organisme émetteur'}
                </dt>
                <dd className="mt-0.5 text-[var(--ink-primary)] font-medium">
                  {selectedDoc.issuer[language]}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ink-muted)]">
                  {language === 'ar' ? 'التاريخ المرجعي' : language === 'en' ? 'Reference date' : 'Date de référence'}
                </dt>
                <dd className="mt-0.5 text-[var(--ink-primary)] tabular-nums">{selectedDoc.dateIssued}</dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ink-muted)]">
                  {language === 'ar' ? 'المجال' : language === 'en' ? 'Domain' : 'Domaine juridique'}
                </dt>
                <dd className="mt-0.5 text-[var(--ink-primary)]">{selectedDoc.domain[language]}</dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ink-muted)]">
                  {language === 'ar' ? 'حالة التوثيق' : language === 'en' ? 'Verification status' : 'Statut documentaire'}
                </dt>
                <dd className="mt-0.5 text-[var(--ink-primary)] font-medium">
                  {STATUS_LABELS[selectedDoc.verificationStatus][language]}
                </dd>
              </div>
            </dl>

            <div>
              <h3 className="text-sm font-semibold text-[var(--ink-primary)] mb-2">
                {language === 'ar' ? 'ملاحظة التوثيق والحفظ الهجين' : language === 'en' ? 'Provenance & hybrid storage note' : 'Note de provenance & stockage hybride'}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {selectedDoc.excerptOrNote[language]}
              </p>
            </div>

            {/* Folder save selector */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <label htmlFor="fav-folder" className="text-xs text-[var(--ink-muted)]">
                {language === 'ar' ? 'حفظ في مجلد:' : language === 'en' ? 'Folder:' : 'Dossier :'}
              </label>
              <select
                id="fav-folder"
                value={targetFolderId}
                onChange={(e) => setTargetFolderId(e.target.value)}
                className="h-9 px-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--ink-primary)]"
              >
                {favoriteFolders.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => toggleFavorite(selectedDoc.id, targetFolderId)}
                className="px-3.5 py-1.5 rounded-md border border-[var(--border-strong)] text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] whitespace-nowrap"
              >
                {isDocumentFavorite(selectedDoc.id)
                  ? language === 'ar'
                    ? 'إزالة من المفضلة'
                    : language === 'en'
                    ? 'Remove favorite'
                    : 'Retirer des favoris'
                  : language === 'ar'
                  ? 'حفظ في المفضلة'
                  : language === 'en'
                  ? 'Save to favorites'
                  : 'Enregistrer en favori'}
              </button>
              <a
                href={sanitizeExternalUrl(selectedDoc.officialUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-hover)] whitespace-nowrap"
              >
                {UI.openSource[language]}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Lifecycle timeline & comparison */}
            <div className="border-t border-[var(--border-hairline)] pt-5">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                  <History className="h-4 w-4 text-[var(--brass)]" aria-hidden="true" />
                  {language === 'ar' ? 'دورة حياة النص' : language === 'en' ? 'Text lifecycle' : 'Cycle de vie du texte'}
                </h3>
                {selectedDoc.lifecycle.length >= 2 && (
                  <button
                    type="button"
                    onClick={() => setCompareOpen((v) => !v)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
                  >
                    <GitCompare className="h-3.5 w-3.5" aria-hidden="true" />
                    {compareOpen
                      ? language === 'ar'
                        ? 'إخفاء المقارنة'
                        : language === 'en'
                        ? 'Hide comparison'
                        : 'Masquer la comparaison'
                      : language === 'ar'
                      ? 'مقارنة النسخ'
                      : language === 'en'
                      ? 'Compare versions'
                      : 'Comparer les versions'}
                  </button>
                )}
              </div>

              {selectedDoc.lifecycle.length === 0 ? (
                <p className="text-xs text-[var(--ink-muted)]">
                  {language === 'ar'
                    ? 'لم تُسجّل أي إصدارات بعد. في المرحلة الثانية لا يُعلن النص ساريًا أو ملغًى إلا بدليل موثق.'
                    : 'Aucune version historique enregistrée. En Partie 2, l’état « en vigueur », « modifié » ou « abrogé » exige une preuve documentaire fiable.'}
                </p>
              ) : compareOpen && selectedDoc.lifecycle.length >= 2 ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {selectedDoc.lifecycle.slice(0, 2).map((ver) => (
                    <div
                      key={ver.id}
                      className="p-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs space-y-1.5"
                    >
                      <p className="font-semibold text-[var(--ink-primary)]">{ver.label[language]}</p>
                      <p className="text-[var(--ink-muted)] tabular-nums">{ver.date}</p>
                      <p className="text-[var(--ink-secondary)] leading-relaxed">
                        {ver.contentPreview[language]}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <ol className="space-y-3 border-s border-[var(--border-hairline)] ps-4">
                  {selectedDoc.lifecycle.map((ver) => (
                    <li key={ver.id} className="text-sm">
                      <p className="text-xs text-[var(--ink-muted)] tabular-nums">
                        {ver.date} · {ver.referenceNote}
                      </p>
                      <p className="font-medium text-[var(--ink-primary)] mt-0.5">{ver.label[language]}</p>
                      <p className="text-xs text-[var(--ink-secondary)] mt-0.5 leading-relaxed">
                        {ver.summary[language]}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
