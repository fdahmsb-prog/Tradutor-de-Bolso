// Idiomas do Tradutor de Bolso. Usado pelo app (index.html) e pelas funções do Vercel (api/).
// code: código do app · name: nome em português · native: nome no próprio idioma · en: nome em inglês (para o Claude)
// rec: reconhecimento de voz · tts: leitura em voz alta · ocr: Tesseract · mm: código no MyMemory · rtl: escrita da direita p/ esquerda
(function (root) {
  const LANGS = [
    { code: 'pt', name: 'Português', native: 'Português', en: 'Brazilian Portuguese', rec: 'pt-BR', tts: 'pt-BR', ocr: 'por', mm: 'pt-BR' },
    { code: 'en', name: 'Inglês', native: 'English', en: 'American English', rec: 'en-US', tts: 'en-US', ocr: 'eng', mm: 'en-US' },
    { code: 'es', name: 'Espanhol', native: 'Español', en: 'Spanish (neutral Latin American)', rec: 'es-ES', tts: 'es-ES', ocr: 'spa', mm: 'es-ES' },
    { code: 'fr', name: 'Francês', native: 'Français', en: 'French', rec: 'fr-FR', tts: 'fr-FR', ocr: 'fra', mm: 'fr-FR' },
    { code: 'it', name: 'Italiano', native: 'Italiano', en: 'Italian', rec: 'it-IT', tts: 'it-IT', ocr: 'ita', mm: 'it-IT' },
    { code: 'de', name: 'Alemão', native: 'Deutsch', en: 'German', rec: 'de-DE', tts: 'de-DE', ocr: 'deu', mm: 'de-DE' },
    { code: 'ja', name: 'Japonês', native: '日本語', en: 'Japanese', rec: 'ja-JP', tts: 'ja-JP', ocr: 'jpn', mm: 'ja-JP' },
    { code: 'ko', name: 'Coreano', native: '한국어', en: 'Korean', rec: 'ko-KR', tts: 'ko-KR', ocr: 'kor', mm: 'ko-KR' },
    { code: 'zh', name: 'Chinês (simplificado)', native: '中文 简体', en: 'Simplified Chinese (Mandarin)', rec: 'zh-CN', tts: 'zh-CN', ocr: 'chi_sim', mm: 'zh-CN' },
    { code: 'zh-TW', name: 'Chinês (tradicional)', native: '中文 繁體', en: 'Traditional Chinese (Taiwan)', rec: 'zh-TW', tts: 'zh-TW', ocr: 'chi_tra', mm: 'zh-TW' },
    { code: 'ru', name: 'Russo', native: 'Русский', en: 'Russian', rec: 'ru-RU', tts: 'ru-RU', ocr: 'rus', mm: 'ru-RU' },
    { code: 'ar', name: 'Árabe', native: 'العربية', en: 'Modern Standard Arabic', rec: 'ar-SA', tts: 'ar-SA', ocr: 'ara', mm: 'ar-SA', rtl: true },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी', en: 'Hindi', rec: 'hi-IN', tts: 'hi-IN', ocr: 'hin', mm: 'hi-IN' },
    { code: 'tr', name: 'Turco', native: 'Türkçe', en: 'Turkish', rec: 'tr-TR', tts: 'tr-TR', ocr: 'tur', mm: 'tr-TR' },
    { code: 'nl', name: 'Holandês', native: 'Nederlands', en: 'Dutch', rec: 'nl-NL', tts: 'nl-NL', ocr: 'nld', mm: 'nl-NL' },
    { code: 'pl', name: 'Polonês', native: 'Polski', en: 'Polish', rec: 'pl-PL', tts: 'pl-PL', ocr: 'pol', mm: 'pl-PL' },
    { code: 'uk', name: 'Ucraniano', native: 'Українська', en: 'Ukrainian', rec: 'uk-UA', tts: 'uk-UA', ocr: 'ukr', mm: 'uk-UA' },
    { code: 'el', name: 'Grego', native: 'Ελληνικά', en: 'Greek', rec: 'el-GR', tts: 'el-GR', ocr: 'ell', mm: 'el-GR' },
    { code: 'he', name: 'Hebraico', native: 'עברית', en: 'Hebrew', rec: 'he-IL', tts: 'he-IL', ocr: 'heb', mm: 'he-IL', rtl: true },
    { code: 'sv', name: 'Sueco', native: 'Svenska', en: 'Swedish', rec: 'sv-SE', tts: 'sv-SE', ocr: 'swe', mm: 'sv-SE' },
    { code: 'no', name: 'Norueguês', native: 'Norsk', en: 'Norwegian (Bokmål)', rec: 'nb-NO', tts: 'nb-NO', ocr: 'nor', mm: 'nb-NO' },
    { code: 'da', name: 'Dinamarquês', native: 'Dansk', en: 'Danish', rec: 'da-DK', tts: 'da-DK', ocr: 'dan', mm: 'da-DK' },
    { code: 'fi', name: 'Finlandês', native: 'Suomi', en: 'Finnish', rec: 'fi-FI', tts: 'fi-FI', ocr: 'fin', mm: 'fi-FI' },
    { code: 'cs', name: 'Tcheco', native: 'Čeština', en: 'Czech', rec: 'cs-CZ', tts: 'cs-CZ', ocr: 'ces', mm: 'cs-CZ' },
    { code: 'ro', name: 'Romeno', native: 'Română', en: 'Romanian', rec: 'ro-RO', tts: 'ro-RO', ocr: 'ron', mm: 'ro-RO' },
    { code: 'hu', name: 'Húngaro', native: 'Magyar', en: 'Hungarian', rec: 'hu-HU', tts: 'hu-HU', ocr: 'hun', mm: 'hu-HU' },
    { code: 'ca', name: 'Catalão', native: 'Català', en: 'Catalan', rec: 'ca-ES', tts: 'ca-ES', ocr: 'cat', mm: 'ca-ES' },
    { code: 'th', name: 'Tailandês', native: 'ไทย', en: 'Thai', rec: 'th-TH', tts: 'th-TH', ocr: 'tha', mm: 'th-TH' },
    { code: 'vi', name: 'Vietnamita', native: 'Tiếng Việt', en: 'Vietnamese', rec: 'vi-VN', tts: 'vi-VN', ocr: 'vie', mm: 'vi-VN' },
    { code: 'id', name: 'Indonésio', native: 'Bahasa Indonesia', en: 'Indonesian', rec: 'id-ID', tts: 'id-ID', ocr: 'ind', mm: 'id-ID' },
    { code: 'ms', name: 'Malaio', native: 'Bahasa Melayu', en: 'Malay', rec: 'ms-MY', tts: 'ms-MY', ocr: 'msa', mm: 'ms-MY' },
    { code: 'tl', name: 'Filipino', native: 'Filipino', en: 'Filipino (Tagalog)', rec: 'fil-PH', tts: 'fil-PH', ocr: 'tgl', mm: 'tl-PH' },
    { code: 'sw', name: 'Suaíli', native: 'Kiswahili', en: 'Swahili', rec: 'sw-KE', tts: 'sw-KE', ocr: 'swa', mm: 'sw-KE' },
    { code: 'fa', name: 'Persa', native: 'فارسی', en: 'Persian (Farsi)', rec: 'fa-IR', tts: 'fa-IR', ocr: 'fas', mm: 'fa-IR', rtl: true },
    { code: 'ur', name: 'Urdu', native: 'اردو', en: 'Urdu', rec: 'ur-PK', tts: 'ur-PK', ocr: 'urd', mm: 'ur-PK', rtl: true },
    { code: 'bn', name: 'Bengali', native: 'বাংলা', en: 'Bengali', rec: 'bn-BD', tts: 'bn-BD', ocr: 'ben', mm: 'bn-IN' },
    { code: 'la', name: 'Latim', native: 'Latina', en: 'Latin', rec: '', tts: 'it-IT', ocr: 'lat', mm: 'la-XN' },
    { code: 'eo', name: 'Esperanto', native: 'Esperanto', en: 'Esperanto', rec: '', tts: 'eo', ocr: 'epo', mm: 'eo-EU' }
  ];
  const BY = {}; LANGS.forEach(l => { BY[l.code] = l; });
  const api = { LANGS, BY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TB_LANGS = api;
})(typeof self !== 'undefined' ? self : this);
