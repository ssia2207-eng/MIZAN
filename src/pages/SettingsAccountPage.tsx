import React from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { ROLE_LABELS, UI } from '../i18n/translations';
import { PageHeader, Part2Notice } from '../components/ui';
import type { Language, ThemeMode, UserRole } from '../types/mizan';

const PROFILE_ROLES: UserRole[] = [
  'general',
  'student',
  'researcher',
  'teacher',
  'professional',
];

export const SettingsAccountPage: React.FC = () => {
  const {
    language,
    setLanguage,
    themeMode,
    setThemeMode,
    a11y,
    setA11y,
    profile,
    updateProfile,
    setPreviewRole,
    isOnline,
  } = useMizan();

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={language === 'ar' ? 'التفضيلات وإمكانية الوصول والخصوصية' : language === 'en' ? 'Preferences, accessibility & privacy' : 'Préférences, accessibilité & compte'}
        title={language === 'ar' ? 'الحساب والإعدادات' : language === 'en' ? 'Account & Settings' : 'Compte et paramètres'}
        subtitle={
          language === 'ar'
            ? 'تحكم في اللغة والاتجاه (RTL/LTR)، المظهر (فاتح/داكن/النظام)، إمكانية الوصول، والملف المحلي.'
            : language === 'en'
            ? 'Configure language and direction (RTL/LTR), theme (light/dark/system), accessibility, and local profile preferences.'
            : 'Réglez la langue (AR RTL / FR / EN), le thème (clair / sombre / système), l’accessibilité et vos préférences locales.'
        }
      />

      {/* Appearance & Language */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-6">
        <h2 className="font-serif-display text-xl font-semibold text-[var(--ink-primary)]">
          {language === 'ar' ? 'اللغة والمظهر' : language === 'en' ? 'Language & appearance' : 'Langue et affichage'}
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2.5">
            <p className="text-xs font-medium text-[var(--ink-secondary)]">
              {language === 'ar' ? 'اللغة واتجاه الواجهة' : language === 'en' ? 'Language & text direction' : 'Langue et sens d’écriture (RTL / LTR)'}
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['ar', 'العربية (RTL)'],
                  ['fr', 'Français (LTR)'],
                  ['en', 'English (LTR)'],
                ] as Array<[Language, string]>
              ).map(([lng, lbl]) => (
                <button
                  key={lng}
                  type="button"
                  onClick={() => setLanguage(lng)}
                  aria-pressed={language === lng}
                  className={`px-4 py-2 rounded-md border text-xs font-medium transition-colors whitespace-nowrap ${
                    language === lng
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-medium text-[var(--ink-secondary)]">
              {language === 'ar' ? 'المظهر' : language === 'en' ? 'Theme mode' : 'Mode d’affichage'}
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['light', UI.themeLight[language], Sun],
                  ['dark', UI.themeDark[language], Moon],
                  ['system', UI.themeSystem[language], Monitor],
                ] as Array<[ThemeMode, string, React.ComponentType<{ className?: string }>]>
              ).map(([mode, lbl, Icon]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setThemeMode(mode)}
                  aria-pressed={themeMode === mode}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md border text-xs font-medium transition-colors whitespace-nowrap ${
                    themeMode === mode
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Accessibility */}
        <div className="pt-5 border-t border-[var(--border-hairline)] space-y-3">
          <p className="text-xs font-medium text-[var(--ink-secondary)]">
            {language === 'ar' ? 'إمكانية الوصول' : language === 'en' ? 'Accessibility' : 'Préférences d’accessibilité'}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--ink-primary)]">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={a11y.largeText}
                onChange={(e) => setA11y({ largeText: e.target.checked })}
                className="accent-[var(--accent)]"
              />
              <span>{language === 'ar' ? 'تكبير الخط' : language === 'en' ? 'Larger text' : 'Texte agrandi'}</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={a11y.highContrast}
                onChange={(e) => setA11y({ highContrast: e.target.checked })}
                className="accent-[var(--accent)]"
              />
              <span>{language === 'ar' ? 'تباين أعلى' : language === 'en' ? 'High contrast' : 'Contraste renforcé'}</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={a11y.reduceMotion}
                onChange={(e) => setA11y({ reduceMotion: e.target.checked })}
                className="accent-[var(--accent)]"
              />
              <span>{language === 'ar' ? 'تقليل الحركة' : language === 'en' ? 'Reduce motion' : 'Réduire les animations'}</span>
            </label>
          </div>
        </div>
      </section>

      {/* Local Profile */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5">
        <h2 className="font-serif-display text-xl font-semibold text-[var(--ink-primary)]">
          {language === 'ar' ? 'الملف الشخصي المحلي' : language === 'en' ? 'Local profile' : 'Profil local'}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label htmlFor="prof-name" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
              {language === 'ar' ? 'الاسم المعروض' : 'Nom affiché'}
            </label>
            <input
              id="prof-name"
              type="text"
              value={profile.displayName}
              onChange={(e) => updateProfile({ displayName: e.target.value })}
              className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--ink-primary)]"
            />
          </div>
          <div>
            <label htmlFor="prof-role" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
              {language === 'ar' ? 'الملف المفضل' : 'Profil d’usage (incl. Utilisateur général)'}
            </label>
            <select
              id="prof-role"
              value={profile.role}
              onChange={(e) => setPreviewRole(e.target.value as UserRole)}
              className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--ink-primary)]"
            >
              {PROFILE_ROLES.map((r) => (
                <option key={r} value={r}>
                  {ROLE_LABELS[r][language]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="prof-inst" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
              {language === 'ar' ? 'المؤسسة / الجامعة' : 'Établissement (optionnel)'}
            </label>
            <input
              id="prof-inst"
              type="text"
              value={profile.institution}
              onChange={(e) => updateProfile({ institution: e.target.value })}
              placeholder={language === 'ar' ? 'كلية الحقوق...' : 'Faculté de droit...'}
              className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--ink-primary)]"
            />
          </div>
        </div>
        <p className="text-xs text-[var(--ink-muted)]">{UI.saveLocal[language]}</p>
      </section>

      {/* Auth, Security, Freemium & Offline Overview (Part 2) */}
      <section className="space-y-4">
        <Part2Notice
          lang={language}
          message={
            language === 'ar'
              ? 'التسجيل بالبريد الإلكتروني وكلمة المرور، الدخول عبر Google، التحقق، استعادة كلمة المرور، 2FA، إدارة الجلسات والنسخ الاحتياطي المشفّر تُربط جميعها في المرحلة الثانية.'
              : language === 'en'
              ? 'Email/password registration, Google sign-in, verification, password reset, 2FA, session management, and encrypted backups connect in Part 2.'
              : 'L’inscription e-mail/mot de passe, la connexion Google, la vérification d’e-mail, la réinitialisation, la 2FA, la gestion des appareils/sessions et les sauvegardes chiffrées seront activées en Partie 2.'
          }
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-2.5 text-sm">
            <h3 className="font-serif-display text-lg font-semibold text-[var(--ink-primary)]">
              {language === 'ar' ? 'النموذج الاقتصادي (Freemium)' : 'Modèle Freemium préparé'}
            </h3>
            <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
              {language === 'ar'
                ? 'تبقى الخدمات الأساسية مجانية (البحث الأساسي، المكتبة الأساسية، المعجم، أساسيات المساعد والدراسة). لا توجد أي أسعار أو مدفوعات مفعّلة دون موافقة المالكة.'
                : 'Les fonctions essentielles restent gratuites (recherche de base, bibliothèque essentielle, dictionnaire, fonctions de base de l’assistant et du centre d’étude). Aucun tarif ni paiement n’est activé sans décision explicite de la propriétaire.'}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-2.5 text-sm">
            <h3 className="font-serif-display text-lg font-semibold text-[var(--ink-primary)]">
              {language === 'ar' ? 'الحالة دون اتصال (PWA)' : 'Connexion & accès hors ligne'}
            </h3>
            <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
              {isOnline
                ? language === 'ar'
                  ? 'الجهاز متصل حالياً. التثبيت كتطبيق ويب تقدمي والمزامنة الحذرة عند عودة الاتصال مقررّان في المرحلة الثانية.'
                  : 'Appareil actuellement connecté. Le Service Worker PWA et la synchronisation prudente avec gestion des conflits seront finalisés en Partie 2.'
                : language === 'ar'
                ? 'أنت غير متصل. تبقى المفضلة والمسودات وبطاقات الدراسة متاحة محلياً.'
                : 'Vous êtes hors ligne. Les favoris, brouillons et fiches locales restent accessibles.'}
            </p>
          </div>
        </div>
      </section>

      {/* Help Center & Quick Guide */}
      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-3 text-sm">
        <h2 className="font-serif-display text-xl font-semibold text-[var(--ink-primary)]">
          {language === 'ar' ? 'مركز المساعدة والدليل السريع' : language === 'en' ? 'Help center & guide' : 'Guide rapide & centre d’aide'}
        </h2>
        <div className="divide-y divide-[var(--border-hairline)] text-xs text-[var(--ink-secondary)]">
          <details className="py-3">
            <summary className="cursor-pointer font-semibold text-[var(--ink-primary)]">
              {language === 'ar'
                ? 'ما الفرق بين البحث الشامل ومحرك البحث القانوني؟'
                : 'Quelle différence entre la recherche globale et la recherche juridique ?'}
            </summary>
            <p className="mt-2 leading-relaxed">
              {language === 'ar'
                ? 'البحث الشامل (⌘K) يتيح التنقل السريع بين الصفحات والمعجم ومشاريعك المحلية، بينما يخصص محرك البحث القانوني للنصوص الرسمية والمرشحات الزمنية وأرقام المواد.'
                : 'La recherche globale (⌘K) permet de naviguer rapidement entre les modules, le dictionnaire et vos projets locaux. Le moteur spécialisé est dédié exclusivement aux textes juridiques, filtres par date/type et numéros d’articles.'}
            </p>
          </details>
          <details className="py-3">
            <summary className="cursor-pointer font-semibold text-[var(--ink-primary)]">
              {language === 'ar'
                ? 'لماذا لا تعرض المكتبة نصوص قوانين كاملة في المرحلة الأولى؟'
                : 'Pourquoi la bibliothèque n’affiche-t-elle pas de textes de loi complets en Partie 1 ?'}
            </summary>
            <p className="mt-2 leading-relaxed">
              {language === 'ar'
                ? 'لا نختلق أي مادة قانونية أو قرار قضائي. تقتصر المرحلة الأولى على البنية الهيكلية والروابط الرسمية الحقيقية إلى حين ربط قاعدة البيانات الموثقة في المرحلة الثانية.'
                : 'Par exigence de fiabilité, MIZAN ne crée aucune loi fictive. La Partie 1 valide l’interface, les flux de lecture/comparaison et les liens vers les portails officiels réels avant la connexion à la base vérifiée en Partie 2.'}
            </p>
          </details>
        </div>
      </section>
    </div>
  );
};
