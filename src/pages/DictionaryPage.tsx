import React, { useMemo, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { DICTIONARY_ENTRIES } from '../data/seed';
import { EmptyState, PageHeader, Part2Notice } from '../components/ui';
import { UI } from '../i18n/translations';

export const DictionaryPage: React.FC = () => {
  const { language, recordHistory } = useMizan();
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(DICTIONARY_ENTRIES[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DICTIONARY_ENTRIES;
    return DICTIONARY_ENTRIES.filter((entry) =>
      [
        entry.terms.fr,
        entry.terms.ar,
        entry.terms.en,
        entry.definition.fr,
        entry.definition.ar,
        entry.definition.en,
        entry.domain.fr,
        entry.domain.ar,
        entry.domain.en,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  const active = filtered.find((e) => e.id === selectedId) || filtered[0] || null;

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={language === 'ar' ? 'عربي · فرنسي · إنجليزي' : 'AR · FR · EN'}
        title={language === 'ar' ? 'المعجم القانوني الثلاثي اللغات' : language === 'en' ? 'Trilingual Legal Dictionary' : 'Dictionnaire juridique trilingue'}
        subtitle={
          language === 'ar'
            ? 'تعريفات دقيقة ومبسطة وأمثلة ومصطلحات قريبة ومكافئات باللغات الثلاث دون مراجع وهمية.'
            : language === 'en'
            ? 'Precise and simplified definitions, examples, close terms, and equivalents across Arabic, French, and English without fabricated citations.'
            : 'Définitions précises et simplifiées, exemples, termes proches et équivalents en arabe, français et anglais, sans référence fictive.'
        }
      />

      <Part2Notice
        lang={language}
        compact
        message={
          language === 'ar'
            ? 'ربط النطق الصوتي والمواد القانونية الرسمية من القاعدة يتم في المرحلة الثانية.'
            : 'La prononciation audio et le lien direct aux articles officiels seront connectés en Partie 2.'
        }
      />

      <div className="max-w-xl">
        <label htmlFor="dict-search" className="sr-only">
          {language === 'ar' ? 'ابحث عن مصطلح قانوني' : 'Rechercher un terme juridique'}
        </label>
        <input
          id="dict-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            language === 'ar'
              ? 'ابحث بالعربية أو الفرنسية أو الإنجليزية...'
              : 'Rechercher en arabe, français ou anglais...'
          }
          className="w-full h-11 px-4 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={UI.noResults[language]}
          description={language === 'ar' ? 'جرّب مصطلحاً آخر.' : 'Essayez un autre mot-clé.'}
        />
      ) : (
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <ul className="lg:col-span-4 divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
            {filtered.map((entry) => {
              const isSelected = active?.id === entry.id;
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(entry.id);
                      recordHistory({
                        type: 'dictionary',
                        label: entry.terms[language],
                        page: 'dictionary',
                      });
                    }}
                    className={`w-full text-start px-4 py-3.5 transition-colors ${
                      isSelected
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'hover:bg-[var(--bg-subtle)] text-[var(--ink-primary)]'
                    }`}
                  >
                    <p className="font-semibold text-sm">{entry.terms[language]}</p>
                    <p className="text-xs text-[var(--ink-muted)] mt-0.5">{entry.domain[language]}</p>
                  </button>
                </li>
              );
            })}
          </ul>

          {active && (
            <article className="lg:col-span-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
                <div>
                  <p className="text-xs text-[var(--brass)] font-medium">{active.domain[language]}</p>
                  <h2 className="mt-1 font-serif-display text-3xl font-semibold text-[var(--ink-primary)]">
                    {active.terms[language]}
                  </h2>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)] border border-[var(--border-hairline)] px-3 py-1.5 rounded-md"
                  title="Audio connecté en Partie 2"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {language === 'ar' ? 'النطق (المرحلة 2)' : 'Audio (Partie 2)'}
                </span>
              </div>

              {/* Equivalents */}
              <div className="grid gap-3 sm:grid-cols-3 border-b border-[var(--border-hairline)] pb-5 text-sm">
                <div dir="rtl">
                  <p className="text-[11px] text-[var(--ink-muted)]">العربية</p>
                  <p className="font-medium text-[var(--ink-primary)] mt-0.5">{active.terms.ar}</p>
                </div>
                <div dir="ltr">
                  <p className="text-[11px] text-[var(--ink-muted)]">Français</p>
                  <p className="font-medium text-[var(--ink-primary)] mt-0.5">{active.terms.fr}</p>
                </div>
                <div dir="ltr">
                  <p className="text-[11px] text-[var(--ink-muted)]">English</p>
                  <p className="font-medium text-[var(--ink-primary)] mt-0.5">{active.terms.en}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-semibold text-[var(--ink-muted)] mb-1">
                    {language === 'ar' ? 'التعريف الدقيق' : language === 'en' ? 'Precise definition' : 'Définition précise'}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-primary)]">
                    {active.definition[language]}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-[var(--ink-muted)] mb-1">
                    {language === 'ar' ? 'الشرح المبسط' : language === 'en' ? 'Simplified explanation' : 'Explication simplifiée'}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {active.simplified[language]}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-[var(--ink-muted)] mb-1">
                    {language === 'ar' ? 'مثال قانوني' : language === 'en' ? 'Legal example' : 'Exemple juridique'}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {active.example[language]}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="text-[var(--ink-secondary)]">
                  <span className="font-semibold text-[var(--ink-primary)]">
                    {language === 'ar' ? 'مصطلحات قريبة: ' : language === 'en' ? 'Close terms: ' : 'Termes proches : '}
                  </span>
                  {active.closeTerms.map((t) => t[language]).join(' · ')}
                </div>
                <span className="text-[var(--ink-muted)]">{active.referenceNote[language]}</span>
              </div>
            </article>
          )}
        </div>
      )}
    </div>
  );
};
