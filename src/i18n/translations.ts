import type {
  Language,
  LibraryCategoryId,
  PageId,
  StudyPathwayId,
  UserRole,
  VerificationStatus,
} from '../types/mizan';

export const CATEGORY_LABELS: Record<LibraryCategoryId, Record<Language, string>> = {
  constitution: {
    fr: 'Constitution algérienne',
    ar: 'الدستور الجزائري',
    en: 'Algerian Constitution',
  },
  laws: { fr: 'Lois', ar: 'القوانين', en: 'Laws' },
  ordinances: { fr: 'Ordonnances', ar: 'الأوامر', en: 'Ordinances' },
  decrees: { fr: 'Décrets', ar: 'المراسيم', en: 'Decrees' },
  orders: { fr: 'Arrêtés', ar: 'القرارات', en: 'Ministerial Orders' },
  official_gazette: {
    fr: 'Journal officiel',
    ar: 'الجريدة الرسمية',
    en: 'Official Gazette',
  },
  jurisprudence: {
    fr: 'Jurisprudence publiée',
    ar: 'الاجتهاد القضائي المنشور',
    en: 'Published Jurisprudence',
  },
  books: {
    fr: 'Ouvrages et références',
    ar: 'المؤلفات والمراجع القانونية',
    en: 'Legal Books & References',
  },
  theses: {
    fr: 'Mémoires et thèses',
    ar: 'المذكرات والأطروحات',
    en: 'Dissertations & Theses',
  },
  treaties: {
    fr: 'Traités et conventions',
    ar: 'المعاهدات والاتفاقيات الدولية',
    en: 'Treaties & Conventions',
  },
  regulations: {
    fr: 'Textes réglementaires',
    ar: 'النصوص التنظيمية',
    en: 'Regulatory Texts',
  },
  doctrine: {
    fr: 'Doctrine et études',
    ar: 'الفقه والدراسات القانونية',
    en: 'Doctrine & Legal Studies',
  },
  journals: {
    fr: 'Revues et articles',
    ar: 'المجلات والمقالات العلمية',
    en: 'Journals & Articles',
  },
  courses: {
    fr: 'Cours universitaires',
    ar: 'الدروس الجامعية',
    en: 'University Courses',
  },
  comparative: {
    fr: 'Sources comparatives étrangères',
    ar: 'المصادر المقارنة الأجنبية',
    en: 'Comparative Foreign Sources',
  },
};

export const ROLE_LABELS: Record<UserRole, Record<Language, string>> = {
  owner: { fr: 'Propriétaire de MIZAN', ar: 'مالكة ميزان', en: 'MIZAN Owner' },
  admin: { fr: 'Administrateur', ar: 'مدير النظام', en: 'Administrator' },
  moderator: {
    fr: 'Modérateur de bibliothèque',
    ar: 'مشرف المكتبة',
    en: 'Library Moderator',
  },
  tech_supervisor: {
    fr: 'Superviseur technique',
    ar: 'المشرف التقني',
    en: 'Technical Supervisor',
  },
  teacher: { fr: 'Enseignant', ar: 'أستاذ جامعي', en: 'Teacher' },
  student: { fr: 'Étudiant', ar: 'طالب حقوق', en: 'Student' },
  researcher: { fr: 'Chercheur', ar: 'باحث قانوني', en: 'Researcher' },
  professional: {
    fr: 'Professionnel',
    ar: 'ممارس قانوني',
    en: 'Legal Professional',
  },
  general: {
    fr: 'Utilisateur général',
    ar: 'مستخدم عام',
    en: 'General User',
  },
};

export const STATUS_LABELS: Record<VerificationStatus, Record<Language, string>> = {
  official: { fr: 'Officiel', ar: 'رسمي', en: 'Official' },
  verified: { fr: 'Vérifié', ar: 'موثق', en: 'Verified' },
  unverified: { fr: 'Non vérifié', ar: 'غير موثق', en: 'Unverified' },
  template: {
    fr: 'Exemple de structure',
    ar: 'نموذج هيكلي',
    en: 'Structural example',
  },
};

export const PATHWAY_LABELS: Record<StudyPathwayId, Record<Language, string>> = {
  foundations: {
    fr: 'Apprendre le droit depuis le début',
    ar: 'تعلم القانون من البداية',
    en: 'Learn law from the ground up',
  },
  exams: {
    fr: 'Préparer les examens universitaires',
    ar: 'التحضير للامتحانات الجامعية',
    en: 'Prepare for university exams',
  },
  methodology: {
    fr: 'Méthodologie de la réponse juridique',
    ar: 'منهجية الإجابة القانونية',
    en: 'Legal answer methodology',
  },
  memorization: {
    fr: 'Techniques de mémorisation',
    ar: 'تقنيات الحفظ والاسترجاع',
    en: 'Memorization techniques',
  },
  comprehension: {
    fr: 'Compréhension et révision',
    ar: 'الفهم والمراجعة المركزة',
    en: 'Comprehension & revision',
  },
};

export const NAV_GROUPS: Array<{
  title: Record<Language, string>;
  items: Array<{ id: PageId; label: Record<Language, string> }>;
}> = [
  {
    title: { fr: 'Général', ar: 'الرئيسية', en: 'General' },
    items: [{ id: 'home', label: { fr: 'Accueil', ar: 'الصفحة الرئيسية', en: 'Home' } }],
  },
  {
    title: { fr: 'Documentation juridique', ar: 'التوثيق القانوني', en: 'Legal Documentation' },
    items: [
      { id: 'library', label: { fr: 'Bibliothèque', ar: 'المكتبة القانونية', en: 'Library' } },
      { id: 'search', label: { fr: 'Recherche juridique', ar: 'البحث القانوني', en: 'Legal Search' } },
      { id: 'sources', label: { fr: 'Sources officielles', ar: 'المصادر الرسمية', en: 'Official Sources' } },
      { id: 'dictionary', label: { fr: 'Dictionnaire', ar: 'المعجم القانوني', en: 'Dictionary' } },
    ],
  },
  {
    title: { fr: 'Assistance & Analyse', ar: 'المساعدة والتحليل', en: 'Assistant & Analysis' },
    items: [
      { id: 'assistant', label: { fr: 'Assistant MIZAN', ar: 'مساعد ميزان', en: 'MIZAN Assistant' } },
      { id: 'analysis', label: { fr: 'Analyse de documents', ar: 'تحليل الوثائق', en: 'Document Analysis' } },
    ],
  },
  {
    title: { fr: 'Étude & Recherche', ar: 'الدراسة والبحث', en: 'Study & Research' },
    items: [
      { id: 'study', label: { fr: 'Centre d’étude', ar: 'مركز الدراسة', en: 'Study Center' } },
      { id: 'research', label: { fr: 'Espace académique', ar: 'فضاء البحث الأكاديمي', en: 'Academic Editor' } },
    ],
  },
  {
    title: { fr: 'Espace personnel', ar: 'الفضاء الشخصي', en: 'Personal Space' },
    items: [
      { id: 'history', label: { fr: 'Historique & favoris', ar: 'السجل والمفضلة', en: 'History & Favorites' } },
      { id: 'collaboration', label: { fr: 'Collaboration privée', ar: 'التعاون الخاص', en: 'Private Collaboration' } },
      { id: 'admin', label: { fr: 'Administration', ar: 'الإدارة والحوكمة', en: 'Administration' } },
      { id: 'settings', label: { fr: 'Compte & paramètres', ar: 'الحساب والإعدادات', en: 'Account & Settings' } },
    ],
  },
];

export const UI = {
  brandSubtitle: {
    fr: 'Plateforme juridique algérienne',
    ar: 'منصة قانونية جزائرية',
    en: 'Algerian Legal Platform',
  },
  globalSearchPlaceholder: {
    fr: 'Recherche globale dans MIZAN...',
    ar: 'بحث شامل في ميزان...',
    en: 'Global search across MIZAN...',
  },
  globalSearchNote: {
    fr: 'Navigation rapide (pages, dictionnaire, projets locaux). Distincte du moteur spécialisé des textes juridiques.',
    ar: 'تنقل سريع بين الصفحات والمعجم والمشاريع المحلية. منفصل عن محرك البحث القانوني المتخصص.',
    en: 'Quick navigation (pages, dictionary, local drafts). Separate from the specialized legal text engine.',
  },
  part2Tag: {
    fr: 'Partie 2 — Service à connecter',
    ar: 'المرحلة 2 — خدمة بانتظار الربط',
    en: 'Part 2 — Service pending',
  },
  part1Notice: {
    fr: 'Aperçu interface (Partie 1)',
    ar: 'واجهة المرحلة الأولى (محليًا)',
    en: 'Frontend preview (Part 1)',
  },
  saveLocal: {
    fr: 'Enregistré localement',
    ar: 'محفوظ محليًا',
    en: 'Saved locally',
  },
  openSource: {
    fr: 'Ouvrir la source officielle',
    ar: 'فتح المصدر الرسمي',
    en: 'Open official source',
  },
  themeLight: { fr: 'Clair', ar: 'فاتح', en: 'Light' },
  themeDark: { fr: 'Sombre', ar: 'داكن', en: 'Dark' },
  themeSystem: { fr: 'Système', ar: 'النظام', en: 'System' },
  close: { fr: 'Fermer', ar: 'إغلاق', en: 'Close' },
  cancel: { fr: 'Annuler', ar: 'إلغاء', en: 'Cancel' },
  add: { fr: 'Ajouter', ar: 'إضافة', en: 'Add' },
  delete: { fr: 'Supprimer', ar: 'حذف', en: 'Delete' },
  export: { fr: 'Exporter', ar: 'تصدير', en: 'Export' },
  print: { fr: 'Imprimer', ar: 'طباعة', en: 'Print' },
  resetFilters: { fr: 'Réinitialiser', ar: 'إعادة ضبط', en: 'Reset filters' },
  noResults: {
    fr: 'Aucun résultat ne correspond à vos critères.',
    ar: 'لا توجد نتائج مطابقة لمعايير البحث.',
    en: 'No results match your criteria.',
  },
  home: {
    eyebrow: {
      fr: 'Droit algérien · Bibliothèque, recherche & étude',
      ar: 'القانون الجزائري · المكتبة والبحث والدراسة',
      en: 'Algerian Law · Library, Research & Study',
    },
    heroTitle: {
      fr: 'La rigueur documentaire au service du droit algérien',
      ar: 'الدقة التوثيقية في خدمة القانون الجزائري',
      en: 'Documentary rigor in service of Algerian law',
    },
    heroLead: {
      fr: 'MIZAN réunit bibliothèque juridique structurée, recherche spécialisée, assistant documenté, outils d’étude et espace de rédaction académique en arabe, français et anglais.',
      ar: 'يجمع ميزان بين مكتبة قانونية مهيكلة، وبحث متخصص، ومساعد موثق، وأدوات دراسة، وفضاء تحرير أكاديمي بالعربية والفرنسية والإنجليزية.',
      en: 'MIZAN brings together a structured legal library, specialized search, source-aware assistant, study tools, and academic writing workspace in Arabic, French, and English.',
    },
    ctaPrimary: {
      fr: 'Explorer la bibliothèque',
      ar: 'استكشاف المكتبة',
      en: 'Explore the library',
    },
    ctaSecondary: {
      fr: 'Ouvrir le centre d’étude',
      ar: 'فتح مركز الدراسة',
      en: 'Open study center',
    },
    section2Title: {
      fr: 'Les quatre pôles de travail',
      ar: 'أقطاب العمل الأربعة',
      en: 'Four core workspaces',
    },
    section2Subtitle: {
      fr: 'Chaque module est accessible directement depuis la navigation latérale et conçu pour une intégration progressive en Partie 2.',
      ar: 'كل وحدة متاحة مباشرة عبر القائمة الجانبية ومهيأة للربط التدريجي بالخدمات في المرحلة الثانية.',
      en: 'Each module is directly accessible from the sidebar and structured for progressive Part 2 backend integration.',
    },
    section3Title: {
      fr: 'Fiabilité documentaire et cycle de vie des textes',
      ar: 'الموثوقية التوثيقية ودورة حياة النصوص',
      en: 'Documentary reliability and text lifecycle',
    },
    section3Subtitle: {
      fr: 'MIZAN n’invente aucune loi ni jurisprudence. Chaque élément distingue clairement sa nature, sa provenance et son état de vérification.',
      ar: 'لا يختلق ميزان أي نص قانوني أو اجتهاد قضائي. كل بطاقة توضح بدقة طبيعتها ومصدرها وحالة توثيقها.',
      en: 'MIZAN never fabricates laws or rulings. Every record clearly separates its nature, provenance, and verification status.',
    },
    section4Title: {
      fr: 'Parcours recommandés et accès rapide',
      ar: 'المسارات الموصى بها والوصول السريع',
      en: 'Guided pathways and quick access',
    },
    section4Subtitle: {
      fr: 'Commencez par un parcours adapté à votre profil d’étudiant, de chercheur, d’enseignant ou de praticien.',
      ar: 'ابدأ بمسار مناسب لملفك كطالب أو باحث أو أستاذ أو ممارس قانوني.',
      en: 'Start with a pathway suited to your profile as a student, researcher, teacher, or practitioner.',
    },
  },
  disclaimerLegal: {
    fr: 'MIZAN est un outil d’information documentaire et de recherche académique. Il ne remplace pas un avocat ni une consultation juridique professionnelle.',
    ar: 'ميزان أداة للمعلومات التوثيقية والبحث الأكاديمي، ولا يغني عن محامٍ أو استشارة قانونية مهنية.',
    en: 'MIZAN is a documentary information and academic research tool. It does not replace a lawyer or professional legal advice.',
  },
} as const;
