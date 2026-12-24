import React from 'react';
import { ExternalLink, ShieldAlert } from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { OFFICIAL_SOURCES } from '../data/seed';
import { sanitizeExternalUrl } from '../utils/logic';
import { PageHeader, Part2Notice } from '../components/ui';

export const SourcesPage: React.FC = () => {
  const { language, setPage } = useMizan();

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={language === 'ar' ? 'الرصد القانوني والتحقق' : language === 'en' ? 'Official monitoring & review' : 'Suivi & vérification documentaire'}
        title={language === 'ar' ? 'المصادر الرسمية والتحديث' : language === 'en' ? 'Official Sources & Updates' : 'Sources officielles et actualisation'}
        subtitle={
          language === 'ar'
            ? 'لا يُدرج أي نص جديد أو تعديل كبيانات معتمدة دون فحص المصدر الأصلي ومصادقة الإدارة.'
            : language === 'en'
            ? 'No new publication or amendment is ever published as validated data without checking the original source and administrative approval.'
            : 'Aucune nouvelle publication ni modification juridique n’est intégrée automatiquement sans vérification administrative et validation de la provenance.'
        }
      />

      <Part2Notice
        lang={language}
        message={
          language === 'ar'
            ? 'المراقبة الآلية للبوابات غير مفعّلة في المرحلة الأولى. تقتصر هذه الصفحة على سجل المصادر الرسمية الحقيقية وشرح مسار المراجعة القانونية.'
            : language === 'en'
            ? 'Automated portal monitoring is not enabled in Part 1. This view registers the real official portals and outlines the verification workflow.'
            : 'La surveillance automatisée des sources n’est pas active en Partie 1. Cette page répertorie les portails institutionnels réels et décrit le circuit de validation administrative prévu en Partie 2.'
        }
      />

      <div className="grid gap-5 md:grid-cols-2">
        {OFFICIAL_SOURCES.map((src) => (
          <article
            key={src.id}
            className="p-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col justify-between gap-4"
          >
            <div>
              <p className="text-xs text-[var(--ink-muted)]">
                {src.organization[language]} · {src.cadence[language]}
              </p>
              <h2 className="mt-1.5 font-serif-display text-xl font-semibold text-[var(--ink-primary)]">
                {src.name[language]}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {src.statusNote[language]}
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-[var(--ink-muted)]">
                {src.accessType === 'manual_review'
                  ? language === 'ar'
                    ? 'إدخال يدوي / فحص شروط الوصول'
                    : language === 'en'
                    ? 'Manual check / access review'
                    : 'Contrôle manuel / conditions d’accès'
                  : language === 'ar'
                  ? 'بوابة عامة مرجعية'
                  : language === 'en'
                  ? 'Public reference portal'
                  : 'Portail public de référence'}
              </span>
              <a
                href={sanitizeExternalUrl(src.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
              >
                {language === 'ar' ? 'زيارة البوابة' : language === 'en' ? 'Visit portal' : 'Consulter le portail'}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Verification workflow steps */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <div className="flex items-start gap-3 mb-5">
          <ShieldAlert className="h-5 w-5 text-[var(--brass)] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-[var(--ink-primary)]">
              {language === 'ar'
                ? 'مسار التحقق قبل النشر (المرحلة 2)'
                : language === 'en'
                ? 'Pre-publication verification workflow (Part 2)'
                : 'Circuit de vérification avant publication (Partie 2)'}
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              {language === 'ar'
                ? 'يُطبّق على كل نص جديد أو تعديل أو إلغاء أو مقترح مستخدم.'
                : 'Appliqué à tout nouveau texte, modification, abrogation ou proposition d’utilisateur.'}
            </p>
          </div>
        </div>

        <ol className="grid gap-4 sm:grid-cols-4 text-sm">
          {[
            {
              step: '01',
              title: { fr: 'Détection / Dépôt', ar: 'الرصد أو الإيداع', en: 'Detection / Intake' },
              desc: { fr: 'Enregistrement de la source et de la date.', ar: 'تسجيل المصدر والتاريخ.', en: 'Record source and date.' },
            },
            {
              step: '02',
              title: { fr: 'Contrôle juridique', ar: 'المراجعة القانونية', en: 'Legal check' },
              desc: { fr: 'Comparaison avec la version antérieure et les droits.', ar: 'مقارنة النسخة والتحقق من الحقوق.', en: 'Compare version and rights.' },
            },
            {
              step: '03',
              title: { fr: 'File d’approbation', ar: 'طابور المصادقة', en: 'Approval queue' },
              desc: { fr: 'Validation modérateur / propriétaire selon sensibilité.', ar: 'مصادقة المشرف أو المالكة.', en: 'Moderator / owner review.' },
            },
            {
              step: '04',
              title: { fr: 'Indexation & alerte', ar: 'الفهرسة والتنبيه', en: 'Index & notify' },
              desc: { fr: 'Publication vérifiée et notification ciblée.', ar: 'نشر موثق وإشعار المستخدمين.', en: 'Verified publish & notify.' },
            },
          ].map((s) => (
            <li key={s.step} className="border-t border-[var(--border-hairline)] pt-3">
              <span className="font-mono-ref text-xs text-[var(--brass)]">{s.step}</span>
              <p className="mt-1 font-semibold text-[var(--ink-primary)]">{s.title[language]}</p>
              <p className="mt-1 text-xs text-[var(--ink-secondary)] leading-relaxed">{s.desc[language]}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => setPage('admin')}
            className="text-sm font-medium text-[var(--accent)] hover:underline"
          >
            {language === 'ar'
              ? 'عرض لوحة الموافقات الإدارية ←'
              : language === 'en'
              ? 'Open administration approval queue →'
              : 'Voir la file d’approbation administrative →'}
          </button>
        </div>
      </section>
    </div>
  );
};
