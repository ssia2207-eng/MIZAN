import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { ROLE_LABELS } from '../i18n/translations';
import { PageHeader, Part2Notice } from '../components/ui';
import type { UserRole } from '../types/mizan';

const ROLES_OVERVIEW: Array<{
  role: UserRole;
  scope: Record<'fr' | 'ar' | 'en', string>;
}> = [
  {
    role: 'owner',
    scope: {
      fr: 'Autorité administrative supérieure. Approbation obligatoire pour toute modification majeure, suppression ou changement de droits.',
      ar: 'السلطة الإدارية العليا. موافقة إلزامية لأي تعديل جوهري أو حذف أو تغيير صلاحيات.',
      en: 'Top administrative authority. Explicit approval required for major edits, deletions, and role changes.',
    },
  },
  {
    role: 'admin',
    scope: {
      fr: 'Coordination générale et propositions soumises à validation de la propriétaire pour les opérations sensibles.',
      ar: 'التنسيق العام ورفع العمليات الحساسة لمصادقة المالكة.',
      en: 'General coordination; submits sensitive actions for owner approval.',
    },
  },
  {
    role: 'moderator',
    scope: {
      fr: 'Vérification de provenance, licences et qualité des documents proposés à la bibliothèque.',
      ar: 'التحقق من مصدر وجودة وتراخيص الوثائق المقترحة للمكتبة.',
      en: 'Checks provenance, licensing, and quality of submitted library documents.',
    },
  },
  {
    role: 'tech_supervisor',
    scope: {
      fr: 'Suivi technique, erreurs IA, sauvegardes et continuité (sans pouvoir modifier les validations juridiques seul).',
      ar: 'المتابعة التقنية وأخطاء الذكاء الاصطناعي والنسخ الاحتياطية.',
      en: 'Technical oversight, AI error tracking, backups, and continuity.',
    },
  },
  {
    role: 'teacher',
    scope: {
      fr: 'Proposition de cours et examens (publication publique soumise à approbation administrative).',
      ar: 'اقتراح الدروس والامتحانات (النشر العام خاضع للموافقة الإدارية).',
      en: 'Proposes courses and exams (public release requires admin approval).',
    },
  },
  {
    role: 'student',
    scope: {
      fr: 'Bibliothèque, dictionnaire, centre d’étude, projets académiques privés et favoris.',
      ar: 'المكتبة والمعجم ومركز الدراسة والمشاريع الخاصة والمفضلة.',
      en: 'Library, dictionary, study center, private academic drafts, and favorites.',
    },
  },
  {
    role: 'researcher',
    scope: {
      fr: 'Recherche avancée, éditeur académique, bibliographies et collaboration privée.',
      ar: 'البحث المتقدم والمحرر الأكاديمي والببليوغرافيا والتعاون الخاص.',
      en: 'Advanced search, academic editor, bibliography, and private collaboration.',
    },
  },
  {
    role: 'professional',
    scope: {
      fr: 'Veille juridique, analyse de documents privés et comparaison des versions.',
      ar: 'المتابعة القانونية وتحليل الوثائق الخاصة ومقارنة النسخ.',
      en: 'Legal tracking, private document analysis, and version comparison.',
    },
  },
  {
    role: 'general',
    scope: {
      fr: 'Accès aux services publics essentiels et gestion de ses préférences personnelles.',
      ar: 'الوصول إلى الخدمات العامة الأساسية وإدارة التفضيلات الشخصية.',
      en: 'Access to essential public services and personal preferences.',
    },
  },
];

export const AdminPage: React.FC = () => {
  const { language, approvals, decideApprovalLocal } = useMizan();

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={language === 'ar' ? 'الحوكمة وسلطة المالكة' : language === 'en' ? 'Governance & owner authority' : 'Gouvernance, rôles & approbations'}
        title={language === 'ar' ? 'لوحة الإدارة والحوكمة' : language === 'en' ? 'Administration Console' : 'Tableau d’administration'}
        subtitle={
          language === 'ar'
            ? 'هيكل الأدوار التسعة ونظام الموافقات. تُفرض الصلاحيات فعلياً على الخادم وقاعدة البيانات في المرحلة الثانية.'
            : language === 'en'
            ? 'Nine-role structure and approval workflow. Permissions will be strictly enforced server-side in Part 2.'
            : 'Architecture des 9 rôles et file d’approbation de la propriétaire. Masquer un bouton ne remplace jamais une vérification serveur (Partie 2).'
        }
      />

      <Part2Notice
        lang={language}
        message={
          language === 'ar'
            ? 'هذه الصفحة تعرض البنية التفاعلية فقط. أي قرار تتخذه هنا يُحفظ محلياً كمعاينة ولا يعدّل أي صلاحية أو وثيقة على الخادم.'
            : language === 'en'
            ? 'This screen previews the governance workflow locally only. Actions here do not change server permissions or live data.'
            : 'Aperçu d’interface uniquement : les décisions prises ici sont locales et n’accordent aucun droit réel tant que le Backend et les règles serveur ne sont pas activés (Partie 2).'
        }
      />

      {/* Owner Approval Workflow Queue */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 font-serif-display text-2xl font-semibold text-[var(--ink-primary)]">
          <ShieldCheck className="h-5 w-5 text-[var(--brass)]" aria-hidden="true" />
          {language === 'ar'
            ? 'طابور موافقات مالكة ميزان'
            : language === 'en'
            ? 'Owner approval workflow queue'
            : 'Circuit d’approbation de la propriétaire'}
        </h2>

        <div className="divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {approvals.map((req) => (
            <article key={req.id} className="p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                    {req.title[language]}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)] tabular-nums">
                    {req.author} · {req.timestamp}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold ${
                    req.decision === 'approved'
                      ? 'text-[var(--status-confirmed)]'
                      : req.decision === 'rejected'
                      ? 'text-[var(--status-missing)]'
                      : 'text-[var(--status-review)]'
                  }`}
                >
                  {req.decision === 'approved'
                    ? language === 'ar' ? 'موافقة (معاينة محلية)' : 'Approuvé (aperçu local)'
                    : req.decision === 'rejected'
                    ? language === 'ar' ? 'مرفوض (معاينة محلية)' : 'Refusé (aperçu local)'
                    : language === 'ar' ? 'بانتظار القرار' : 'En attente'}
                </span>
              </div>

              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {req.proposedChange[language]}
              </p>

              {req.executedBy && (
                <p className="text-xs text-[var(--ink-muted)]">
                  {language === 'ar' ? 'نُفّذ بواسطة: ' : 'Exécuté par : '}
                  {req.executedBy}
                </p>
              )}

              {req.decision === 'pending' && (
                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => decideApprovalLocal(req.id, 'approved')}
                    className="px-3.5 py-1.5 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-hover)]"
                  >
                    {language === 'ar' ? 'محاكاة الموافقة' : 'Tester l’approbation (local)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => decideApprovalLocal(req.id, 'rejected')}
                    className="px-3.5 py-1.5 rounded-md border border-[var(--border-strong)] text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                  >
                    {language === 'ar' ? 'رفض' : 'Refuser (local)'}
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 9 Roles Matrix */}
      <section className="space-y-4 border-t border-[var(--border-hairline)] pt-8">
        <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink-primary)]">
          {language === 'ar' ? 'مصفوفة الأدوار التسعة' : language === 'en' ? 'Nine-role permissions matrix' : 'Référentiel des 9 rôles'}
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <table className="w-full text-sm">
            <thead className="bg-[var(--bg-subtle)] text-xs text-[var(--ink-secondary)]">
              <tr>
                <th className="text-start px-5 py-3 font-medium whitespace-nowrap">
                  {language === 'ar' ? 'الدور' : language === 'en' ? 'Role' : 'Profil'}
                </th>
                <th className="text-start px-5 py-3 font-medium">
                  {language === 'ar' ? 'نطاق الصلاحيات المقرر (المرحلة 2)' : language === 'en' ? 'Intended scope (Part 2)' : 'Périmètre prévu côté serveur (Partie 2)'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)] text-xs">
              {ROLES_OVERVIEW.map((r) => (
                <tr key={r.role}>
                  <td className="px-5 py-3.5 font-semibold text-[var(--ink-primary)] whitespace-nowrap">
                    {ROLE_LABELS[r.role][language]}
                  </td>
                  <td className="px-5 py-3.5 text-[var(--ink-secondary)] leading-relaxed">
                    {r.scope[language]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
