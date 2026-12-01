// ============================================================================
// WEBSITE VERSION & CONFIG — Update here whenever you release a site update!
// ============================================================================
const WEBSITE_CONFIG = {
  websiteVersion: '1.0.0',
  websiteUpdated: 'Dec 2026',
  appVersion: '1.0.3',
};

// Scanify Mobile App Data — Mirrors d:\Scanify\lib\screens\all_tools_screen.dart & pubspec.yaml

const SCANIFY_TOOLS = [
  {
    id: 'visiting-card',
    title: 'Visiting Card Scanner',
    subtitle: 'Dual-side OCR • Instant text extraction & Excel export',
    badge: 'Fast OCR',
    category: 'cards',
    icon: '💳',
    bg: '#FFFBEB',
    border: '#FDE68A',
    accent: '#D97706',
    iconBg: '#FEF3C7',
    bullets: [
      'Scan front and back of any business card simultaneously.',
      'Extracts Name, Phone, Email, Company, Job Title & Address offline.',
      '1-tap export to Microsoft Excel (.xlsx), CSV, or Phone Contacts.',
      'Direct WhatsApp message or call from card details.'
    ]
  },
  {
    id: 'qr-suite',
    title: 'QR & Barcode Suite',
    subtitle: 'Real-time 60fps scanner for products, UPI, links & vCards',
    badge: 'Instant',
    category: 'qr-pdf',
    icon: '📷',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    accent: '#2563EB',
    iconBg: '#DBEAFE',
    bullets: [
      'Powered by Google ML Kit Barcode Scanning at 60fps.',
      'Detects UPI payment codes, WiFi credentials, URLs, and vCards.',
      'Works offline without sending camera frames to any server.'
    ]
  },
  {
    id: 'qr-studio',
    title: 'Custom QR Code Studio',
    subtitle: 'Dual gradients, custom background photo, center brand logo & export',
    badge: 'Design Studio',
    category: 'qr-pdf',
    icon: '🎨',
    bg: '#F5F3FF',
    border: '#DDD6FE',
    accent: '#7C3AED',
    iconBg: '#EDE9FE',
    bullets: [
      'Dual-gradient shading or solid custom colors.',
      'Choose Square or Smooth Rounded Circle module dots.',
      'Add background photo with contrast overlay & center brand logo.',
      'Export ultra-sharp PNG at 3.5x pixel ratio for print stands.'
    ]
  },
  {
    id: 'receipt-scanner',
    title: 'Receipt & Invoices',
    subtitle: 'High-speed Vision OCR • Auto-extract total, GST & items',
    badge: 'Expenses',
    category: 'health',
    icon: '🧾',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    accent: '#059669',
    iconBg: '#D1FAE5',
    bullets: [
      'Automatically detects Merchant Name, Date, Total Amount & GST.',
      'Saves expenses into a dedicated local Hive Expense Vault.',
      'Export expense reports without manual typing.'
    ]
  },
  {
    id: 'food-impact',
    title: 'Food & Body Impact',
    subtitle: 'Scan food labels for sugar, health score & body impact',
    badge: 'Nutrition Lab',
    category: 'health',
    icon: '🥗',
    bg: '#FFF1F2',
    border: '#FECDD3',
    accent: '#E11D48',
    iconBg: '#FFE4E6',
    bullets: [
      'Analyzes nutrition tables on packaged foods.',
      'Calculates sugar, sodium, and overall health score.',
      'Highlights immediate body impact insights.'
    ]
  },
  {
    id: 'behind-label',
    title: 'Behind The Label',
    subtitle: 'Detect hidden toxins, additives & healthy alternatives',
    badge: 'Product Truth',
    category: 'health',
    icon: '🔬',
    bg: '#F5F3FF',
    border: '#DDD6FE',
    accent: '#7C3AED',
    iconBg: '#EDE9FE',
    bullets: [
      'Reads ingredient lists using on-device OCR.',
      'Flags harmful preservatives, artificial colors, and additives.',
      'Suggests cleaner, healthier product alternatives.'
    ]
  },
  {
    id: 'id-merger',
    title: 'ID Card to PDF Merger',
    subtitle: 'Front & Back of Aadhaar, PAN or Voter ID into 1 clean A4 PDF',
    badge: 'PDF Merger',
    category: 'qr-pdf',
    icon: '🪪',
    bg: '#F0F9FF',
    border: '#BAE6FD',
    accent: '#0284C7',
    iconBg: '#E0F2FE',
    bullets: [
      'Combines front and back ID sides onto a single official A4 PDF.',
      'Toggle off app watermarks & headers for clean government submissions.',
      'Share directly via WhatsApp, Email, or save to device storage.'
    ]
  },
  {
    id: 'batch-scanner',
    title: 'Multi-Card Batch Scanner',
    subtitle: 'Rapid continuous camera snaps for expos, events & conferences',
    badge: 'Bulk Snaps',
    category: 'cards',
    icon: '🗂️',
    bg: '#EEF2FF',
    border: '#C7D2FE',
    accent: '#4F46E5',
    iconBg: '#E0E7FF',
    bullets: [
      'Built for trade shows, expos, and networking events.',
      'Snap dozens of visiting cards back-to-back without stopping.',
      'Batch-processes all cards and saves them to Contacts Vault.'
    ]
  },
  {
    id: 'contacts-vault',
    title: 'Contacts Vault',
    subtitle: 'Search, manage & 1-tap WhatsApp or call saved business cards',
    badge: 'Encrypted Vault',
    category: 'vault',
    icon: '🔐',
    bg: '#F0FDFA',
    border: '#99F6E4',
    accent: '#0D9488',
    iconBg: '#CCFBF1',
    bullets: [
      'All scanned contacts stored locally in encrypted Hive DB.',
      'Instant search by name, company, phone, or tag.',
      '1-tap WhatsApp chat, phone call, or Excel export.'
    ]
  },
  {
    id: 'wemakepdf-cloud',
    title: 'WeMakePDF Cloud Suite',
    subtitle: 'Merge, compress, sign & convert PDF documents online',
    badge: 'Cloud Web',
    category: 'qr-pdf',
    icon: '📄',
    bg: '#FEF2F2',
    border: '#FECACA',
    accent: '#DC2626',
    iconBg: '#FEE2E2',
    bullets: [
      'Seamless companion access to wemakepdf.com.',
      'Merge, compress, sign, and convert PDF files online.'
    ]
  },
  {
    id: 'settings-vault',
    title: 'Settings & Cloud Vault',
    subtitle: 'Storage vault, engine configuration, version & backup',
    badge: 'System',
    category: 'vault',
    icon: '⚙️',
    bg: '#F8FAFC',
    border: '#E2E8F0',
    accent: '#475569',
    iconBg: '#F1F5F9',
    bullets: [
      'Manage OCR Vision & QR Barcode engine status.',
      'Clear or backup local Hive storage anytime.',
      'Built-in Privacy Policy & release channel info (v1.0.3).'
    ]
  }
];

const SCANIFY_TECH_STACK = [
  {
    tag: 'UI & Engine',
    title: 'Flutter + Material 3',
    desc: 'Native 60fps cross-platform UI with soft pastel cards, responsive layouts, and custom Material 3 theming.'
  },
  {
    tag: 'On-Device AI',
    title: 'Google ML Kit',
    desc: 'Offline Text Recognition (OCR), 60fps Barcode Scanning, and Image Labeling with zero cloud latency.'
  },
  {
    tag: 'Local Database',
    title: 'Hive Encrypted Vault',
    desc: 'Blazing-fast NoSQL local storage (hive & hive_flutter) keeping contacts and expenses private on-device.'
  },
  {
    tag: 'Document Export',
    title: 'PDF & Excel (.xlsx)',
    desc: 'Generates official A4 PDFs (pdf package) and multi-column Excel spreadsheets (excel package) offline.'
  },
  {
    tag: 'QR Generation',
    title: 'QR Flutter + Image',
    desc: 'Custom dual-gradient QR rendering with center logo embedding and 3.5x high-res PNG export.'
  },
  {
    tag: 'Sharing & Utils',
    title: 'Share Plus & URL Launcher',
    desc: '1-tap WhatsApp messaging, phone dialing, file sharing, and WeMakePDF web integration.'
  }
];

const SCANIFY_PIPELINE = [
  {
    step: '01 / CAPTURE',
    title: '60fps Camera & Picker',
    desc: 'Instant camera snap or gallery pick via Flutter & image_picker with zero server upload.'
  },
  {
    step: '02 / ANALYZE',
    title: 'Google ML Kit Offline',
    desc: 'On-device Text Recognition, Barcode Scanning & Image Labeling extract structured data.'
  },
  {
    step: '03 / STORE',
    title: 'Encrypted Hive Vault',
    desc: 'Contacts, visiting cards & expense receipts stay safely inside local Hive NoSQL storage.'
  },
  {
    step: '04 / EXPORT',
    title: 'PDF, Excel & 3.5x PNG',
    desc: 'Generate clean A4 ID PDFs, .xlsx spreadsheets, custom QR PNGs, or 1-tap WhatsApp.'
  }
];

const SAMPLE_CARDS = [
  {
    name: 'Aarav Mehta',
    role: 'Founder & Product Lead',
    company: 'WeMakePDF Technologies',
    phone: '+91 98765 43210',
    email: 'aarav@wemakepdf.com',
    address: 'Ahmedabad, Gujarat, India'
  },
  {
    name: 'Priya Sharma',
    role: 'Creative Director',
    company: 'PixelCraft Studio',
    phone: '+91 91234 56789',
    email: 'priya@pixelcraft.in',
    address: 'Bengaluru, Karnataka, India'
  }
];
