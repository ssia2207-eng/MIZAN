import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { PATHWAY_LABELS, UI } from '../i18n/translations';
import { HERO_IMAGES, OFFICIAL_SOURCES } from '../data/seed';
import { ImageWithFallback } from '../components/ui';
import type { PageId, StudyPathwayId } from '../types/mizan';

export const HomePage: React.FC = () => {
  const { language, setPage, projects, flashcards } = useMizan();

  const pillars: Array<{
    index: string;
    title: Record<'fr' | 'ar' | 'en', string>;
    description: Record<'fr' | 'ar' | 'en', string>;
    target: PageId;
    meta: Record<'fr' | 'ar' | 'en', string>;
  }> = [
    {
      index: '01',
      title: {
        fr: 'Bibliothèque & recherche spécialisée',
        ar: 'المكتبة والبحث القانوني المتخصص',
        en: 'Library & specialized search',
      },
      description: {
        fr: '15 catégories juridiques, stockage hybride respectant le droit d’auteur et suivi chronologique des versions.',
        ar: '15 تصنيفاً قانونياً، وتخزين هجين يحترم حقوق التأليف، وتتبع زمني لتطور النصوص.',
        en: '15 legal categories, copyright-respecting hybrid storage, and chronological version tracking.',
      },
      target: 'library',
      meta: {
        fr: '15 catégories · Liens officiels',
        ar: '15 تصنيفاً · روابط رسمية',
        en: '15 categories · Official links',
      },
    },
    {
      index: '02',
      title: {
        fr: 'Assistant MIZAN & analyse documentaire',
        ar: 'مساعد ميزان وتحليل الوثائق',
        en: 'MIZAN Assistant & document analysis',
      },
      description: {
        fr: 'Interface d’échange sourcée distinguant texte officiel, doctrine et incertitudes, plus dépôt local de fichiers.',
        ar: 'واجهة محادثة موثقة تفصل بين النص الرسمي والفقه ونقاط التحقق، مع فحص محلي للملفات.',
        en: 'Source-aware dialogue interface distinguishing official text, doctrine, and uncertainty, plus local file intake.',
      },
      target: 'assistant',
      meta: {
        fr: 'Connexion IA en Partie 2',
        ar: 'ربط الذكاء الاصطناعي في المرحلة 2',
        en: 'AI connection in Part 2',
      },
    },
    {
      index: '03',
      title: {
        fr: 'Centre d’étude & dictionnaire trilingue',
        ar: 'مركز الدراسة والمعجم الثلاثي اللغات',
        en: 'Study center & trilingual dictionary',
      },
      description: {
        fr: 'Cartes de mémorisation, QCM, examen chronométré, révision espacée et lexique arabe-français-anglais.',
        ar: 'بطاقات استرجاع نشط، اختبارات متعددة الخيارات، امتحان مؤقت، مراجعة متباعدة ومعجم ثلاثي اللغات.',
        en: 'Active-recall flashcards, quizzes, timed mock exam, spaced repetition, and AR/FR/EN legal glossary.',
      },
      target: 'study',
      meta: {
        fr: `${flashcards.length} cartes actives · AR / FR / EN`,
        ar: `${flashcards.length} بطاقات · عربي / فرنسي / إنجليزي`,
        en: `${flashcards.length} active cards · AR / FR / EN`,
      },
    },
    {
      index: '04',
      title: {
        fr: 'Rédaction académique & gouvernance',
        ar: 'البحث الأكاديمي والحوكمة',
        en: 'Academic editor & governance',
      },
      description: {
        fr: 'Éditeur multi-chapitres avec impression configurable, export local, collaboration privée et circuit d’approbation.',
        ar: 'محرر متعدد الفصول مع طباعة قابلة للضبط وتصدير محلي وتعاون خاص ومسار مصادقة إدارية.',
        en: 'Multi-chapter editor with configurable print preview, local export, private collaboration, and approval workflow.',
      },
      target: 'research',
      meta: {
        fr: `${projects.length} brouillon(s) local(aux)`,
        ar: `${projects.length} مسودة محلية`,
        en: `${projects.length} local draft(s)`,
      },
    },
  ];

  const reliabilityStates = [
    {
      icon: CheckCircle2,
      colorClass: 'text-[var(--status-confirmed)]',
      label: {
        fr: 'Information confirmée',
        ar: 'معلومة مؤكدة',
        en: 'Confirmed information',
      },
      text: {
        fr: 'Appuyée sur un texte officiel vérifié ou un portail institutionnel identifié avec date de consultation.',
        ar: 'مستندة إلى نص رسمي موثق أو بوابة مؤسساتية معروفة مع تاريخ المراجعة.',
        en: 'Backed by a verified official text or recognized institutional portal with verification date.',
      },
    },
    {
      icon: AlertTriangle,
      colorClass: 'text-[var(--status-review)]',
      label: {
        fr: 'Information nécessitant une vérification',
        ar: 'معلومة تحتاج إلى تحقق',
        en: 'Needs verification',
      },
      text: {
        fr: 'Élément doctrinal, modification potentielle ou référence en attente de contrôle administratif.',
        ar: 'رأي فقهي أو تعديل محتمل أو مرجع بانتظار المراجعة الإدارية.',
        en: 'Doctrinal point, possible amendment, or reference pending administrative review.',
      },
    },
    {
      icon: HelpCircle,
      colorClass: 'text-[var(--status-missing)]',
      label: {
        fr: 'Absence de source fiable',
        ar: 'غياب مصدر موثوق',
        en: 'No reliable source',
      },
      text: {
        fr: 'Déclarée explicitement. MIZAN ne fabrique ni lois, ni numéros d’articles, ni décisions judiciaires.',
        ar: 'يُصرَّح بذلك بوضوح. لا يختلق ميزان أي قوانين أو أرقام مواد أو قرارات قضائية.',
        en: 'Declared explicitly. MIZAN never invents statutes, article numbers, or court decisions.',
      },
    },
  ];

  const pathways: StudyPathwayId[] = [
    'foundations',
    'exams',
    'methodology',
    'memorization',
    'comprehension',
  ];

  return (
    <div className="space-y-20" data-testid="home-sections-container">
      {/* SECTION 1 — Hero éditorial */}
      <section
        aria-labelledby="home-hero-heading"
        className="grid gap-10 lg:grid-cols-12 items-stretch pt-2"
      >
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-medium tracking-wide text-[var(--brass)] mb-4">
            {UI.home.eyebrow[language]}
          </p>
          <h1
            id="home-hero-heading"
            className="font-serif-display text-4xl sm:text-5xl font-semibold leading-[1.12] tracking-tight text-[var(--ink-primary)] [text-wrap:balance]"
          >
            {UI.home.heroTitle[language]}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[var(--ink-secondary)] max-w-xl">
            {UI.home.heroLead[language]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setPage('library')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              {UI.home.ctaPrimary[language]}
            </button>
            <button
              type="button"
              onClick={() => setPage('study')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] text-sm font-medium hover:bg-[var(--bg-subtle)] transition-colors whitespace-nowrap shrink-0"
            >
              {UI.home.ctaSecondary[language]}
            </button>
          </div>

          <p className="mt-8 pt-5 border-t border-[var(--border-hairline)] text-xs text-[var(--ink-muted)] flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{OFFICIAL_SOURCES.length} {language === 'ar' ? 'بوابات رسمية مفهرسة' : language === 'en' ? 'official portals indexed' : 'portails officiels référencés'}</span>
            <span aria-hidden="true">·</span>
            <span>{language === 'ar' ? 'عربي / فرنسي / إنجليزي' : 'AR / FR / EN'}</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>{UI.part1Notice[language]}</span>
          </p>
        </div>

        <div className="lg:col-span-6 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
          <ImageWithFallback
            src={HERO_IMAGES.libraryHero}
            alt={
              language === 'ar'
                ? 'مكتبة قانونية معاصرة بأعمدة حجرية وطاولات قراءة'
                : 'Bibliothèque juridique contemporaine avec colonnades en pierre et tables de lecture'
            }
            className="w-full h-72 sm:h-96 lg:h-full"
            aspectClass="aspect-[16/10]"
          />
        </div>
      </section>

      {/* SECTION 2 — Quatre pôles de travail */}
      <section aria-labelledby="home-pillars-heading" className="border-t border-[var(--border-hairline)] pt-14">
        <div className="max-w-2xl mb-10">
          <h2
            id="home-pillars-heading"
            className="font-serif-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] [text-wrap:balance]"
          >
            {UI.home.section2Title[language]}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
            {UI.home.section2Subtitle[language]}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => (
            <button
              key={pillar.index}
              type="button"
              onClick={() => setPage(pillar.target)}
              className="group text-start flex flex-col justify-between p-6 sm:p-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono-ref text-xs text-[var(--brass)]">{pillar.index}</span>
                  <span className="text-xs text-[var(--ink-muted)]">{pillar.meta[language]}</span>
                </div>
                <h3 className="font-serif-display text-xl font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {pillar.title[language]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {pillar.description[language]}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-medium text-[var(--accent)]">
                <span>
                  {language === 'ar' ? 'فتح الوحدة' : language === 'en' ? 'Open module' : 'Ouvrir le module'}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 3 — Fiabilité documentaire & cycle de vie */}
      <section aria-labelledby="home-reliability-heading" className="border-t border-[var(--border-hairline)] pt-14">
        <div className="grid gap-10 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
            <ImageWithFallback
              src={HERO_IMAGES.legalCodex}
              alt={
                language === 'ar'
                  ? 'مجلدات مرجعية قانونية على حجر طبيعي'
                  : 'Ouvrages de référence juridique posés sur pierre calcaire'
              }
              className="w-full h-64 lg:h-full"
              aspectClass="aspect-[4/3]"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <h2
              id="home-reliability-heading"
              className="font-serif-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] [text-wrap:balance]"
            >
              {UI.home.section3Title[language]}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {UI.home.section3Subtitle[language]}
            </p>

            <div className="mt-7 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {reliabilityStates.map((st) => {
                const Icon = st.icon;
                return (
                  <div key={st.label.fr} className="py-4 flex items-start gap-3.5">
                    <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${st.colorClass}`} aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                        {st.label[language]}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {st.text[language]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <button
                type="button"
                onClick={() => setPage('sources')}
                className="font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
              >
                {language === 'ar'
                  ? 'استعراض المصادر الرسمية'
                  : language === 'en'
                  ? 'Review official sources'
                  : 'Consulter les sources officielles'}
              </button>
              <button
                type="button"
                onClick={() => setPage('search')}
                className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:underline whitespace-nowrap"
              >
                {language === 'ar'
                  ? 'فتح محرك البحث القانوني'
                  : language === 'en'
                  ? 'Open legal search engine'
                  : 'Ouvrir la recherche spécialisée'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — Parcours recommandés & espace de travail */}
      <section aria-labelledby="home-pathways-heading" className="border-t border-[var(--border-hairline)] pt-14 pb-4">
        <div className="grid gap-10 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h2
              id="home-pathways-heading"
              className="font-serif-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] [text-wrap:balance]"
            >
              {UI.home.section4Title[language]}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {UI.home.section4Subtitle[language]}
            </p>

            <ul className="mt-6 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {pathways.map((pw, idx) => (
                <li key={pw}>
                  <button
                    type="button"
                    onClick={() => setPage('study')}
                    className="w-full py-3.5 flex items-center justify-between gap-4 text-start group hover:bg-[var(--bg-subtle)]/60 px-2 -mx-2 rounded-md transition-colors"
                  >
                    <span className="flex items-center gap-4 min-w-0">
                      <span className="font-mono-ref text-xs text-[var(--ink-muted)] shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent)] truncate">
                        {PATHWAY_LABELS[pw][language]}
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] shrink-0 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
              <button
                type="button"
                onClick={() => setPage('dictionary')}
                className="font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
              >
                {language === 'ar' ? 'المعجم القانوني' : language === 'en' ? 'Legal dictionary' : 'Dictionnaire trilingue'}
              </button>
              <button
                type="button"
                onClick={() => setPage('research')}
                className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:underline whitespace-nowrap"
              >
                {language === 'ar' ? 'محرر البحث الأكاديمي' : language === 'en' ? 'Academic editor' : 'Éditeur académique'}
              </button>
              <button
                type="button"
                onClick={() => setPage('admin')}
                className="font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:underline whitespace-nowrap"
              >
                {language === 'ar' ? 'الحوكمة والأدوار' : language === 'en' ? 'Governance & roles' : 'Gouvernance & rôles'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
            <ImageWithFallback
              src={HERO_IMAGES.studyDesk}
              alt={
                language === 'ar'
                  ? 'مكتب دراسة وبحث قانوني منظم'
                  : 'Bureau de recherche juridique et cahier ouvert'
              }
              className="w-full h-64 lg:h-full"
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
