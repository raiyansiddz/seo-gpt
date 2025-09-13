export interface OverallHealth {
  overallScore: number;
  totalIssues: number;
  critical: number;
  major: number;
  minor: number;
  status: 'OK' | 'Needs Improvement' | 'Critical';
}

export interface CrawlabilityMetrics {
  robotsTxt: { exists: boolean; errors: string[] };
  sitemap: { exists: boolean; submitted: boolean; urls: number };
  canonicalTags: { missing: number; duplicate: number; conflicting: number };
  indexingTags: { noindex: number; nofollow: number; blockedPages: string[] };
  httpStatus: { status200: number; status301: number; status302: number; status404: number; status500: number };
  redirectChains: { chains: number; loops: number };
  orphanPages: number;
  crawlDepth: { average: number; max: number };
  urlParameters: { duplicates: number; issues: string[] };
  score: number;
}

export interface OnPageSEOMetrics {
  metadata: {
    titles: { missing: number; tooLong: number; tooShort: number; duplicates: number };
    descriptions: { missing: number; tooLong: number; tooShort: number; duplicates: number };
    keywords: { spam: number; missing: number };
    openGraph: { complete: number; missing: number };
    twitterCards: { present: boolean; complete: boolean };
  };
  headings: {
    h1: { missing: number; multiple: number; unique: number };
    hierarchy: { issues: number; properly_structured: number };
  };
  content: {
    wordCount: { average: number; thin: number; adequate: number };
    duplicateContent: { internal: number; external: number };
    readability: { score: number; level: string };
    keywords: { stuffing: number; underuse: number; optimal: number };
    spelling: { errors: number };
  };
  score: number;
}

export interface TechnicalSEOMetrics {
  performance: {
    ttfb: number;
    domLoad: number;
    fullyLoaded: number;
    coreWebVitals: { lcp: number; cls: number; inp: number };
  };
  mobile: {
    responsive: boolean;
    issues: string[];
    score: number;
  };
  javascript: {
    renderingIssues: number;
    renderBlocking: number;
  };
  optimization: {
    lazyLoading: boolean;
    imageOptimization: number;
    caching: boolean;
    compression: boolean;
  };
  score: number;
}

export interface StructuredDataMetrics {
  presence: { jsonLD: number; microdata: number; rdfa: number };
  schemas: {
    webpage: boolean;
    article: boolean;
    product: boolean;
    faq: boolean;
    organization: boolean;
    breadcrumb: boolean;
    review: boolean;
    howto: boolean;
  };
  errors: number;
  warnings: number;
  richResults: { eligible: number; total: number };
  score: number;
}

export interface LinksMetrics {
  internal: { total: number; broken: number; redirected: number };
  external: { total: number; broken: number; nofollow: number; spam: number };
  orphanPages: number;
  anchorText: { overOptimized: number; generic: number; optimal: number };
  canonicalConflicts: number;
  score: number;
}

export interface MediaMetrics {
  images: {
    total: number;
    missingAlt: number;
    oversized: number;
    nextGen: number;
    missingDimensions: number;
    broken: number;
  };
  videos: {
    total: number;
    structured: number;
    optimized: number;
  };
  score: number;
}

export interface SecurityMetrics {
  https: { enforced: boolean; mixedContent: number };
  ssl: { valid: boolean; expiry: string; issuer: string };
  headers: {
    hsts: boolean;
    xframe: boolean;
    csp: boolean;
    xss: boolean;
  };
  score: number;
}

export interface AccessibilityMetrics {
  aria: { labels: number; issues: number };
  images: { missingAlt: number };
  contrast: { issues: number; ratio: number };
  navigation: { keyboard: boolean; screenReader: boolean };
  forms: { missingLabels: number };
  headingHierarchy: { issues: number };
  score: number;
}

export interface MobileUsabilityMetrics {
  viewport: boolean;
  tapTargets: { tooSmall: number };
  fontSizes: { tooSmall: number };
  layoutShifts: number;
  lighthouseScore: number;
  score: number;
}

export interface SocialSharingMetrics {
  openGraph: { title: boolean; description: boolean; image: boolean };
  twitterCards: { complete: boolean };
  favicon: boolean;
  appleTouchIcon: boolean;
  previewQuality: number;
  score: number;
}

export interface InternationalSEOMetrics {
  hreflang: { present: boolean; errors: number; conflicts: number };
  geoTargeting: boolean;
  languages: number;
  score: number;
}

export interface AnalyticsMetrics {
  googleAnalytics: boolean;
  tagManager: boolean;
  searchConsole: boolean;
  missingTracking: string[];
  score: number;
}

export interface AdvancedSEOMetrics {
  pagination: { issues: number };
  infiniteScroll: { issues: number };
  facetedNav: { duplicates: number };
  jsContent: { blocked: number };
  pwa: { ready: boolean; manifest: boolean; serviceWorker: boolean };
  score: number;
}


export interface AIReadinessMetrics {
  contentSignals: {
    clearIntro: boolean;
    faqs: number;
    structuredInfo: number;
    factRich: boolean;
    authorInfo: boolean;
    dates: boolean;
  };
  structuredDataSignals: {
    faqSchema: boolean;
    howtoSchema: boolean;
    productSchema: boolean;
    articleSchema: boolean;
  };
  qualitySignals: {
    entityClarity: number;
    citations: number;
    contradictions: number;
    fluffText: number;
  };
  explanation: string;
  recommendations: string[];
  score: number;
}

export interface AuditResults {
  url: string;
  timestamp: string;
  overallHealth: OverallHealth;
  crawlability: CrawlabilityMetrics;
  onPageSEO: OnPageSEOMetrics;
  technicalSEO: TechnicalSEOMetrics;
  structuredData: StructuredDataMetrics;
  links: LinksMetrics;
  media: MediaMetrics;
  security: SecurityMetrics;
  accessibility: AccessibilityMetrics;
  mobileUsability: MobileUsabilityMetrics;
  socialSharing: SocialSharingMetrics;
  internationalSEO: InternationalSEOMetrics;
  analytics: AnalyticsMetrics;
  advancedSEO: AdvancedSEOMetrics;
  aiReadiness: AIReadinessMetrics;
  topIssues: Array<{
    category: string;
    issue: string;
    severity: 'critical' | 'major' | 'minor';
    impact: string;
    fix: string;
  }>;
  topRecommendations: Array<{
    category: string;
    recommendation: string;
    priority: 'high' | 'medium' | 'low';
    impact: string;
    effort: string;
  }>;
}