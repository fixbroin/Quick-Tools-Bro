import { tools, Tool } from './tools';

export interface ToolCategoryDefinition {
  id: string;
  name: string;
  filterKey: string;
  schemaCategory:
    | 'UtilitiesApplication'
    | 'FinanceApplication'
    | 'MultimediaApplication'
    | 'DeveloperApplication'
    | 'BusinessApplication'
    | 'HealthApplication'
    | 'EducationalApplication';
  color: string;
  toolNames: string[];
}

export const POPULAR_TOOL_NAMES = [
  'AI Video Watermark Remover',
  'PDF to JPG Converter',
  'Text Diff Checker',
  'Text-to-Speech Converter',
  'Gold Price and Weather',
  'JPG to PDF Converter',
  'Image Compressor',
  'BMI Calculator',
  'Daily Calorie Intake Calculator',
  'Age Calculator',
  'Passport Photo Maker',
  'QR Code Generator',
  'Quotation Maker',
  'Invoice Maker',
  'Loan EMI Calculator',
  'Video Compressor',
  'WhatsApp Quotes',
  'Short Link Maker',
  'Username Generator',
  'YouTube Thumbnail Downloader',
];

export const TOOL_CATEGORIES: ToolCategoryDefinition[] = [
  {
    id: 'gold-price-and-finance',
    name: 'Gold Price & Daily Finance',
    filterKey: 'finance',
    schemaCategory: 'FinanceApplication',
    color: 'bg-amber-500/10 text-amber-500',
    toolNames: ['Gold Price and Weather', 'Currency Converter', 'Gold Loan Calculator', 'GST Calculator'],
  },
  {
    id: 'pdf-tools',
    name: 'PDF Tools',
    filterKey: 'document',
    schemaCategory: 'UtilitiesApplication',
    color: 'bg-red-500/10 text-red-500',
    toolNames: [
      'JPG to PDF Converter',
      'PDF to JPG Converter',
      'Merge PDF',
      'Split PDF',
      'Compress PDF',
      'PDF to Word Converter',
      'Word to PDF Converter',
      'Excel to PDF Converter',
      'Presentation to PDF',
      'OCR Text Extractor',
      'eSign PDF',
      'PDF Password Unlocker',
    ],
  },
  {
    id: 'image-tools',
    name: 'Image Tools',
    filterKey: 'image',
    schemaCategory: 'MultimediaApplication',
    color: 'bg-blue-500/10 text-blue-500',
    toolNames: [
      'Image Compressor',
      'Image Converter',
      'Image Resizer',
      'Image Background Remover',
      'Image Cropper',
      'Favicon Converter',
      'Feature Graphic Generator',
      'Passport Photo Maker',
      'Blur Image',
      'Watermark Maker',
      'Rotate Image',
      'Govt Job Photo & Signature Resizer',
    ],
  },
  {
    id: 'developer-tools',
    name: 'Developer Tools',
    filterKey: 'developer',
    schemaCategory: 'DeveloperApplication',
    color: 'bg-cyan-500/10 text-cyan-500',
    toolNames: [
      'Text Diff Checker',
      'HTML Preview',
      'Website Screenshot Taker',
      'JSON Formatter',
      'Base64 Converter',
      'URL Encoder & Decoder',
      'Regex Tester',
      'Color Picker',
      'CSS Generator',
      'HTML Formatter',
    ],
  },
  {
    id: 'qr-code-tools',
    name: 'QR Code Tools',
    filterKey: 'utility',
    schemaCategory: 'UtilitiesApplication',
    color: 'bg-green-500/10 text-green-500',
    toolNames: ['QR Code Generator', 'QR Code Scanner', 'WiFi QR Code Generator'],
  },
  {
    id: 'business-tools',
    name: 'Business Tools',
    filterKey: 'business',
    schemaCategory: 'BusinessApplication',
    color: 'bg-orange-500/10 text-orange-500',
    toolNames: ['Quotation Maker', 'Invoice Maker', 'Receipt Generator', 'GST Invoice Maker'],
  },
  {
    id: 'financial-calculators',
    name: 'Financial Calculators',
    filterKey: 'finance',
    schemaCategory: 'FinanceApplication',
    color: 'bg-yellow-500/10 text-yellow-500',
    toolNames: [
      'Loan EMI Calculator',
      'SIP Calculator',
      'Salary Calculator',
      'Income Tax Calculator',
      'Sukanya Samriddhi Yojana (SSY) Calculator',
      'PPF Calculator',
      'EPF Calculator',
      'Gratuity Calculator',
    ],
  },
  {
    id: 'video-and-audio-tools',
    name: 'Video & Audio Tools',
    filterKey: 'image',
    schemaCategory: 'MultimediaApplication',
    color: 'bg-purple-500/10 text-purple-500',
    toolNames: [
      'AI Video Watermark Remover',
      'Video Compressor',
      'Video to MP3 Converter',
      'Video to GIF Converter',
      'Audio Cutter & Ringtone Maker',
      'Audio Converter',
      'Basic Video Editor',
      'Text-to-Speech Converter',
    ],
  },
  {
    id: 'whatsapp-and-social-tools',
    name: 'WhatsApp Quotes & Social Tools',
    filterKey: 'utility',
    schemaCategory: 'UtilitiesApplication',
    color: 'bg-sky-500/10 text-sky-500',
    toolNames: ['WhatsApp Quotes', 'Social Caption Generator', 'Social Bio Generator', 'Hashtag Generator'],
  },
  {
    id: 'web-and-utility-tools',
    name: 'Web & Utility Tools',
    filterKey: 'utility',
    schemaCategory: 'UtilitiesApplication',
    color: 'bg-indigo-500/10 text-indigo-500',
    toolNames: ['Short Link Maker', 'Unit Converter'],
  },
  {
    id: 'daily-and-productivity',
    name: 'Daily & Productivity',
    filterKey: 'utility',
    schemaCategory: 'UtilitiesApplication',
    color: 'bg-teal-500/10 text-teal-500',
    toolNames: [
      'Barcode Generator',
      'Password Generator',
      'Username Generator',
      'UUID Generator',
      'Random Number Generator',
      'Countdown Timer',
      'Stopwatch',
      'Notes Notepad',
    ],
  },
  {
    id: 'content-and-marketing',
    name: 'Content & Marketing',
    filterKey: 'content',
    schemaCategory: 'BusinessApplication',
    color: 'bg-rose-500/10 text-rose-500',
    toolNames: [
      'Email Writer',
      'Resume Builder',
      'Cover Letter Generator',
      'AI Prompt Generator',
      'Business Name Generator',
      'Video Title Generator',
      'YouTube Tag Generator',
      'YouTube Thumbnail Downloader',
    ],
  },
  {
    id: 'student-tools',
    name: 'Student Tools',
    filterKey: 'student',
    schemaCategory: 'EducationalApplication',
    color: 'bg-emerald-500/10 text-emerald-500',
    toolNames: ['GPA Calculator', 'Percentage Calculator', 'Attendance Calculator', 'Study Pomodoro Timer'],
  },
  {
    id: 'health-and-lifestyle',
    name: 'Health & Lifestyle Calculators',
    filterKey: 'utility',
    schemaCategory: 'HealthApplication',
    color: 'bg-pink-500/10 text-pink-500',
    toolNames: [
      'BMI Calculator',
      'Daily Calorie Intake Calculator',
      'Food Calorie & Nutrition Calculator',
      'Love Calculator',
      'Age Calculator',
    ],
  },
  {
    id: 'legal-document-generators',
    name: 'Legal Document Generators',
    filterKey: 'business',
    schemaCategory: 'BusinessApplication',
    color: 'bg-gray-500/10 text-gray-500',
    toolNames: [
      'Privacy Policy Generator',
      'Terms & Conditions Generator',
      'Refund Policy Generator',
      'Return Policy Generator',
    ],
  },
];

export function resolveToolsByNames(names: string[]): Tool[] {
  return names
    .map((name) => tools.find((t) => t.name === name))
    .filter((t): t is Tool => Boolean(t));
}

export function getCategoryForToolPath(pathname: string): ToolCategoryDefinition | undefined {
  const clean = (pathname || '').toLowerCase().replace(/\/$/, '');
  const tool = tools.find((t) => t.href.toLowerCase().replace(/\/$/, '') === clean);
  if (!tool) return undefined;
  return TOOL_CATEGORIES.find((cat) => cat.toolNames.includes(tool.name));
}

export function getRelatedToolsForPath(pathname: string, limit = 6): Tool[] {
  const clean = (pathname || '').toLowerCase().replace(/\/$/, '');
  const category = getCategoryForToolPath(clean);

  let related: Tool[] = [];
  if (category) {
    related = resolveToolsByNames(category.toolNames).filter(
      (t) => t.href.toLowerCase().replace(/\/$/, '') !== clean
    );
  }

  if (related.length < limit) {
    const popularFallbacks = resolveToolsByNames(POPULAR_TOOL_NAMES).filter(
      (t) =>
        t.href.toLowerCase().replace(/\/$/, '') !== clean &&
        !related.some((existing) => existing.href === t.href)
    );
    related = [...related, ...popularFallbacks];
  }

  if (related.length < limit) {
    const anyFallbacks = tools.filter(
      (t) =>
        t.href.toLowerCase().replace(/\/$/, '') !== clean &&
        !related.some((existing) => existing.href === t.href)
    );
    related = [...related, ...anyFallbacks];
  }

  return related.slice(0, limit);
}
