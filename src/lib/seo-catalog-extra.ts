import type { SeoEntry } from './seo-catalog';

export const SEO_MAP_EXTRA: Record<string, SeoEntry> = {
  '/tools/attendance-calculator': {
    title: 'Attendance Calculator - Track 75% College Attendance & Bunk Margin',
    description: 'Calculate your current attendance percentage, see how many classes you must attend to reach 75% or 85%, or find out how many classes you can safely skip.',
    guideTitle: 'How to Calculate Your Class Attendance Target',
    steps: [
      'Enter the total number of classes conducted so far in your course or semester.',
      'Enter the number of classes you have attended.',
      'Set your required minimum attendance target (for example 75% or 80%).',
      'Review how many consecutive classes to attend or how many classes you can miss safely.'
    ],
    faqs: [
      {
        question: 'How is attendance percentage calculated?',
        answer: 'Attendance percentage equals (Classes Attended / Total Classes Conducted) multiplied by 100.'
      },
      {
        question: 'Can I calculate how many classes I need to reach 75% attendance?',
        answer: 'Yes. The calculator automatically computes the exact number of upcoming consecutive classes required to cross your target threshold.'
      },
      {
        question: 'Is my attendance data saved anywhere?',
        answer: 'No. Every calculation happens locally in your browser without storing personal academic numbers on any server.'
      }
    ]
  },
  '/tools/barcode-generator': {
    title: 'Free Online Barcode Generator - CODE128, EAN-13, UPC & Code39',
    description: 'Generate crisp, scannable retail and inventory barcodes online for free. Supports CODE128, EAN-13, UPC, and Code39 with instant PNG/SVG download.',
    guideTitle: 'How to Create Scannable Barcodes Online',
    steps: [
      'Select the barcode standard required by your store or warehouse (CODE128, EAN-13, UPC, or Code39).',
      'Enter your product SKU, ISBN, or alphanumeric identifier.',
      'Customize bar width, height, margin, and label visibility.',
      'Preview the live barcode and download it as a print-ready image.'
    ],
    faqs: [
      {
        question: 'Which barcode format is best for general inventory and shipping?',
        answer: 'CODE128 is ideal for shipping labels and internal SKUs because it encodes both letters and numbers compactly, while EAN-13 and UPC-A are standard for retail checkout.'
      },
      {
        question: 'Are generated barcodes free for commercial product packaging?',
        answer: 'Yes, you can download and print barcodes generated here for internal tracking, shipping labels, and store packaging with no watermarks.'
      },
      {
        question: 'Why does EAN-13 require 12 or 13 digits?',
        answer: 'EAN-13 follows GS1 numeric retail rules using 12 data digits plus a 13th modulo-10 check digit.'
      }
    ]
  },
  '/tools/base64': {
    title: 'Base64 Encoder & Decoder - Convert Text & Files to Base64 Online',
    description: 'Encode plain text, UTF-8 strings, or files to Base64 and decode Base64 strings instantly in your browser. Includes Data URI formatting for developers.',
    guideTitle: 'How to Encode or Decode Base64 Strings',
    steps: [
      'Choose Encode mode to convert text/files into Base64, or Decode mode to reverse Base64 back to text.',
      'Paste your string or upload a file directly in the input area.',
      'Copy the converted Base64 output or Data URL in one click.',
      'Verify UTF-8 characters and padding cleanly without external server calls.'
    ],
    faqs: [
      {
        question: 'Does this Base64 tool handle emojis and non-ASCII UTF-8 characters?',
        answer: 'Yes. It uses proper UTF-8 byte encoding so international scripts, accented letters, and emojis encode and decode accurately.'
      },
      {
        question: 'Is Base64 encryption?',
        answer: 'No. Base64 is a reversible text encoding format for binary data transport, not security encryption. Avoid sending secrets in plain Base64.'
      },
      {
        question: 'Is my source code or payload sent to a server?',
        answer: 'Never. All encoding and decoding runs completely inside your browser memory.'
      }
    ]
  },
  '/tools/bio-generator': {
    title: 'Social Bio Generator - Craft Instagram, X, TikTok & LinkedIn Bios',
    description: 'Create catchy, high-converting profile bios for Instagram, X (Twitter), LinkedIn, YouTube, and TikTok tailored to your niche and tone.',
    guideTitle: 'How to Generate an Engaging Social Media Bio',
    steps: [
      'Enter your role, brand, or personal interests along with keywords you want highlighted.',
      'Select your target platform and preferred tone (professional, witty, minimal, or creator).',
      'Generate multiple bio ideas formatted with concise spacing and line breaks.',
      'Copy your favorite bio and paste it into your profile settings.'
    ],
    faqs: [
      {
        question: 'How long should an Instagram or X bio be?',
        answer: 'Instagram allows up to 150 characters and X allows up to 160 characters, so leading with your value proposition in the first line improves profile clicks.'
      },
      {
        question: 'Can I generate bios for business and creator accounts?',
        answer: 'Yes. You can tailor bios for personal brands, startups, e-commerce stores, freelancers, and content creators.'
      },
      {
        question: 'Can I customize emojis and call-to-action lines?',
        answer: 'Yes, you can copy and edit any generated suggestion to include your link-in-bio callout or brand handle.'
      }
    ]
  },
  '/tools/blur-image': {
    title: 'Blur Image Online - Censor Faces, License Plates & Sensitive Info',
    description: 'Blur an entire photo or pixelate sensitive areas like faces, phone numbers, and documents online for free. 100% private in-browser editing.',
    guideTitle: 'How to Blur Photos or Sensitive Details Online',
    steps: [
      'Upload any PNG, JPG, or WebP image from your phone or desktop.',
      'Adjust the blur intensity slider or brush over private areas to hide sensitive details.',
      'Preview the blurred output in real time on the canvas.',
      'Download the censored image at full resolution without watermarks.'
    ],
    faqs: [
      {
        question: 'Is it safe to blur IDs, receipts, or personal photos here?',
        answer: 'Yes. Your original unblurred image never leaves your device because all pixelation and Gaussian blur rendering runs locally in your browser.'
      },
      {
        question: 'Can people reverse a strong blur or pixelation?',
        answer: 'Using a high blur radius or solid pixelation completely obscures text and faces before you share screenshots on social media.'
      },
      {
        question: 'What image formats are supported?',
        answer: 'You can upload and export standard JPG, PNG, and WebP files.'
      }
    ]
  },
  '/tools/business-name-generator': {
    title: 'Business Name Generator - Brandable Startup & Domain Ideas',
    description: 'Generate creative, memorable company, startup, SaaS, YouTube channel, and e-commerce brand names instantly from your keywords.',
    guideTitle: 'How to Brainstorm Brand Names for Your Business',
    steps: [
      'Type 1 to 3 core keywords describing your product, industry, or niche.',
      'Choose a naming style such as modern tech, classic, compound, or short brandable.',
      'Browse generated business name combinations and variations.',
      'Save or copy your favorite shortlist to verify domain and trademark availability.'
    ],
    faqs: [
      {
        question: 'What makes a strong business name for SEO and branding?',
        answer: 'Short, easy-to-spell names with distinct phrasing are easier for users to search directly on Google and remember across social channels.'
      },
      {
        question: 'Is this startup name generator free with unlimited tries?',
        answer: 'Yes, generate as many brand name variations as you need without logging in.'
      },
      {
        question: 'Should I check domain and social handle availability before registering?',
        answer: 'Yes. Once you pick top candidates, check domain registrars, app stores, and local trademark registries before launching.'
      }
    ]
  },
  '/tools/calorie-calculator': {
    title: 'Daily Calorie Intake Calculator - BMR & TDEE Maintenance Calories',
    description: 'Calculate your daily calorie needs (TDEE) and Basal Metabolic Rate (BMR) using the Mifflin-St Jeor formula for weight loss, maintenance, or muscle gain.',
    guideTitle: 'How to Find Your Daily Calorie Target',
    steps: [
      'Select your biological sex, age, height (cm or ft/in), and current weight (kg or lbs).',
      'Choose your weekly physical activity level from sedentary to extra active.',
      'View your BMR, maintenance calories, and deficit/surplus targets.',
      'Adjust your weekly goal (mild loss, steady loss, or lean gain) for daily macro planning.'
    ],
    faqs: [
      {
        question: 'What is the difference between BMR and TDEE?',
        answer: 'BMR (Basal Metabolic Rate) is the calories your body burns at complete rest, while TDEE (Total Daily Energy Expenditure) multiplies BMR by your activity level.'
      },
      {
        question: 'Which scientific formula does this calculator use?',
        answer: 'It uses the clinically validated Mifflin-St Jeor equation recommended by dietitians for estimating resting energy needs.'
      },
      {
        question: 'How much calorie deficit is recommended for sustainable weight loss?',
        answer: 'A moderate deficit of 300 to 500 kcal below TDEE generally supports steady weight loss of around 0.25 to 0.5 kg per week.'
      }
    ]
  },
  '/tools/caption-generator': {
    title: 'Social Media Caption Generator - Instagram, LinkedIn & Reels Hooks',
    description: 'Write engaging captions with scroll-stopping hooks and calls to action for Instagram Reels, carousels, LinkedIn posts, and YouTube Shorts.',
    guideTitle: 'How to Generate Scroll-Stopping Social Captions',
    steps: [
      'Describe your photo, video topic, or announcement briefly.',
      'Select the tone (engaging, educational, minimal, humorous, or promotional).',
      'Generate ready-to-post caption drafts with clear hooks and CTAs.',
      'Copy and tweak your favorite caption before publishing.'
    ],
    faqs: [
      {
        question: 'Why does the first sentence of a caption matter most?',
        answer: 'Social feeds truncate captions after the first 1–2 lines, so a clear hook encourages readers to tap "More" and boosts post dwell time.'
      },
      {
        question: 'Can I generate captions for product launches and Reels?',
        answer: 'Yes, it works for e-commerce promos, travel reels, tutorials, and personal updates.'
      },
      {
        question: 'Is there any usage limit?',
        answer: 'No. Generate and copy unlimited social media captions for free.'
      }
    ]
  },
  '/tools/compress-pdf': {
    title: 'Compress PDF Online Free - Reduce PDF File Size in Browser',
    description: 'Shrink large PDF file sizes in seconds while preserving readability. Compress scanned PDFs and reports locally in your browser without uploading files.',
    guideTitle: 'How to Reduce PDF File Size Without Losing Readability',
    steps: [
      'Upload or drag and drop the PDF document you want to compress.',
      'Select your compression quality preset (balanced, high compression, or high quality).',
      'Click Compress PDF to optimize page images and streams locally.',
      'Download your smaller PDF file and inspect size savings.'
    ],
    faqs: [
      {
        question: 'Are my confidential contracts or tax PDFs uploaded to a server?',
        answer: 'No. Compression executes directly inside your browser so private documents stay on your computer or phone.'
      },
      {
        question: 'Can I compress a PDF below 200KB or 1MB for portal uploads?',
        answer: 'Yes. Choosing stronger compression lowers embedded image DPI so forms, resumes, and scanned IDs meet strict portal limits.'
      },
      {
        question: 'Will compressing a PDF break multi-page layout?',
        answer: 'No, page order and dimensions are preserved cleanly in the output PDF.'
      }
    ]
  },
  '/tools/cover-letter': {
    title: 'Free Cover Letter Generator - Tailored Job Application Builder',
    description: 'Create a structured, ATS-friendly cover letter tailored to your job title, company, and core achievements in minutes. Copy or download immediately.',
    guideTitle: 'How to Write a Job-Winning Cover Letter Online',
    steps: [
      'Enter your name, target job title, and the hiring company name.',
      'Add your top skills, years of experience, and a measurable achievement.',
      'Choose a professional tone suited to corporate, startup, or creative roles.',
      'Review the formatted letter, customize any sentence, and copy or export it.'
    ],
    faqs: [
      {
        question: 'What is the ideal length for a modern cover letter?',
        answer: 'Aim for 250 to 400 words across three to four crisp paragraphs so recruiters can scan your fit in under 30 seconds.'
      },
      {
        question: 'Is the output ATS-friendly?',
        answer: 'Yes, clean plain-text structure with relevant role keywords ensures Applicant Tracking Systems parse your letter accurately.'
      },
      {
        question: 'Do I need to create an account to export my letter?',
        answer: 'No signup is needed. Edit, copy, and use your cover letter immediately.'
      }
    ]
  },
  '/tools/css-generator': {
    title: 'CSS Generator Online - Box Shadow, Gradient, Glassmorphism & Radius',
    description: 'Visually design CSS gradients, box shadows, border radius, and glassmorphism cards with live preview and instant cross-browser CSS code copy.',
    guideTitle: 'How to Generate Clean CSS Styles Visually',
    steps: [
      'Choose a CSS effect module such as Gradient, Box Shadow, Border Radius, or Glassmorphism.',
      'Adjust sliders for blur, spread, opacity, angle, and colors with real-time visual preview.',
      'Copy the generated CSS rule directly into your stylesheet or Tailwind arbitrary class.',
      'Fine-tune light and dark contrast before deploying.'
    ],
    faqs: [
      {
        question: 'Is the generated CSS compatible with Chrome, Safari, Edge, and Firefox?',
        answer: 'Yes. Output uses standard modern CSS properties supported across all evergreen desktop and mobile browsers.'
      },
      {
        question: 'Can I preview styles on both light and dark backgrounds?',
        answer: 'Yes, live preview panels let you verify contrast, shadow depth, and glass blur readability.'
      },
      {
        question: 'Does this work for React and Next.js inline styles too?',
        answer: 'Yes, you can copy standard CSS declarations for CSS modules, stylesheets, or JSX style objects.'
      }
    ]
  },
  '/tools/email-writer': {
    title: 'Free AI Email Writer - Professional, Sales, Follow-Up & Cold Emails',
    description: 'Draft clear, polite, high-response emails for job applications, client follow-ups, cold outreach, and support replies in seconds.',
    guideTitle: 'How to Compose Effective Professional Emails',
    steps: [
      'Pick an email category such as client follow-up, cold outreach, resignation, or apology.',
      'Fill in key context including recipient, objective, and key points.',
      'Select your desired tone (formal, friendly, persuasive, or concise).',
      'Copy the subject line and email body to your mail client.'
    ],
    faqs: [
      {
        question: 'Does the email writer generate subject lines too?',
        answer: 'Yes, generated drafts include clear subject line suggestions optimized for higher open rates.'
      },
      {
        question: 'Can I customize drafts for personal or B2B messages?',
        answer: 'Yes, adjust placeholders and tone controls to fit freelancing, HR, sales, or academic emails.'
      },
      {
        question: 'Are my email prompts stored?',
        answer: 'No account is required and your draft inputs are not published or shared.'
      }
    ]
  },
  '/tools/esign-pdf': {
    title: 'eSign PDF Online Free - Sign Documents & Add Initials in Browser',
    description: 'Draw, type, or upload your signature and place it anywhere on a PDF document online. Sign contracts, NDAs, and forms privately without uploads.',
    guideTitle: 'How to Electronically Sign a PDF Document',
    steps: [
      'Upload the PDF contract, offer letter, or form from your device.',
      'Create your signature by drawing on the pad, typing in cursive style, or uploading a transparent PNG.',
      'Drag, resize, and position the signature onto the target page.',
      'Download the signed PDF immediately ready for sharing.'
    ],
    faqs: [
      {
        question: 'Do my confidential contracts get uploaded when I sign a PDF here?',
        answer: 'No. PDF rendering and signature embedding run locally in your browser using pdf-lib and pdf.js.'
      },
      {
        question: 'Can I sign multi-page PDF documents on mobile or desktop?',
        answer: 'Yes. The signature pad supports touch screens, trackpads, and mice across all pages.'
      },
      {
        question: 'Can I add date text or initials along with my signature?',
        answer: 'Yes, you can position signatures cleanly over signature lines and export the flattened signed PDF.'
      }
    ]
  },
  '/tools/excel-to-pdf': {
    title: 'Excel to PDF Converter - Convert XLSX, XLS & CSV to PDF Tables',
    description: 'Convert Excel spreadsheets (.xlsx, .xls) and CSV files into clean, formatted landscape PDF tables online for free without server uploads.',
    guideTitle: 'How to Convert Excel Spreadsheets to PDF Online',
    steps: [
      'Upload your .xlsx, .xls, or .csv spreadsheet file.',
      'Preview parsed columns and spreadsheet rows inside the converter.',
      'Click Convert to PDF to generate a structured landscape table document.',
      'Download your print-ready PDF file with crisp column alignment.'
    ],
    faqs: [
      {
        question: 'Which spreadsheet formats work in Excel to PDF?',
        answer: 'The converter supports modern Excel (.xlsx), legacy Excel (.xls), CSV (.csv), and structured TXT files.'
      },
      {
        question: 'Are financial or payroll spreadsheets kept private?',
        answer: 'Yes. Spreadsheet parsing and PDF table rendering happen strictly inside your web browser.'
      },
      {
        question: 'Why does it default to landscape PDF orientation?',
        answer: 'Landscape layout provides wider horizontal space so multi-column spreadsheets avoid cramped wrapping.'
      }
    ]
  },
  '/tools/favicon-generator': {
    title: 'Free Favicon Generator - Create ICO, PNG & Apple Touch Icons',
    description: 'Convert any logo, text monogram, or emoji into crisp website favicons (16x16, 32x32, 180x180, 512x512) and manifest icons in seconds.',
    guideTitle: 'How to Generate Website Favicons for Next.js & HTML',
    steps: [
      'Upload a square PNG/SVG/JPG logo or enter text/emoji characters.',
      'Customize background color, corner radius, and padding.',
      'Preview how your icon appears in browser tabs and mobile home screens.',
      'Download the complete multi-size favicon pack ready for your root folder.'
    ],
    faqs: [
      {
        question: 'What favicon sizes should every modern website include?',
        answer: 'Include 16x16 and 32x32 for browser tabs, 180x180 apple-touch-icon for iOS, and 192x192 & 512x512 icons for PWA manifests and Google Search.'
      },
      {
        question: 'Can I create a favicon without Photoshop or Illustrator?',
        answer: 'Yes, generate transparent or solid-background icons from text, emojis, or any image right in your browser.'
      },
      {
        question: 'Does a clear favicon improve Google Search CTR?',
        answer: 'Yes. Google displays your site icon next to your domain in mobile and desktop SERPs, improving brand recognition and click-through rate.'
      }
    ]
  },
  '/tools/feature-graphic-generator': {
    title: 'Play Store Feature Graphic Generator (1024x500) Online Free',
    description: 'Design crisp 1024x500 Google Play Store feature graphics with custom gradients, titles, app icons, and screenshots in minutes.',
    guideTitle: 'How to Create a 1024x500 Google Play Feature Graphic',
    steps: [
      'Enter your app name, short tagline, and brand colors or gradient.',
      'Upload your app icon or mockup element onto the 1024x500 canvas.',
      'Adjust typography, alignment, and contrast to keep text readable on small screens.',
      'Export the exact 1024x500 PNG/JPG graphic required by Google Play Console.'
    ],
    faqs: [
      {
        question: 'What are the exact Google Play Store feature graphic dimensions?',
        answer: 'Google Play requires a landscape image sized exactly at 1024 px wide by 500 px high in JPEG or 24-bit PNG format.'
      },
      {
        question: 'Why does UseBro output crisp high-DPI banners?',
        answer: 'The canvas exports exact 1024x500 pixel output without compression blur so text and app icons stay razor-sharp.'
      },
      {
        question: 'Is there any watermark on downloaded store graphics?',
        answer: 'No. Downloaded Play Store graphics are 100% watermark-free and ready for production upload.'
      }
    ]
  },
  '/tools/food-calorie-calculator': {
    title: 'Food Calorie & Nutrition Calculator - Check Protein, Carbs & Fats',
    description: 'Look up calories, protein, carbohydrates, fiber, and fat macros for everyday Indian and global foods to plan healthy meals easily.',
    guideTitle: 'How to Track Calories and Macros for Daily Meals',
    steps: [
      'Search or choose foods from rice, roti, dal, eggs, chicken, fruits, and snacks.',
      'Set serving quantity or portion weight in grams or pieces.',
      'Add items to your daily meal tray to sum total kcal and macronutrients.',
      'Review protein, carb, and fat percentages for balanced nutrition.'
    ],
    faqs: [
      {
        question: 'Does the database include common Indian home foods?',
        answer: 'Yes. It includes staples like roti, cooked rice, dal, paneer, idli, dosa, poha, eggs, fruits, and common snacks alongside international foods.'
      },
      {
        question: 'How accurate are nutrition values across different recipes?',
        answer: 'Values reflect standard cooked portion nutritional averages; adding extra oil, ghee, or sauces increases total calories.'
      },
      {
        question: 'Can I combine multiple foods to check an entire meal?',
        answer: 'Yes, build a full breakfast, lunch, or dinner list and inspect combined macros instantly.'
      }
    ]
  },
  '/tools/hashtag-generator': {
    title: 'Hashtag Generator - Trending Tags for Instagram, YouTube & LinkedIn',
    description: 'Generate relevant, niche-balanced hashtags for Instagram Reels, TikTok, LinkedIn, and YouTube posts to expand organic reach.',
    guideTitle: 'How to Find High-Reach Niche Hashtags',
    steps: [
      'Enter your post topic, industry, or target audience keyword.',
      'Select the social platform and hashtag mix size.',
      'Generate a balanced blend of broad, mid-tier, and targeted niche hashtags.',
      'Click Copy to paste the hashtag set straight into your post or first comment.'
    ],
    faqs: [
      {
        question: 'How many hashtags should I use on Instagram or LinkedIn?',
        answer: 'On Instagram, 3 to 10 hyper-relevant hashtags outperform generic spam lists; on LinkedIn, 3 to 5 focused industry tags work best.'
      },
      {
        question: 'Why mix broad and niche hashtags?',
        answer: 'Broad tags give quick initial impressions while niche tags keep your post visible longer in smaller topic feeds.'
      },
      {
        question: 'Can I edit individual tags before copying?',
        answer: 'Yes, pick or modify the generated list freely before posting.'
      }
    ]
  },
  '/tools/html-formatter': {
    title: 'HTML Formatter & Beautifier - Clean & Indent HTML Code Online',
    description: 'Beautify messy, minified HTML markup with clean indentation, line breaks, and syntax readability in your browser. Zero code sent to servers.',
    guideTitle: 'How to Format & Beautify HTML Markup',
    steps: [
      'Paste raw, unformatted, or minified HTML snippets into the editor.',
      'Choose your preferred indentation spacing (2 spaces or 4 spaces).',
      'Click Format HTML to neatly nest elements, tags, and attributes.',
      'Copy the clean HTML output to your IDE or CMS.'
    ],
    faqs: [
      {
        question: 'Does formatting change how browsers render my HTML?',
        answer: 'Only whitespace/indentation between tags is formatted; your tag structure and attributes stay intact.'
      },
      {
        question: 'Can I format large HTML templates securely?',
        answer: 'Yes. All formatting runs inside your local browser JavaScript engine without external transmission.'
      },
      {
        question: 'What if I also want to see the live visual output of my HTML?',
        answer: 'Use our linked HTML Live Preview tool to edit HTML, CSS, and JS side by side.'
      }
    ]
  },
  '/tools/image-background-remover': {
    title: 'Free AI Image Background Remover - Transparent PNG Without Limits',
    description: 'Remove photo backgrounds automatically using in-browser AI. Create clean transparent PNG cutouts for products, ID photos, and thumbnails for free.',
    guideTitle: 'How to Remove Image Backgrounds Automatically for Free',
    steps: [
      'Upload a portrait, product photo, logo, or object image (JPG, PNG, or WebP).',
      'Wait a few seconds as the local WebAssembly AI model isolates the foreground subject.',
      'Inspect the transparent PNG cutout preview cleanly.',
      'Download the full-quality transparent PNG file with zero watermarks or credits required.'
    ],
    faqs: [
      {
        question: 'Is this background remover genuinely unlimited and free?',
        answer: 'Yes. Unlike subscription API services, AI segmentation runs directly inside your browser via ONNX/WebAssembly, so there are no per-image credits.'
      },
      {
        question: 'Do my uploaded portraits or product photos go to a cloud server?',
        answer: 'No. Inference executes locally on your device CPU/GPU inside your browser.'
      },
      {
        question: 'What output format do I get after removing the background?',
        answer: 'You get a clean transparent PNG file that can be dropped directly onto Canva, Figma, Shopify, or Passport Photo Maker.'
      }
    ]
  },
  '/tools/image-converter': {
    title: 'Image Converter Online - Convert PNG, JPG, WebP, GIF & BMP Free',
    description: 'Convert images between JPG, PNG, WebP, and BMP formats instantly inside your browser. Batch-friendly, fast, and 100% private with no quality loss.',
    guideTitle: 'How to Convert Image File Formats Online',
    steps: [
      'Upload one or more PNG, JPG, WebP, or GIF image files.',
      'Choose your desired target image format (JPG, PNG, or WebP).',
      'Adjust quality settings if converting to lossy JPG or WebP.',
      'Convert and download your new image files instantly.'
    ],
    faqs: [
      {
        question: 'Should I use WebP, PNG, or JPG for my website SEO?',
        answer: 'WebP gives 25–35% smaller files than JPG/PNG at matching quality, directly improving Largest Contentful Paint (LCP) and Core Web Vitals.'
      },
      {
        question: 'Does converting PNG with transparency to JPG keep transparency?',
        answer: 'JPG does not support alpha transparency, so transparent pixels become a clean white background; choose PNG or WebP to keep transparency.'
      },
      {
        question: 'Is there any file size cap or daily conversion limit?',
        answer: 'No limits. Conversions happen natively via browser Canvas APIs.'
      }
    ]
  },
  '/tools/income-tax-calculator': {
    title: 'Income Tax Calculator India (FY 2025-26 / 2026-27) - Old vs New Regime',
    description: 'Compare Income Tax under New Tax Regime and Old Tax Regime in India. Calculate tax slabs, standard deduction, 80C/80D savings, rebate, and cess.',
    guideTitle: 'How to Compare New vs Old Income Tax Regimes',
    steps: [
      'Enter your gross annual salary or total taxable income.',
      'Add eligible deductions under 80C, 80D, HRA, and NPS if evaluating the Old Regime.',
      'Compare calculated tax liabilities side by side between New and Old regimes.',
      'Review slab-wise tax, 4% Health & Education Cess, and net tax payable.'
    ],
    faqs: [
      {
        question: 'Is Standard Deduction included in the New Tax Regime?',
        answer: 'Yes. Standard deduction benefits salaried individuals and pensioners as configured under updated Indian tax slabs.'
      },
      {
        question: 'Which tax regime saves more money?',
        answer: 'If your total deductions (80C, 80D, HRA, home loan interest) are modest, the New Regime usually lowers tax; high-deduction taxpayers may still benefit from the Old Regime.'
      },
      {
        question: 'Is this calculation stored anywhere?',
        answer: 'No. Your salary and deduction numbers stay strictly in your local browser session.'
      }
    ]
  },
  '/tools/json-formatter': {
    title: 'JSON Formatter & Validator - Beautify, Minify & Fix JSON Syntax',
    description: 'Format, validate, minify, and debug JSON payloads online. Highlights syntax errors line by line with instant copy and zero server transmission.',
    guideTitle: 'How to Format & Validate JSON Data',
    steps: [
      'Paste raw, minified, or broken JSON code into the editor.',
      'Click Format / Beautify to indent nested objects and arrays cleanly.',
      'Spot exact line/column syntax errors if the JSON parser flags invalid tokens.',
      'Copy formatted JSON or switch to Minify for compact API payloads.'
    ],
    faqs: [
      {
        question: 'Why does JSON fail on trailing commas or single quotes?',
        answer: 'Strict RFC 8259 JSON requires double quotes around keys and strings and disallows trailing commas after the last item.'
      },
      {
        question: 'Is it safe to paste private API responses or config files here?',
        answer: 'Yes. Parsing, validation, and indentation happen 100% locally in your browser without sending payloads over the network.'
      },
      {
        question: 'Can I minify formatted JSON back to a single line?',
        answer: 'Yes, use the Minify button to strip all unnecessary whitespace for compact storage or HTTP bodies.'
      }
    ]
  },
  '/tools/loan-emi-calculator': {
    title: 'Loan EMI Calculator - Home, Car & Personal Loan Amortization',
    description: 'Calculate monthly Loan EMI, total interest payable, and principal vs interest breakdown with visual charts and year-by-year amortization schedule.',
    guideTitle: 'How to Calculate Monthly Loan EMI Online',
    steps: [
      'Enter or slide your total Loan Amount (principal).',
      'Set the annual Interest Rate (%) offered by your bank or lender.',
      'Choose the Loan Tenure in years or months.',
      'Inspect your exact monthly EMI, total interest cost, and payment schedule.'
    ],
    faqs: [
      {
        question: 'What is the standard formula used to calculate Loan EMI?',
        answer: 'EMI = [P × R × (1 + R)^N] / [(1 + R)^N − 1], where P is principal, R is monthly interest rate, and N is number of monthly installments.'
      },
      {
        question: 'Does increasing tenure reduce my total interest paid?',
        answer: 'Longer tenure lowers your monthly EMI but significantly increases total cumulative interest over the life of the loan.'
      },
      {
        question: 'Can I use this for Home Loans, Car Loans, and Education Loans?',
        answer: 'Yes. Any fixed-rate reducing-balance loan uses the exact same EMI formula.'
      }
    ]
  },
  '/tools/love-calculator': {
    title: 'Fun Love Calculator - Check Name Compatibility Percentage',
    description: 'Enter two names to calculate a fun compatibility percentage score with playful relationship messages. Great for sharing with friends.',
    guideTitle: 'How to Try the Fun Compatibility Calculator',
    steps: [
      'Enter the first person\'s name in the first box.',
      'Enter the second person\'s name in the second box.',
      'Click Calculate Compatibility to reveal your fun score and message.',
      'Share or test fun name combinations anytime.'
    ],
    faqs: [
      {
        question: 'Is the love compatibility score scientific?',
        answer: 'No, it is purely a light-hearted entertainment tool that generates deterministic fun percentages from name strings.'
      },
      {
        question: 'Does the calculator save the names I enter?',
        answer: 'No. Everything runs locally in your browser and nothing is saved or logged.'
      },
      {
        question: 'Will entering the same two names give the same percentage?',
        answer: 'Yes, the algorithm produces a consistent score for any given pair of names.'
      }
    ]
  },
  '/tools/merge-pdf': {
    title: 'Merge PDF Online Free - Combine Multiple PDF Files Into One',
    description: 'Combine two or more PDF files into a single organized PDF document in seconds. Reorder files cleanly in your browser with zero file uploads.',
    guideTitle: 'How to Combine Multiple PDFs Into One Document',
    steps: [
      'Select or drag multiple PDF files from your device into the merger queue.',
      'Reorder the PDFs in the exact sequence you want pages combined.',
      'Click Merge PDFs to stitch all pages together client-side.',
      'Download your unified single PDF document immediately.'
    ],
    faqs: [
      {
        question: 'Is there a limit on how many PDF pages I can combine?',
        answer: 'No artificial page or file limit is enforced because merging runs directly inside your browser using pdf-lib.'
      },
      {
        question: 'Will merging PDFs compress or blur original text?',
        answer: 'No. Vector text, fonts, and embedded graphics retain their full original crispness.'
      },
      {
        question: 'Are merged PDFs stored on your servers?',
        answer: 'Never. Files remain strictly on your device during and after merging.'
      }
    ]
  },
  '/tools/notes': {
    title: 'Free Online Notepad - Autosaving Private Browser Notes App',
    description: 'Write, edit, and save quick notes in a clean distraction-free online notepad. Notes autosave locally in your browser without accounts or logins.',
    guideTitle: 'How to Use the Private Browser Notepad',
    steps: [
      'Start typing or pasting notes, checklists, or snippets right inside the notepad.',
      'Your notes autosave continuously to your browser\'s local storage.',
      'Create multiple notes or export text files whenever you want a backup.',
      'Clear or update notes anytime with instant offline responsiveness.'
    ],
    faqs: [
      {
        question: 'Where are my online notes saved?',
        answer: 'Notes are stored strictly inside your own browser localStorage on your device, not on any cloud database.'
      },
      {
        question: 'Will my notes survive closing the tab or refreshing?',
        answer: 'Yes, notes persist across page refreshes and browser restarts until you clear site data.'
      },
      {
        question: 'Does the online notepad work offline?',
        answer: 'Yes, once loaded (or installed as a PWA), it works seamlessly offline.'
      }
    ]
  },
  '/tools/password-generator': {
    title: 'Strong Password Generator - Create Secure Cryptographic Passwords',
    description: 'Generate uncrackable random passwords with custom length, symbols, numbers, and uppercase/lowercase rules using browser crypto randomness.',
    guideTitle: 'How to Generate Strong, Uncrackable Passwords',
    steps: [
      'Choose a password length (12 to 32+ characters recommended).',
      'Toggle uppercase letters, lowercase letters, digits, and special symbols.',
      'Click Generate Password to create a cryptographically random string.',
      'Copy it directly into your password manager or signup form.'
    ],
    faqs: [
      {
        question: 'Does this password generator use secure randomness?',
        answer: 'Yes. It uses the browser Web Crypto API (crypto.getRandomValues) rather than predictable Math.random().'
      },
      {
        question: 'Are generated passwords ever logged or sent over the network?',
        answer: 'Never. Generation runs 100% offline inside your local browser memory.'
      },
      {
        question: 'How long should a password be for banking or email accounts?',
        answer: 'Security experts recommend at least 16 random characters mixing symbols, numbers, and mixed case.'
      }
    ]
  },
  '/tools/password-unlocker': {
    title: 'PDF Password Remover - Unlock Password-Protected PDFs Online',
    description: 'Remove known open/owner passwords from encrypted PDFs (bank statements, Aadhar, invoices) locally in your browser so you never need to re-type passwords.',
    guideTitle: 'How to Unlock a Password-Protected PDF Locally',
    steps: [
      'Upload the password-protected PDF file from your computer or mobile phone.',
      'Enter the current document password needed to authorize decryption.',
      'Click Unlock PDF to decrypt and rebuild an unlocked PDF copy locally.',
      'Download the permanent password-free PDF file.'
    ],
    faqs: [
      {
        question: 'Can I unlock e-Aadhaar or Indian bank statement PDFs safely here?',
        answer: 'Yes! Because decryption happens completely inside your browser, your sensitive IDs and bank statements are never uploaded anywhere.'
      },
      {
        question: 'Can this tool bypass an unknown PDF password?',
        answer: 'No. For legal and cryptographic security, you must provide the valid opening password once to save an unlocked copy.'
      },
      {
        question: 'Will unlocking alter the layout or text in my PDF?',
        answer: 'No, your unlocked document retains all pages, tables, and formatting cleanly.'
      }
    ]
  },
  '/tools/pdf-to-word': {
    title: 'PDF to Word Converter Free - Extract Editable Text & DOCX Online',
    description: 'Convert PDF documents into editable Word (.doc / .docx / rich text) files online for free. Fast, private text extraction directly in your browser.',
    guideTitle: 'How to Convert PDF Files to Editable Word Documents',
    steps: [
      'Upload any text-based PDF document from your device.',
      'Wait a moment while pages and paragraphs are extracted in-browser.',
      'Preview the extracted document text cleanly.',
      'Download the editable Word document ready for Microsoft Word or Google Docs.'
    ],
    faqs: [
      {
        question: 'What if my PDF is a scanned image rather than selectable text?',
        answer: 'For photo/scanned PDFs, try our free OCR Text Extractor first to recognize characters accurately from images.'
      },
      {
        question: 'Are my PDF resumes or legal docs stored on a server?',
        answer: 'No. Extraction runs in-browser so documents remain confidential on your device.'
      },
      {
        question: 'Can I open the downloaded file in Google Docs or LibreOffice?',
        answer: 'Yes, exported Word documents open cleanly in Microsoft Word, Google Docs, and LibreOffice Writer.'
      }
    ]
  },
  '/tools/percentage-calculator': {
    title: 'Free Percentage Calculator - % of Number, % Change & Discounts',
    description: 'Calculate percentages effortlessly: find X% of Y, determine what percentage one number is of another, and compute percentage increase or decrease.',
    guideTitle: 'How to Solve Common Percentage Formulas',
    steps: [
      'Pick the calculation mode you need (% of a value, share %, or % increase/decrease).',
      'Enter your two numbers into the input boxes.',
      'View the exact percentage result updated live as you type.',
      'Use it for exam marks, shopping discounts, GST checks, and salary hikes.'
    ],
    faqs: [
      {
        question: 'How do I calculate percentage increase or hike?',
        answer: 'Percentage Increase = [(New Value − Old Value) / Old Value] × 100.'
      },
      {
        question: 'How do I calculate school or university marks percentage?',
        answer: 'Divide your total obtained marks by maximum total marks and multiply by 100.'
      },
      {
        question: 'Does it support decimals and large financial numbers?',
        answer: 'Yes, decimals and multi-digit figures compute cleanly with precise rounding.'
      }
    ]
  },
  '/tools/ppt-to-pdf': {
    title: 'PPT to PDF Converter - Convert PowerPoint Slides & Decks Online',
    description: 'Convert PowerPoint presentations (.pptx, .ppt) into clean, portable PDF handouts directly in your browser without Microsoft PowerPoint installed.',
    guideTitle: 'How to Convert PowerPoint Slides to PDF Online',
    steps: [
      'Select or drop your .pptx or .ppt presentation deck.',
      'Wait briefly as slide XML text and layouts are parsed in-browser.',
      'Generate crisp landscape PDF slide pages automatically.',
      'Download your presentation PDF for easy sharing or printing.'
    ],
    faqs: [
      {
        question: 'Do I need PowerPoint or Office 365 installed?',
        answer: 'No. Conversion runs completely inside your browser without extra desktop software.'
      },
      {
        question: 'Are confidential pitch decks uploaded to any server?',
        answer: 'No. Presentation files stay locally inside your browser.'
      },
      {
        question: 'Can I also convert PDFs back to images?',
        answer: 'Yes, pair this with our PDF to JPG Converter whenever you need slide images.'
      }
    ]
  },
  '/tools/privacy-policy-generator': {
    title: 'Free Privacy Policy Generator - GDPR, CCPA & AdSense Compliant',
    description: 'Generate a customized Privacy Policy for your website, SaaS, blog, or mobile app ready for Google AdSense, GDPR, and CCPA compliance.',
    guideTitle: 'How to Create a Website Privacy Policy in Minutes',
    steps: [
      'Enter your website or app name, domain URL, and support contact email.',
      'Specify whether you use cookies, Google Analytics, AdSense, or user accounts.',
      'Generate a complete, cleanly structured Privacy Policy document.',
      'Copy the HTML or plain text directly onto your site\'s /privacy page.'
    ],
    faqs: [
      {
        question: 'Does this generator include sections required for Google AdSense approval?',
        answer: 'Yes. It includes third-party advertising cookie disclosures, analytics notices, and opt-out instructions commonly checked during AdSense review.'
      },
      {
        question: 'Can I customize the generated policy for blogs or mobile apps?',
        answer: 'Yes, fill in your company/developer name and edit any generated clause before publishing.'
      },
      {
        question: 'Is this generated text legal advice?',
        answer: 'Automated templates cover standard web disclosures; consult a qualified attorney for regulated industries.'
      }
    ]
  },
  '/tools/prompt-generator': {
    title: 'AI Prompt Generator - Structured Prompts for ChatGPT, Gemini & Claude',
    description: 'Build clear, high-performing AI prompts with role, context, constraints, and output format presets for ChatGPT, Gemini, Claude, and Midjourney.',
    guideTitle: 'How to Engineer Better AI Prompts Fast',
    steps: [
      'Describe your core goal (coding, marketing, research, tutoring, or image generation).',
      'Select an expert persona, tone, and structured output format.',
      'Add specific constraints or target audience details.',
      'Copy the optimized mega-prompt into ChatGPT, Gemini, or Claude.'
    ],
    faqs: [
      {
        question: 'Why do structured prompts get much better AI answers?',
        answer: 'Explicitly giving an LLM a clear role, task goal, constraints, and output schema eliminates vague guesswork.'
      },
      {
        question: 'Do these prompts work across Gemini, GPT, and Claude?',
        answer: 'Yes. Clear role-and-constraint prompt engineering works effectively across all frontier language models.'
      },
      {
        question: 'Are my prompt drafts private?',
        answer: 'Yes, drafts generate directly in your browser session.'
      }
    ]
  },
  '/tools/qr-generator': {
    title: 'Free QR Code Generator Online - Custom URL, Text, vCard & Logo QR',
    description: 'Create high-resolution static QR codes for websites, UPI links, WhatsApp, text, and contacts with custom colors and error correction. Never expires.',
    guideTitle: 'How to Generate a Custom QR Code Free',
    steps: [
      'Paste any website URL, message, phone number, or contact detail.',
      'Customize foreground/background colors and QR error correction level.',
      'Test scan the live QR code preview using your smartphone camera.',
      'Download a crisp PNG or SVG QR code with no expiration or watermarks.'
    ],
    faqs: [
      {
        question: 'Do QR codes created on UseBro ever expire or show ads?',
        answer: 'Never. Every QR code encodes your direct data statically, so it keeps working forever with zero scan limits.'
      },
      {
        question: 'What QR error correction level should I choose?',
        answer: 'Medium (M) or Quartile (Q) works great for most links, while High (H) helps QR codes remain scannable even if partially scuffed.'
      },
      {
        question: 'Can I generate WiFi login QR codes too?',
        answer: 'Yes, check our dedicated WiFi QR Code Generator for instant SSID + WPA password QR cards.'
      }
    ]
  },
  '/tools/qr-scanner': {
    title: 'Online QR Code Scanner - Scan QR from Camera or Uploaded Image',
    description: 'Scan QR codes instantly using your webcam, mobile camera, or by uploading a QR screenshot/image file. Safe browser-based URL inspection.',
    guideTitle: 'How to Scan a QR Code Online Without Downloading an App',
    steps: [
      'Click Start Camera to scan with your device webcam or rear phone camera, or choose Upload Image.',
      'Point the camera at the QR code or select a saved screenshot.',
      'Read the decoded URL, WiFi text, or payload safely before clicking.',
      'Copy the decoded content or open verified links in one tap.'
    ],
    faqs: [
      {
        question: 'Can I scan a QR code saved in my phone gallery or screenshot?',
        answer: 'Yes! Use the file upload option to decode QR codes directly from PNG or JPG screenshots.'
      },
      {
        question: 'Is my camera feed recorded or sent to any server?',
        answer: 'No. Video frames are analyzed locally inside your browser using HTML5 Canvas and jsQR.'
      },
      {
        question: 'Why should I inspect a QR URL before opening it?',
        answer: 'Previewing decoded text protects you from phishing links before your browser navigates.'
      }
    ]
  },
  '/tools/random-number': {
    title: 'Random Number Generator - Pick Fair Winners, Dice & Ranges Online',
    description: 'Generate true unbiased random numbers within any min-max range. Supports unique picks without duplicates for giveaways, lotteries, and classroom draws.',
    guideTitle: 'How to Generate Unbiased Random Numbers',
    steps: [
      'Set your minimum and maximum range values.',
      'Choose how many random numbers to generate at once.',
      'Toggle whether duplicate numbers should be prevented.',
      'Click Generate to reveal fair cryptographic results.'
    ],
    faqs: [
      {
        question: 'Is the random number generator unbiased for giveaways?',
        answer: 'Yes, it provides uniform distribution across your chosen integer range using browser randomness.'
      },
      {
        question: 'Can I generate multiple unique numbers without repeats?',
        answer: 'Yes. Enable unique/no-duplicate mode to draw distinct winners for raffles or bingo.'
      },
      {
        question: 'Can I include negative numbers in the range?',
        answer: 'Yes, any valid lower and upper integers are supported.'
      }
    ]
  },
  '/tools/refund-policy-generator': {
    title: 'Free Refund Policy Generator - E-Commerce & SaaS Refund Templates',
    description: 'Create a transparent Refund Policy for your Shopify, WooCommerce, digital product, or SaaS business in minutes. Ready for payment gateways.',
    guideTitle: 'How to Generate a Clear Refund Policy Page',
    steps: [
      'Enter your store or company name, website URL, and support email.',
      'Set your refund window (e.g., 7, 14, or 30 days) and eligibility rules.',
      'Generate a structured Refund Policy formatted for customer clarity and Stripe/Razorpay verification.',
      'Copy the policy directly onto your website.'
    ],
    faqs: [
      {
        question: 'Why do payment gateways like Razorpay and Stripe require a Refund Policy?',
        answer: 'Payment processors verify clear refund timelines and contact details to protect buyers and reduce chargebacks.'
      },
      {
        question: 'Does it cover digital downloads and SaaS subscriptions?',
        answer: 'Yes, you can specify non-refundable digital goods or subscription cancellation terms.'
      },
      {
        question: 'Is the generator free to use for commercial stores?',
        answer: 'Yes, completely free with instant copy.'
      }
    ]
  },
  '/tools/regex-tester': {
    title: 'Regex Tester & Debugger Online - Test JavaScript Regular Expressions',
    description: 'Write, test, and debug JavaScript regular expressions with live match highlighting, capture groups, and common email/URL regex presets.',
    guideTitle: 'How to Test & Debug Regular Expressions Online',
    steps: [
      'Enter your regex pattern in the pattern input bar and select flags (g, i, m, s).',
      'Paste sample text lines into the test string editor.',
      'Inspect highlighted matches and captured group values in real time.',
      'Use quick presets for emails, URLs, IP addresses, or phone formats.'
    ],
    faqs: [
      {
        question: 'Which regex flavor does this tester use?',
        answer: 'It executes using your browser\'s native ECMAScript (JavaScript) RegExp engine for exact frontend and Node.js parity.'
      },
      {
        question: 'What do the g, i, and m flags stand for?',
        answer: 'g finds all matches globally, i enables case-insensitive matching, and m enables multiline ^ and $ anchors.'
      },
      {
        question: 'Are my logs or test strings uploaded?',
        answer: 'No. Pattern matching runs instantaneously in local browser memory.'
      }
    ]
  },
  '/tools/resume-builder': {
    title: 'Free Online Resume Builder - ATS-Friendly PDF CV Maker',
    description: 'Build a clean, ATS-friendly professional resume in minutes and export a crisp PDF CV for free with zero watermarks or paywalls.',
    guideTitle: 'How to Build & Download an ATS Resume PDF Free',
    steps: [
      'Fill in your contact details, summary, work experience, education, and skills.',
      'Add bullet points highlighting measurable achievements and metrics.',
      'Preview the clean structured CV layout live as you edit.',
      'Click Download PDF to export a crisp, watermark-free resume.'
    ],
    faqs: [
      {
        question: 'Is there any paywall when clicking Download PDF?',
        answer: 'Never. Unlike sites that lock PDF export behind a subscription, downloading your resume on UseBro is 100% free.'
      },
      {
        question: 'Will Applicant Tracking Systems (ATS) parse this resume properly?',
        answer: 'Yes. The generated PDF uses clean text layers, clear headings, and standard single/two-column readability.'
      },
      {
        question: 'Is my personal phone number or work history saved on your server?',
        answer: 'No. All resume editing and jsPDF export execute strictly inside your browser.'
      }
    ]
  },
  '/tools/return-policy-generator': {
    title: 'Free Return Policy Generator - Online Store & Retail Return Terms',
    description: 'Generate a professional Return & Exchange Policy for your online retail store with return shipping conditions, timeframes, and support contact info.',
    guideTitle: 'How to Create an E-Commerce Return Policy',
    steps: [
      'Input your brand name, domain URL, and customer support email.',
      'Define return eligibility rules (unused condition, tags, return window days).',
      'Specify return shipping responsibility and exchange handling.',
      'Copy the clean policy onto your store footer.'
    ],
    faqs: [
      {
        question: 'What is the difference between a Return Policy and a Refund Policy?',
        answer: 'A Return Policy explains how physical items are sent back or exchanged, while a Refund Policy covers how and when money is credited back.'
      },
      {
        question: 'Does having a clear Return Policy help store SEO and conversions?',
        answer: 'Yes. Clear return terms build shopper trust, support Google Merchant Center verification, and boost checkout completion.'
      },
      {
        question: 'Can I edit the generated policy for local laws?',
        answer: 'Yes, customize every clause freely before publishing.'
      }
    ]
  },
  '/tools/rotate-image': {
    title: 'Rotate & Flip Image Online Free - 90°, 180°, Mirror Horizontal/Vertical',
    description: 'Rotate sideways photos 90°, 180°, or 270° and flip images horizontally or vertically online in seconds with zero quality loss.',
    guideTitle: 'How to Rotate or Mirror Images in Browser',
    steps: [
      'Upload a sideways or upside-down JPG, PNG, or WebP photo.',
      'Click Rotate Left, Rotate Right, Flip Horizontal, or Flip Vertical.',
      'Preview the corrected orientation instantly on screen.',
      'Download the rotated image at original quality.'
    ],
    faqs: [
      {
        question: 'Why do phone photos sometimes appear rotated sideways?',
        answer: 'Smartphones often store orientation in EXIF metadata tags; rotating and re-exporting bakes the upright orientation permanently into pixels.'
      },
      {
        question: 'Can I mirror selfies that appear backwards?',
        answer: 'Yes, click Flip Horizontal once to mirror any photo cleanly.'
      },
      {
        question: 'Are photos uploaded online?',
        answer: 'No, canvas rotation runs 100% offline in your browser.'
      }
    ]
  },
  '/tools/salary-calculator': {
    title: 'CTC to In-Hand Salary Calculator India - PF, Tax, HRA & Take Home',
    description: 'Convert annual CTC to exact monthly In-Hand take-home salary in India. Calculates Basic, HRA, EPF, Professional Tax, Gratuity, and Old vs New Income Tax.',
    guideTitle: 'How to Calculate Monthly Take-Home Salary from CTC',
    steps: [
      'Enter your total annual Cost to Company (CTC) package and optional variable bonus.',
      'Review salary breakup percentages for Basic Pay, HRA, EPF, and Gratuity.',
      'Compare Old Tax Regime vs New Tax Regime take-home impacts.',
      'Inspect exact monthly net in-hand pay and annual tax summary.'
    ],
    faqs: [
      {
        question: 'Why is monthly in-hand salary lower than annual CTC divided by 12?',
        answer: 'CTC includes employer PF contributions, gratuity, insurance, and variable pay, plus monthly TDS income tax and employee PF deductions.'
      },
      {
        question: 'Does this calculator support both New and Old Indian tax regimes?',
        answer: 'Yes, compare monthly take-home pay across both tax regimes immediately.'
      },
      {
        question: 'Are my offer letter salary figures kept private?',
        answer: 'Yes. Calculations happen locally inside your browser without transmitting data.'
      }
    ]
  },
  '/tools/short-link-maker': {
    title: 'Free URL Shortener - Create Clean Short Links & Track Clicks',
    description: 'Shorten long, messy URLs into clean shareable short links on usebro.in instantly. Free, fast link shortener for social bios, WhatsApp, and campaigns.',
    guideTitle: 'How to Create a Clean Short Link Online',
    steps: [
      'Paste the long destination URL you want to shorten.',
      'Optionally enter a custom short alias if available.',
      'Click Shorten URL to generate your compact usebro.in short link.',
      'Copy and share the short link across WhatsApp, YouTube, or Instagram.'
    ],
    faqs: [
      {
        question: 'Are short links free to create and share?',
        answer: 'Yes, creating and using short links on UseBro is completely free.'
      },
      {
        question: 'Do short links work cleanly on WhatsApp, X, and Instagram?',
        answer: 'Yes, compact HTTPS URLs redirect cleanly across desktop and mobile browsers.'
      },
      {
        question: 'What kind of URLs are supported?',
        answer: 'Any valid public HTTP or HTTPS web URL is supported.'
      }
    ]
  },
  '/tools/split-pdf': {
    title: 'Split PDF Online Free - Extract Specific Pages or Separate Ranges',
    description: 'Extract individual pages or split large PDF files into custom page ranges online for free. Fast, private in-browser PDF splitter with zero uploads.',
    guideTitle: 'How to Extract Pages or Split a PDF File',
    steps: [
      'Upload the multi-page PDF document from your device.',
      'Enter specific page numbers or ranges (for example 1-3, 5, 8-10).',
      'Click Split PDF to extract only your chosen pages locally.',
      'Download your clean extracted PDF document immediately.'
    ],
    faqs: [
      {
        question: 'Can I extract just one or two pages from a 100-page PDF?',
        answer: 'Yes. Specify any single page or comma-separated page range to create a lightweight new PDF containing only those pages.'
      },
      {
        question: 'Do uploaded PDF documents leave my device?',
        answer: 'No. Page extraction executes locally using pdf-lib inside your browser.'
      },
      {
        question: 'Will fonts and hyperlinks stay intact in split pages?',
        answer: 'Yes, extracted pages retain their original vector text and resolution.'
      }
    ]
  },
  '/tools/stopwatch': {
    title: 'Free Online Stopwatch - Accurate Digital Lap Timer & Milliseconds',
    description: 'Track exact elapsed time down to milliseconds with split lap recording, keyboard shortcuts, and full-screen visibility for workouts, study, and sports.',
    guideTitle: 'How to Time Activities and Laps Online',
    steps: [
      'Click Start to begin counting elapsed seconds and milliseconds.',
      'Press Lap to record split intervals without stopping the clock.',
      'Use Pause or Resume anytime during intervals.',
      'Click Reset to clear recorded laps and start fresh.'
    ],
    faqs: [
      {
        question: 'Does the stopwatch record multiple lap splits?',
        answer: 'Yes, every lap press saves a timestamped interval and cumulative time in the lap table.'
      },
      {
        question: 'How accurate is a browser-based stopwatch?',
        answer: 'It uses high-resolution performance timing in your browser so elapsed time stays accurate even if visual repainting slows briefly.'
      },
      {
        question: 'Does it work on mobile phones for gym or running intervals?',
        answer: 'Yes, large responsive controls work cleanly on mobile and tablet viewports.'
      }
    ]
  },
  '/tools/study-timer': {
    title: 'Study Pomodoro Timer - 25/5 Focus Sessions & Break Alerts',
    description: 'Boost study focus and defeat procrastination with a free customizable Pomodoro timer (25m focus / 5m break) and gentle completion chime.',
    guideTitle: 'How to Study Effectively Using the Pomodoro Technique',
    steps: [
      'Choose a classic 25-minute Focus sprint or customize work and break durations.',
      'Start the timer and concentrate on a single task without distractions.',
      'Take a 5-minute short break when the session chime plays.',
      'Take a longer 15–20 minute rest after completing four focus sessions.'
    ],
    faqs: [
      {
        question: 'Why does the 25/5 Pomodoro technique improve retention?',
        answer: 'Short high-focus intervals prevent mental fatigue and train sustained attention while scheduled breaks reinforce memory consolidation.'
      },
      {
        question: 'Can I customize 50/10 deep-work intervals?',
        answer: 'Yes, customize focus and break lengths to match exam prep or coding sessions.'
      },
      {
        question: 'Will it run without installing an app?',
        answer: 'Yes, it runs directly in any desktop or mobile browser.'
      }
    ]
  },
  '/tools/terms-and-conditions-generator': {
    title: 'Free Terms & Conditions Generator - Website, App & SaaS Legal Terms',
    description: 'Generate custom Terms of Service / Terms of Use for your website, online tool, e-commerce store, or mobile app in minutes.',
    guideTitle: 'How to Generate Terms & Conditions for Your Website',
    steps: [
      'Enter your company or website name, URL, governing location, and support email.',
      'Select clauses applicable to user content, subscriptions, or intellectual property.',
      'Generate structured Terms & Conditions ready for publication.',
      'Copy the text onto your site\'s /terms page and link it in your footer.'
    ],
    faqs: [
      {
        question: 'Why does every website need a Terms of Use page?',
        answer: 'Terms establish rules for acceptable use, intellectual property ownership, limitation of liability, and user responsibilities.'
      },
      {
        question: 'Is this compatible with SaaS tools and content blogs?',
        answer: 'Yes, generated sections adapt cleanly to software services, e-commerce sites, and informational websites.'
      },
      {
        question: 'Are inputs saved anywhere?',
        answer: 'No, your business details remain strictly inside your browser.'
      }
    ]
  },
  '/tools/thumbnail-downloader': {
    title: 'YouTube Thumbnail Downloader - Grab HD 1080p, 720p & SD Thumbnails',
    description: 'Download full HD (1280x720 / maxresdefault), HQ, and SD YouTube video thumbnail images instantly by pasting any YouTube or Shorts link.',
    guideTitle: 'How to Download HD YouTube Thumbnails Free',
    steps: [
      'Copy the URL of any public YouTube video, live stream, or YouTube Short.',
      'Paste the YouTube link into the URL box above.',
      'Preview all available thumbnail sizes from Max HD (1280x720) to MQ.',
      'Click Download Image on your preferred resolution.'
    ],
    faqs: [
      {
        question: 'Does this support YouTube Shorts and youtu.be short links?',
        answer: 'Yes, standard watch URLs, youtu.be links, and /shorts/ URLs are parsed automatically.'
      },
      {
        question: 'Why do some older videos lack a 1280x720 Maxres thumbnail?',
        answer: 'Videos uploaded at lower resolutions only have SD or HQ (480x360) thumbnails generated by YouTube; select HQ or SD in that case.'
      },
      {
        question: 'Is there any watermark added to downloaded thumbnails?',
        answer: 'No. Images come cleanly at original YouTube resolution.'
      }
    ]
  },
  '/tools/timer': {
    title: 'Free Online Countdown Timer - Custom Hours, Minutes & Sound Alarm',
    description: 'Set a clear digital countdown timer in seconds, minutes, or hours with live tab title countdown and audio alarm alert when time runs out.',
    guideTitle: 'How to Set an Instant Online Countdown Timer',
    steps: [
      'Enter desired hours, minutes, and seconds—or click a quick preset like 5m, 10m, or 30m.',
      'Click Start to begin the live countdown.',
      'Switch tabs safely—progress stays visible while counting down.',
      'Hear the completion alert chime when the timer hits zero.'
    ],
    faqs: [
      {
        question: 'Can I use quick presets for cooking, presentations, or tests?',
        answer: 'Yes, one-tap presets and custom inputs make it easy for workouts, quizzes, speeches, and kitchen timing.'
      },
      {
        question: 'Does the timer require notifications permission?',
        answer: 'No, it plays a clean built-in audio chime inside the open browser tab.'
      },
      {
        question: 'Can I pause and reset the countdown anytime?',
        answer: 'Yes, full Pause, Resume, and Reset controls are built in.'
      }
    ]
  },
  '/tools/unit-converter': {
    title: 'Online Unit Converter - Length, Weight, Temperature, Area & Data',
    description: 'Convert metric and imperial measurements accurately: cm to inches, kg to lbs, Celsius to Fahrenheit, sq ft to sq m, MB to GB, and speed units.',
    guideTitle: 'How to Convert Measurements and Units Accurately',
    steps: [
      'Choose a measurement category such as Length, Weight, Temperature, Area, Volume, Speed, or Digital Storage.',
      'Enter the numeric value to convert.',
      'Pick your source unit and destination unit.',
      'View the exact converted value instantly with decimal precision.'
    ],
    faqs: [
      {
        question: 'Can I convert height from cm to feet/inches or weight from kg to pounds?',
        answer: 'Yes, all common metric and US/imperial length and mass conversions are supported accurately.'
      },
      {
        question: 'Does temperature conversion handle negative Celsius and Fahrenheit values?',
        answer: 'Yes, Celsius, Fahrenheit, and Kelvin conversions handle negative and decimal temperatures accurately.'
      },
      {
        question: 'Can I swap source and target units in one click?',
        answer: 'Yes, use the unit selectors or swap button to flip directions immediately.'
      }
    ]
  },
  '/tools/url-encode': {
    title: 'URL Encoder & Decoder Online - Percent-Encode Query Strings Safely',
    description: 'Encode special characters into safe percent-encoded URLs and decode messy %20 query parameters back to readable text in your browser.',
    guideTitle: 'How to Encode or Decode URLs Safely',
    steps: [
      'Paste a raw URL, query parameter value, or encoded string into the box.',
      'Choose Encode URL to escape spaces, &, ?, =, and Unicode characters cleanly.',
      'Choose Decode URL to translate %XX percent sequences back to readable text.',
      'Copy the clean result for API calls, UTM links, or debugging.'
    ],
    faqs: [
      {
        question: 'When should I encode a URL parameter?',
        answer: 'Whenever a query string value contains spaces, slashes, ampersands (&), question marks, or non-ASCII text so servers don\'t misparse the URL.'
      },
      {
        question: 'Does decoding fix spaces shown as %20 or +?',
        answer: 'Yes, standard percent-encoded URLs decode cleanly back into human-readable characters.'
      },
      {
        question: 'Is API token or URL data uploaded anywhere?',
        answer: 'No. JavaScript encodeURIComponent/decodeURIComponent executes locally in your browser.'
      }
    ]
  },
  '/tools/username-generator': {
    title: 'Username Generator - Unique Gamer, Instagram & YouTube Handles',
    description: 'Create cool, memorable, aesthetic usernames for Instagram, Discord, Gaming, Twitch, and TikTok from your name or niche keywords.',
    guideTitle: 'How to Generate Cool Social & Gaming Usernames',
    steps: [
      'Type your name, nickname, or favorite gaming/content word.',
      'Select styles such as clean, gamer, aesthetic, or tech.',
      'Browse dozens of creative handle ideas generated immediately.',
      'Click to copy your favorite handle and check availability on your platform.'
    ],
    faqs: [
      {
        question: 'What makes a username easy to search and remember?',
        answer: 'Avoid excessive underscores or long random digits; pairing two punchy words or subtle prefixes keeps handles memorable.'
      },
      {
        question: 'Can I generate usernames for YouTube channels and Twitch?',
        answer: 'Yes, handles suit gaming tags, creator channels, Instagram pages, and developer profiles.'
      },
      {
        question: 'Is there any limit on generating ideas?',
        answer: 'No, refresh and remix unlimited username combinations for free.'
      }
    ]
  },
  '/tools/uuid-generator': {
    title: 'Bulk UUID v4 Generator Online - Copy Unique GUIDs Instantly',
    description: 'Generate single or bulk RFC 4122 Version 4 UUIDs / GUIDs using cryptographically secure browser randomness for databases, APIs, and testing.',
    guideTitle: 'How to Generate Unique UUID v4 Identifiers',
    steps: [
      'Choose how many UUIDs you need (1 to bulk batches).',
      'Toggle uppercase/lowercase or hyphen formatting preferences.',
      'Click Generate to create cryptographically random v4 UUIDs.',
      'Copy individual IDs or the entire batch to your clipboard.'
    ],
    faqs: [
      {
        question: 'What is the probability of a UUID v4 collision?',
        answer: 'UUID v4 has 122 random bits, making duplicate collisions astronomically unlikely across billions of database records.'
      },
      {
        question: 'Does it use secure crypto.randomUUID?',
        answer: 'Yes, modern browsers generate RFC-compliant v4 UUIDs using secure cryptographic entropy locally.'
      },
      {
        question: 'Can I generate SQL or JSON test batches?',
        answer: 'Yes, generate dozens of fresh UUIDs at once for seed scripts and API fixtures.'
      }
    ]
  },
  '/tools/video-compressor': {
    title: 'Free Video Compressor Online - Shrink MP4, MOV & WebM Under 25MB',
    description: 'Compress large videos in your browser for WhatsApp, Discord, Email, and websites. Shrink MP4/MOV file sizes cleanly with local FFmpeg processing.',
    guideTitle: 'How to Compress Large Videos Online Without Uploads',
    steps: [
      'Select or drop your MP4, WebM, or MOV video file.',
      'Choose target size or compression quality preset (Discord, WhatsApp, or Web).',
      'Click Compress Video and let local FFmpeg WebAssembly encode the clip.',
      'Download your smaller MP4 ready to share anywhere.'
    ],
    faqs: [
      {
        question: 'Do large video files upload to your server?',
        answer: 'No. FFmpeg WebAssembly runs directly inside your own browser, keeping private videos completely on your device.'
      },
      {
        question: 'Can I shrink videos to fit WhatsApp or Discord limits?',
        answer: 'Yes, reducing bitrate and resolution easily fits 16MB–25MB chat limits while keeping sharp playback.'
      },
      {
        question: 'Which browsers work best for in-browser video compression?',
        answer: 'Latest Chrome, Edge, Brave, Safari, and Firefox on desktop or mobile handle WebAssembly encoding smoothly.'
      }
    ]
  },
  '/tools/video-title-generator': {
    title: 'YouTube Video Title Generator - High-CTR Titles & Hooks Free',
    description: 'Generate high-click-through YouTube, Shorts, and Reels video titles tailored to curiosity gaps, tutorials, listicles, and search keywords.',
    guideTitle: 'How to Craft Click-Worthy Video Titles for YouTube',
    steps: [
      'Enter your core video topic and target search keyword.',
      'Select a title angle (how-to guide, mistake fix, comparison, or listicle).',
      'Review generated title options kept concise under 65 characters.',
      'Pick and refine the strongest title alongside a matching thumbnail.'
    ],
    faqs: [
      {
        question: 'What is the best character length for YouTube SEO titles?',
        answer: 'Keep primary keywords and curiosity hooks within 50 to 65 characters so titles don\'t get cut off on mobile browse feeds.'
      },
      {
        question: 'Should video titles focus on search keywords or curiosity?',
        answer: 'The highest-performing titles combine one clear search phrase with a genuine outcome or curiosity payoff.'
      },
      {
        question: 'Does this work for YouTube Shorts and Reels?',
        answer: 'Yes, short punchy titles and hooks work cleanly across long-form and short-form video.'
      }
    ]
  },
  '/tools/watermark': {
    title: 'Image Watermark Maker - Add Logo or Text Watermark Online Free',
    description: 'Protect photography, digital art, and documents with custom transparent text or PNG logo watermarks. Tiled or corner placement inside your browser.',
    guideTitle: 'How to Watermark Photos Online Without Uploads',
    steps: [
      'Upload the image you want to protect (JPG, PNG, or WebP).',
      'Enter your copyright text or upload a transparent brand logo PNG.',
      'Adjust opacity, font size, rotation angle, position, or repeat tile grid.',
      'Download the watermarked image at full quality.'
    ],
    faqs: [
      {
        question: 'Can I tile a watermark diagonally across the entire image?',
        answer: 'Yes, tiled watermark mode covers documents and preview proofs to deter unauthorized cropping.'
      },
      {
        question: 'Does UseBro add its own watermark to my photos?',
        answer: 'Never. Only the text or logo watermark you design appears on your exported image.'
      },
      {
        question: 'Are original unwatermarked photos stored on a server?',
        answer: 'No, image compositing runs strictly inside your browser Canvas.'
      }
    ]
  },
  '/tools/whatsapp-quotes': {
    title: 'WhatsApp Quotes & Status Maker - Daily Wishes, Attitude & Love Cards',
    description: 'Browse and customize shareable quotes for WhatsApp Status, Good Morning wishes, motivational lines, attitude quotes, and festival greetings.',
    guideTitle: 'How to Copy or Share WhatsApp Quotes & Status Cards',
    steps: [
      'Pick a category such as Motivational, Love, Friendship, Attitude, or Daily Wishes.',
      'Browse curated quote cards or customize text and visual styling.',
      'Copy quote text in one tap or download a crisp status image card.',
      'Share directly to WhatsApp Status, Stories, or family groups.'
    ],
    faqs: [
      {
        question: 'Can I copy quote text directly for WhatsApp About or text status?',
        answer: 'Yes, every quote has one-tap copy plus image card export options.'
      },
      {
        question: 'Are festival and daily wish categories included?',
        answer: 'Yes, find fresh categories spanning inspiration, love, humor, success, and greetings.'
      },
      {
        question: 'Is sharing status cards free?',
        answer: 'Yes, unlimited copies and image downloads are completely free.'
      }
    ]
  },
  '/tools/wifi-qr-generator': {
    title: 'WiFi QR Code Generator - Create Instant Scan-to-Join WiFi Card',
    description: 'Generate a printable WiFi QR code card for guests, cafes, Airbnbs, and offices so visitors join your WiFi automatically without typing passwords.',
    guideTitle: 'How to Make a Scan-to-Connect WiFi QR Code',
    steps: [
      'Enter your exact WiFi network name (SSID).',
      'Enter your WiFi password and choose encryption type (WPA/WPA2/WPA3, WEP, or Open).',
      'Toggle Hidden Network if your router hides its SSID.',
      'Print or download the WiFi QR card for guests on iPhone and Android.'
    ],
    faqs: [
      {
        question: 'Is my WiFi password sent to a server to create this QR code?',
        answer: 'Never! The WIFI:T:WPA;S:...;P:...;; QR payload is encoded 100% locally inside your browser.'
      },
      {
        question: 'Do iPhones and Android cameras join WiFi natively from this QR code?',
        answer: 'Yes, built-in iOS Camera and Android Camera / Google Lens recognize standard WiFi QR codes natively.'
      },
      {
        question: 'Should I choose WPA/WPA2 for modern home routers?',
        answer: 'Yes, almost all modern routers use WPA/WPA2/WPA3 encryption; choose that option unless your network has no password.'
      }
    ]
  },
  '/tools/word-to-pdf': {
    title: 'Word to PDF Converter Free - Convert DOCX to Clean PDF Online',
    description: 'Convert Microsoft Word (.docx) files into clean, formatted PDF documents inside your browser for free without Microsoft Word or server uploads.',
    guideTitle: 'How to Convert Word (.docx) Files to PDF Free',
    steps: [
      'Upload your .docx Word document from phone or desktop.',
      'Let the browser parser extract paragraphs, headings, and lists locally.',
      'Click Convert to PDF to typeset clean A4 PDF pages.',
      'Download your universal PDF document ready for printing or applications.'
    ],
    faqs: [
      {
        question: 'Are private Word resumes and contracts uploaded online?',
        answer: 'No. DOCX extraction and jsPDF generation run completely inside your browser.'
      },
      {
        question: 'Which Word file extension works best?',
        answer: 'Modern .docx files convert cleanly with crisp headings and paragraph flow.'
      },
      {
        question: 'Can I merge the converted PDF with certificates or other PDFs?',
        answer: 'Yes, follow up with our free Merge PDF tool to combine documents together.'
      }
    ]
  },
  '/tools/youtube-tag-generator': {
    title: 'YouTube Tag Generator - Free SEO Video Tags & Keyword Ideas',
    description: 'Generate high-relevance YouTube video tags and long-tail search keywords to help YouTube understand your video topic, misspellings, and niche.',
    guideTitle: 'How to Generate SEO Tags for Your YouTube Videos',
    steps: [
      'Type your primary video topic or target search phrase.',
      'Generate comma-separated YouTube tags covering broad, long-tail, and related terms.',
      'Remove unrelated tags and keep total tags concise under YouTube\'s 500-character limit.',
      'Click Copy All Tags and paste directly into YouTube Studio.'
    ],
    faqs: [
      {
        question: 'Do YouTube tags still help video SEO?',
        answer: 'While title, thumbnail, and viewer retention lead ranking, tags still help YouTube associate common synonyms, regional terms, and topic variants.'
      },
      {
        question: 'What is YouTube\'s maximum tag character limit?',
        answer: 'YouTube allows up to 500 characters total in the tags field; focusing on 10 to 15 accurate tags works best.'
      },
      {
        question: 'Can I pair these tags with optimized titles?',
        answer: 'Yes, combine with our Video Title Generator for cohesive metadata.'
      }
    ]
  }
};
