export const languages = {
  'en': 'English',
  'es': 'Español',
  'fr': 'Français',
  'de': 'Deutsch',
  'zh': '中文 (Mandarin)',
  'hi': 'हिन्दी',
  'ar': 'العربية',
  'ja': '日本語',
  'ru': 'Русский',
  'pt': 'Português',
};

export type LanguageCode = keyof typeof languages;

const baseEn = {
    selectLanguage: 'Select Your Language',
    continue: 'Continue',
    exploreHeader: "Explore the world's most talked-about theories.",
    searchPlaceholder: "Search for a conspiracy (e.g., 'Roswell UFO incident')...",
    searchButton: 'Search',
    loadingMessage: 'Summoning the archives...',
    backButton: 'Back to List',
    keyPoints: 'Key Points',
    counterArguments: 'Counter Arguments',
    references: 'References',
    appName: 'Conspiracy Hub',
    overview: 'Overview',
    inDepthAnalysis: 'In-depth Analysis',
};

const translations: Record<string, Partial<typeof baseEn>> = {
  en: baseEn,
  es: {
    selectLanguage: 'Seleccione su idioma',
    continue: 'Continuar',
    exploreHeader: 'Explora las teorías más comentadas del mundo.',
    searchPlaceholder: 'Busca una conspiración (ej., \'incidente OVNI de Roswell\')...',
    searchButton: 'Buscar',
    loadingMessage: 'Invocando los archivos...',
    backButton: 'Volver a la lista',
    keyPoints: 'Puntos clave',
    counterArguments: 'Contraargumentos',
    references: 'Referencias',
    appName: 'Centro de Conspiraciones',
    overview: 'Resumen',
    inDepthAnalysis: 'Análisis Profundo',
  },
  fr: {
    selectLanguage: 'Choisissez votre langue',
    continue: 'Continuer',
    exploreHeader: 'Explorez les théories les plus discutées au monde.',
    searchPlaceholder: 'Rechercher une conspiration (ex: \'incident OVNI de Roswell\')...',
    searchButton: 'Rechercher',
    loadingMessage: 'Invocation des archives...',
    backButton: 'Retour à la liste',
    keyPoints: 'Points clés',
    counterArguments: 'Contre-arguments',
    references: 'Références',
    appName: 'Centre de Conspiration',
    overview: 'Aperçu',
    inDepthAnalysis: 'Analyse Détaillée',
  },
  de: {
    selectLanguage: 'Sprache auswählen',
    continue: 'Fortsetzen',
    appName: 'Verschwörungs-Zentrum',
    overview: 'Übersicht',
    inDepthAnalysis: 'Tiefgehende Analyse',
  },
  zh: {
    selectLanguage: '选择你的语言',
    continue: '继续',
    appName: '阴谋中心',
    overview: '概述',
    inDepthAnalysis: '深入分析',
  },
  hi: {
    selectLanguage: 'अपनी भाषा चुनें',
    continue: 'जारी रखें',
    appName: 'साजिश हब',
    overview: 'अवलोकन',
    inDepthAnalysis: 'गहन विश्लेषण',
  },
  ar: {
    selectLanguage: 'اختر لغتك',
    continue: 'استمر',
    appName: 'مركز المؤامرة',
    overview: 'نظرة عامة',
    inDepthAnalysis: 'تحليل متعمق',
  },
  ja: {
    selectLanguage: '言語を選択する',
    continue: '続ける',
    appName: '陰謀ハブ',
    overview: '概要',
    inDepthAnalysis: '詳細分析',
  },
  ru: {
    selectLanguage: 'Выберите ваш язык',
    continue: 'Продолжить',
    appName: 'Центр Заговоров',
    overview: 'Обзор',
    inDepthAnalysis: 'Углубленный анализ',
  },
  pt: {
    selectLanguage: 'Selecione seu idioma',
    continue: 'Continuar',
    appName: 'Central de Conspirações',
    overview: 'Visão Geral',
    inDepthAnalysis: 'Análise Aprofundada',
  },
};

export const getUIText = (lang: LanguageCode, key: keyof typeof baseEn): string => {
  return translations[lang]?.[key] || baseEn[key];
};
