export const infotainmentCategories = [
  { id: 6913, slug: "all-news", name: "ព្រឹត្តិការណ៍" },
  { id: 957, slug: "entertainment-news", name: "ព័ត៌មានកម្សាន្ត" },
  { id: 958, slug: "life-style-news", name: "រសនិយម" },
  { id: 959, slug: "entertainment-celebrity-news", name: "សង្គមសិល្បៈ" },
  { id: 963, slug: "entertainment-strange-news", name: "ព័ត៌មានកម្សាន្តប្លែកៗ" },
  { id: 967, slug: "life-style-health-and-beauty-news", name: "សុខភាពនិងសម្រស់" },
  { id: 969, slug: "life-style-love-and-relation-news", name: "ស្នេហានិងទំនាក់ទំនង" },
  { id: 970, slug: "life-style-travel-news", name: "ទេសចរណ៍" },
  { id: 971, slug: "reports", name: "បទយកការណ៍" },
  { id: 972, slug: "entertainment-reports", name: "របាយការណ៍ព័ត៌មានកម្សាន្ត" },
  { id: 973, slug: "life-style-reports", name: "របាយការណ៍រសនិយម" },
  { id: 980, slug: "entertainment-celebrity-reports", name: "សង្គមសិល្បៈ" },
  { id: 987, slug: "life-style-love-and-relation-reports", name: "ស្នេហានិងទំនាក់ទំនង" },
  { id: 989, slug: "life-style-health-and-beauty-reports", name: "សុខភាពនិងសម្រស់" },
  { id: 991, slug: "life-style-life-tips-reports", name: "បំណិនជីវិត" }
];

export const homepageCategoryNav = [
  {
    label: "ព័ត៌មានកម្សាន្ត",
    kind: "link",
    href: "/entertainment-news",
    children: [
      {
        label: "សង្គមសិល្បៈ",
        href: "/category/celebrity/news",
        children: [
          { label: "ព្រឹត្តិការណ៍ប្រចាំថ្ងៃ", href: "/category/celebrity/news" },
          { label: "បទយកការណ៍", href: "/category/celebrity/reports" }
        ]
      },
      {
        label: "ភាពយន្តនិងតន្ត្រី",
        href: "/category/movie-and-music/news",
        children: [
          { label: "ព្រឹត្តិការណ៍ប្រចាំថ្ងៃ", href: "/category/movie-and-music/news" },
          { label: "បទយកការណ៍", href: "/category/movie-and-music/reports" }
        ]
      },
      {
        label: "ព័ត៌មានកម្សាន្តប្លែកៗ",
        href: "/category/strange/news",
        children: [
          { label: "ព្រឹត្តិការណ៍ប្រចាំថ្ងៃ", href: "/category/strange/news" },
          { label: "បទយកការណ៍", href: "/category/strange/reports" }
        ]
      },
      {
        label: "វប្បធម៌ ប្រពៃណី",
        href: "/category/culture/news",
        children: [
          { label: "ព្រឹត្តិការណ៍ប្រចាំថ្ងៃ", href: "/category/culture/news" },
          { label: "បទយកការណ៍", href: "/category/culture/reports" }
        ]
      }
    ]
  },
  {
    label: "រសនិយម",
    kind: "link",
    href: "/life-style",
    children: [
      {
        label: "ទេសចរណ៍",
        href: "/category/life-style/travel/news",
        children: [
          { label: "ព្រឹត្តិការណ៍ប្រចាំថ្ងៃ", href: "/category/life-style/travel/news" },
          { label: "បទយកការណ៍", href: "/category/life-style/travel/reports" }
        ]
      },
      {
        label: "ស្នេហានិងទំនាក់ទំនង",
        href: "/category/life-style/love-and-relation/news",
        children: [
          { label: "ព្រឹត្តិការណ៍ប្រចាំថ្ងៃ", href: "/category/life-style/love-and-relation/news" },
          { label: "បទយកការណ៍", href: "/category/life-style/love-and-relation/reports" }
        ]
      },
      {
        label: "សុខភាពនិងសម្រស់",
        href: "/category/life-style/health-and-beauty/news",
        children: [
          { label: "ព្រឹត្តិការណ៍ប្រចាំថ្ងៃ", href: "/category/life-style/health-and-beauty/news" },
          { label: "បទយកការណ៍", href: "/category/life-style/health-and-beauty/reports" }
        ]
      },
      {
        label: "បំណិនជីវិត",
        href: "/category/life-style/life-tips/news",
        children: [
          { label: "ព្រឹត្តិការណ៍ប្រចាំថ្ងៃ", href: "/category/life-style/life-tips/news" },
          { label: "បទយកការណ៍", href: "/category/life-style/life-tips/reports" }
        ]
      },
      {
        label: "ស្ថាបត្យកម្ម",
        href: "/category/life-style/architecture/news",
        children: [
          { label: "ព្រឹត្តិការណ៍ប្រចាំថ្ងៃ", href: "/category/life-style/architecture/news" },
          { label: "បទយកការណ៍", href: "/category/life-style/architecture/reports" }
        ]
      }
    ]
  }
];

const categoryLookup = new Map(infotainmentCategories.map((category) => [category.slug, category]));
const categoryIdLookup = new Map(infotainmentCategories.map((category) => [Number(category.id), category]));

const legacyCategoryRouteLookup = {
  celebrity: {
    default: "entertainment-celebrity-news",
    news: "entertainment-celebrity-news",
    reports: "entertainment-celebrity-reports"
  },
  "movie-and-music": {
    default: "entertainment-news",
    news: "entertainment-news",
    reports: "entertainment-reports"
  },
  strange: {
    default: "entertainment-strange-news",
    news: "entertainment-strange-news",
    reports: "reports"
  },
  culture: {
    default: "entertainment-news",
    news: "entertainment-news",
    reports: "reports"
  },
  "life-style/travel": {
    default: "life-style-travel-news",
    news: "life-style-travel-news",
    reports: "life-style-reports"
  },
  "life-style/love-and-relation": {
    default: "life-style-love-and-relation-news",
    news: "life-style-love-and-relation-news",
    reports: "life-style-love-and-relation-reports"
  },
  "life-style/health-and-beauty": {
    default: "life-style-health-and-beauty-news",
    news: "life-style-health-and-beauty-news",
    reports: "life-style-health-and-beauty-reports"
  },
  "life-style/life-tips": {
    default: "life-style-news",
    news: "life-style-news",
    reports: "life-style-life-tips-reports"
  },
  "life-style/architecture": {
    default: "life-style-news",
    news: "life-style-news",
    reports: "life-style-reports"
  }
};

export function getCategoryBySlug(categorySlug) {
  return categoryLookup.get(categorySlug) || null;
}

export function getCategoryById(categoryId) {
  return categoryIdLookup.get(Number(categoryId)) || null;
}

export function getCategoryIdBySlug(categorySlug) {
  return getCategoryBySlug(categorySlug)?.id || null;
}

export function getCategoryFallbackMeta(categorySlug) {
  return getCategoryBySlug(categorySlug) || null;
}

export function resolveLegacyCategoryRoute(sectionSlug, typeSlug) {
  const sectionConfig = legacyCategoryRouteLookup[sectionSlug];
  if (!sectionConfig) return null;

  if (typeSlug) {
    return sectionConfig[typeSlug] || null;
  }

  return sectionConfig.default || null;
}
